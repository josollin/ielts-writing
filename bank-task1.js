/* WonderSpeak IELTS Writing — Task 1 문제 은행
 * 형식: s = [문단, 영어 문장, 한국어 문장, "힌트|힌트"]
 * 문단 코드: i = Introduction, o = Overview, b1 = Body 1, b2 = Body 2
 * 새 문제는 맨 아래 push 안에 같은 형식으로 추가하면 바로 반영돼요.
 */
(window.BANK = window.BANK || { task1: [], task2: [] }).task1.push(

/* ───────── LINE GRAPH ───────── */
{
  id: "t1-line-01", type: "line", added: "2026-12-03",
  prompt: "The graph below shows the percentage of households in a country that used three different methods to pay for goods between 2000 and 2025.",
  charts: [{"kind":"line","title":"Payment methods used by households (%)","yLabel":"% of households","yMax":80,"x":["2000","2005","2010","2015","2020","2025"],"series":[{"name":"Cash","data":[68,60,50,38,22,12]},{"name":"Card","data":[28,35,42,48,45,40]},{"name":"Mobile payment","data":[0,1,5,14,38,58]}]}],
  s: [
    ["i","The line graph illustrates the proportion of households in a particular country that used cash, cards and mobile apps to pay for goods over a 25-year period from 2000.","이 선 그래프는 2000년부터 25년 동안 특정 국가에서 현금, 카드, 모바일 앱으로 물건값을 지불한 가구의 비율을 보여 준다.","illustrates the proportion of|over a 25-year period"],
    ["o","Overall, cash went from being the most common payment method to the least common, while mobile payments rose dramatically to become the dominant option by the end of the period.","전반적으로 현금은 가장 흔한 결제 수단에서 가장 적게 쓰이는 수단이 되었고, 모바일 결제는 급격히 늘어 기간 말에는 가장 지배적인 방식이 되었다.","went from being|rose dramatically|the dominant option"],
    ["b1","In 2000, cash was used by 68% of households, more than twice the figure for cards, at 28%.","2000년에는 68%의 가구가 현금을 사용했는데, 이는 28%였던 카드 수치의 두 배가 넘었다.","more than twice the figure for"],
    ["b1","Over the following two decades, however, the use of cash fell steadily, reaching just 12% in 2025.","그러나 이후 20년 동안 현금 사용은 꾸준히 감소하여 2025년에는 12%에 불과했다.","Over the following two decades|fell steadily|reaching just"],
    ["b1","Card payments, by contrast, grew gradually to a peak of 48% in 2015 before declining slightly to 40% at the end of the period.","반면 카드 결제는 점차 증가하여 2015년에 48%로 정점을 찍은 뒤, 기간 말에는 40%로 약간 감소했다.","by contrast|grew gradually to a peak of|before declining slightly"],
    ["b2","Mobile payments were virtually non-existent in 2000 and remained negligible until 2010, when they accounted for only 5% of households.","모바일 결제는 2000년에는 사실상 존재하지 않았고 2010년까지도 미미한 수준이었는데, 그해에는 전체 가구의 5%에 불과했다.","virtually non-existent|remained negligible|accounted for"],
    ["b2","From that point onwards, however, their popularity soared, overtaking cash in 2020 at 38%.","그러나 그 이후로 모바일 결제의 인기는 치솟았고, 2020년에는 38%로 현금을 앞질렀다.","From that point onwards|soared|overtaking"],
    ["b2","By 2025, more than half of all households (58%) relied on mobile payments, making them the most widely used method.","2025년에는 전체 가구의 절반 이상(58%)이 모바일 결제를 이용하여, 가장 널리 쓰이는 방식이 되었다.","relied on|making them|the most widely used"]
  ]
},
{
  id: "t1-line-02", type: "line", added: "2026-12-03",
  prompt: "The graph below shows the average number of hours per week that people in the UK spent on four leisure activities from 1990 to 2020.",
  charts: [{"kind":"line","title":"Average weekly hours spent on leisure activities (UK)","yLabel":"hours per week","yMax":25,"x":["1990","1995","2000","2005","2010","2015","2020"],"series":[{"name":"Watching TV","data":[18,19,20,18,16,14,12]},{"name":"Using the internet","data":[0,1,3,7,11,16,21]},{"name":"Reading","data":[6,6,5.5,5,4.5,4,4]},{"name":"Exercising","data":[2,2.5,3,3.5,3.5,4,4.5]}]}],
  s: [
    ["i","The line graph compares the average amount of time that people in the UK spent each week on four leisure activities between 1990 and 2020.","이 선 그래프는 1990년부터 2020년까지 영국 사람들이 매주 네 가지 여가 활동에 쓴 평균 시간을 비교한다.","compares the average amount of time|leisure activities"],
    ["o","Overall, watching television and reading became less popular, whereas internet use and exercise increased, with the internet replacing television as the most time-consuming pastime by 2020.","전반적으로 TV 시청과 독서는 인기가 줄어든 반면 인터넷 사용과 운동은 늘었고, 2020년에는 인터넷이 TV를 대신해 가장 많은 시간을 차지하는 여가 활동이 되었다.","whereas|replacing ... as|the most time-consuming pastime"],
    ["b1","In 1990, Britons spent an average of 18 hours a week watching television, which made it by far the most popular activity.","1990년에 영국인들은 일주일에 평균 18시간을 TV 시청에 썼고, 이로써 TV 시청은 단연 가장 인기 있는 활동이었다.","spent an average of ... watching|by far the most popular"],
    ["b1","This figure rose slightly to a high of 20 hours in 2000, before falling steadily to 12 hours in 2020.","이 수치는 2000년에 20시간으로 약간 올라 최고치를 기록한 뒤, 2020년에는 12시간으로 꾸준히 떨어졌다.","rose slightly to a high of|before falling steadily"],
    ["b1","Time spent reading followed a similar downward trend, dropping from 6 hours to 4 hours over the 30-year period.","독서에 쓴 시간도 비슷한 하락 추세를 보여, 30년 동안 6시간에서 4시간으로 줄었다.","followed a similar downward trend|dropping from ... to"],
    ["b2","Internet use, on the other hand, was negligible in 1990 but increased rapidly from 2000 onwards.","반면 인터넷 사용은 1990년에는 미미했지만 2000년부터 빠르게 증가했다.","on the other hand|negligible|from 2000 onwards"],
    ["b2","It overtook television viewing in around 2015 and reached 21 hours per week by the end of the period.","인터넷 사용은 2015년 무렵 TV 시청을 앞질렀고, 기간 말에는 주당 21시간에 이르렀다.","overtook|in around|by the end of the period"],
    ["b2","Meanwhile, the time devoted to exercise more than doubled, from 2 to 4.5 hours, and by 2020 it had overtaken reading.","한편 운동에 들인 시간은 2시간에서 4.5시간으로 두 배 넘게 늘었고, 2020년에는 독서를 앞질렀다.","the time devoted to|more than doubled|had overtaken"]
  ]
},

/* ───────── BAR CHART ───────── */
{
  id: "t1-bar-01", type: "bar", added: "2026-12-03",
  prompt: "The chart below shows the percentage of people in five age groups who used social media as a source of news in 2015 and 2025.",
  charts: [{"kind":"bar","title":"People using social media for news, by age group (%)","yLabel":"%","yMax":100,"x":["18–24","25–34","35–44","45–54","55+"],"series":[{"name":"2015","data":[52,45,33,24,12]},{"name":"2025","data":[78,70,58,46,35]}]}],
  s: [
    ["i","The bar chart compares the proportion of people in five age groups who obtained news from social media in 2015 and 2025.","이 막대 그래프는 2015년과 2025년에 소셜 미디어에서 뉴스를 접한 사람들의 비율을 다섯 개 연령대별로 비교한다.","compares the proportion of|obtained news from"],
    ["o","Overall, the use of social media as a news source increased across all age groups, and in both years, younger people were considerably more likely to rely on it than older people.","전반적으로 뉴스 출처로서 소셜 미디어의 이용은 모든 연령대에서 증가했으며, 두 해 모두 젊은 층이 나이 든 층보다 소셜 미디어에 의존할 가능성이 훨씬 높았다.","across all age groups|were considerably more likely to"],
    ["b1","In 2015, just over half of 18- to 24-year-olds (52%) accessed news via social media, compared with 45% of those aged 25 to 34.","2015년에는 18~24세의 절반을 조금 넘는 52%가 소셜 미디어로 뉴스를 접했는데, 25~34세는 45%였다.","just over half of|via|compared with"],
    ["b1","The figures then declined with each successive age group, falling to only 12% among people aged 55 and over.","이후 수치는 연령대가 높아질수록 낮아져, 55세 이상에서는 12%에 불과했다.","with each successive age group|falling to only"],
    ["b2","By 2025, the figure for the youngest group had risen to 78%, and 70% of 25- to 34-year-olds also used social media for news.","2025년에는 가장 젊은 연령대의 수치가 78%로 올랐고, 25~34세도 70%가 소셜 미디어로 뉴스를 보았다.","the figure for|had risen to"],
    ["b2","Similarly, the proportions for the 35–44 and 45–54 age groups grew to 58% and 46% respectively.","마찬가지로 35~44세와 45~54세의 비율도 각각 58%와 46%로 늘었다.","Similarly|grew to|respectively"],
    ["b2","The most significant relative growth, however, was seen among the oldest group, whose share almost tripled to 35%.","그러나 상대적으로 가장 큰 증가는 가장 나이 든 연령대에서 나타났는데, 이 집단의 비율은 거의 세 배인 35%가 되었다.","The most significant relative growth|was seen among|almost tripled"]
  ]
},
{
  id: "t1-bar-02", type: "bar", added: "2026-12-03",
  prompt: "The bar chart below shows the average monthly spending of students in a UK city on five categories in 2010 and 2024.",
  charts: [{"kind":"bar","title":"Average monthly student spending (£)","yLabel":"£ per month","yMax":800,"x":["Accommodation","Food","Transport","Entertainment","Books & materials"],"series":[{"name":"2010","data":[380,160,60,90,45]},{"name":"2024","data":[720,250,85,70,30]}]}],
  s: [
    ["i","The bar chart illustrates how much students in a UK city spent on average each month on five categories in 2010 and 2024.","이 막대 그래프는 2010년과 2024년에 영국의 한 도시 학생들이 다섯 가지 항목에 매달 평균 얼마를 썼는지 보여 준다.","illustrates how much|on average"],
    ["o","Overall, accommodation was by far the largest expense in both years, and while spending on essentials such as housing, food and transport rose, expenditure on entertainment and study materials fell.","전반적으로 두 해 모두 숙소가 단연 가장 큰 지출 항목이었으며, 주거·식비·교통 같은 필수 지출은 늘어난 반면 오락과 학습 자료에 쓴 돈은 줄었다.","by far the largest expense|essentials such as|expenditure on"],
    ["b1","In 2010, students spent £380 a month on accommodation, more than twice as much as they spent on food (£160).","2010년에 학생들은 숙소에 한 달 380파운드를 썼는데, 이는 식비(160파운드)의 두 배가 넘는 금액이었다.","more than twice as much as"],
    ["b1","By 2024, the cost of accommodation had almost doubled to £720, while spending on food increased to £250.","2024년에는 숙소 비용이 거의 두 배인 720파운드가 되었고, 식비는 250파운드로 늘었다.","had almost doubled to|while"],
    ["b1","This meant that housing alone accounted for well over half of students' total monthly expenditure in 2024.","그 결과 2024년에는 주거비 하나만으로도 학생들의 월 총지출 중 절반을 훌쩍 넘었다.","accounted for well over half of"],
    ["b1","Transport costs also went up, albeit more modestly, from £60 to £85.","교통비도 비록 증가 폭은 더 작았지만 60파운드에서 85파운드로 올랐다.","went up|albeit more modestly"],
    ["b2","In contrast, monthly spending on entertainment dropped from £90 to £70 over the period.","반면 오락에 쓴 월 지출은 같은 기간 90파운드에서 70파운드로 떨어졌다.","In contrast|dropped from ... to"],
    ["b2","Expenditure on books and materials saw an even sharper relative decline, falling by a third from £45 to £30, which made it the smallest category in both years.","책과 학습 자료 지출은 상대적으로 더 가파르게 감소해 45파운드에서 30파운드로 3분의 1이 줄었으며, 두 해 모두 가장 작은 항목이었다.","saw an even sharper relative decline|falling by a third|which made it"]
  ]
},

/* ───────── PIE CHART ───────── */
{
  id: "t1-pie-01", type: "pie", added: "2026-12-03",
  prompt: "The pie charts below show the sources of electricity generation in a country in 2005 and 2025.",
  charts: [{"kind":"pie","title":"2005","labels":["Coal","Natural gas","Nuclear","Hydro","Wind","Solar"],"data":[48,25,15,8,3,1]},{"kind":"pie","title":"2025","labels":["Coal","Natural gas","Nuclear","Hydro","Wind","Solar"],"data":[15,28,12,7,18,20]}],
  s: [
    ["i","The two pie charts compare the proportion of electricity generated from six different sources in a country in 2005 and 2025.","두 원 그래프는 2005년과 2025년에 한 국가에서 여섯 가지 에너지원으로 생산된 전기의 비율을 비교한다.","compare the proportion of|generated from"],
    ["o","Overall, the country shifted significantly away from coal towards renewable energy, with solar and wind power making up a much larger share of production by 2025.","전반적으로 이 나라는 석탄에서 재생 에너지로 크게 전환했으며, 2025년에는 태양광과 풍력이 생산량에서 훨씬 더 큰 비중을 차지했다.","shifted significantly away from ... towards|making up a much larger share of"],
    ["b1","In 2005, coal was the dominant source, accounting for almost half (48%) of all electricity generated.","2005년에는 석탄이 지배적인 에너지원으로, 전체 발전량의 거의 절반(48%)을 차지했다.","the dominant source|accounting for almost half"],
    ["b1","Natural gas was the second most important source at 25%, followed by nuclear power at 15%.","천연가스가 25%로 두 번째로 중요한 에너지원이었고, 원자력이 15%로 그 뒤를 이었다.","the second most important|followed by"],
    ["b1","By contrast, solar and wind power together contributed just 4% of the total.","반면 태양광과 풍력은 합쳐도 전체의 4%에 불과했다.","By contrast|together contributed just"],
    ["b1","Hydroelectric power made up a relatively small share, at 8%.","수력 발전은 8%로 비교적 작은 비중을 차지했다.","made up a relatively small share"],
    ["b2","Twenty years later, the share of coal had plummeted to only 15%.","20년 뒤 석탄의 비중은 15%로 급락했다.","Twenty years later|had plummeted to"],
    ["b2","Solar and wind energy, meanwhile, grew to 20% and 18% respectively, together producing more electricity than any single source.","한편 태양광과 풍력은 각각 20%와 18%로 늘어, 합치면 어떤 단일 에너지원보다도 많은 전기를 생산했다.","meanwhile|respectively|more ... than any single source"],
    ["b2","The proportions of natural gas, nuclear and hydroelectric power changed only slightly, with natural gas becoming the largest individual source at 28%.","천연가스, 원자력, 수력의 비율은 약간만 변했으며, 천연가스가 28%로 가장 큰 개별 에너지원이 되었다.","changed only slightly|with ... becoming|the largest individual source"]
  ]
},
{
  id: "t1-pie-02", type: "pie", added: "2026-12-03",
  prompt: "The pie charts below show how household waste was disposed of in a city in 2000 and 2020.",
  charts: [{"kind":"pie","title":"2000","labels":["Landfill","Recycling","Incineration","Composting"],"data":[62,18,12,8]},{"kind":"pie","title":"2020","labels":["Landfill","Recycling","Incineration","Composting"],"data":[25,42,18,15]}],
  s: [
    ["i","The pie charts illustrate the ways in which household waste was disposed of in a particular city in 2000 and 2020.","이 원 그래프들은 2000년과 2020년에 한 도시에서 생활 쓰레기를 처리한 방식을 보여 준다.","the ways in which|was disposed of"],
    ["o","Overall, the city became far less reliant on landfill over the two decades, with recycling replacing it as the most common method of waste disposal.","전반적으로 이 도시는 20년 동안 매립에 대한 의존도가 크게 줄었고, 재활용이 매립을 대신해 가장 흔한 쓰레기 처리 방법이 되었다.","became far less reliant on|replacing it as"],
    ["b1","In 2000, the majority of household waste (62%) was sent to landfill sites.","2000년에는 생활 쓰레기의 대부분(62%)이 매립지로 보내졌다.","the majority of|was sent to"],
    ["b1","Recycling was a distant second at 18%, while incineration and composting accounted for 12% and 8% respectively.","재활용은 18%로 큰 차이가 나는 2위였고, 소각과 퇴비화는 각각 12%와 8%를 차지했다.","a distant second|accounted for|respectively"],
    ["b1","In other words, almost two thirds of all waste ended up being buried in the ground.","다시 말해 전체 쓰레기의 거의 3분의 2가 결국 땅에 매립되었다.","In other words|ended up being"],
    ["b2","By 2020, the proportion of waste going to landfill had fallen to a quarter.","2020년에는 매립지로 가는 쓰레기의 비율이 4분의 1로 떨어졌다.","the proportion of|had fallen to a quarter"],
    ["b2","Over the same period, the recycling rate more than doubled to 42%, making it the main disposal method.","같은 기간 재활용률은 두 배 넘게 늘어 42%가 되었고, 주된 처리 방법이 되었다.","Over the same period|more than doubled to|making it"],
    ["b2","Composting and incineration also became more widespread, rising to 15% and 18% respectively.","퇴비화와 소각도 더 널리 쓰이게 되어, 각각 15%와 18%로 늘었다.","became more widespread|rising to"],
    ["b2","As a result, by 2020 three quarters of the city's household waste was recycled, composted or incinerated rather than buried.","그 결과 2020년에는 도시 생활 쓰레기의 4분의 3이 매립되지 않고 재활용, 퇴비화, 소각으로 처리되었다.","As a result|three quarters of|rather than"]
  ]
},

/* ───────── TABLE ───────── */
{
  id: "t1-table-01", type: "table", added: "2026-12-03",
  prompt: "The table below shows the number of international tourists (in millions) who visited five countries in 2015, 2020 and 2025.",
  charts: [{"kind":"table","title":"International tourist arrivals (millions)","head":["Country","2015","2020","2025"],"rows":[["France","84","40","95"],["Spain","68","19","92"],["Thailand","30","7","35"],["Japan","20","4","38"],["Australia","7","2","9"]]}],
  s: [
    ["i","The table shows how many international tourists visited five countries in 2015, 2020 and 2025.","이 표는 2015년, 2020년, 2025년에 다섯 개 나라를 방문한 해외 관광객 수를 보여 준다.","shows how many"],
    ["o","Overall, all five countries experienced a sharp drop in visitor numbers in 2020, followed by a strong recovery by 2025, when every country exceeded its 2015 figure.","전반적으로 다섯 나라 모두 2020년에 방문객 수가 급감했다가 2025년까지 크게 회복했으며, 2025년에는 모든 나라가 2015년 수치를 넘어섰다.","experienced a sharp drop in|followed by a strong recovery|exceeded"],
    ["o","France and Spain remained the most popular destinations throughout.","프랑스와 스페인은 기간 내내 가장 인기 있는 여행지였다.","remained|throughout"],
    ["b1","In 2015, France attracted 84 million international visitors, while Spain received 68 million.","2015년에 프랑스는 8,400만 명의 해외 방문객을 끌어들였고, 스페인은 6,800만 명을 맞이했다.","attracted|while ... received"],
    ["b1","Thailand and Japan welcomed considerably fewer tourists, at 30 million and 20 million respectively, and Australia had just 7 million.","태국과 일본은 각각 3,000만 명과 2,000만 명으로 훨씬 적은 관광객을 맞이했고, 호주는 700만 명에 그쳤다.","welcomed considerably fewer|respectively|had just"],
    ["b1","In other words, the two European countries together received more than twice as many visitors as the other three countries combined.","다시 말해 유럽 두 나라의 방문객을 합치면 나머지 세 나라를 합친 것의 두 배가 넘었다.","In other words|more than twice as many ... as|combined"],
    ["b2","In 2020, visitor numbers collapsed in every country, with Spain's figure falling by more than 70% to 19 million.","2020년에는 모든 나라에서 방문객 수가 급감했는데, 스페인의 수치는 70% 넘게 떨어져 1,900만 명이 되었다.","collapsed|with ... falling by more than"],
    ["b2","By 2025, however, tourism had rebounded strongly.","그러나 2025년에는 관광이 강하게 반등했다.","had rebounded strongly"],
    ["b2","Spain saw the most remarkable recovery, reaching 92 million and nearly catching up with France (95 million), while Japan's figure almost doubled compared with 2015, rising to 38 million.","스페인은 가장 눈에 띄는 회복세를 보여 9,200만 명에 이르며 프랑스(9,500만 명)를 거의 따라잡았고, 일본의 수치는 2015년에 비해 거의 두 배인 3,800만 명으로 늘었다.","saw the most remarkable recovery|nearly catching up with|almost doubled compared with"]
  ]
},
{
  id: "t1-table-02", type: "table", added: "2026-12-03",
  prompt: "The table below gives information about the average age of first-time home buyers and the average house price in four cities in 2005 and 2025.",
  charts: [{"kind":"table","title":"First-time home buyers: average age and average house price","head":["City","Average age (2005)","Average age (2025)","Average price, US$ (2005)","Average price, US$ (2025)"],"rows":[["London","31","35","330,000","720,000"],["Sydney","30","36","420,000","1,100,000"],["Toronto","29","33","300,000","850,000"],["Seoul","32","39","280,000","900,000"]]}],
  s: [
    ["i","The table compares the average age of people buying their first home and average house prices in four cities in 2005 and 2025.","이 표는 2005년과 2025년에 네 도시에서 처음 집을 사는 사람들의 평균 연령과 평균 주택 가격을 비교한다.","compares|people buying their first home"],
    ["o","Overall, house prices rose dramatically in all four cities over the 20-year period, and first-time buyers became noticeably older.","전반적으로 20년 동안 네 도시 모두 집값이 극적으로 올랐고, 생애 첫 주택 구매자의 나이도 눈에 띄게 많아졌다.","rose dramatically|became noticeably older"],
    ["b1","In 2005, Sydney had the most expensive housing, with an average price of $420,000, while Seoul was the cheapest at $280,000.","2005년에는 시드니의 집값이 평균 42만 달러로 가장 비쌌고, 서울은 28만 달러로 가장 저렴했다.","had the most expensive housing|with an average price of|the cheapest at"],
    ["b1","By 2025, prices had more than doubled everywhere, with Sydney remaining the most expensive city at $1.1 million.","2025년에는 모든 도시에서 집값이 두 배 넘게 올랐으며, 시드니가 110만 달러로 여전히 가장 비싼 도시였다.","had more than doubled|with ... remaining"],
    ["b1","The steepest increase was in Seoul, where the average price more than tripled to $900,000.","가장 가파른 상승은 서울에서 나타났는데, 평균 가격이 세 배 넘게 올라 90만 달러가 되었다.","The steepest increase was in|more than tripled to"],
    ["b2","As for the age of first-time buyers, the figures in 2005 were broadly similar, ranging from 29 in Toronto to 32 in Seoul.","생애 첫 주택 구매자의 나이를 보면, 2005년의 수치는 토론토의 29세부터 서울의 32세까지 대체로 비슷했다.","As for|broadly similar|ranging from ... to"],
    ["b2","Twenty years later, buyers in Seoul were the oldest, at an average of 39, which represented a rise of seven years.","20년 뒤 서울의 구매자들이 평균 39세로 가장 나이가 많았는데, 이는 7살 오른 것이었다.","at an average of|which represented a rise of"],
    ["b2","Toronto had the youngest buyers in both years, although the average age there also increased by four years, to 33.","토론토는 두 해 모두 구매자가 가장 젊었지만, 그곳의 평균 연령 역시 4살 늘어 33세가 되었다.","in both years|although|increased by"]
  ]
},

/* ───────── PROCESS ───────── */
{
  id: "t1-process-01", type: "process", added: "2026-12-03",
  prompt: "The diagram below shows how plastic bottles are recycled.",
  charts: [{"kind":"process","title":"Recycling plastic bottles","cycle":true,"steps":[{"t":"Collection","d":"Used bottles put in recycling bins and collected from homes"},{"t":"Transport","d":"Taken by truck to a recycling plant"},{"t":"Sorting","d":"Sorted by colour and type of plastic"},{"t":"Washing","d":"Labels and dirt removed"},{"t":"Shredding","d":"Cut into small flakes"},{"t":"Melting","d":"Flakes melted and formed into pellets"},{"t":"New products","d":"Pellets made into bottles, clothing and furniture"}]}],
  s: [
    ["i","The diagram illustrates the process by which used plastic bottles are recycled into new products.","이 도표는 사용한 플라스틱 병이 새 제품으로 재활용되는 과정을 보여 준다.","the process by which|are recycled into"],
    ["o","Overall, there are seven stages in the process, beginning with the collection of used bottles and ending with the manufacture of a range of new goods.","전반적으로 이 과정은 7단계로 이루어지며, 사용한 병의 수거로 시작해 다양한 새 제품의 제조로 끝난다.","there are seven stages|beginning with ... and ending with"],
    ["o","Most of the stages take place at a recycling plant, where the bottles are turned back into raw material.","대부분의 단계는 재활용 공장에서 이루어지며, 그곳에서 병은 다시 원료로 바뀐다.","take place at|are turned back into"],
    ["b1","First, used plastic bottles are placed in recycling bins and collected from households.","먼저 사용한 플라스틱 병은 재활용 수거함에 담겨 가정에서 수거된다.","are placed in|collected from"],
    ["b1","They are then transported by truck to a recycling plant, where they are sorted according to their colour and type of plastic.","그런 다음 트럭으로 재활용 공장으로 운반되며, 그곳에서 색깔과 플라스틱 종류에 따라 분류된다.","are then transported|where they are sorted according to"],
    ["b1","After this, the bottles are thoroughly washed to remove any labels and dirt.","그 후 병은 라벨과 먼지를 제거하기 위해 깨끗이 세척된다.","After this|are thoroughly washed to remove"],
    ["b2","In the next stage, the clean bottles are shredded into small flakes, which are subsequently melted and formed into pellets.","다음 단계에서 깨끗해진 병은 작은 조각으로 분쇄되고, 이 조각들은 이후 녹여져 작은 알갱이(펠릿)로 만들어진다.","In the next stage|are shredded into|which are subsequently"],
    ["b2","Finally, these pellets are used as raw material to manufacture new products, such as bottles, clothing and furniture.","마지막으로 이 펠릿은 원료로 쓰여 병, 옷, 가구 같은 새 제품을 만드는 데 사용된다.","Finally|are used as raw material to"],
    ["b2","Once these products have been used, they can be returned to recycling bins, so the cycle begins again.","이 제품들은 사용된 후 다시 재활용 수거함으로 돌아갈 수 있으므로, 순환이 다시 시작된다.","Once ... have been used|the cycle begins again"]
  ]
},
{
  id: "t1-process-02", type: "process", added: "2026-12-03",
  prompt: "The diagram below shows the process of producing instant coffee.",
  charts: [{"kind":"process","title":"Producing instant coffee","cycle":false,"steps":[{"t":"Picking","d":"Ripe coffee beans picked by hand"},{"t":"Drying","d":"Beans spread out and dried in the sun"},{"t":"Roasting","d":"Roasted at about 200°C"},{"t":"Cooling","d":"Beans cooled"},{"t":"Grinding","d":"Ground into a fine powder by machine"},{"t":"Mixing","d":"Powder mixed with hot water"},{"t":"Filtering","d":"Passed through a filter to make liquid coffee"},{"t":"Freeze-drying","d":"Liquid frozen at about -40°C, then dried into granules"},{"t":"Packaging","d":"Granules packed into sealed jars and sent to shops"}]}],
  s: [
    ["i","The diagram illustrates the various stages involved in the manufacture of instant coffee.","이 도표는 인스턴트커피 제조에 포함된 여러 단계를 보여 준다.","the various stages involved in|the manufacture of"],
    ["o","Overall, the process consists of nine steps, starting with the harvesting of coffee beans and ending with the packaging of the finished product.","전반적으로 이 과정은 9단계로 이루어지며, 커피콩 수확으로 시작해 완제품 포장으로 끝난다.","consists of nine steps|starting with ... and ending with"],
    ["o","The first half of the process deals with the beans themselves, while the second half involves turning the coffee powder into granules.","과정의 전반부는 커피콩 자체를 다루고, 후반부는 커피 가루를 알갱이로 바꾸는 과정이다.","The first half of the process|deals with|involves turning ... into"],
    ["b1","At the beginning of the process, ripe coffee beans are picked by hand and then spread out to dry in the sun.","과정의 첫 단계에서 잘 익은 커피콩은 손으로 따진 뒤 펼쳐져 햇볕에 말려진다.","At the beginning of the process|are picked by hand|spread out to dry"],
    ["b1","Once dried, the beans are roasted at a temperature of around 200°C, after which they are cooled and ground into a fine powder by machine.","건조가 끝나면 콩은 약 200°C에서 볶아지고, 그 뒤 식힌 다음 기계로 고운 가루로 분쇄된다.","Once dried|at a temperature of around|after which"],
    ["b2","This powder is subsequently mixed with hot water and passed through a filter to produce liquid coffee.","이 가루는 이후 뜨거운 물과 섞이고 필터를 통과해 액체 커피가 된다.","is subsequently mixed with|passed through a filter"],
    ["b2","Next, the liquid is frozen at approximately -40°C and then dried, which turns it into small granules.","다음으로 액체는 약 영하 40°C에서 얼린 뒤 건조되어 작은 알갱이가 된다.","Next|at approximately|which turns it into"],
    ["b2","Finally, the granules are packed into jars, which are sealed and then distributed to shops for sale.","마지막으로 알갱이는 병에 담기고, 병은 밀봉된 뒤 판매를 위해 상점으로 보내진다.","Finally|are packed into|distributed to shops"]
  ]
},

/* ───────── MAP ───────── */
{
  id: "t1-map-01", type: "map", added: "2026-12-03",
  prompt: "The maps below show the changes to a town centre between 2000 and today.",
  charts: [{"kind":"map","title":"Town centre in 2000","items":[{"x":0,"y":240,"w":400,"h":40,"c":"water","label":"River"},{"x":0,"y":120,"w":400,"h":28,"c":"road","label":"Main Road"},{"x":30,"y":30,"w":150,"h":70,"c":"bld","label":"Factory"},{"x":220,"y":30,"w":150,"h":70,"c":"bld","label":"Houses"},{"x":30,"y":170,"w":150,"h":55,"c":"car","label":"Car Park"},{"x":260,"y":175,"w":90,"h":50,"c":"park","label":"Park"}]},{"kind":"map","title":"Town centre today","items":[{"x":0,"y":240,"w":400,"h":40,"c":"water","label":"River","lx":90,"ly":264},{"x":192,"y":148,"w":20,"h":92,"c":"road","label":""},{"x":188,"y":236,"w":28,"h":48,"c":"road","label":"Bridge","lx":245,"ly":264,"fs":10.5},{"x":0,"y":120,"w":400,"h":28,"c":"ped","label":"Pedestrian Street"},{"x":30,"y":30,"w":150,"h":70,"c":"new","label":"Shopping Centre"},{"x":220,"y":30,"w":110,"h":70,"c":"bld","label":"Houses"},{"x":338,"y":30,"w":54,"h":70,"c":"new","label":"Bus Station"},{"x":30,"y":170,"w":150,"h":55,"c":"new","label":"Apartments"},{"x":230,"y":165,"w":155,"h":65,"c":"park","label":"Park","lx":350,"ly":208},{"x":245,"y":190,"w":64,"h":28,"c":"new","label":"Playground"}]}],
  s: [
    ["i","The maps illustrate how the centre of a town has changed since 2000.","이 지도들은 2000년 이후 한 도시의 중심가가 어떻게 바뀌었는지 보여 준다.","illustrate how|has changed since"],
    ["o","Overall, the town centre has been transformed from an industrial, car-oriented area into a more residential and pedestrian-friendly space, with improved public transport and leisure facilities.","전반적으로 이 도심은 산업 중심의 자동차 위주 지역에서 주거와 보행자 친화적인 공간으로 탈바꿈했으며, 대중교통과 여가 시설도 개선되었다.","has been transformed from ... into|pedestrian-friendly"],
    ["b1","In 2000, a main road ran from west to east through the centre of the town, with a factory and a row of houses to the north of it.","2000년에는 큰 도로가 도시 중심을 서쪽에서 동쪽으로 가로질렀고, 그 북쪽에는 공장과 줄지어 선 주택들이 있었다.","ran from west to east through|to the north of"],
    ["b1","To the south of the road were a large car park and a small park, and a river formed the southern boundary of the town.","도로 남쪽에는 큰 주차장과 작은 공원이 있었고, 강이 도시의 남쪽 경계를 이루었다.","To the south of the road were|formed the southern boundary of"],
    ["b2","Since then, the main road has been pedestrianised, and the factory has been demolished to make way for a shopping centre.","그 이후 큰 도로는 보행자 전용 도로가 되었고, 공장은 철거되어 그 자리에 쇼핑센터가 들어섰다.","has been pedestrianised|has been demolished to make way for"],
    ["b2","The car park has been replaced by apartment blocks, while the park has been extended and now includes a children's playground.","주차장은 아파트 단지로 바뀌었고, 공원은 확장되어 이제 어린이 놀이터도 갖추고 있다.","has been replaced by|has been extended|now includes"],
    ["b2","In addition, a bus station has been built at the eastern end of the street, and a new bridge now crosses the river.","또한 거리의 동쪽 끝에 버스 터미널이 지어졌고, 이제 새 다리가 강을 가로지른다.","In addition|has been built at the eastern end of|crosses the river"]
  ]
},
{
  id: "t1-map-02", type: "map", added: "2026-12-03",
  prompt: "The maps below show a coastal village in 1995 and 2025.",
  charts: [{"kind":"map","title":"1995","items":[{"x":0,"y":238,"w":400,"h":42,"c":"water","label":"Sea"},{"x":0,"y":216,"w":400,"h":22,"c":"sand","label":"Beach"},{"x":0,"y":0,"w":400,"h":60,"c":"forest","label":"Forest"},{"x":20,"y":85,"w":160,"h":110,"c":"farm","label":"Farmland"},{"x":256,"y":60,"w":14,"h":40,"c":"road","label":""},{"x":215,"y":100,"w":95,"h":60,"c":"bld","label":"Houses"},{"x":318,"y":196,"w":66,"h":42,"c":"bld","label":"Fishing Harbour"}]},{"kind":"map","title":"2025","items":[{"x":0,"y":238,"w":400,"h":42,"c":"water","label":"Sea"},{"x":0,"y":216,"w":400,"h":22,"c":"sand","label":"Beach"},{"x":0,"y":0,"w":225,"h":60,"c":"forest","label":"Forest"},{"x":240,"y":0,"w":24,"h":100,"c":"road","label":""},{"x":282,"y":12,"w":74,"h":40,"c":"car","label":"Car Park"},{"x":20,"y":85,"w":70,"h":60,"c":"new","label":"Hotel"},{"x":100,"y":85,"w":100,"h":110,"c":"park","label":"Golf Course"},{"x":215,"y":100,"w":95,"h":60,"c":"bld","label":"Houses"},{"x":318,"y":100,"w":70,"h":60,"c":"new","label":"Holiday Cottages"},{"x":40,"y":197,"w":200,"h":16,"c":"new","label":"Restaurants"},{"x":318,"y":196,"w":66,"h":42,"c":"new","label":"Marina"}]}],
  s: [
    ["i","The maps compare a coastal village in 1995 with the same village in 2025.","이 지도들은 1995년의 한 해안 마을과 2025년의 같은 마을을 비교한다.","compare ... with"],
    ["o","Overall, the village has developed from a quiet farming and fishing community into a tourist resort, with much of the farmland and forest giving way to leisure facilities.","전반적으로 이 마을은 조용한 농어촌 공동체에서 관광 휴양지로 발전했으며, 농지와 숲의 상당 부분이 여가 시설로 바뀌었다.","has developed from ... into|giving way to"],
    ["b1","In 1995, the village consisted of a small cluster of houses surrounded by farmland to the west and a forest to the north.","1995년에 이 마을은 서쪽의 농지와 북쪽의 숲으로 둘러싸인 작은 주택 단지로 이루어져 있었다.","consisted of|a small cluster of|surrounded by"],
    ["b1","A narrow road linked the village to the forest, and there was a fishing harbour on the coast to the south-east.","좁은 도로가 마을과 숲을 이어 주었고, 남동쪽 해안에는 어항이 있었다.","linked ... to|to the south-east"],
    ["b1","A long sandy beach stretched along the entire southern edge of the village.","긴 모래 해변이 마을 남쪽 가장자리 전체를 따라 이어져 있었다.","stretched along|the entire southern edge of"],
    ["b2","By 2025, the farmland had been replaced by a hotel and a golf course, and part of the forest had been cleared to build a wider road and a car park.","2025년에는 농지가 호텔과 골프장으로 바뀌었고, 숲의 일부는 더 넓은 도로와 주차장을 짓기 위해 개간되었다.","had been replaced by|had been cleared to build"],
    ["b2","The original houses remained, but a number of holiday cottages had been built next to them.","원래 있던 주택들은 그대로 남았지만, 그 옆에 여러 채의 휴가용 별장이 지어졌다.","remained|a number of|had been built next to"],
    ["b2","Furthermore, the fishing harbour had been converted into a marina, and several restaurants lined the beach.","또한 어항은 요트 정박장(마리나)으로 바뀌었고, 여러 식당이 해변을 따라 늘어서 있었다.","Furthermore|had been converted into|lined the beach"]
  ]
},

/* ───────── MIXED CHARTS ───────── */
{
  id: "t1-mixed-01", type: "mixed", added: "2026-12-03",
  prompt: "The bar chart below shows the number of electric cars sold in a country from 2018 to 2025, and the pie chart shows the main reasons people gave for buying an electric car in 2025.",
  charts: [{"kind":"bar","title":"Electric car sales (thousands)","yLabel":"thousands","yMax":250,"x":["2018","2019","2020","2021","2022","2023","2024","2025"],"series":[{"name":"Sales","data":[20,28,35,60,95,140,175,230]}]},{"kind":"pie","title":"Main reason for buying (2025)","labels":["Lower running costs","Environmental concerns","Government incentives","Performance","Other"],"data":[38,27,20,10,5]}],
  s: [
    ["i","The bar chart illustrates annual sales of electric cars in a country between 2018 and 2025, while the pie chart shows the main reasons buyers gave for choosing an electric car in 2025.","막대 그래프는 2018년부터 2025년까지 한 나라의 연간 전기차 판매량을 보여 주고, 원 그래프는 2025년에 구매자들이 전기차를 고른 주된 이유를 보여 준다.","annual sales of|while|the main reasons ... gave for"],
    ["o","Overall, electric car sales increased more than tenfold over the period, and financial factors were the most commonly cited motivation for purchasing one.","전반적으로 전기차 판매량은 이 기간에 열 배 넘게 늘었고, 경제적 요인이 구매 동기로 가장 많이 꼽혔다.","increased more than tenfold|the most commonly cited motivation"],
    ["b1","In 2018, only 20,000 electric cars were sold, and sales grew relatively slowly over the next two years to reach 35,000 in 2020.","2018년에는 전기차가 2만 대밖에 팔리지 않았고, 이후 2년 동안 비교적 천천히 늘어 2020년에 3만 5천 대에 이르렀다.","grew relatively slowly|over the next two years|to reach"],
    ["b1","From 2021 onwards, however, sales accelerated sharply, rising to 140,000 in 2023 and peaking at 230,000 in 2025.","그러나 2021년부터 판매량이 급격히 가속화되어 2023년에는 14만 대로 늘었고 2025년에는 23만 대로 정점을 찍었다.","From 2021 onwards|accelerated sharply|peaking at"],
    ["b1","This means that more than six times as many electric cars were sold in 2025 as in 2020.","즉 2025년에는 2020년보다 여섯 배가 넘는 전기차가 팔렸다.","This means that|more than six times as many ... as"],
    ["b2","Turning to the pie chart, lower running costs were the most popular reason for buying an electric vehicle, cited by 38% of buyers.","원 그래프를 보면, 낮은 유지비가 전기차를 사는 가장 흔한 이유로 구매자의 38%가 이를 꼽았다.","Turning to the pie chart|cited by"],
    ["b2","Environmental concerns came second at 27%, followed by government incentives at 20%.","환경에 대한 우려가 27%로 2위였고, 정부 보조금이 20%로 그 뒤를 이었다.","came second at|followed by"],
    ["b2","Only one in ten buyers chose an electric car mainly for its performance, while 5% gave other reasons.","구매자 열 명 중 한 명만이 주로 성능 때문에 전기차를 골랐고, 5%는 다른 이유를 들었다.","Only one in ten|mainly for|gave other reasons"]
  ]
},
{
  id: "t1-mixed-02", type: "mixed", added: "2026-12-03",
  prompt: "The line graph below shows the average daily screen time of children aged 8 to 12 in a country from 2014 to 2024, and the table shows how this time was spent in 2024.",
  charts: [{"kind":"line","title":"Average daily screen time, children aged 8–12 (hours)","yLabel":"hours per day","yMax":6,"x":["2014","2016","2018","2020","2022","2024"],"series":[{"name":"Screen time","data":[2.5,3,3.6,5.4,4.8,4.6]}]},{"kind":"table","title":"How screen time was spent (2024)","head":["Activity","% of screen time"],"rows":[["Watching videos","40%"],["Gaming","28%"],["Social media","15%"],["Homework / education","12%"],["Other","5%"]]}],
  s: [
    ["i","The line graph shows changes in the average amount of time that children aged 8 to 12 in a country spent on screens each day between 2014 and 2024, and the table breaks down how this time was used in 2024.","선 그래프는 2014년부터 2024년까지 한 나라의 8~12세 어린이가 하루에 화면을 보며 보낸 평균 시간의 변화를 보여 주고, 표는 2024년에 이 시간을 어떻게 썼는지 나누어 보여 준다.","shows changes in|breaks down how"],
    ["o","Overall, children's daily screen time increased considerably over the decade, peaking in 2020, and in 2024 most of this time was spent on entertainment rather than education.","전반적으로 어린이의 하루 화면 시간은 10년 동안 상당히 늘어 2020년에 정점을 찍었고, 2024년에는 이 시간 대부분이 교육보다는 오락에 쓰였다.","increased considerably|peaking in|rather than"],
    ["b1","In 2014, children spent an average of 2.5 hours a day in front of screens.","2014년에 어린이들은 하루 평균 2.5시간을 화면 앞에서 보냈다.","spent an average of|in front of screens"],
    ["b1","This figure rose steadily to 3.6 hours in 2018 before jumping to a peak of 5.4 hours in 2020.","이 수치는 2018년에 3.6시간으로 꾸준히 오른 뒤, 2020년에는 5.4시간으로 뛰어올라 정점을 찍었다.","rose steadily to|before jumping to a peak of"],
    ["b1","It then fell slightly to 4.6 hours by 2024, which was still almost double the 2014 level.","그 후 2024년에는 4.6시간으로 약간 떨어졌지만, 이는 여전히 2014년 수준의 거의 두 배였다.","fell slightly to|almost double the ... level"],
    ["b2","According to the table, watching videos accounted for the largest share of screen time in 2024, at 40%, followed by gaming at 28%.","표에 따르면 2024년에는 영상 시청이 40%로 화면 시간에서 가장 큰 비중을 차지했고, 게임이 28%로 그 뒤를 이었다.","According to the table|accounted for the largest share of|followed by"],
    ["b2","Social media made up 15% of the total, whereas only 12% of screen time was devoted to homework and other educational activities.","소셜 미디어는 전체의 15%를 차지한 반면, 숙제와 기타 교육 활동에 쓰인 화면 시간은 12%에 불과했다.","made up|whereas|was devoted to"],
    ["b2","The remaining 5% was spent on other activities.","나머지 5%는 기타 활동에 쓰였다.","The remaining"]
  ]
},

/* ───────── LINE GRAPH (추가) ───────── */
{
  id: "t1-line-03", type: "line", added: "2026-12-03",
  prompt: "The graph below shows the number of passengers (in millions) who used three airports in a country between 2005 and 2025.",
  charts: [{"kind":"line","title":"Passengers using three airports (millions)","yLabel":"millions of passengers","yMax":40,"x":["2005","2010","2015","2020","2025"],"series":[{"name":"Airport A","data":[22,26,31,14,34]},{"name":"Airport B","data":[8,12,18,9,24]},{"name":"Airport C","data":[15,14,12,5,8]}]}],
  s: [
    ["i","The line graph shows how many passengers, in millions, passed through three airports in a country between 2005 and 2025.","이 선 그래프는 2005년부터 2025년까지 한 나라의 세 공항을 이용한 승객 수를 백만 명 단위로 보여 준다.","passed through|between ... and"],
    ["o","Overall, Airports A and B handled more passengers at the end of the period than at the start, whereas Airport C saw a decline, and all three experienced a sharp fall in 2020.","전반적으로 A 공항과 B 공항은 기간 초보다 기간 말에 더 많은 승객을 처리한 반면 C 공항은 감소세를 보였으며, 세 공항 모두 2020년에 급격한 하락을 겪었다.","handled more passengers|whereas|experienced a sharp fall"],
    ["o","Airport A was the busiest throughout.","A 공항은 기간 내내 가장 붐볐다.","the busiest|throughout"],
    ["b1","In 2005, Airport A served 22 million passengers, compared with 15 million at Airport C and just 8 million at Airport B.","2005년에 A 공항은 2,200만 명의 승객을 맞았는데, C 공항은 1,500만 명, B 공항은 800만 명에 불과했다.","served|compared with|just"],
    ["b1","Over the next decade, the figure for Airport A climbed steadily to 31 million, while Airport B more than doubled its passenger numbers to 18 million.","이후 10년 동안 A 공항의 수치는 3,100만 명으로 꾸준히 올랐고, B 공항은 승객 수를 두 배 넘게 늘려 1,800만 명이 되었다.","climbed steadily to|more than doubled"],
    ["b1","Airport C, by contrast, experienced a gradual decline to 12 million in 2015, which meant that it was overtaken by Airport B.","반면 C 공항은 2015년에 1,200만 명으로 점차 감소했고, 그 결과 B 공항에 추월당했다.","experienced a gradual decline to|was overtaken by"],
    ["b2","In 2020, passenger numbers dropped sharply at all three airports, with Airport A's total more than halving to 14 million.","2020년에는 세 공항 모두 승객 수가 급감했는데, A 공항의 총수는 절반 넘게 줄어 1,400만 명이 되었다.","dropped sharply|more than halving to"],
    ["b2","By 2025, however, Airports A and B had recovered strongly, reaching record highs of 34 million and 24 million.","그러나 2025년에는 A 공항과 B 공항이 강하게 회복하여 각각 3,400만 명과 2,400만 명으로 최고치를 기록했다.","had recovered strongly|reaching record highs of"],
    ["b2","Airport C, on the other hand, recovered only partially, to 8 million, roughly half of its 2005 figure.","반면 C 공항은 일부만 회복하여 800만 명이 되었는데, 이는 2005년 수치의 약 절반이었다.","recovered only partially|roughly half of"]
  ]
},

/* ───────── TABLE (추가) ───────── */
{
  id: "t1-table-03", type: "table", added: "2026-12-03",
  prompt: "The table below shows the percentage of workers in four age groups who used different methods of transport to travel to work in a city in 2025.",
  charts: [{"kind":"table","title":"How workers travelled to work, by age group (%), 2025","head":["Age group","Car","Public transport","Cycling","Walking"],"rows":[["18–29","25","45","18","12"],["30–44","48","32","12","8"],["45–59","58","28","6","8"],["60+","52","30","3","15"]]}],
  s: [
    ["i","The table compares the proportion of workers in four age groups who used four modes of transport to commute in a city in 2025.","이 표는 2025년 한 도시에서 네 연령대의 근로자들이 출퇴근에 네 가지 교통수단을 각각 얼마나 이용했는지 그 비율을 비교한다.","compares the proportion of|modes of transport|commute"],
    ["o","Overall, driving was the most common way of getting to work for every age group except the youngest, who relied most heavily on public transport.","전반적으로 가장 젊은 연령대를 제외한 모든 연령대에서 운전이 가장 흔한 출근 방법이었으며, 가장 젊은 연령대는 대중교통에 가장 크게 의존했다.","the most common way of|except|relied most heavily on"],
    ["o","It is also clear that cycling became less popular with age.","또한 나이가 많을수록 자전거 이용이 줄었다는 점도 분명하다.","It is also clear that|with age"],
    ["b1","Among workers aged 18 to 29, public transport was by far the most popular option (45%), while only a quarter travelled by car.","18~29세 근로자 사이에서는 대중교통이 단연 가장 인기 있는 선택(45%)이었고, 4분의 1만이 자동차로 출근했다.","by far the most popular option|only a quarter of"],
    ["b1","This group also had the highest proportion of cyclists (18%), and a further 12% walked.","이 집단은 자전거 이용자 비율도 가장 높았고(18%), 12%는 걸어서 출근했다.","the highest proportion of|a further"],
    ["b1","For those aged 30 to 44, the car became the main mode of transport (48%), with public transport in second place at 32%.","30~44세에서는 자동차가 주된 교통수단(48%)이 되었고, 대중교통이 32%로 2위였다.","the main mode of transport|in second place at"],
    ["b2","Car use peaked among 45- to 59-year-olds, more than half of whom (58%) drove to work, while 28% took public transport.","자동차 이용은 45~59세에서 가장 높았는데, 이들 중 절반 이상(58%)이 차로 출근했고 28%는 대중교통을 이용했다.","peaked among|more than half of whom"],
    ["b2","In the oldest group, the figure for driving was slightly lower, at 52%, and 30% used public transport.","가장 나이 든 집단에서는 운전 비율이 52%로 약간 낮았고, 30%가 대중교통을 이용했다.","the figure for|slightly lower"],
    ["b2","Interestingly, workers aged 60 and over were the most likely to walk (15%) but the least likely to cycle (3%).","흥미롭게도 60세 이상 근로자는 걸어서 출근할 가능성이 가장 높았지만(15%) 자전거를 탈 가능성은 가장 낮았다(3%).","the most likely to|the least likely to"]
  ]
},

/* ───────── PROCESS (추가) ───────── */
{
  id: "t1-process-03", type: "process", added: "2026-12-15",
  prompt: "The diagram below shows how rainwater is collected and treated for use in a house.",
  charts: [{"kind":"process","title":"Collecting and treating rainwater for household use","cycle":false,"steps":[{"t":"Collection","d":"Rain flows from the roof into gutters"},{"t":"Filtering","d":"Mesh filter removes leaves and dirt"},{"t":"Storage","d":"Water stored in an underground tank"},{"t":"Pumping","d":"Electric pump moves water to the house"},{"t":"Treatment","d":"Fine filter removes small particles; UV light kills bacteria"},{"t":"Use","d":"Used for toilets, washing machines and gardens"}]}],
  s: [
    ["i","The diagram illustrates how rainwater is collected from the roof of a house and treated so that it can be used in the home.","이 도표는 빗물이 집 지붕에서 모아져 가정에서 쓸 수 있도록 처리되는 과정을 보여 준다.","is collected from|so that it can be used"],
    ["o","Overall, the process consists of six stages, beginning with the collection of rain on the roof and ending with the use of the treated water for various household purposes.","전반적으로 이 과정은 6단계로 이루어지며, 지붕에서 빗물을 모으는 것으로 시작해 처리된 물을 여러 가정용 목적으로 쓰는 것으로 끝난다.","consists of six stages|beginning with ... and ending with"],
    ["o","The water is cleaned twice, once before it is stored and once before it is used.","물은 저장되기 전에 한 번, 사용되기 전에 한 번, 이렇게 두 번 정화된다.","is cleaned twice|once before"],
    ["b1","First, rain falls onto the roof of the house and runs into the gutters.","먼저 비가 집 지붕에 떨어져 빗물받이로 흘러 들어간다.","falls onto|runs into the gutters"],
    ["b1","From there, it passes through a mesh filter, which removes leaves and dirt.","그곳에서 빗물은 망 필터를 통과하며, 이 필터가 나뭇잎과 먼지를 걸러 낸다.","From there|passes through|which removes"],
    ["b1","The filtered water is then stored in a large tank that is located underground.","걸러진 물은 그다음 지하에 있는 큰 탱크에 저장된다.","is then stored in|is located underground"],
    ["b2","When the water is needed, an electric pump is used to move it from the tank to the house.","물이 필요할 때는 전기 펌프를 이용해 탱크에서 집으로 물을 옮긴다.","When the water is needed|is used to move"],
    ["b2","Before it can be used, the water undergoes a second treatment stage, in which a fine filter removes small particles and ultraviolet light kills any bacteria.","사용되기 전에 물은 두 번째 처리 단계를 거치는데, 이 단계에서 미세 필터가 작은 입자를 제거하고 자외선이 세균을 죽인다.","undergoes a second treatment stage|in which"],
    ["b2","Finally, the clean water is supplied for household purposes, such as flushing toilets, running washing machines and watering the garden.","마지막으로 깨끗해진 물은 변기 물 내리기, 세탁기 돌리기, 정원에 물 주기 같은 가정용 목적으로 공급된다.","is supplied for|household purposes|such as"]
  ]
},

/* ───────── MAP (추가) ───────── */
{
  id: "t1-map-03", type: "map", added: "2026-12-15",
  prompt: "The maps below show a university campus in 2005 and today.",
  charts: [{"kind":"map","title":"2005","items":[{"x":0,"y":250,"w":400,"h":30,"c":"road","label":"Main Road"},{"x":20,"y":108,"w":365,"h":16,"c":"road","label":"Campus Road","lx":100,"ly":120},{"x":190,"y":124,"w":20,"h":126,"c":"road","label":""},{"x":30,"y":25,"w":140,"h":70,"c":"bld","label":"Lecture Halls"},{"x":195,"y":25,"w":70,"h":70,"c":"bld","label":"Library"},{"x":305,"y":40,"w":70,"h":55,"c":"water","label":"Lake"},{"x":30,"y":140,"w":145,"h":80,"c":"park","label":"Sports Field"},{"x":225,"y":140,"w":155,"h":80,"c":"car","label":"Car Park"}]},{"kind":"map","title":"Today","items":[{"x":0,"y":250,"w":400,"h":30,"c":"road","label":"Main Road"},{"x":20,"y":108,"w":365,"h":16,"c":"ped","label":"Pedestrian Walkway","lx":100,"ly":120},{"x":190,"y":124,"w":20,"h":126,"c":"road","label":""},{"x":30,"y":25,"w":140,"h":70,"c":"bld","label":"Lecture Halls"},{"x":195,"y":25,"w":70,"h":70,"c":"bld","label":"Library"},{"x":267,"y":25,"w":28,"h":70,"c":"new","label":"Extension"},{"x":305,"y":40,"w":70,"h":55,"c":"water","label":"Lake"},{"x":30,"y":140,"w":80,"h":80,"c":"park","label":"Sports Field"},{"x":115,"y":140,"w":60,"h":80,"c":"new","label":"Sports Centre"},{"x":225,"y":140,"w":155,"h":80,"c":"new","label":"Student Housing"},{"x":215,"y":226,"w":50,"h":20,"c":"new","label":"Bus Stop"}]}],
  s: [
    ["i","The maps illustrate the changes that have taken place on a university campus since 2005.","이 지도들은 2005년 이후 한 대학 캠퍼스에서 일어난 변화를 보여 준다.","the changes that have taken place|since"],
    ["o","Overall, the campus has been developed with new housing and sports facilities, while space for cars has been reduced in favour of pedestrians and public transport.","전반적으로 캠퍼스에는 새 주거 시설과 스포츠 시설이 들어섰고, 자동차를 위한 공간은 줄어든 대신 보행자와 대중교통을 위한 공간이 늘었다.","has been developed with|in favour of"],
    ["b1","In 2005, an entrance road led north from Main Road, on the southern edge of the campus, to an east–west road across the middle of the site.","2005년에는 캠퍼스 남쪽 가장자리의 Main Road에서 진입로가 북쪽으로 뻗어, 부지 한가운데를 동서로 가로지르는 도로와 이어졌다.","led north from|on the southern edge of|across the middle of"],
    ["b1","To the north of this road stood the lecture halls in the west, the library to the east of them and a lake in the north-east corner.","이 도로의 북쪽에는 서쪽에 강의동이, 그 동쪽에 도서관이, 북동쪽 모퉁이에 호수가 있었다.","To the north of this road stood|in the north-east corner"],
    ["b1","The southern half of the campus was occupied by a sports field on the western side and a large car park on the eastern side.","캠퍼스의 남쪽 절반은 서쪽의 운동장과 동쪽의 넓은 주차장이 차지하고 있었다.","was occupied by|on the western side"],
    ["b2","Today, the lecture halls and the lake remain unchanged, but the library has been extended to the east.","현재 강의동과 호수는 그대로 남아 있지만, 도서관은 동쪽으로 증축되었다.","remain unchanged|has been extended to the east"],
    ["b2","The east–west road has been converted into a pedestrian walkway, and the car park has been replaced by student housing.","동서 방향 도로는 보행자 통로로 바뀌었고, 주차장 자리에는 학생 기숙사가 들어섰다.","has been converted into|has been replaced by"],
    ["b2","In addition, the sports field has been reduced in size to make way for a new sports centre, and a bus stop has been added on Main Road next to the entrance.","또한 운동장은 새 스포츠 센터가 들어설 수 있도록 규모가 줄었고, 입구 옆 Main Road에는 버스 정류장이 새로 생겼다.","has been reduced in size|to make way for|next to the entrance"]
  ]
},

/* ───────── LINE GRAPH (추가 2026-12-30) ───────── */
{
  id: "t1-line-04", type: "line", added: "2026-12-30",
  prompt: "The graph below shows the amount of water used by three sectors in a country between 1980 and 2020.",
  charts: [{"kind":"line","title":"Water use by sector (billion cubic metres)","yLabel":"billion m³","yMax":100,"x":["1980","1990","2000","2010","2020"],"series":[{"name":"Agriculture","data":[60,72,80,74,66]},{"name":"Industry","data":[30,36,34,28,22]},{"name":"Households","data":[10,16,22,28,32]}]}],
  s: [
    ["i","The line graph illustrates how much water was used by agriculture, industry and households in a country between 1980 and 2020.","이 선 그래프는 1980년부터 2020년까지 한 나라에서 농업, 산업, 가정이 물을 얼마나 사용했는지 보여 준다.","illustrates how much|was used by"],
    ["o","Overall, agriculture consumed by far the most water throughout the period, although its usage eventually declined, as did that of industry.","전반적으로 농업이 전 기간에 걸쳐 단연 가장 많은 물을 소비했지만, 농업용수 사용량은 결국 감소했고 산업용수도 마찬가지였다.","by far the most|throughout the period|as did that of"],
    ["o","By contrast, household water use rose continuously and had overtaken industrial use by the end of the period.","반면 가정의 물 사용량은 계속 늘어 기간 말에는 산업용수를 넘어섰다.","By contrast|rose continuously|had overtaken"],
    ["b1","In 1980, agriculture used 60 billion cubic metres of water, twice as much as industry and six times as much as households.","1980년에 농업은 600억 세제곱미터의 물을 사용했는데, 이는 산업의 두 배, 가정의 여섯 배였다.","twice as much as|six times as much as"],
    ["b1","Agricultural use then climbed steadily to a peak of 80 billion cubic metres in 2000.","이후 농업용수 사용량은 꾸준히 올라 2000년에 800억 세제곱미터로 정점에 이르렀다.","climbed steadily to|a peak of"],
    ["b1","After that, the figure fell gradually to 66 billion cubic metres in 2020, which was still higher than the 1980 level.","그 후 이 수치는 점차 떨어져 2020년에 660억 세제곱미터가 되었지만, 여전히 1980년 수준보다는 높았다.","fell gradually to|still higher than"],
    ["b2","Industrial water use followed a similar pattern, rising from 30 to 36 billion cubic metres in the first decade before dropping to 22 billion by 2020.","산업용수 사용량도 비슷한 양상을 보여, 첫 10년 동안 300억에서 360억 세제곱미터로 늘었다가 2020년에는 220억으로 떨어졌다.","followed a similar pattern|before dropping to"],
    ["b2","Household consumption, on the other hand, more than tripled over the four decades, from 10 to 32 billion cubic metres.","반면 가정의 소비량은 40년 동안 100억에서 320억 세제곱미터로 세 배 넘게 늘었다.","on the other hand|more than tripled"],
    ["b2","The two figures were identical in 2010, at 28 billion cubic metres, after which households used more water than industry.","두 수치는 2010년에 280억 세제곱미터로 같았고, 그 이후로는 가정이 산업보다 더 많은 물을 사용했다.","were identical|after which"]
  ]
},

{
  id: "t1-line-05", type: "line", added: "2026-12-30",
  prompt: "The graph below shows the percentage of adults in a country who read books in three different formats from 2010 to 2025.",
  charts: [{"kind":"line","title":"Adults who read at least one book a year, by format (%)","yLabel":"% of adults","yMax":80,"x":["2010","2013","2016","2019","2022","2025"],"series":[{"name":"Printed books","data":[72,68,64,62,56,52]},{"name":"E-books","data":[8,20,28,25,27,30]},{"name":"Audiobooks","data":[6,8,11,18,26,34]}]}],
  s: [
    ["i","The line graph compares the proportion of adults in a country who read printed books, e-books and audiobooks between 2010 and 2025.","이 선 그래프는 2010년부터 2025년까지 한 나라에서 종이책, 전자책, 오디오북을 읽은 성인의 비율을 비교한다.","compares the proportion of|between 2010 and 2025"],
    ["o","Overall, printed books remained the most popular format throughout the period, despite a steady fall in their readership.","전반적으로 종이책은 독자가 꾸준히 줄었는데도 전 기간에 걸쳐 가장 인기 있는 형식으로 남았다.","remained the most popular|despite a steady fall in"],
    ["o","Both digital formats gained ground, with audiobooks showing the greatest increase.","두 디지털 형식은 모두 입지를 넓혔으며, 그중 오디오북이 가장 큰 증가세를 보였다.","gained ground|showing the greatest increase"],
    ["b1","In 2010, almost three quarters of adults (72%) read printed books, whereas fewer than one in ten used either of the other two formats.","2010년에는 성인의 거의 4분의 3(72%)이 종이책을 읽은 반면, 나머지 두 형식은 각각 이용자가 열 명 중 한 명도 되지 않았다.","almost three quarters of|fewer than one in ten"],
    ["b1","The figure for printed books then declined in every period shown, falling to 62% in 2019 and 52% in 2025.","이후 종이책의 수치는 제시된 모든 기간에 줄어 2019년에는 62%, 2025년에는 52%로 떨어졌다.","declined in every period shown|falling to"],
    ["b2","The proportion of people reading e-books grew rapidly from 8% to 28% between 2010 and 2016.","전자책을 읽는 사람의 비율은 2010년에서 2016년 사이에 8%에서 28%로 빠르게 늘었다.","The proportion of|grew rapidly from"],
    ["b2","However, it dipped to 25% in 2019 and recovered only slightly to reach 30% at the end of the period.","그러나 2019년에 25%로 잠시 떨어졌고, 이후 조금만 회복해 기간 말에 30%에 이르렀다.","dipped to|recovered only slightly"],
    ["b2","Audiobooks, by comparison, were slow to become popular, with only 11% of adults listening to them in 2016.","이에 비해 오디오북은 인기를 얻는 속도가 느려, 2016년에 오디오북을 듣는 성인은 11%에 불과했다.","by comparison|were slow to become"],
    ["b2","Their use then more than tripled to 34% by 2025, which meant that they had moved ahead of e-books.","이후 이용률이 세 배 넘게 늘어 2025년에 34%가 되었고, 그 결과 오디오북은 전자책을 앞질렀다.","more than tripled to|had moved ahead of"]
  ]
},

/* ───────── BAR CHART (추가 2026-12-30) ───────── */
{
  id: "t1-bar-03", type: "bar", added: "2026-12-30",
  prompt: "The chart below shows the average number of hours per week that men and women in a country spent on five household tasks in 2025.",
  charts: [{"kind":"bar","title":"Time spent on household tasks, 2025 (hours per week)","yLabel":"hours per week","yMax":10,"x":["Childcare","Cooking","Cleaning","Laundry","Repairs & garden"],"series":[{"name":"Women","data":[9,6,5,3,1.5]},{"name":"Men","data":[6,3,2.5,1,4]}]}],
  s: [
    ["i","The bar chart compares the average amount of time that men and women in a country devoted to five types of housework each week in 2025.","이 막대 그래프는 2025년에 한 나라의 남성과 여성이 다섯 가지 집안일에 매주 평균 얼마의 시간을 들였는지 비교한다.","compares the average amount of time|devoted to"],
    ["o","Overall, women spent considerably more time than men on every task except repairs and gardening.","전반적으로 여성은 수리와 정원 일을 제외한 모든 일에 남성보다 훨씬 더 많은 시간을 썼다.","considerably more time than|except"],
    ["o","It is also noticeable that childcare was the most time-consuming activity for both sexes.","또한 두 성별 모두에게 육아가 시간이 가장 많이 드는 활동이었다는 점도 눈에 띈다.","It is also noticeable that|the most time-consuming activity"],
    ["b1","Women looked after children for an average of nine hours a week, compared with six hours for men.","여성은 일주일에 평균 9시간 아이를 돌본 반면, 남성은 6시간이었다.","for an average of|compared with"],
    ["b1","The gap was proportionally wider for cooking and cleaning, on which women spent six and five hours respectively, exactly double the figures for men.","요리와 청소에서는 비율상 격차가 더 컸는데, 여성은 각각 6시간과 5시간을 써서 남성 수치의 정확히 두 배였다.","proportionally wider|respectively|exactly double"],
    ["b1","The most striking difference, however, was in laundry, which took up three hours of women's time but only one hour of men's.","그러나 가장 두드러진 차이는 빨래에서 나타났는데, 여성은 여기에 3시간을 썼지만 남성은 1시간만 썼다.","The most striking difference|took up"],
    ["b2","Repairs and gardening were the only tasks for which the pattern was reversed.","수리와 정원 일은 이 양상이 뒤바뀐 유일한 일이었다.","the only tasks for which|was reversed"],
    ["b2","Men spent four hours a week on these jobs, while women spent just an hour and a half.","남성은 이런 일에 일주일에 4시간을 쓴 반면, 여성은 1시간 반만 썼다.","while|just an hour and a half"],
    ["b2","When all five categories are combined, women did 24.5 hours of housework per week, eight hours more than men.","다섯 항목을 모두 합하면 여성은 일주일에 24.5시간 집안일을 했으며, 이는 남성보다 8시간 많은 것이었다.","When all five categories are combined|eight hours more than"]
  ]
},

{
  id: "t1-bar-04", type: "bar", added: "2026-12-30",
  prompt: "The bar chart below shows the percentage of employees in five industries who worked from home at least one day a week in 2019, 2022 and 2025.",
  charts: [{"kind":"bar","title":"Employees working from home at least one day a week (%)","yLabel":"% of employees","yMax":100,"x":["IT","Finance","Education","Healthcare","Retail"],"series":[{"name":"2019","data":[25,12,8,5,4]},{"name":"2022","data":[80,65,35,15,10]},{"name":"2025","data":[72,58,20,12,9]}]}],
  s: [
    ["i","The bar chart shows what proportion of employees in five different industries worked from home for at least one day a week in three separate years.","이 막대 그래프는 세 개의 다른 연도에 다섯 업종의 직원 중 어느 정도가 일주일에 하루 이상 재택근무를 했는지 보여 준다.","what proportion of|at least one day a week"],
    ["o","Overall, home working increased sharply in all five sectors between 2019 and 2022, before becoming slightly less common in 2025.","전반적으로 재택근무는 2019년에서 2022년 사이 다섯 업종 모두에서 급격히 늘었다가, 2025년에는 조금 덜 흔해졌다.","increased sharply|before becoming"],
    ["o","IT and finance had the highest figures in every year, while retail had the lowest.","IT와 금융은 매해 가장 높은 수치를 기록한 반면, 소매업은 가장 낮은 수치를 기록했다.","had the highest figures|while"],
    ["b1","In 2019, a quarter of IT staff worked from home, which was roughly twice the proportion in finance (12%).","2019년에는 IT 직원의 4분의 1이 재택근무를 했는데, 이는 금융업 비율(12%)의 약 두 배였다.","a quarter of|roughly twice the proportion"],
    ["b1","Three years later, these figures had soared to 80% and 65% respectively.","3년 뒤 이 수치는 각각 80%와 65%로 치솟았다.","had soared to|respectively"],
    ["b1","Although both fell by 2025, more than half of the employees in each sector still worked remotely for part of the week.","2025년에는 둘 다 떨어졌지만, 각 업종 직원의 절반 이상은 여전히 일주일 중 일부를 원격으로 일했다.","Although|more than half of|worked remotely"],
    ["b2","In education, the proportion rose from 8% to 35% in 2022, but it then experienced the largest drop of any industry, to 20%.","교육 분야에서는 비율이 8%에서 2022년 35%로 올랐지만, 이후 모든 업종 가운데 가장 크게 떨어져 20%가 되었다.","experienced the largest drop of any"],
    ["b2","Working from home was far less common in healthcare and retail, where the figures never exceeded 15% and 10% respectively.","의료와 소매업에서는 재택근무가 훨씬 덜 흔했으며, 수치가 각각 15%와 10%를 넘은 적이 없었다.","far less common|never exceeded"],
    ["b2","Even so, by 2025 both sectors had more than double the share of home workers recorded in 2019.","그렇더라도 2025년에 두 업종의 재택근무자 비율은 2019년에 기록된 비율의 두 배가 넘었다.","Even so|more than double the share of"]
  ]
},

/* ───────── PIE CHART (추가 2026-12-30) ───────── */
{
  id: "t1-pie-03", type: "pie", added: "2026-12-30",
  prompt: "The pie charts below show the main reasons people gave for moving to and moving away from a city in 2025.",
  charts: [{"kind":"pie","title":"Reasons for moving to the city","labels":["Work","Study","Housing costs","Family","Other"],"data":[42,28,4,18,8]},{"kind":"pie","title":"Reasons for leaving the city","labels":["Work","Study","Housing costs","Family","Other"],"data":[20,6,38,24,12]}],
  s: [
    ["i","The two pie charts compare the main reasons why people moved to a particular city and why others left it in 2025.","이 두 원 그래프는 2025년에 사람들이 한 도시로 이사한 주된 이유와 다른 사람들이 그 도시를 떠난 주된 이유를 비교한다.","compare the main reasons why|a particular city"],
    ["o","Overall, people were attracted to the city mainly by employment and education, whereas the cost of housing was the most common reason for leaving.","전반적으로 사람들은 주로 일자리와 교육 때문에 그 도시에 끌린 반면, 떠나는 가장 흔한 이유는 주거비였다.","were attracted to|whereas|the most common reason for"],
    ["b1","Work was the leading motive among new arrivals, accounting for 42% of the total.","새로 온 사람들 사이에서는 일이 가장 큰 동기로, 전체의 42%를 차지했다.","the leading motive among|accounting for"],
    ["b1","Study came second at 28%, which means that these two factors together explained 70% of all moves to the city.","학업이 28%로 2위였고, 이는 이 두 요인이 합쳐서 그 도시로 온 전체 이사의 70%를 설명한다는 뜻이다.","came second at|these two factors together"],
    ["b1","A further 18% of newcomers relocated for family reasons, but only 4% did so because of housing costs.","새로 온 사람 중 18%는 가족 문제로 옮겨 왔지만, 주거비 때문에 온 사람은 4%에 불과했다.","A further|relocated for|did so because of"],
    ["b2","The picture was very different for those who moved away.","떠난 사람들의 경우에는 상황이 매우 달랐다.","The picture was very different for"],
    ["b2","Housing costs were cited by 38% of this group, a figure more than nine times higher than that for new residents.","이 집단의 38%가 주거비를 이유로 꼽았는데, 이는 새 주민의 수치보다 아홉 배 이상 높은 것이었다.","were cited by|more than nine times higher than"],
    ["b2","Family was the second most important factor, at just under a quarter (24%), while one in five people left for work.","가족은 4분의 1에 조금 못 미치는 비율(24%)로 두 번째로 중요한 요인이었고, 다섯 명 중 한 명은 일 때문에 떠났다.","the second most important factor|just under a quarter|one in five"],
    ["b2","Study, by contrast, played only a minor role, as it was mentioned by just 6% of leavers.","반면 학업은 작은 역할만 했는데, 떠난 사람 중 6%만이 이를 언급했다.","played only a minor role|was mentioned by"]
  ]
},

{
  id: "t1-pie-04", type: "pie", added: "2026-12-30",
  prompt: "The pie charts below show how land was used in a region in 1975 and 2025.",
  charts: [{"kind":"pie","title":"1975","labels":["Farmland","Forest","Urban areas","Water","Other"],"data":[52,30,10,5,3]},{"kind":"pie","title":"2025","labels":["Farmland","Forest","Urban areas","Water","Other"],"data":[38,24,26,5,7]}],
  s: [
    ["i","The pie charts illustrate how the land in a region was divided between different uses in 1975 and 2025.","이 원 그래프들은 1975년과 2025년에 한 지역의 토지가 여러 용도로 어떻게 나뉘어 있었는지 보여 준다.","was divided between"],
    ["o","Overall, farmland took up the largest share of the region in both years, but its dominance weakened considerably.","전반적으로 두 해 모두 농지가 이 지역에서 가장 큰 비중을 차지했지만, 그 우세는 상당히 약해졌다.","took up the largest share of|its dominance weakened"],
    ["o","The most significant change was the expansion of urban areas, while the proportion of forest declined.","가장 중요한 변화는 도시 지역의 확장이었고, 숲의 비율은 줄었다.","The most significant change was|the expansion of"],
    ["b1","In 1975, just over half of the land (52%) was used for farming, and a further 30% was covered by forest.","1975년에는 토지의 절반이 조금 넘는 면적(52%)이 농업에 쓰였고, 30%는 숲으로 덮여 있었다.","just over half of|was covered by"],
    ["b1","Fifty years later, farmland had shrunk to 38% of the total area, a fall of 14 percentage points.","50년 뒤 농지는 전체 면적의 38%로 줄어 14%포인트 감소했다.","had shrunk to|a fall of 14 percentage points"],
    ["b1","The share of forest also decreased, although less dramatically, to 24%.","숲의 비중도 비록 덜 급격하기는 했지만 24%로 줄었다.","although less dramatically"],
    ["b2","Towns and cities, on the other hand, occupied only a tenth of the region in 1975.","반면 도시와 마을은 1975년에 이 지역의 10분의 1만을 차지했다.","on the other hand|only a tenth of"],
    ["b2","By 2025, this figure had increased more than two and a half times to 26%, which meant that urban areas covered more land than forest.","2025년에는 이 수치가 두 배 반 넘게 늘어 26%가 되었고, 그 결과 도시 지역이 숲보다 더 넓은 땅을 차지했다.","more than two and a half times|covered more land than"],
    ["b2","Land used for other purposes also rose, from 3% to 7%, whereas the proportion of water remained unchanged at 5%.","기타 용도로 쓰인 토지도 3%에서 7%로 늘었지만, 수역의 비율은 5%로 변함이 없었다.","used for other purposes|remained unchanged at"]
  ]
},

/* ───────── TABLE (추가 2026-12-30) ───────── */
{
  id: "t1-table-04", type: "table", added: "2026-12-30",
  prompt: "The table below shows the number of students taking four subjects at universities in a country, and the percentage of them who were women, in 2005 and 2025.",
  charts: [{"kind":"table","title":"University students by subject, 2005 and 2025","head":["Subject","Students 2005 (thousands)","Students 2025 (thousands)","Women 2005","Women 2025"],"rows":[["Business","85","92","48%","51%"],["Engineering","48","74","14%","26%"],["Languages","40","25","70%","72%"],["Medicine","22","36","46%","58%"]]}],
  s: [
    ["i","The table gives information about how many students were enrolled on four university courses in a country in 2005 and 2025, and what proportion of them were female.","이 표는 2005년과 2025년에 한 나라의 네 가지 대학 전공에 학생이 몇 명 등록했는지, 그중 여성의 비율은 얼마였는지에 관한 정보를 제공한다.","gives information about|were enrolled on"],
    ["o","Overall, student numbers rose in every subject except languages, and business was the most popular choice in both years.","전반적으로 언어를 제외한 모든 전공에서 학생 수가 늘었고, 두 해 모두 경영학이 가장 인기 있는 선택이었다.","in every subject except|the most popular choice"],
    ["o","The percentage of women increased in all four fields.","여성의 비율은 네 분야 모두에서 늘었다.","in all four fields"],
    ["b1","In 2005, 85,000 students were studying business, and this number grew modestly to 92,000 in 2025.","2005년에는 8만 5천 명이 경영학을 공부했고, 이 숫자는 2025년에 9만 2천 명으로 소폭 늘었다.","grew modestly to"],
    ["b1","Engineering and medicine expanded much faster, rising by over 50% to 74,000 and 36,000 students respectively.","공학과 의학은 훨씬 더 빠르게 성장해, 50% 넘게 늘어 각각 7만 4천 명과 3만 6천 명이 되었다.","expanded much faster|rising by over 50% to"],
    ["b1","Languages, in contrast, lost 15,000 students over the same period, falling from 40,000 to 25,000.","반면 언어 전공은 같은 기간 학생이 1만 5천 명 줄어 4만 명에서 2만 5천 명으로 떨어졌다.","in contrast|over the same period"],
    ["b2","As for gender, women made up the vast majority of language students in both years, at 70% and 72%.","성별을 보면, 두 해 모두 여성이 언어 전공 학생의 대다수를 차지해 70%와 72%였다.","As for|made up the vast majority of"],
    ["b2","The proportion of women in medicine climbed from 46% to 58%, and in business they also became a narrow majority (51%).","의학에서 여성의 비율은 46%에서 58%로 올랐고, 경영학에서도 여성이 근소한 과반(51%)이 되었다.","climbed from|a narrow majority"],
    ["b2","Although the figure for engineering almost doubled, only about a quarter of its students were women in 2025.","공학의 수치는 거의 두 배가 되었지만, 2025년에 공학 전공 학생 중 여성은 약 4분의 1에 불과했다.","almost doubled|only about a quarter of"]
  ]
},

{
  id: "t1-table-05", type: "table", added: "2026-12-30",
  prompt: "The table below shows the average amount of five types of food eaten per person per year in a country in 1985, 2005 and 2025.",
  charts: [{"kind":"table","title":"Average food consumption per person (kg per year)","head":["Food","1985","2005","2025"],"rows":[["Vegetables","78","84","95"],["Sugar","40","34","24"],["Red meat","32","27","19"],["Poultry","14","24","33"],["Fish","12","15","16"]]}],
  s: [
    ["i","The table shows how much of five kinds of food the average person in a country consumed each year in 1985, 2005 and 2025.","이 표는 1985년, 2005년, 2025년에 한 나라의 평균적인 사람이 다섯 종류의 음식을 매년 얼마나 먹었는지 보여 준다.","how much of|the average person"],
    ["o","Overall, people ate more vegetables, poultry and fish over the period, but less sugar and red meat.","전반적으로 이 기간에 사람들은 채소, 가금류, 생선을 더 많이 먹고 설탕과 붉은 고기는 덜 먹게 되었다.","over the period|but less"],
    ["o","Vegetables were consumed in the largest quantities in all three years.","세 해 모두 채소가 가장 많이 소비되었다.","in the largest quantities"],
    ["b1","In 1985, each person ate an average of 78 kilograms of vegetables, and this amount rose to 95 kilograms in 2025.","1985년에는 한 사람이 평균 78킬로그램의 채소를 먹었고, 이 양은 2025년에 95킬로그램으로 늘었다.","an average of|this amount rose to"],
    ["b1","The consumption of poultry grew even more dramatically, more than doubling from 14 to 33 kilograms.","가금류 소비는 훨씬 더 급격하게 늘어 14킬로그램에서 33킬로그램으로 두 배 넘게 증가했다.","grew even more dramatically|more than doubling"],
    ["b1","Fish also became slightly more popular, although it was still the least eaten food in 2025, at only 16 kilograms per person.","생선도 조금 더 인기를 얻었지만, 2025년에도 1인당 16킬로그램에 그쳐 여전히 가장 적게 먹는 음식이었다.","slightly more popular|the least eaten food"],
    ["b2","The opposite trend can be seen in the figures for sugar, which fell from 40 kilograms in 1985 to 24 kilograms four decades later.","설탕 수치에서는 반대되는 추세를 볼 수 있는데, 1985년 40킬로그램에서 40년 뒤 24킬로그램으로 떨어졌다.","The opposite trend can be seen in|four decades later"],
    ["b2","Red meat consumption dropped by a similar proportion, from 32 to 19 kilograms.","붉은 고기 소비도 비슷한 비율로 줄어 32킬로그램에서 19킬로그램이 되었다.","dropped by a similar proportion"],
    ["b2","As a result, while red meat had been far more common than poultry in 1985, the reverse was true by 2025.","그 결과 1985년에는 붉은 고기가 가금류보다 훨씬 흔했지만, 2025년에는 그 반대가 되었다.","As a result|far more common than|the reverse was true"]
  ]
},

/* ───────── PROCESS (추가 2026-12-30) ───────── */
{
  id: "t1-process-04", type: "process", added: "2026-12-30",
  prompt: "The diagram below shows how olive oil is produced.",
  charts: [{"kind":"process","title":"How olive oil is produced","cycle":false,"steps":[{"t":"Harvesting","d":"Olives are shaken from trees into nets"},{"t":"Washing","d":"Leaves removed; olives washed in water"},{"t":"Crushing","d":"Whole olives crushed into a thick paste"},{"t":"Mixing","d":"Paste stirred slowly for 30 minutes"},{"t":"Separation","d":"Spinning machine separates oil from water and solids"},{"t":"Bottling","d":"Oil filtered, then put into dark glass bottles"}]}],
  s: [
    ["i","The diagram illustrates the process by which olives are turned into bottled olive oil.","이 도표는 올리브가 병에 담긴 올리브유로 바뀌는 과정을 보여 준다.","the process by which|are turned into"],
    ["o","Overall, there are six main stages in the process, starting with the harvesting of the olives and finishing with the bottling of the oil.","전반적으로 이 과정에는 여섯 개의 주요 단계가 있으며, 올리브 수확으로 시작해 기름을 병에 담는 것으로 끝난다.","there are six main stages|starting with ... and finishing with"],
    ["o","The production is largely mechanical, as the fruit is crushed, stirred and spun in order to extract the oil.","생산은 대체로 기계적인 방식으로 이루어지는데, 기름을 추출하기 위해 열매를 으깨고 젓고 회전시킨다.","largely mechanical|in order to extract"],
    ["b1","At the first stage, ripe olives are shaken from the trees and collected in nets.","첫 단계에서는 익은 올리브를 나무에서 흔들어 떨어뜨려 그물에 모은다.","At the first stage|are shaken from|collected in"],
    ["b1","Once the leaves have been removed, the olives are washed in water.","잎을 제거하고 나면 올리브를 물에 씻는다.","Once|have been removed"],
    ["b1","The clean fruit is then crushed whole, which produces a thick paste.","깨끗해진 열매는 그다음 통째로 으깨지며, 이때 걸쭉한 반죽이 만들어진다.","is then crushed whole|which produces"],
    ["b2","Following this, the paste is stirred slowly for half an hour before it is transferred to a spinning machine.","이어서 반죽을 30분 동안 천천히 저은 뒤 회전 기계로 옮긴다.","Following this|is stirred slowly|before it is transferred to"],
    ["b2","As the machine rotates, the oil is separated from the water and the solid parts of the olives.","기계가 회전하면서 기름이 물과 올리브의 고형 부분에서 분리된다.","As the machine rotates|is separated from"],
    ["b2","The next step is filtering, during which any tiny pieces of fruit that are left in the oil are taken out.","다음 단계는 여과로, 이때 기름에 남아 있는 아주 작은 열매 조각을 걸러 낸다.","The next step is|during which|are taken out"],
    ["b2","Finally, the finished oil is poured into dark glass bottles, after which it is ready to be sold.","마지막으로 완성된 기름을 어두운 색 유리병에 부으면 판매할 준비가 끝난다.","is poured into|after which|ready to be sold"]
  ]
},

{
  id: "t1-process-05", type: "process", added: "2026-12-30",
  prompt: "The diagram below shows the life cycle of the sea turtle.",
  charts: [{"kind":"process","title":"The life cycle of the sea turtle","cycle":true,"steps":[{"t":"Nesting","d":"Female lays about 100 eggs in a hole on a beach"},{"t":"Hatching","d":"Eggs hatch after about 60 days"},{"t":"Reaching sea","d":"Baby turtles crawl to the water at night"},{"t":"Growing","d":"Young turtles spend years in the open ocean"},{"t":"Maturing","d":"Move to coastal waters; adult at 20–30 years"},{"t":"Breeding","d":"Adults return to the area of their birth to mate"}]}],
  s: [
    ["i","The diagram illustrates the different stages in the life of a sea turtle, from egg to adult.","이 도표는 알에서 성체에 이르기까지 바다거북의 일생에 있는 여러 단계를 보여 준다.","the different stages in|from egg to adult"],
    ["o","Overall, the life cycle consists of six stages, and it takes between 20 and 30 years for a turtle to become an adult.","전반적으로 이 생활 주기는 6단계로 이루어지며, 거북이 성체가 되는 데는 20~30년이 걸린다.","consists of six stages|it takes ... for a turtle to become"],
    ["o","Although turtles spend most of their lives in the sea, the cycle both begins and ends near the beach.","거북은 일생의 대부분을 바다에서 보내지만, 이 주기는 해변 근처에서 시작되고 끝난다.","Although|spend most of their lives|both begins and ends"],
    ["b1","The cycle begins when a female turtle digs a hole on a beach and lays approximately 100 eggs in it.","이 주기는 암컷 거북이 해변에 구멍을 파고 그 안에 알을 약 100개 낳으면서 시작된다.","The cycle begins when|lays approximately"],
    ["b1","About 60 days later, the eggs hatch and the baby turtles emerge.","약 60일 뒤 알이 부화하고 새끼 거북이 나온다.","the eggs hatch|emerge"],
    ["b1","They then crawl across the sand to the water, a journey which takes place at night.","그런 다음 새끼들은 모래를 가로질러 물까지 기어가는데, 이 여정은 밤에 이루어진다.","crawl across the sand|which takes place at night"],
    ["b2","Having reached the sea, the young turtles spend a number of years growing in the open ocean.","바다에 도착한 어린 거북은 먼바다에서 몇 년 동안 자란다.","Having reached the sea|a number of years"],
    ["b2","They later move to shallower waters near the coast, where they eventually reach maturity.","이후 해안 근처의 더 얕은 바다로 옮겨 가고, 그곳에서 마침내 성체가 된다.","shallower waters near the coast|reach maturity"],
    ["b2","When they are ready to breed, the adults travel back to the area where they were born in order to mate.","번식할 준비가 되면 성체는 짝짓기를 하기 위해 자신이 태어난 지역으로 돌아간다.","ready to breed|travel back to|in order to mate"],
    ["b2","The females then come ashore to lay their own eggs, and the whole cycle is repeated.","그런 다음 암컷이 해변으로 올라와 자신의 알을 낳고, 전체 주기가 되풀이된다.","come ashore|the whole cycle is repeated"]
  ]
},

/* ───────── MAP (추가 2026-12-30) ───────── */
{
  id: "t1-map-04", type: "map", added: "2026-12-30",
  prompt: "The maps below show a riverside area of a city in 1990 and today.",
  charts: [{"kind":"map","title":"1990","items":[{"x":0,"y":0,"w":400,"h":45,"c":"water","label":"River"},{"x":30,"y":72,"w":130,"h":68,"c":"bld","label":"Factory"},{"x":185,"y":72,"w":100,"h":68,"c":"bld","label":"Warehouses"},{"x":308,"y":72,"w":78,"h":68,"c":"sand","label":"Empty Land"},{"x":0,"y":156,"w":400,"h":20,"c":"road","label":"River Road"},{"x":30,"y":195,"w":150,"h":65,"c":"bld","label":"Houses"},{"x":220,"y":195,"w":150,"h":65,"c":"car","label":"Lorry Park"}]},{"kind":"map","title":"Today","items":[{"x":0,"y":0,"w":400,"h":45,"c":"water","label":"River"},{"x":0,"y":47,"w":400,"h":15,"c":"ped","label":"Riverside Path","lx":80,"ly":58},{"x":225,"y":0,"w":20,"h":47,"c":"new","label":"Footbridge","lx":283,"ly":27},{"x":30,"y":72,"w":130,"h":68,"c":"new","label":"Apartments"},{"x":185,"y":72,"w":100,"h":68,"c":"new","label":"Arts Centre"},{"x":308,"y":72,"w":78,"h":68,"c":"park","label":"Park"},{"x":0,"y":156,"w":400,"h":20,"c":"road","label":"River Road"},{"x":30,"y":195,"w":150,"h":65,"c":"bld","label":"Houses"},{"x":220,"y":195,"w":150,"h":65,"c":"new","label":"Shopping Centre"}]}],
  s: [
    ["i","The maps show how a riverside area of a city has changed since 1990.","이 지도들은 1990년 이후 한 도시의 강변 지역이 어떻게 바뀌었는지 보여 준다.","has changed since"],
    ["o","Overall, the area has been completely transformed from an industrial zone into a place for living, shopping and leisure.","전반적으로 이 지역은 공업 지대에서 주거, 쇼핑, 여가를 위한 곳으로 완전히 탈바꿈했다.","has been completely transformed from ... into"],
    ["o","It has also become much easier for people to reach and enjoy the river on foot.","사람들이 걸어서 강에 가고 강을 즐기기도 훨씬 쉬워졌다.","much easier for people to|on foot"],
    ["b1","In 1990, the land between the river in the north and River Road was mainly industrial.","1990년에 북쪽의 강과 River Road 사이의 땅은 주로 공업용이었다.","the land between|mainly industrial"],
    ["b1","There was a large factory in the west, with some warehouses next to it and an area of empty land to the east.","서쪽에는 큰 공장이 있었고, 그 옆에는 창고들이, 동쪽에는 빈 땅이 있었다.","There was|next to it|to the east"],
    ["b1","On the southern side of the road, houses stood opposite the factory, and there was a lorry park to the east of them.","도로 남쪽에는 공장 맞은편에 주택들이 있었고, 그 동쪽에는 화물차 주차장이 있었다.","On the southern side of|stood opposite"],
    ["b2","Today, the factory has been replaced by apartments, while an arts centre now stands on the site of the former warehouses.","현재 공장은 아파트로 대체되었고, 예전 창고 자리에는 이제 아트 센터가 서 있다.","has been replaced by|on the site of the former"],
    ["b2","The empty land has been turned into a park, and the lorry park has given way to a shopping centre.","빈 땅은 공원으로 바뀌었고, 화물차 주차장은 쇼핑센터에 자리를 내주었다.","has been turned into|has given way to"],
    ["b2","In addition, a path has been built along the river, and a new footbridge allows people to cross it.","또한 강을 따라 산책로가 만들어졌고, 새 보행자 다리 덕분에 사람들이 강을 건널 수 있다.","has been built along|allows people to cross"],
    ["b2","The only features that have not changed are the houses and River Road.","바뀌지 않은 것은 주택들과 River Road뿐이다.","The only features that have not changed"]
  ]
},

{
  id: "t1-map-05", type: "map", added: "2026-12-30",
  prompt: "The maps below show a school site now and how it will look in 2030.",
  charts: [{"kind":"map","title":"Now","items":[{"x":0,"y":250,"w":400,"h":30,"c":"road","label":"School Lane"},{"x":40,"y":30,"w":150,"h":70,"c":"bld","label":"Classrooms"},{"x":205,"y":30,"w":70,"h":70,"c":"bld","label":"Library"},{"x":290,"y":42,"w":85,"h":58,"c":"park","label":"Garden"},{"x":40,"y":125,"w":150,"h":105,"c":"ped","label":"Playground"},{"x":225,"y":125,"w":150,"h":105,"c":"park","label":"Sports Field"}]},{"kind":"map","title":"2030","items":[{"x":0,"y":250,"w":400,"h":30,"c":"road","label":"School Lane"},{"x":40,"y":30,"w":150,"h":70,"c":"bld","label":"Classrooms"},{"x":205,"y":42,"w":170,"h":58,"c":"new","label":"Learning Centre"},{"x":40,"y":125,"w":150,"h":50,"c":"ped","label":"Playground"},{"x":40,"y":183,"w":150,"h":47,"c":"new","label":"Canteen"},{"x":198,"y":104,"w":20,"h":146,"c":"new","label":"Footpath"},{"x":225,"y":125,"w":150,"h":50,"c":"park","label":"Sports Field"},{"x":225,"y":183,"w":150,"h":47,"c":"new","label":"Car Park"}]}],
  s: [
    ["i","The maps illustrate the current layout of a school site and the changes that are planned by 2030.","이 지도들은 한 학교 부지의 현재 배치와 2030년까지 계획된 변화를 보여 준다.","the current layout of|are planned by"],
    ["o","Overall, the school will gain several new facilities, but this will be achieved at the expense of outdoor space.","전반적으로 학교에는 새로운 시설이 여러 개 생기겠지만, 이는 야외 공간을 희생해서 이루어질 것이다.","will gain|at the expense of"],
    ["b1","At present, the school buildings are located in the northern part of the site.","현재 학교 건물들은 부지 북쪽에 자리 잡고 있다.","At present|are located in"],
    ["b1","The classrooms are in the north-west, with a library beside them and a garden in the north-east corner.","교실은 북서쪽에 있고, 그 옆에 도서관이, 북동쪽 모퉁이에 정원이 있다.","beside them|in the north-east corner"],
    ["b1","The southern half is used entirely for outdoor activities, as it contains a large playground on the left and a sports field of the same size on the right.","남쪽 절반은 전부 야외 활동에 쓰이는데, 왼쪽에는 넓은 놀이터가, 오른쪽에는 같은 크기의 운동장이 있다.","is used entirely for|of the same size"],
    ["b2","By 2030, the library and the garden will have been removed to make room for a large learning centre.","2030년까지 도서관과 정원이 없어지고 그 자리에 큰 학습 센터가 들어설 것이다.","will have been removed|to make room for"],
    ["b2","The playground will be reduced to about half its present size, and a canteen will be built to the south of it.","놀이터는 현재 크기의 절반 정도로 줄어들고, 그 남쪽에 구내식당이 지어질 것이다.","will be reduced to|will be built to the south of"],
    ["b2","Similarly, part of the sports field will be converted into a car park next to School Lane.","마찬가지로 운동장의 일부는 School Lane 옆의 주차장으로 바뀔 것이다.","Similarly|will be converted into"],
    ["b2","A new footpath will also run through the centre of the site, connecting the road with the school buildings.","또한 새 보행로가 부지 한가운데를 지나며 도로와 학교 건물들을 이어 줄 것이다.","will also run through|connecting ... with"],
    ["b2","The classrooms are the only part of the school that will stay exactly the same.","교실은 학교에서 지금 모습 그대로 남게 될 유일한 부분이다.","the only part of|will stay exactly the same"]
  ]
},

/* ───────── MIXED (추가 2026-12-30) ───────── */
{
  id: "t1-mixed-03", type: "mixed", added: "2026-12-30",
  prompt: "The line graph below shows the number of people who visited a national park between 2005 and 2025, and the bar chart shows how visitors travelled there in 2025.",
  charts: [{"kind":"line","title":"Visitors to the national park (thousands)","yLabel":"thousands","yMax":300,"x":["2005","2010","2015","2020","2025"],"series":[{"name":"Visitors","data":[120,150,210,90,260]}]},{"kind":"bar","title":"How visitors travelled to the park, 2025 (%)","yLabel":"% of visitors","yMax":60,"x":["Car","Bus","Train","Bicycle"],"series":[{"name":"Visitors","data":[58,22,12,8]}]}],
  s: [
    ["i","The line graph gives information about visitor numbers at a national park from 2005 to 2025, while the bar chart shows the means of transport that visitors used to get there in 2025.","선 그래프는 2005년부터 2025년까지 한 국립공원의 방문객 수에 관한 정보를 제공하고, 막대 그래프는 2025년에 방문객이 그곳에 갈 때 이용한 교통수단을 보여 준다.","visitor numbers at|the means of transport|to get there"],
    ["o","Overall, the park became much more popular over the 20-year period, despite a sudden fall in 2020.","전반적으로 이 공원은 2020년에 갑작스러운 감소가 있었는데도 20년 동안 훨씬 더 인기를 얻었다.","became much more popular|despite a sudden fall"],
    ["o","It is also clear that most people drove there in the final year.","또한 마지막 해에는 대부분의 사람이 차를 몰고 그곳에 갔다는 점도 분명하다.","It is also clear that|in the final year"],
    ["b1","In 2005, the park received 120,000 visitors, and this figure rose steadily to 150,000 in 2010.","2005년에 이 공원에는 12만 명이 방문했고, 이 수치는 2010년에 15만 명으로 꾸준히 늘었다.","received|rose steadily to"],
    ["b1","Growth was faster over the next five years, with the number reaching 210,000 in 2015.","이후 5년 동안은 증가 속도가 더 빨라져 2015년에는 그 수가 21만 명에 이르렀다.","Growth was faster|with the number reaching"],
    ["b1","By 2020, however, it had plunged to just 90,000, the lowest point on the graph.","그러나 2020년에는 불과 9만 명으로 급감했는데, 이는 그래프에서 가장 낮은 지점이었다.","had plunged to|the lowest point"],
    ["b1","Visitor numbers then recovered strongly and hit a record high of 260,000 in 2025.","이후 방문객 수는 크게 회복해 2025년에 26만 명으로 최고치를 기록했다.","recovered strongly|hit a record high of"],
    ["b2","Turning to transport, the car was used by 58% of visitors in 2025, more than all the other methods combined.","교통수단을 보면, 2025년에는 방문객의 58%가 자동차를 이용했는데, 이는 다른 모든 수단을 합친 것보다 많았다.","Turning to|more than all the other methods combined"],
    ["b2","Around a third of people chose public transport, with buses (22%) proving more popular than trains (12%).","약 3분의 1은 대중교통을 택했으며, 버스(22%)가 기차(12%)보다 더 인기가 있었다.","Around a third of|proving more popular than"],
    ["b2","Cycling was the least common option, at only 8%.","자전거는 8%에 그쳐 가장 드문 선택이었다.","the least common option"]
  ]
},

{
  id: "t1-mixed-04", type: "mixed", added: "2026-12-30",
  prompt: "The pie chart below shows where food waste came from in a country in 2025, and the table shows the percentage of different foods bought by households that was thrown away in 2015 and 2025.",
  charts: [{"kind":"pie","title":"Sources of food waste, 2025","labels":["Households","Restaurants & cafés","Food factories","Shops"],"data":[55,20,15,10]},{"kind":"table","title":"Food bought by households that was thrown away (%)","head":["Food","2015","2025"],"rows":[["Bread","32%","24%"],["Vegetables","28%","22%"],["Fruit","22%","18%"],["Dairy products","12%","7%"],["Meat and fish","10%","6%"]]}],
  s: [
    ["i","The pie chart illustrates the sources of food waste in a country in 2025, and the table shows how much of the food that households bought was thrown away in 2015 and 2025.","원 그래프는 2025년 한 나라에서 나온 음식물 쓰레기의 발생원을 보여 주고, 표는 2015년과 2025년에 가정에서 산 음식 중 얼마나 버려졌는지 보여 준다.","the sources of|was thrown away"],
    ["o","Overall, households were responsible for more food waste than all other sources combined.","전반적으로 가정은 다른 모든 발생원을 합친 것보다 더 많은 음식물 쓰레기를 냈다.","were responsible for|than all other sources combined"],
    ["o","However, families wasted a smaller proportion of every type of food in 2025 than they had ten years earlier.","하지만 2025년에 가정에서 버린 음식의 비율은 모든 종류에서 10년 전보다 낮았다.","a smaller proportion of|than they had ten years earlier"],
    ["b1","In 2025, 55% of all food waste was produced in the home.","2025년에는 전체 음식물 쓰레기의 55%가 가정에서 나왔다.","was produced in the home"],
    ["b1","Restaurants and cafés generated a fifth of the total, followed by food factories at 15%.","식당과 카페가 전체의 5분의 1을 배출했고, 식품 공장이 15%로 그 뒤를 이었다.","generated a fifth of|followed by"],
    ["b1","Shops made the smallest contribution, accounting for only one tenth.","상점은 10분의 1만을 차지해 비중이 가장 작았다.","made the smallest contribution|accounting for"],
    ["b2","According to the table, bread was the most frequently wasted item in both years, although the figure dropped from 32% to 24%.","표에 따르면 두 해 모두 빵이 가장 많이 버려진 품목이었지만, 그 수치는 32%에서 24%로 떨어졌다.","According to the table|the most frequently wasted item"],
    ["b2","Vegetables and fruit showed smaller improvements, falling to 22% and 18% respectively.","채소와 과일은 개선 폭이 더 작아 각각 22%와 18%로 떨어졌다.","showed smaller improvements|respectively"],
    ["b2","In contrast, people threw away relatively little meat and fish, and the proportion decreased further from 10% to just 6%.","반면 사람들은 고기와 생선은 비교적 적게 버렸으며, 그 비율은 10%에서 6%로 더 줄었다.","relatively little|decreased further"],
    ["b2","The figure for dairy products was similarly low in 2025, at 7%, compared with 12% a decade before.","유제품의 수치도 2025년에 7%로 비슷하게 낮았으며, 10년 전에는 12%였다.","was similarly low|a decade before"]
  ]
},

/* ───────── BAR CHART (추가 2027-01-01) ───────── */
{
  id: "t1-bar-05", type: "bar", added: "2027-01-01",
  prompt: "The chart below shows the percentage of adults in a country who used five different online services in 2016 and 2026.",
  charts: [{"kind":"bar","title":"Adults using online services (%)","yLabel":"% of adults","yMax":100,"x":["Banking","Shopping","Video calls","Streaming TV","Medical consultations"],"series":[{"name":"2016","data":[45,52,30,35,4]},{"name":"2026","data":[82,78,74,68,36]}]}],
  s: [
    ["i","The bar chart compares the proportion of adults in a country who used five types of online service in 2016 and 2026.","이 막대 그래프는 2016년과 2026년에 한 나라에서 다섯 가지 온라인 서비스를 이용한 성인의 비율을 비교한다.","compares the proportion of|types of online service"],
    ["o","Overall, the use of every service increased considerably over the decade, with online banking becoming the most popular by 2026.","전반적으로 모든 서비스의 이용률이 10년 동안 상당히 늘었으며, 2026년에는 온라인 뱅킹이 가장 인기 있는 서비스가 되었다.","increased considerably over the decade|becoming the most popular"],
    ["o","Online medical consultations remained the least common service in both years, despite showing the most dramatic relative growth.","온라인 진료는 상대적 증가 폭이 가장 컸음에도 두 해 모두 가장 적게 이용된 서비스로 남았다.","remained the least common|despite showing|relative growth"],
    ["b1","In 2016, online shopping was the most widely used service, at 52%, followed by online banking at 45%.","2016년에는 온라인 쇼핑이 52%로 가장 널리 이용된 서비스였고, 온라인 뱅킹이 45%로 그 뒤를 이었다.","the most widely used|followed by"],
    ["b1","Ten years later, however, banking had overtaken shopping, rising to 82%, while the figure for shopping reached 78%.","그러나 10년 뒤에는 뱅킹이 82%로 올라 쇼핑을 앞질렀고, 쇼핑의 수치는 78%에 이르렀다.","had overtaken|the figure for ... reached"],
    ["b1","This means that roughly four in five adults carried out both activities online by the end of the period.","이는 기간 말에 성인 다섯 명 중 약 네 명이 두 활동을 모두 온라인으로 했다는 뜻이다.","roughly four in five|carried out"],
    ["b2","Video calls saw the largest increase in percentage points, more than doubling from 30% to 74%.","화상 통화는 퍼센트포인트 기준으로 가장 크게 늘어, 30%에서 74%로 두 배 넘게 증가했다.","saw the largest increase in percentage points|more than doubling"],
    ["b2","Streaming television also grew substantially, from just over a third of adults (35%) to 68%.","스트리밍 TV도 성인의 3분의 1이 조금 넘는 수준(35%)에서 68%로 크게 늘었다.","grew substantially|just over a third of"],
    ["b2","Online medical consultations were used by only 4% of adults in 2016, but this proportion rose ninefold to 36% in 2026.","온라인 진료는 2016년에 성인의 4%만 이용했지만, 이 비율은 2026년에 36%로 아홉 배 늘었다.","were used by only|rose ninefold"],
    ["b2","Nevertheless, this service was still used by far fewer people than any of the others.","그럼에도 이 서비스는 여전히 다른 어떤 서비스보다 훨씬 적은 사람이 이용했다.","far fewer people than|any of the others"]
  ]
},

/* ───────── PIE CHART (추가 2027-01-01) ───────── */
{
  id: "t1-pie-05", type: "pie", added: "2027-01-01",
  prompt: "The pie charts below show the sources of electricity generated in a country in 2006 and 2026.",
  charts: [{"kind":"pie","title":"Electricity generation, 2006","labels":["Coal","Natural gas","Nuclear","Wind & solar","Hydroelectric","Other"],"data":[46,28,16,3,5,2]},{"kind":"pie","title":"Electricity generation, 2026","labels":["Coal","Natural gas","Nuclear","Wind & solar","Hydroelectric","Other"],"data":[8,30,14,38,6,4]}],
  s: [
    ["i","The two pie charts illustrate how electricity was produced in a particular country in 2006 and 2026.","이 두 원 그래프는 2006년과 2026년에 한 나라에서 전기가 어떤 방식으로 생산되었는지 보여 준다.","illustrate how ... was produced|a particular country"],
    ["o","Overall, the country shifted dramatically away from coal towards wind and solar power, which became the largest source of electricity by the end of the period.","전반적으로 그 나라는 석탄에서 풍력·태양광으로 급격히 옮겨 갔고, 풍력·태양광은 기간 말에 가장 큰 전력원이 되었다.","shifted dramatically away from ... towards|the largest source of"],
    ["o","In contrast, the shares of the other sources changed relatively little.","반면 다른 전력원들의 비중은 비교적 적게 변했다.","In contrast|changed relatively little"],
    ["b1","In 2006, coal was by far the most important source, generating almost half (46%) of the country's electricity.","2006년에는 석탄이 단연 가장 중요한 전력원으로, 그 나라 전기의 거의 절반(46%)을 생산했다.","by far the most important|generating almost half"],
    ["b1","Natural gas accounted for 28%, while nuclear power provided 16%.","천연가스는 28%를 차지했고, 원자력은 16%를 공급했다.","accounted for|while ... provided"],
    ["b1","Wind and solar power played only a minor role, contributing just 3%, and hydroelectric power supplied a similarly small share of 5%.","풍력·태양광은 3%에 불과해 작은 역할만 했고, 수력도 5%로 비슷하게 작은 비중이었다.","played only a minor role|a similarly small share"],
    ["b2","Twenty years later, the picture had changed completely.","20년 뒤에는 상황이 완전히 바뀌었다.","Twenty years later|the picture had changed"],
    ["b2","The share of wind and solar power had risen to 38%, more than twelve times its 2006 level, whereas coal had fallen to only 8%.","풍력·태양광의 비중은 38%로 올라 2006년 수준의 12배가 넘었던 반면, 석탄은 8%로 떨어졌다.","more than twelve times its ... level|whereas ... had fallen to"],
    ["b2","Natural gas remained the second largest source, with its share rising slightly to 30%.","천연가스는 여전히 두 번째로 큰 전력원이었으며, 그 비중은 30%로 약간 늘었다.","remained the second largest|rising slightly to"],
    ["b2","Meanwhile, nuclear power dropped marginally to 14%, and hydroelectric power and other sources grew by one and two percentage points respectively.","한편 원자력은 14%로 소폭 줄었고, 수력과 기타 전력원은 각각 1퍼센트포인트와 2퍼센트포인트 늘었다.","dropped marginally|by one and two percentage points respectively"]
  ]
}

);
