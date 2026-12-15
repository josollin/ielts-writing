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
}

);
