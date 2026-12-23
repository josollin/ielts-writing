/**
 * WonderSpeak IELTS Writing — 제출·AI 채점 서버 (Google Apps Script)
 *
 * 스프레드시트에 연결(확장 프로그램 → Apps Script)해서 쓰는 코드예요.
 * 프로젝트 설정 → 스크립트 속성에 아래 값을 넣어 주세요.
 *   ANTHROPIC_API_KEY  (필수) Claude API 키 — 오픽 모의고사에 쓰던 키를 그대로 써도 돼요
 *   TEACHER_CODE       (필수) 선생님 검토실 비밀번호
 *   ACCESS_CODE        (선택) 수강생 코드. 넣으면 index.html의 ASK_CODE를 true로 바꿔 주세요
 *   MODEL              (선택) 기본값 claude-sonnet-5-5. 느리면 claude-haiku-5-5
 */

const SHEET_NAME = "제출목록";
const HEAD = ["id", "제출시각", "이름", "Task", "유형", "문제ID", "단어수", "사용시간(분)", "AI예상밴드", "선생님밴드", "상태", "답안", "문제", "시각자료", "AI피드백", "선생님피드백"];
const C = {}; HEAD.forEach((h, i) => C[h] = i + 1);

function doGet() { return out({ ok: true, msg: "WonderSpeak IELTS Writing server is running" }); }

function doPost(e) {
  try {
    const b = JSON.parse(e.postData.contents || "{}");
    const P = PropertiesService.getScriptProperties();
    if (b.action === "submit") return out(submit(b, P));
    if (String(b.action || "").startsWith("t_")) {
      if (!P.getProperty("TEACHER_CODE") || b.tcode !== P.getProperty("TEACHER_CODE")) return out({ ok: false, error: "선생님 코드가 맞지 않아요." });
      if (b.action === "t_login") return out({ ok: true });
      if (b.action === "t_list") return out(tList());
      if (b.action === "t_get") return out(tGet(b.id));
      if (b.action === "t_save") return out(tSave(b));
      if (b.action === "t_delete") return out(tDelete(b.id));
      if (b.action === "t_ai") return out(tAi(b.id));
    }
    return out({ ok: false, error: "알 수 없는 요청이에요." });
  } catch (err) {
    return out({ ok: false, error: String(err && err.message || err) });
  }
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function sheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight("bold").setBackground("#e8f1fe");
    sh.setFrozenRows(1);
    sh.setColumnWidth(C["답안"], 320);
  }
  return sh;
}
function findRow(sh, id) {
  const ids = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues();
  for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(id)) return i + 2;
  return -1;
}
function rowObj(v) {
  const o = {}; HEAD.forEach((h, i) => o[h] = v[i]);
  const parse = s => { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } };
  const ai = parse(o["AI피드백"]);
  return {
    id: o.id, ts: o["제출시각"] instanceof Date ? Utilities.formatDate(o["제출시각"], "Asia/Seoul", "yyyy-MM-dd HH:mm") : String(o["제출시각"]),
    name: o["이름"], task: o.Task, cat: o["유형"], qid: o["문제ID"], words: o["단어수"], minutes: o["사용시간(분)"],
    band: o["AI예상밴드"], tband: o["선생님밴드"], status: o["상태"], answer: o["답안"], prompt: o["문제"], visual: o["시각자료"],
    ai: ai && !ai.error ? ai : null, aiError: ai && ai.error || "", teacher: parse(o["선생님피드백"])
  };
}

/* ── 학생 제출 ── */
function submit(b, P) {
  const code = P.getProperty("ACCESS_CODE");
  if (code && String(b.code || "").trim() !== code) return { ok: false, error: "수강생 코드가 맞지 않아요." };
  if (!b.answer || !b.name) return { ok: false, error: "이름과 답안이 필요해요." };
  const sh = sheet(), id = Utilities.getUuid().slice(0, 8);
  const row = new Array(HEAD.length).fill("");
  row[C.id - 1] = id; row[C["제출시각"] - 1] = new Date(); row[C["이름"] - 1] = b.name; row[C.Task - 1] = b.task;
  row[C["유형"] - 1] = b.cat; row[C["문제ID"] - 1] = b.qid; row[C["단어수"] - 1] = b.words; row[C["사용시간(분)"] - 1] = b.minutes;
  row[C["상태"] - 1] = "확인 전"; row[C["답안"] - 1] = b.answer; row[C["문제"] - 1] = b.prompt; row[C["시각자료"] - 1] = b.visual || "";
  sh.appendRow(row);
  let band = null;
  try {
    const ai = askClaude(b.task, b.prompt, b.visual, b.answer, b.words, b.minutes);
    band = ai.overall;
    const r = findRow(sh, id);
    sh.getRange(r, C["AI예상밴드"]).setValue(band);
    sh.getRange(r, C["AI피드백"]).setValue(JSON.stringify(ai));
  } catch (err) {
    console.error("AI 실패: " + err);
    sh.getRange(findRow(sh, id), C["AI피드백"]).setValue(JSON.stringify({ error: String(err && err.message || err) }));
  }
  return { ok: true, id: id, band: band };
}

