// 문제 은행 검사: node tools/validate.js
// 형식, 중복 ID, 문단 구성, 샘플 답안 최소 단어 수(Task1 150+, Task2 250+), 차트 데이터를 확인해요.
global.window = {};
require("../bank-task1.js"); require("../bank-task2.js"); require("../charts.js");
const B = window.BANK, errs = [], ids = new Set();
const T1 = ["line", "bar", "pie", "table", "process", "map", "mixed"];
const T2 = ["education", "technology", "environment", "health", "work", "government", "crime", "society", "culture", "media", "transport", "sport"];
const QT = ["opinion", "discussion", "advdis", "outweigh", "problem", "twopart", "positive"];
for (const q of [...B.task1, ...B.task2]) {
  const t1 = q.id.startsWith("t1-"), e = m => errs.push(q.id + ": " + m);
  if (ids.has(q.id)) e("중복 ID"); ids.add(q.id);
  if (!q.prompt) e("prompt 없음");
  if (t1 && !T1.includes(q.type)) e("type 오류 " + q.type);
  if (!t1 && (!T2.includes(q.topic) || !QT.includes(q.qtype))) e("topic/qtype 오류");
  if (t1 && (!q.charts || !q.charts.length)) e("charts 없음");
  if (t1) { const h = window.Charts.render(q.charts); if (/undefined|NaN/.test(h)) e("차트 렌더링 오류"); }
  const need = t1 ? ["i", "o", "b1", "b2"] : ["i", "b1", "b2", "c"];
  const ps = [...new Set(q.s.map(r => r[0]))];
  if (ps.join() !== need.join()) e("문단 순서 " + ps.join());
  q.s.forEach((r, k) => { if (r.length !== 4 || !r[1] || !r[2] || !r[3]) e("문장 " + (k + 1) + " 형식 오류"); });
  const w = q.s.map(r => r[1]).join(" ").split(/\s+/).length;
  if (w < (t1 ? 150 : 250)) e("샘플 답안 " + w + "단어 (부족)");
}
console.log(`Task1 ${B.task1.length}개 · Task2 ${B.task2.length}개`);
if (errs.length) { console.error("오류:\n" + errs.join("\n")); process.exit(1); }
console.log("모두 정상 ✓");
