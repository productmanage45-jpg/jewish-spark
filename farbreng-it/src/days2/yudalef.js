const N="Derher, Nissan 5781: 'A Cradle of Greatness: Nikolayev'", BM="Chabad.org: The Rebbe's bar mitzvah", Y="Derher, Yud-Aleph Nissan supplement 5782";
module.exports={
meta:{id:"yudalef", title:"Yud-Aleph Nissan", icon:"🎂", blurb:"The Rebbe's birthday: Nikolayev, a bar mitzvah, Tanyas, dollars and a maamar every year."},
items:[
 {n:"Nikolayev", w:"The Rebbe was born on Yud-Aleph Nissan 5662 in Nikolayev.", p:"👶", img:"fb_yudalef_0", ev:"The Rebbe is born", y:"5662 (1902)", s:N},
 {n:"The bar mitzvah", w:"The Rebbe's bar mitzvah was in Yekaterinoslav on Friday, 11 Nissan 5675.", p:"🎉", img:"fb_yudalef_1", ev:"The Rebbe's bar mitzvah", y:"5675 (1915)", s:BM},
 {n:"80 years", w:"On his 80th birthday, in 5742, the Rebbe gave a Tanya to each person at the end of the farbrengen.", p:"📘", img:"fb_yudalef_2", ev:"A Tanya for everyone at the 80th birthday farbrengen", y:"5742 (1982)", s:Y},
 {n:"The 1,000th Tanya", w:"In 5744 a special 1,000th edition of Tanya was printed, and the kolel yungerleit ran the distribution.", p:"📚", img:"fb_yudalef_3", ev:"The 1,000th edition of Tanya", y:"5744 (1984)", s:Y},
 {n:"Dollars", w:"In 5746 there was no farbrengen, but the Rebbe gave out dollars for about an hour and a half. Sunday dollars began that day.", p:"💵", img:"fb_yudalef_4", ev:"The Rebbe gives out dollars on his birthday", y:"5746 (1986)", s:Y},
 {n:"A yearly maamar", w:"In 5747 the Rebbe began giving out a maamar for Yud-Aleph Nissan every year, circling 'Yud-Aleph Nissan' as its date.", p:"📜", img:"fb_yudalef_5", ev:"The first yearly Yud-Aleph Nissan maamar", y:"5747 (1987)", s:Y},
 {n:"Ki Yishalcha Bincha", w:"In 5750 the Rebbe edited and gave out the maamar 'Ki Yishalcha Bincha', with a dollar inside each one.", p:"💌", img:"fb_yudalef_6", ev:"'Ki Yishalcha Bincha' with a dollar inside", y:"5750 (1990)", s:Y},
 {n:"Tefilah LeMoshe", w:"In 5751, as he began his ninetieth year, the Rebbe edited 'Tefilah LeMoshe', based on kapitel 90 of Tehillim.", p:"9️⃣0️⃣", img:"fb_yudalef_7", ev:"'Tefilah LeMoshe' for the ninetieth year", y:"5751 (1991)", s:Y}],
chrono:{prompt:"Put these in order, from Nikolayev to kapitel 90.", order:[0,1,2,3,4,7], anchorIndex:0, fact:"Each year a new kapitel of Tehillim: in 5751 it was kapitel 90.", s:Y},
tot:{prompt:"Before 5746, or after?", a:"Before 5746", b:"After 5746", cards:[
 {i:2, t:"A Tanya for everyone at the farbrengen", ans:"a", f:"5742, the 80th birthday.", s:Y},
 {i:5, t:"Dollars at the Rebbe's home on President Street", ans:"b", f:"5748.", s:Y},
 {i:3, t:"'Where is my second general?'", ans:"a", f:"The Rebbe looking for Reb Binyomin Klein at the 5744 Tanya distribution.", s:Y},
 {i:6, t:"Kuntres Ahavas Yisroel handed out after Maariv", ans:"b", f:"5749.", s:Y},
 {i:3, t:"Two dollars stuck together", ans:"a", f:"5744: Rabbi Yosef Levertov handed them to the Rebbe by mistake.", s:Y},
 {i:6, t:"A dollar inside each maamar", ans:"b", f:"5750.", s:Y},
 {i:1, t:"A bar mitzvah in Yekaterinoslav", ans:"a", f:"5675.", s:BM},
 {i:7, t:"Kapitel 90", ans:"b", f:"5751.", s:Y}]},
ko:[
 {q:"Which came first?", a:7, b:0, ans:"b", v:"5662 · 5751", f:"The Rebbe began his ninetieth year in 5751.", s:Y},
 {q:"A Tanya for each person. Which?", a:2, b:3, ans:"a", v:"5742", f:"At the end of the 80th birthday farbrengen.", s:Y},
 {q:"No farbrengen that year. Which?", a:5, b:4, ans:"b", v:"5746", f:"The seforim case was at its height and the Rebbe's foot was unwell.", s:Y},
 {q:"A dollar inside each. Which?", a:6, b:7, ans:"a", v:"Ki Yishalcha Bincha, 5750", f:"The Rebbe edited and gave it out.", s:Y},
 {q:"Based on kapitel 90. Which?", a:6, b:7, ans:"b", v:"Tefilah LeMoshe, 5751", f:"The first year of his ninetieth.", s:Y}],
where:{q:"Where was the Rebbe born?", lat:46.9750, lng:31.9946, full:10, zero:1500, label:"Nikolayev, Ukraine", f:"In Nikolayev, on Yud-Aleph Nissan 5662.", s:N, world:1},
when:{q:"In what year was the Rebbe born?", era:"am", ans:5662, lo:5662, hi:5662, min:5640, max:5690, zero:8, f:"Yud-Aleph Nissan 5662.", s:N},
links:[
 {title:"Childhood",b:{T0:"Where the Rebbe was born",T1:"Where he had his bar mitzvah",M0:"Cities of the Rebbe's childhood"},cards:[
  {n:"Nikolayev",p:"⚓",img:"fb_yudalef_0",f:"The Rebbe's birthplace.",s:N},
  {n:"Yekaterinoslav",p:"🏙️",img:"fb_yudalef_1",f:"His father was rav there; the bar mitzvah was there in 5675.",s:BM}]},
 {title:"The 1,000th Tanya",b:{T0:"'Where is my second general?'",T1:"Handed two stuck-together dollars",M0:"Yud-Aleph Nissan 5744",VL0:"At the Tanya distribution",VR0:"Part of the day's distribution",B:"Ran the distribution so no one waited long"},cards:[
  {n:"Reb Binyomin Klein",p:"🧔",img:"fb_yudalef_8",f:"The Rebbe looked for him, his 'second general'.",s:Y},
  {n:"Rabbi Yosef Levertov",p:"💵",img:"fb_yudalef_9",f:"The Rebbe separated the two dollars and put them in his pocket.",s:Y},
  {n:"The kolel yungerleit",p:"📚",img:"fb_yudalef_3",f:"They handed out the 1,000th edition of Tanya.",s:Y}]},
 {title:"Maamarim for the day",b:{T0:"First said in 5731, edited in 5749",T1:"A dollar inside each, 5750",M0:"Yud-Aleph Nissan maamarim",VL0:"Given out in 5749",VR0:"Edited and given out, 5750–5751",M1:"Kuntreisim from the Rebbe"},cards:[
  {n:"B'yom Ashtei Asar Yom",p:"📜",img:"fb_yudalef_5",f:"The Rebbe edited it for Yud-Aleph Nissan 5749.",s:Y},
  {n:"Ki Yishalcha Bincha",p:"💌",img:"fb_yudalef_6",f:"Given out in 5750.",s:Y},
  {n:"Kuntres Ahavas Yisroel",p:"❤️",img:"fb_yudalef_10",f:"A limited number were given out with dollars in 5749.",s:Y},
  {n:"Tefilah LeMoshe",p:"9️⃣0️⃣",img:"fb_yudalef_7",f:"Based on kapitel 90, for 5751.",s:Y}]},
 {title:"Year by year",b:{T0:"The 80th birthday",T1:"The 1,000th Tanya",M0:"A Tanya for many people",VL0:"Something for each person",VR0:"Dollars given too",M1:"After Sunday dollars began",VL1:"Dollars given that day",VR1:"In 5747 or 5748",B:"The first yearly maamar"},cards:[
  {n:"5742",p:"📘",img:"fb_yudalef_2",f:"A Tanya to each person at the farbrengen.",s:Y},
  {n:"5744",p:"📚",img:"fb_yudalef_3",f:"The 1,000th edition of Tanya.",s:Y},
  {n:"5746",p:"💵",img:"fb_yudalef_4",f:"Dollars for about an hour and a half, until 11:45 AM.",s:Y},
  {n:"5748",p:"🏠",img:"fb_yudalef_11",f:"Dollars at the Rebbe's home on President Street.",s:Y},
  {n:"5747",p:"📜",img:"fb_yudalef_5",f:"Dollars from 8:45 PM until near midnight, and the first yearly maamar.",s:Y}]}]
};