/* ── Claude 채점 ── */
function askClaude(task, prompt, visual, answer, words, minutes) {
  const P = PropertiesService.getScriptProperties();
  const key = P.getProperty("ANTHROPIC_API_KEY");
  if (!key) throw new Error("ANTHROPIC_API_KEY가 없어요.");
  const t1 = String(task) === "1";
  const sys = [
    "You are a strict, experienced IELTS Writing examiner and a Korean English teacher's assistant at WonderSpeak.",
    "Score the candidate's response using the official public IELTS Writing band descriptors (" + (t1 ? "Academic Task 1" : "Task 2") + ").",
    "Criteria: " + (t1 ? "Task Achievement (TA)" : "Task Response (TA)") + ", Coherence and Cohesion (CC), Lexical Resource (LR), Grammatical Range and Accuracy (GRA).",
    "Give each criterion a whole or half band from 0 to 9. Overall = mean of the four, rounded to the nearest 0.5 (x.25 rounds up to x.5, x.75 rounds up to the next whole band).",
    "Penalise under-length responses (min " + (t1 ? 150 : 250) + " words) under TA, and memorised or off-topic content." + (t1 ? " For Task 1, check that the overview exists and that figures are reported accurately against the visual data." : ""),
    "Write every comment in natural, friendly Korean (해요체) for a Korean adult learner. Keep English quotes from the essay in English.",
    "The teacher specialises in English tense and etymology, so include one Korean sentence on the most important tense point.",
    "Return ONLY a JSON object, no markdown, with exactly this shape:",
    '{"overall":6.5,"criteria":{"TA":{"band":6,"comment":"..."},"CC":{"band":6.5,"comment":"..."},"LR":{"band":6.5,"comment":"..."},"GRA":{"band":6,"comment":"..."}},',
    '"summary":"한두 문장 총평","strengths":["...","..."],"improvements":["...","..."],',
    '"corrections":[{"orig":"student sentence or phrase","fixed":"corrected version","why":"짧은 이유"}],',
    '"vocab":[{"from":"basic word used","to":"better alternative","note":"짧은 설명"}],"tense":"시제 포인트 한 문장","next":["다음 연습 1","다음 연습 2","다음 연습 3"]}',
    "corrections: up to 5 of the most important real errors (copy the student's words exactly in orig). vocab: up to 4. Each comment 1–2 sentences."
  ].join("\n");
  const user = "QUESTION:\n" + prompt + (visual ? "\n\nVISUAL DATA:\n" + visual : "") +
    "\n\nCANDIDATE RESPONSE (" + words + " words, " + minutes + " minutes):\n" + answer;
  // 생각(thinking)에 쓰는 분량도 max_tokens에 포함돼요. 너무 작으면 채점 결과가 중간에 잘려요.
  const main = P.getProperty("MODEL") || "claude-sonnet-5-5", backup = "claude-haiku-5-5";
  const tries = [
    { model: main, cfg: { effort: "low", format: { type: "json_schema", schema: feedbackSchema() } } },
    { model: backup, cfg: { effort: "low", format: { type: "json_schema", schema: feedbackSchema() } } },
    { model: backup, cfg: null }
  ];
  const errs = [];
  for (let i = 0; i < tries.length; i++) {
    const t = tries[i];
    try {
      const req = { model: t.model, max_tokens: 12000, system: sys, messages: [{ role: "user", content: user }] };
      if (t.cfg) req.output_config = t.cfg;
      const res = UrlFetchApp.fetch("https://api.anthropic.com/v1/messages", {
        method: "post", contentType: "application/json", muteHttpExceptions: true,
        headers: { "x-api-key": key, "anthropic-version": "2023-06-01" },
        payload: JSON.stringify(req)
      });
      const code = res.getResponseCode(), body = res.getContentText();
      if (code !== 200) {
        const e = new Error("API " + code + ": " + body.slice(0, 200));
        e.stop = code === 401 || code === 403 || /credit balance/i.test(body); // 키·결제 문제는 다시 해도 같아요
        throw e;
      }
      const data = JSON.parse(body);
      if (data.stop_reason === "max_tokens") throw new Error("채점 결과가 길이 제한에 걸려 잘렸어요.");
      const text = (data.content || []).filter(c => c.type === "text").map(c => c.text).join("");
      const a = text.indexOf("{"), z = text.lastIndexOf("}");
      if (a < 0 || z < a) throw new Error("채점 결과가 비어 있어요 (" + data.stop_reason + ").");
      const json = JSON.parse(text.slice(a, z + 1));
      const bands = ["TA", "CC", "LR", "GRA"].map(k => Number(json.criteria[k].band));
      if (bands.some(b => !(b >= 0 && b <= 9))) throw new Error("밴드 점수를 읽을 수 없어요.");
      json.overall = roundBand(bands.reduce((x, y) => x + y, 0) / 4);
      json.model = t.model;
      return json;
    } catch (err) {
      errs.push(t.model + " → " + (err && err.message || err));
      if (err && err.stop) break;
    }
  }
  throw new Error(errs.join(" / "));
}
/* 채점 결과의 정해진 모양 */
function feedbackSchema() {
  const str = { type: "string" }, num = { type: "number" }, strs = { type: "array", items: str };
  const obj = p => ({ type: "object", properties: p, required: Object.keys(p), additionalProperties: false });
  const crit = obj({ band: num, comment: str });
  return obj({
    overall: num, criteria: obj({ TA: crit, CC: crit, LR: crit, GRA: crit }),
    summary: str, strengths: strs, improvements: strs,
    corrections: { type: "array", items: obj({ orig: str, fixed: str, why: str }) },
    vocab: { type: "array", items: obj({ from: str, to: str, note: str }) },
    tense: str, next: strs
  });
}
function roundBand(x) { return Math.round(x * 2) / 2; }

