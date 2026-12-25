const L="Derher, Elul 5784: 'The Capital: The Story of the Town of Lubavitch'";
module.exports={
meta:{id:"lubavitch", title:"The Town of Lubavitch", icon:"🌲", blurb:"A small town that was the capital of Chabad for 102 years: its fires, its yeshiva and its Rebbeim."},
items:[
 {n:"On the map", w:"The earliest known map that shows Lubavitch is from around 5254.", p:"🗺️", img:"fb_lubavitch_0", ev:"Lubavitch first appears on a map", y:"5254 (1494)", s:L},
 {n:"A week on the way home", w:"In 5525 the Alter Rebbe stayed a week in Lubavitch on his way home from Mezritch.", p:"🚶", img:"fb_lubavitch_1", ev:"The Alter Rebbe stays a week in Lubavitch", y:"5525 (1765)", s:L},
 {n:"Fifty families", w:"A government census in 5544 counted fifty Jewish families in Lubavitch.", p:"📊", img:"fb_lubavitch_2", ev:"A census counts fifty Jewish families", y:"5544 (1784)", s:L},
 {n:"The Mitteler Rebbe arrives", w:"On Chai Elul 5573 the Mitteler Rebbe's family arrived in Lubavitch, which became the capital of Chabad.", p:"🏡", img:"fb_lubavitch_3", ev:"The Mitteler Rebbe settles in Lubavitch", y:"5573 (1813)", s:L},
 {n:"The first yeshiva", w:"In 5601 the Tzemach Tzedek founded a yeshiva, with his son Harav Yisroel Noach as rosh yeshiva.", p:"📚", img:"fb_lubavitch_4", ev:"The Tzemach Tzedek founds a yeshiva", y:"5601 (1841)", s:L},
 {n:"The great fire", w:"The great fire of 5616–5618 destroyed almost the whole town. It began with a visiting wagon driver's carelessness.", p:"🔥", img:"fb_lubavitch_5", ev:"The great fire destroys most of Lubavitch", y:"5616 (1856)", s:L},
 {n:"Tomchei Temimim", w:"The Rebbe Rashab founded Yeshivas Tomchei Temimim in 5657, four years after he accepted the nesius.", p:"🎓", img:"fb_lubavitch_6", ev:"The Rebbe Rashab founds Tomchei Temimim", y:"5657 (1897)", s:L},
 {n:"Leaving for Rostov", w:"On 16 Cheshvan 5676, with German forces getting close, the Rebbe Rashab left for Rostov. Lubavitch had been the capital for 102 years.", p:"🚂", img:"fb_lubavitch_7", ev:"The Rebbe Rashab leaves Lubavitch", y:"5676 (1915)", s:L}],
chrono:{prompt:"Put these in order, from the first map to leaving for Rostov.", order:[0,1,3,4,6,7], anchorIndex:0, fact:"The Rebbeim led from Lubavitch for 102 years.", s:L},
tot:{prompt:"Before the Mitteler Rebbe came to Lubavitch in 5573, or after?", a:"Before", b:"After", cards:[
 {i:0, t:"Lubavitch appears on a map", ans:"a", f:"Around 5254.", s:L},
 {i:3, t:"Building a large wooden shul", ans:"b", f:"Begun by the Mitteler Rebbe in 5574.", s:L},
 {i:1, t:"The Alter Rebbe stays a week on his way from Mezritch", ans:"a", f:"5525.", s:L},
 {i:4, t:"A yeshiva with Harav Yisroel Noach at its head", ans:"b", f:"5601.", s:L},
 {i:2, t:"Fifty Jewish families", ans:"a", f:"The census of 5544.", s:L},
 {i:6, t:"Tomchei Temimim is founded", ans:"b", f:"5657.", s:L},
 {i:1, t:"The Alter Rebbe stays three days after being cleared", ans:"a", f:"5561, when the town had four shuls.", s:L},
 {i:7, t:"The first Rebbe is buried in Lubavitch", ans:"b", f:"The Tzemach Tzedek, in 5626.", s:L}]},
ko:[
 {q:"Which came first?", a:6, b:0, ans:"b", v:"5254 · 5657", f:"Lubavitch was on the map four centuries before Tomchei Temimim.", s:L},
 {q:"Chai Elul 5573. Which?", a:3, b:4, ans:"a", v:"The Mitteler Rebbe arrives", f:"Lubavitch became the capital of Chabad.", s:L},
 {q:"Harav Yisroel Noach was its rosh yeshiva. Which?", a:6, b:4, ans:"b", v:"The yeshiva of 5601", f:"Founded by the Tzemach Tzedek.", s:L},
 {q:"Ended 102 years. Which?", a:7, b:5, ans:"a", v:"Leaving for Rostov", f:"16 Cheshvan 5676.", s:L},
 {q:"Fifty families. Which?", a:1, b:2, ans:"b", v:"The census of 5544", f:"By 5573 the number had roughly doubled.", s:L}],
where:{q:"Where did the Mitteler Rebbe settle in 5573?", lat:54.87, lng:31.07, full:30, zero:1500, label:"Lubavitch", f:"In the small town of Lubavitch, which gave the movement its name.", s:L, world:1},
when:{q:"In what year did the Mitteler Rebbe settle in Lubavitch?", era:"am", ans:5573, lo:5573, hi:5573, min:5520, max:5680, zero:20, f:"Chai Elul 5573.", s:L},
links:[
 {title:"The name",b:{T0:"A minister who named the town for himself",T1:"A word that means love",M0:"Where the name may come from"},cards:[
  {n:"Lubiyetski",p:"🎩",img:"fb_lubavitch_8",f:"The Maharil wrote that a minister of that name founded the town.",s:L},
  {n:"'Luba'",p:"❤️",img:"fb_lubavitch_9",f:"The Frierdiker Rebbe connected the name to this word.",s:L}]},
 {title:"Towns of the Rebbeim",b:{T0:"The Alter Rebbe's home town",T1:"Where the Mitteler Rebbe passed away",M0:"Towns of the Rebbeim",VL0:"Where a Rebbe lived",VR0:"Where a Rebbe is buried",B:"Where the Rebbe Rashab went in 5676"},cards:[
  {n:"Liozna",p:"🏘️",img:"fb_lubavitch_10",f:"The Alter Rebbe was brought from there to learn in Lubavitch as a boy.",s:L},
  {n:"Niezhin",p:"🕯️",img:"fb_lubavitch_11",f:"The Mitteler Rebbe passed away there on Tes Kislev 5588.",s:L},
  {n:"Rostov",p:"🚂",img:"fb_lubavitch_7",f:"The Rebbe Rashab left Lubavitch for Rostov during World War I.",s:L}]},
 {title:"Fires",b:{T0:"The Mitteler Rebbe's home burned",T1:"The great fire",M0:"Fires in Lubavitch",VL0:"Destroyed the homes of the Rebbeim",VR0:"Destroyed many homes",M1:"After the Tzemach Tzedek's time"},cards:[
  {n:"5592",p:"🔥",img:"fb_lubavitch_5",f:"A fire destroyed the Mitteler Rebbe's home and the homes of Beis Harav.",s:L},
  {n:"5616–5618",p:"🔥",img:"fb_lubavitch_12",f:"Almost the whole town burned.",s:L},
  {n:"5628",p:"🔥",img:"fb_lubavitch_13",f:"The chotzer burned, and the Rebbe Maharash then built the large zal.",s:L},
  {n:"5681",p:"🔥",img:"fb_lubavitch_12",f:"A fire in Nissan destroyed the homes.",s:L}]},
 {title:"Learning in Lubavitch",b:{T0:"The first Rebbe buried in Lubavitch",T1:"Born, lived and passed away in Lubavitch",M0:"Buried in Lubavitch",VL0:"Founded by the Tzemach Tzedek",VR0:"Built by the Rebbe Maharash",M1:"Places of learning",VL1:"A yeshiva",VR1:"Bochurim learned there from 5661",B:"Founded in 5657"},cards:[
  {n:"The Tzemach Tzedek",p:"👴",img:"fb_lubavitch_4",f:"He passed away on Yud-Gimmel Nissan 5626.",s:L},
  {n:"The Rebbe Maharash",p:"👴",img:"fb_lubavitch_13",f:"The only Rebbe born, living and passing away in Lubavitch.",s:L},
  {n:"The yeshiva of 5601",p:"📚",img:"fb_lubavitch_4",f:"Harav Yisroel Noach was its rosh yeshiva.",s:L},
  {n:"The groiseh zal",p:"🏛️",img:"fb_lubavitch_6",f:"Built by the Rebbe Maharash after the fire of 5628.",s:L},
  {n:"Tomchei Temimim",p:"🎓",img:"fb_lubavitch_6",f:"The Rebbe Rashab's yeshiva.",s:L}]}]
};
