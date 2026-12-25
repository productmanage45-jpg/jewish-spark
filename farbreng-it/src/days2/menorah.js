const M="Derher, Kislev 5776: 'Towers of Light: Public Menorah Lightings'", K="Derher Kahoot: Mivtza Chanukah";
module.exports={
meta:{id:"menorah", title:"Public Menorahs", icon:"🕎", blurb:"From Independence Hall to the White House lawn and the Supreme Court: the Chanukah menorah goes public."},
items:[
 {n:"Mivtza Chanukah", w:"In 5734 the Rebbe launched Mivtza Chanukah, so every Jew would have the chance to light a menorah.", p:"🕯️", img:"fb_menorah_0", ev:"The Rebbe launches Mivtza Chanukah", y:"5734 (1973)", s:M},
 {n:"Independence Hall", w:"The first public menorah was lit in front of Independence Hall in Philadelphia, arranged by Rabbi Avrohom Shemtov.", p:"🔔", img:"fb_menorah_1", ev:"The first public menorah, in Philadelphia", y:"5735 (1974)", s:M},
 {n:"Union Square", w:"Rabbi Chaim Drizin lit a 22-foot wooden menorah in San Francisco's Union Square on the first night of Chanukah, and over 1,000 people came.", p:"🌉", img:"fb_menorah_2", ev:"A 22-foot menorah in San Francisco", y:"5736 (1975)", s:M},
 {n:"The Manhattan Menorah", w:"Rabbi Shmuel Butman thought of the Manhattan Menorah shortly after the Rebbe's heart attack on Shemini Atzeres 5738.", p:"🏙️", img:"fb_menorah_3", ev:"The Manhattan Menorah is conceived", y:"5738 (1977)", s:M},
 {n:"The White House lawn", w:"In 5740 President Jimmy Carter lit the shamash at the menorah on the White House lawn, his first time out of the White House in about 100 days.", p:"🏛️", img:"fb_menorah_4", ev:"President Carter lights the shamash at the White House", y:"5740 (1979)", s:M},
 {n:"Hackensack", w:"In 5741 Rabbi Yisroel Brod put a large menorah in front of the Bergen County Court House in Hackensack, New Jersey.", p:"⚖️", img:"fb_menorah_5", ev:"A menorah at the Bergen County Court House", y:"5741 (1980)", s:M},
 {n:"St. Louis", w:"In 5742 Rabbi Yosef Landa built a 15-foot menorah near the St. Louis County Government Center. The next year local organizations opposed it.", p:"🌆", img:"fb_menorah_6", ev:"A 15-foot menorah in St. Louis", y:"5742 (1981)", s:M},
 {n:"The Supreme Court", w:"In 5749 the Supreme Court ruled 6 to 3 that Pittsburgh could display a Chabad menorah on government property.", p:"👨‍⚖️", img:"fb_menorah_7", ev:"The Supreme Court rules for the menorah", y:"5749 (1989)", s:M}],
chrono:{prompt:"Put these in order, from Mivtza Chanukah to the Supreme Court.", order:[0,1,2,4,6,7], anchorIndex:0, fact:"From the first public menorah to the Supreme Court ruling took 14 years.", s:M},
tot:{prompt:"In the 5730s, or in the 5740s?", a:"5730s", b:"5740s", cards:[
 {i:1, t:"The first public menorah, at Independence Hall", ans:"a", f:"5735.", s:M},
 {i:4, t:"A President lights the shamash", ans:"b", f:"5740.", s:M},
 {i:2, t:"A 22-foot menorah in Union Square", ans:"a", f:"5736.", s:M},
 {i:5, t:"A menorah at a county court house in New Jersey", ans:"b", f:"5741.", s:M},
 {i:3, t:"The Manhattan Menorah is conceived", ans:"a", f:"5738.", s:M},
 {i:6, t:"A 15-foot menorah in St. Louis", ans:"b", f:"5742.", s:M},
 {i:1, t:"A 32-foot menorah at the Liberty Bell", ans:"a", f:"Rabbi Shemtov had it made in 5739.", s:K},
 {i:7, t:"A 6 to 3 ruling", ans:"b", f:"The Supreme Court, 5749.", s:M}]},
ko:[
 {q:"Which came first?", a:2, b:1, ans:"b", v:"Philadelphia 5735 · San Francisco 5736", f:"Philadelphia's was the first public menorah.", s:M},
 {q:"A President lit the shamash. Which?", a:4, b:3, ans:"a", v:"The White House lawn", f:"Jimmy Carter, 5740.", s:M},
 {q:"6 to 3. Which?", a:6, b:7, ans:"b", v:"The Supreme Court", f:"County of Allegheny v. ACLU, 5749.", s:M},
 {q:"22 feet tall, in Union Square. Which?", a:2, b:1, ans:"a", v:"San Francisco", f:"Over 1,000 people came.", s:M},
 {q:"Thought of after the Rebbe's heart attack. Which?", a:5, b:3, ans:"b", v:"The Manhattan Menorah", f:"Rabbi Shmuel Butman, 5738.", s:M}],
where:{q:"Where was the first public menorah lit?", lat:39.9489, lng:-75.1500, full:5, zero:1500, label:"Independence Hall, Philadelphia", f:"In front of Independence Hall, home of the Liberty Bell.", s:M, world:1},
when:{q:"In what year was the first public menorah lit?", era:"am", ans:5735, lo:5735, hi:5735, min:5720, max:5760, zero:8, f:"Chanukah 5735.", s:M},
links:[
 {title:"The first ones",b:{T0:"Philadelphia",T1:"San Francisco",M0:"Lit one of the first public menorahs"},cards:[
  {n:"Rabbi Avrohom Shemtov",p:"🧔",img:"fb_menorah_8",f:"He arranged the first public menorah, at Independence Hall.",s:M},
  {n:"Rabbi Chaim Drizin",p:"🧔",img:"fb_menorah_9",f:"He lit a 22-foot wooden menorah in Union Square.",s:M}]},
 {title:"On government ground",b:{T0:"Bergen County",T1:"St. Louis",M0:"Menorahs by government buildings",VL0:"A court house or a court case",VR0:"Faced opposition",B:"The menorah that went to the Supreme Court"},cards:[
  {n:"Rabbi Yisroel Brod",p:"⚖️",img:"fb_menorah_5",f:"His menorah stood at the Bergen County Court House; by 5744 there were 15.",s:M},
  {n:"Rabbi Yosef Landa",p:"🌆",img:"fb_menorah_6",f:"His St. Louis menorah met organized opposition in 5743 but went up.",s:M},
  {n:"Pittsburgh",p:"👨‍⚖️",img:"fb_menorah_7",f:"The Supreme Court ruled it could stand on government property.",s:M}]},
 {title:"Giant menorahs",b:{T0:"Home of the Liberty Bell",T1:"In San Francisco",M0:"Sites of early public menorahs",VL0:"In Philadelphia",VR0:"In Union Square",M1:"Giant menorahs"},cards:[
  {n:"Independence Hall",p:"🔔",img:"fb_menorah_1",f:"The first public menorah was lit in front of it.",s:M},
  {n:"Union Square",p:"🌉",img:"fb_menorah_2",f:"Over 1,000 people came on the first night of Chanukah.",s:M},
  {n:"A 32-foot menorah",p:"📏",img:"fb_menorah_10",f:"Rabbi Shemtov had it made for the Liberty Bell lighting in 5739.",s:K},
  {n:"A 22-foot menorah",p:"🪵",img:"fb_menorah_11",f:"Made of wood, for San Francisco.",s:M}]},
 {title:"Officials and the menorah",b:{T0:"Lit the shamash at the White House",T1:"New York's Attorney General",M0:"Officials at public menorahs",VL0:"In 5740",VR0:"In New York",M1:"Big public lightings",VL1:"At the White House",VR1:"Run by Chabad every Chanukah",B:"Yearly Chanukah visits from 5745"},cards:[
  {n:"Jimmy Carter",p:"🇺🇸",img:"fb_menorah_4",f:"His first time leaving the White House in about 100 days.",s:M},
  {n:"Robert Abrams",p:"🗽",img:"fb_menorah_12",f:"Invited to the Manhattan lighting, as the Rebbe asked.",s:M},
  {n:"The White House lawn",p:"🏛️",img:"fb_menorah_4",f:"The menorah where President Carter lit the shamash in 5740.",s:M},
  {n:"The Manhattan Menorah",p:"🏙️",img:"fb_menorah_3",f:"Rabbi Shmuel Butman's menorah in New York City.",s:M},
  {n:"The Oval Office",p:"🖊️",img:"fb_menorah_13",f:"American Friends of Lubavitch began yearly Chanukah visits in 5745.",s:M}]}]
};