/* ── 선생님 검토실 ── */
function tList() {
  const sh = sheet(), n = sh.getLastRow() - 1;
  if (n < 1) return { ok: true, rows: [] };
  const vals = sh.getRange(2, 1, n, HEAD.length).getValues();
  const rows = vals.filter(v => v[0]).map(v => { const o = rowObj(v); delete o.answer; delete o.visual; delete o.ai; delete o.teacher; return o; }).reverse();
  return { ok: true, rows: rows };
}
function tGet(id) {
  const sh = sheet(), r = findRow(sh, id);
  if (r < 0) return { ok: false, error: "제출을 찾을 수 없어요." };
  return { ok: true, row: rowObj(sh.getRange(r, 1, 1, HEAD.length).getValues()[0]) };
}
function tSave(b) {
  const sh = sheet(), r = findRow(sh, b.id);
  if (r < 0) return { ok: false, error: "제출을 찾을 수 없어요." };
  if (b.teacher) { sh.getRange(r, C["선생님피드백"]).setValue(JSON.stringify(b.teacher)); sh.getRange(r, C["선생님밴드"]).setValue(b.teacher.overall || ""); }
  if (b.status) sh.getRange(r, C["상태"]).setValue(b.status);
  return { ok: true };
}
function tDelete(id) {
  const sh = sheet(), r = findRow(sh, id);
  if (r > 0) sh.deleteRow(r);
  return { ok: true };
}
function tAi(id) {
  const sh = sheet(), r = findRow(sh, id);
  if (r < 0) return { ok: false, error: "제출을 찾을 수 없어요." };
  const o = rowObj(sh.getRange(r, 1, 1, HEAD.length).getValues()[0]);
  const ai = askClaude(o.task, o.prompt, o.visual, o.answer, o.words, o.minutes);
  sh.getRange(r, C["AI예상밴드"]).setValue(ai.overall);
  sh.getRange(r, C["AI피드백"]).setValue(JSON.stringify(ai));
  return { ok: true, ai: ai };
}

/* 설치 후 한 번 실행해서 API 연결을 확인하는 함수 */
function testAI() {
  const r = askClaude(2, "Some people think that a four-day working week would benefit both employees and employers. To what extent do you agree or disagree?", "",
    "I agree that four day working week is good. Because people can rest more and they are more happy. Also company can save money. In conclusion I think it is good idea.", 40, 5);
  console.log(JSON.stringify(r, null, 2));
}
