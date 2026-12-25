const RB="Derher, Shevat 5779: how each of the Rebbeim accepted the nesius", L="Derher, Elul 5784: 'The Capital: The Story of the Town of Lubavitch'", S="Derher, Shevat 5784: 'Yud Shevat 5710–5711'", CB="Chabad.org: Our Rebbes";
module.exports={
meta:{id:"rebbeim", title:"The Rebbeim", icon:"📜", blurb:"Seven generations: how each Rebbe accepted the nesius, from Liozna to Brooklyn."},
items:[
 {n:"The Alter Rebbe", w:"After the Maggid's histalkus on Yud-Tes Kislev 5533, the Alter Rebbe was chosen to lead. He was based in Liozna.", p:"1️⃣", img:"fb_rebbeim_0", ev:"The Alter Rebbe begins to lead", y:"5533 (1772)", s:RB},
 {n:"The Mitteler Rebbe", w:"After the Alter Rebbe's histalkus in 5573 he traveled for months before settling in Lubavitch.", p:"2️⃣", img:"fb_rebbeim_1", ev:"The Mitteler Rebbe becomes Rebbe", y:"5573 (1813)", s:RB},
 {n:"The Tzemach Tzedek", w:"After the Mitteler Rebbe's histalkus on Tes Kislev 5588 he refused the nesius for months, accepting only around Shavuos.", p:"3️⃣", img:"fb_rebbeim_2", ev:"The Tzemach Tzedek accepts the nesius", y:"5588 (1828)", s:RB},
 {n:"The Rebbe Maharash", w:"He began saying Chassidus half a year before the Tzemach Tzedek's histalkus on Yud-Gimmel Nissan 5626, as his father told him.", p:"4️⃣", img:"fb_rebbeim_3", ev:"The Rebbe Maharash becomes Rebbe", y:"5626 (1866)", s:RB},
 {n:"The Rebbe Rashab", w:"He was 22 when his father passed away and refused for 11 years. On Erev Rosh Hashanah 5654 he took his father's place in shul.", p:"5️⃣", img:"fb_rebbeim_4", ev:"The Rebbe Rashab takes his father's place", y:"5654 (1893)", s:RB},
 {n:"The Frierdiker Rebbe", w:"His nesius began in 5680, during the Russian civil war. Before shiva ended he said his father's last maamar, 'Reishis Goyim Amalek'.", p:"6️⃣", img:"fb_rebbeim_5", ev:"The Frierdiker Rebbe becomes Rebbe", y:"5680 (1920)", s:RB},
 {n:"The Rebbe", w:"On Yud Shevat 5711 the Rebbe said his first maamar, Basi Legani.", p:"7️⃣", img:"fb_rebbeim_6", ev:"The Rebbe accepts the nesius", y:"5711 (1951)", s:S},
 {n:"Chof-Daled Teves", w:"The Alter Rebbe was nistalek on Chof-Daled Teves 5573, while fleeing Napoleon.", p:"🕯️", img:"fb_rebbeim_7", ev:"The Alter Rebbe's histalkus", y:"5573 (1812)", s:RB}],
chrono:{prompt:"Put the start of each nesius in order.", order:[0,1,2,3,4,6], anchorIndex:0, fact:"From the Alter Rebbe to the Rebbe is seven generations in under 180 years.", s:RB},
tot:{prompt:"Before 5600, or after?", a:"Before 5600", b:"After 5600", cards:[
 {i:0, t:"The Alter Rebbe begins to lead, from Liozna", ans:"a", f:"5533.", s:RB},
 {i:3, t:"The Rebbe Maharash becomes Rebbe", ans:"b", f:"5626.", s:RB},
 {i:1, t:"The Mitteler Rebbe settles in Lubavitch", ans:"a", f:"5573.", s:L},
 {i:4, t:"Erev Rosh Hashanah, in his father's place", ans:"b", f:"The Rebbe Rashab, 5654.", s:RB},
 {i:2, t:"Months of refusing, until Shavuos", ans:"a", f:"The Tzemach Tzedek, 5588.", s:RB},
 {i:5, t:"'Reishis Goyim Amalek' before shiva ended", ans:"b", f:"The Frierdiker Rebbe, 5680.", s:RB},
 {i:7, t:"Fleeing Napoleon", ans:"a", f:"The Alter Rebbe's histalkus, 5573.", s:RB},
 {i:6, t:"Basi Legani", ans:"b", f:"Yud Shevat 5711.", s:S}]},
ko:[
 {q:"Which came first?", a:6, b:0, ans:"b", v:"5533 · 5711", f:"Seven generations apart.", s:RB},
 {q:"Refused for months, until Shavuos. Which?", a:2, b:1, ans:"a", v:"The Tzemach Tzedek", f:"Reb Peretz Chein's Torah proof convinced him.", s:RB},
 {q:"Waited 11 years. Which?", a:3, b:4, ans:"b", v:"The Rebbe Rashab", f:"From 5643 until Erev Rosh Hashanah 5654.", s:RB},
 {q:"'Reishis Goyim Amalek' before shiva ended. Which?", a:5, b:6, ans:"a", v:"The Frierdiker Rebbe", f:"His father's last public maamar.", s:RB},
 {q:"Settled in Lubavitch after months of travel. Which?", a:0, b:1, ans:"b", v:"The Mitteler Rebbe", f:"Chai Elul 5573.", s:L}],
where:{q:"Where was the Alter Rebbe based when he began to lead?", lat:55.03, lng:30.80, full:30, zero:1500, label:"Liozna", f:"In Liozna, where he founded a cheder for outstanding talmidim.", s:RB, world:1},
when:{q:"In what year did the Alter Rebbe begin to lead?", era:"am", ans:5533, lo:5533, hi:5533, min:5500, max:5600, zero:15, f:"After the Maggid's histalkus on Yud-Tes Kislev 5533.", s:RB},
links:[
 {title:"Around a nesius",b:{T0:"His Torah proof convinced the Tzemach Tzedek",T1:"Some Chassidim backed him after the Alter Rebbe",M0:"Chassidim in a nesius story"},cards:[
  {n:"Reb Peretz Chein",p:"🧔",img:"fb_rebbeim_8",f:"His proof from a possuk linked the Tzemach Tzedek to the Alter Rebbe.",s:RB},
  {n:"Reb Aharon Strasheler",p:"🧔",img:"fb_rebbeim_9",f:"Some said the nesius should go to a talmid rather than a son.",s:RB}]},
 {title:"First maamarim",b:{T0:"The Alter Rebbe's",T1:"The Rebbe Rashab's, on Sukkos",M0:"First maamarim of a nesius",VL0:"Opening a new nesius",VR0:"Connected to the Rebbe Rashab",B:"Said before shiva ended"},cards:[
  {n:"'Gadol Hashem'",p:"📜",img:"fb_rebbeim_0",f:"The Alter Rebbe's first maamar openly accepting the nesius.",s:RB},
  {n:"'Kesser yitnu lecha'",p:"👑",img:"fb_rebbeim_4",f:"Said on the second day of Sukkos 5654; no written copy survives.",s:RB},
  {n:"'Reishis Goyim Amalek'",p:"📜",img:"fb_rebbeim_5",f:"The Rebbe Rashab's last maamar, which the Frierdiker Rebbe repeated.",s:RB}]},
 {title:"Where they rest",b:{T0:"The Alter Rebbe",T1:"The Mitteler Rebbe",M0:"Where a Rebbe is buried",VL0:"After fleeing a war",VR0:"Linked to the Mitteler Rebbe",M1:"Where the Rebbe Rashab lived"},cards:[
  {n:"Haditch",p:"🕯️",img:"fb_rebbeim_10",f:"The Alter Rebbe is buried there.",s:CB},
  {n:"Niezhin",p:"🕯️",img:"fb_rebbeim_11",f:"The Mitteler Rebbe passed away there.",s:L},
  {n:"Rostov",p:"🚂",img:"fb_rebbeim_12",f:"The Rebbe Rashab fled there in World War I and was nistalek there.",s:RB},
  {n:"Lubavitch",p:"🌲",img:"fb_rebbeim_1",f:"The Mitteler Rebbe made it the capital of Chabad.",s:L}]},
 {title:"Yahrtzeits",b:{T0:"The Mitteler Rebbe's",T1:"The Tzemach Tzedek's",M0:"Yahrtzeits of Rebbeim",VL0:"In the winter",VR0:"On the 13th of the month",M1:"The first and fourth Rebbeim",VL1:"Nistalek after fleeing a war",VR1:"In a month of Yomim Tovim",B:"The Rebbe Rashab's"},cards:[
  {n:"Tes Kislev",p:"📅",img:"fb_rebbeim_2",f:"The Mitteler Rebbe, 5588.",s:RB},
  {n:"Yud-Gimmel Nissan",p:"📅",img:"fb_rebbeim_3",f:"The Tzemach Tzedek, 5626.",s:RB},
  {n:"Chof-Daled Teves",p:"📅",img:"fb_rebbeim_7",f:"The Alter Rebbe, 5573, while fleeing Napoleon.",s:RB},
  {n:"Yud-Gimmel Tishrei",p:"📅",img:"fb_rebbeim_13",f:"The Rebbe Maharash, 5643, at 48.",s:RB},
  {n:"Beis Nissan",p:"📅",img:"fb_rebbeim_12",f:"The Rebbe Rashab, 5680, in Rostov.",s:RB}]}]
};
