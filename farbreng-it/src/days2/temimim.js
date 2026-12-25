const L="Derher, Elul 5784: 'The Capital: The Story of the Town of Lubavitch'", CP="Chabadpedia: Yeshivas Tomchei Tmimim", CH="Chabad.org: 15 Elul", D85="Derher, Kislev 5785: 'The Bochur Who Only Learned Chassidus'", SH="Chabad.org: 'The Rebbe's Shtetl'", AN="Anash.org: Tomchei Tmimim Zhembin";
module.exports={
meta:{id:"temimim", title:"Tomchei Temimim", icon:"🎓", blurb:"The Rebbe Rashab's yeshiva: nigleh and Chassidus together, from Lubavitch to Schedrin and Kremenchug."},
items:[
 {n:"The first yeshiva", w:"In 5601 the Tzemach Tzedek founded a yeshiva in Lubavitch, with his son Harav Yisroel Noach as rosh yeshiva.", p:"📚", img:"fb_temimim_0", ev:"The Tzemach Tzedek founds a yeshiva in Lubavitch", y:"5601 (1841)", s:L},
 {n:"The announcement", w:"On 15 Elul 5657, at the sheva brachos of the Frierdiker Rebbe, the Rebbe Rashab announced a new yeshiva.", p:"📣", img:"fb_temimim_1", ev:"The Rebbe Rashab announces Tomchei Temimim", y:"5657 (1897)", s:CH},
 {n:"Eighteen talmidim", w:"On 17 Elul 5657 the Rebbe Rashab chose the first eighteen talmidim and gave them to Reb Shmuel Gronem Esterman to learn Chassidus.", p:"1️⃣8️⃣", img:"fb_temimim_2", ev:"The first eighteen talmidim are chosen", y:"5657 (1897)", s:CP},
 {n:"Chai Elul 5658", w:"A year after the founding, the first group of talmidim came to the Rebbe Rashab on Chai Elul 5658.", p:"🧑‍🎓", img:"fb_temimim_3", ev:"The first group of talmidim visits the Rebbe Rashab", y:"5658 (1898)", s:D85},
 {n:"The groiseh zal", w:"In 5661 the bochurim began learning in the groiseh zal.", p:"🏛️", img:"fb_temimim_4", ev:"Bochurim begin learning in the groiseh zal", y:"5661 (1901)", s:L},
 {n:"Schedrin", w:"In 5669 the Rebbe Rashab moved the yeshiva's preparatory school to Schedrin.", p:"🏘️", img:"fb_temimim_5", ev:"The preparatory school moves to Schedrin", y:"5669 (1909)", s:SH},
 {n:"Leaving Lubavitch", w:"On 16 Cheshvan 5676 the Rebbe Rashab left Lubavitch for Rostov during World War I.", p:"🚂", img:"fb_temimim_6", ev:"The Rebbe Rashab leaves Lubavitch", y:"5676 (1915)", s:L},
 {n:"Kremenchug", w:"In 5678, after the Russian Revolution, the yeshiva moved to Kremenchug.", p:"🌉", img:"fb_temimim_7", ev:"The yeshiva moves to Kremenchug", y:"5678 (1917)", s:L}],
chrono:{prompt:"Put these in order, from the first yeshiva to Kremenchug.", order:[0,1,3,4,5,7], anchorIndex:0, fact:"Tomchei Temimim was founded 56 years after the Tzemach Tzedek's yeshiva.", s:L},
tot:{prompt:"In Lubavitch, or somewhere else?", a:"Lubavitch", b:"Somewhere else", cards:[
 {i:1, t:"The announcement at the sheva brachos", ans:"a", f:"15 Elul 5657.", s:CH},
 {i:5, t:"The preparatory school", ans:"b", f:"It moved to Schedrin in 5669.", s:SH},
 {i:2, t:"The first eighteen talmidim", ans:"a", f:"Chosen on 17 Elul 5657.", s:CP},
 {i:7, t:"The yeshiva after the Revolution", ans:"b", f:"Kremenchug, 5678.", s:L},
 {i:4, t:"Learning in the groiseh zal", ans:"a", f:"From 5661.", s:L},
 {i:6, t:"Where the Rebbe Rashab went in 5676", ans:"b", f:"Rostov.", s:L},
 {i:3, t:"The first group comes to the Rebbe Rashab", ans:"a", f:"Chai Elul 5658.", s:D85},
 {i:5, t:"The Zhembin branch", ans:"b", f:"One of the yeshiva's branches.", s:AN}]},
ko:[
 {q:"Which came first?", a:1, b:0, ans:"b", v:"5601 · 5657", f:"The Tzemach Tzedek's yeshiva came 56 years earlier.", s:L},
 {q:"Given to Reb Shmuel Gronem Esterman. Which?", a:2, b:3, ans:"a", v:"The first eighteen talmidim", f:"He taught them Chassidus in the order the Rebbe Rashab set.", s:CP},
 {q:"Schedrin. Which?", a:6, b:5, ans:"b", v:"The preparatory school", f:"Moved there in 5669.", s:SH},
 {q:"At sheva brachos. Which?", a:1, b:4, ans:"a", v:"The announcement", f:"The Frierdiker Rebbe's chasuna was that week.", s:CH},
 {q:"After the Russian Revolution. Which?", a:7, b:6, ans:"a", v:"Kremenchug", f:"5678.", s:L}],
where:{q:"Where was Tomchei Temimim founded?", lat:54.87, lng:31.07, full:30, zero:1500, label:"Lubavitch", f:"In the town of Lubavitch.", s:L, world:1},
when:{q:"In what year was Tomchei Temimim founded?", era:"am", ans:5657, lo:5657, hi:5657, min:5620, max:5700, zero:10, f:"15 Elul 5657.", s:CH},
links:[
 {title:"Two parts of Torah",b:{T0:"Gemara and halacha",T1:"The inner part of Torah",M0:"Learned together in Tomchei Temimim"},cards:[
  {n:"Nigleh",p:"📖",img:"fb_temimim_8",f:"Tomchei Temimim was the first yeshiva to join nigleh and Chassidus in one seder.",s:CH},
  {n:"Chassidus",p:"🔥",img:"fb_temimim_9",f:"Learned in the order the Rebbe Rashab arranged.",s:CP}]},
 {title:"The founders",b:{T0:"Founded the yeshiva",T1:"His chasuna was that week",M0:"Built Tomchei Temimim",VL0:"The Rebbe Rashab's order of learning",VR0:"Led the talmidim",B:"Taught the first eighteen Chassidus"},cards:[
  {n:"The Rebbe Rashab",p:"👴",img:"fb_temimim_1",f:"He announced the yeshiva on 15 Elul 5657.",s:CH},
  {n:"The Frierdiker Rebbe",p:"🧔",img:"fb_temimim_10",f:"He and his father founded Tomchei Temimim.",s:AN},
  {n:"Reb Shmuel Gronem Esterman",p:"🧔",img:"fb_temimim_2",f:"The Rebbe Rashab gave him the first talmidim.",s:CP}]},
 {title:"Beyond Lubavitch",b:{T0:"The preparatory school moved there in 5669",T1:"The yeshiva went there in 5678",M0:"Towns outside Lubavitch",VL0:"Branches of Tomchei Temimim",VR0:"After leaving Lubavitch",M1:"In the Russian Empire"},cards:[
  {n:"Schedrin",p:"🏘️",img:"fb_temimim_5",f:"A town founded by the Tzemach Tzedek.",s:SH},
  {n:"Kremenchug",p:"🌉",img:"fb_temimim_7",f:"The yeshiva moved there after the Revolution.",s:L},
  {n:"Zhembin",p:"🏡",img:"fb_temimim_11",f:"One of the branches of Tomchei Temimim.",s:AN},
  {n:"Rostov",p:"🚂",img:"fb_temimim_6",f:"The Rebbe Rashab moved there in 5676.",s:L}]},
 {title:"Elul dates",b:{T0:"The announcement",T1:"The first group visits the Rebbe Rashab",M0:"In Elul",VL0:"The week of the founding",VR0:"The number 18",M1:"The first talmidim were chosen",VL1:"Dates in Elul",VR1:"A number written in Hebrew letters",B:"Marked every year as the founding day"},cards:[
  {n:"15 Elul 5657",p:"📣",img:"fb_temimim_1",f:"At the Frierdiker Rebbe's sheva brachos.",s:CH},
  {n:"Chai Elul 5658",p:"🧑‍🎓",img:"fb_temimim_3",f:"A year after the founding.",s:D85},
  {n:"17 Elul 5657",p:"📅",img:"fb_temimim_12",f:"The first talmidim were chosen.",s:CP},
  {n:"Eighteen",p:"1️⃣8️⃣",img:"fb_temimim_2",f:"The number of talmidim in the first group; in Hebrew, Chai.",s:CP},
  {n:"Tes-Vov Elul",p:"🎓",img:"fb_temimim_13",f:"The day Tomchei Temimim was founded.",s:CH}]}]
};
