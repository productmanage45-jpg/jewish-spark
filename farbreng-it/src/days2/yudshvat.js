const S="Derher, Shevat 5784: 'Yud Shevat 5710–5711'";
module.exports={
meta:{id:"yudshvat", title:"Yud Shevat", icon:"👑", blurb:"The histalkus of the Frierdiker Rebbe, a year of waiting, and the first maamar, Basi Legani."},
items:[
 {n:"The histalkus", w:"The Frierdiker Rebbe was nistalek on Shabbos Parshas Bo, 10 Shevat 5710, at 7:45 in the morning.", p:"🕯️", img:"fb_yudshvat_0", ev:"The Frierdiker Rebbe is nistalek", y:"5710 (1950)", s:S},
 {n:"The last farbrengen", w:"The Frierdiker Rebbe's last farbrengen was on Yud-Tes Kislev 5710, Chag HaGeulah.", p:"🥃", img:"fb_yudshvat_1", ev:"The Frierdiker Rebbe's last farbrengen", y:"5710 (1949)", s:S},
 {n:"Basi Legani 5710", w:"Released the evening before the histalkus, in honor of the yahrtzeit of Rebbetzin Rivkah on 10 Shevat.", p:"📜", img:"fb_yudshvat_2", ev:"The maamar Basi Legani 5710 is released", y:"5710 (1950)", s:S},
 {n:"The levaya", w:"At 12:30 PM on 11 Shevat the aron was brought out of 770. The crowd was so large that it was moved into the hearse on Brooklyn Avenue.", p:"🚶", img:"fb_yudshvat_3", ev:"The levaya of the Frierdiker Rebbe", y:"5710 (1950)", s:S},
 {n:"The pan at the Ohel", w:"On Beis Iyar 5710 a minyan of elder Chassidim and yungerleit read a pan at the Ohel, asking the Frierdiker Rebbe to inspire the Rebbe to accept the nesius.", p:"✉️", img:"fb_yudshvat_4", ev:"A minyan reads a pan at the Ohel for the Rebbe to accept", y:"5710 (1950)", s:S},
 {n:"The 770 mortgage", w:"At the end of Iyar 5710 Reb Yossel Robinson paid off what was left of the mortgage on 770.", p:"🏛️", img:"fb_yudshvat_5", ev:"The 770 mortgage is paid off", y:"5710 (1950)", s:S},
 {n:"The ksav hiskashrus", w:"On Chof-Daled Teves 5711 elder Chassidim brought the Rebbe a ksav hiskashrus. The Rebbe asked them to leave, saying it had nothing to do with him.", p:"✍️", img:"fb_yudshvat_6", ev:"Elder Chassidim present a ksav hiskashrus", y:"5711 (1951)", s:S},
 {n:"Basi Legani 5711", w:"On Yud Shevat 5711, at 10:40 PM, the Rebbe said his first maamar, Basi Legani, and formally accepted the nesius.", p:"👑", img:"fb_yudshvat_7", ev:"The Rebbe says his first maamar, Basi Legani", y:"5711 (1951)", s:S}],
chrono:{prompt:"Put these in order, from Kislev 5710 to Shevat 5711.", order:[1,0,4,5,6,7], anchorIndex:1, fact:"Between the histalkus and the first maamar was exactly one year, to the day.", s:S},
tot:{prompt:"Did it happen in 5710 or in 5711?", a:"5710", b:"5711", cards:[
 {i:1, t:"The Frierdiker Rebbe's last farbrengen, on Yud-Tes Kislev", ans:"a", f:"Yud-Tes Kislev 5710, two months before the histalkus.", s:S},
 {i:6, t:"Newspapers report that the Chassidim crowned a new Rebbe", ans:"b", f:"New York's Jewish papers wrote it on 26 Teves 5711.", s:S},
 {i:4, t:"A minyan reads a pan at the Ohel asking the Rebbe to accept", ans:"a", f:"Beis Iyar 5710.", s:S},
 {i:7, t:"The first maamar, at 10:40 at night", ans:"b", f:"Yud Shevat 5711.", s:S},
 {i:5, t:"Reb Yossel Robinson pays off the mortgage on 770", ans:"a", f:"End of Iyar 5710.", s:S},
 {i:6, t:"The Rebbe asks elder Chassidim to take their ksav hiskashrus and leave", ans:"b", f:"Chof-Daled Teves 5711.", s:S},
 {i:4, t:"The Rebbe begins accepting panim to read at the Ohel", ans:"a", f:"He began on Lag B'omer 5710.", s:S},
 {i:7, t:"The Frierdiker Rebbe's first yahrtzeit", ans:"b", f:"Yud Shevat 5711, the same day the Rebbe accepted the nesius.", s:S}]},
ko:[
 {q:"Which came first?", a:1, b:4, ans:"a", v:"Kislev 5710 · Iyar 5710", f:"The last farbrengen was in Kislev; the pan at the Ohel was read five months later.", s:S},
 {q:"Which was said at 10:40 PM?", a:6, b:7, ans:"b", v:"Basi Legani, Yud Shevat 5711", f:"The Rebbe began the maamar at 10:40 PM on Motzei Yud Shevat.", s:S},
 {q:"The Rebbe asked them to leave. Which?", a:6, b:4, ans:"a", v:"The ksav hiskashrus", f:"The Rebbe said the ksav hiskashrus had nothing to do with him.", s:S},
 {q:"Reb Yossel Robinson. Which?", a:3, b:5, ans:"b", v:"He paid off the 770 mortgage", f:"He paid the rest of the mortgage at the end of Iyar 5710.", s:S},
 {q:"Released the night before the histalkus. Which?", a:2, b:7, ans:"a", v:"Basi Legani 5710", f:"It came out for Rebbetzin Rivkah's yahrtzeit, which is also 10 Shevat.", s:S}],
where:{q:"Where did the Rebbe say his first maamar, Basi Legani?", lat:40.6690, lng:-73.9428, full:3, zero:1500, label:"770 Eastern Parkway, Brooklyn", f:"At the farbrengen in 770 for the Frierdiker Rebbe's first yahrtzeit.", s:S, world:1},
when:{q:"In what year did the Rebbe say his first maamar?", era:"am", ans:5711, lo:5711, hi:5711, min:5690, max:5760, zero:20, f:"Yud Shevat 5711, one year after the histalkus.", s:S},
links:[
 {title:"Shabbos morning, 10 Shevat",b:{T0:"Recognized a massive heart attack",T1:"Said all day by a minyan",M0:"Shabbos, 10 Shevat 5710"},cards:[
  {n:"Dr. Avrohom Seligson",p:"🩺",img:"fb_yudshvat_8",f:"He recognized that the Frierdiker Rebbe was having a massive heart attack.",s:S},
  {n:"Tehillim in his room",p:"📖",img:"fb_yudshvat_9",f:"The Rebbe arranged a minyan to say Tehillim in the Frierdiker Rebbe's room all day.",s:S}]},
 {title:"A year of waiting",b:{T0:"Read on Beis Iyar",T1:"Began on Lag B'omer",M0:"At the Ohel",VL0:"In the spring of 5710",VR0:"Something the Rebbe agreed to",B:"The Rebbe let it be printed"},cards:[
  {n:"The pan at the Ohel",p:"✉️",img:"fb_yudshvat_4",f:"A minyan asked the Frierdiker Rebbe to inspire the Rebbe to accept the nesius.",s:S},
  {n:"Accepting panim",p:"📝",img:"fb_yudshvat_10",f:"From Lag B'omer 5710 the Rebbe accepted panim to read at the Ohel.",s:S},
  {n:"The Shabbos Mevorchim Sivan farbrengen",p:"🥃",img:"fb_yudshvat_11",f:"It was written up, and the Rebbe gave permission to print it.",s:S}]},
 {title:"The week of shiva",b:{T0:"Many Chassidim turned to the Rebbe",T1:"Heard stories on the fourth day",M0:"During the shiva",VL0:"Right after the histalkus",VR0:"The Rebbe explained them",M1:"Teachings of the Frierdiker Rebbe"},cards:[
  {n:"Shiva",p:"🕯️",img:"fb_yudshvat_3",f:"During the shiva the question of who would lead came up, and many turned to the Rebbe.",s:S},
  {n:"Reb Yitzchok Dubov",p:"🧔",img:"fb_yudshvat_12",f:"On the fourth day of shiva the Rebbe told him stories and explained three hanhagos he asked about.",s:S},
  {n:"The Yud-Tes Kislev 5710 sichos",p:"📘",img:"fb_yudshvat_1",f:"At the end of shiva the Rebbe printed them, with a preface addressed to anash.",s:S},
  {n:"Three hanhagos",p:"🔍",img:"fb_yudshvat_13",f:"Reb Yitzchok Dubov asked about three of the Frierdiker Rebbe's hanhagos, and the Rebbe explained them.",s:S}]},
 {title:"From one Basi Legani to the next",b:{T0:"Released the night before the histalkus",T1:"The Frierdiker Rebbe's last farbrengen",M0:"Before the histalkus",VL0:"A maamar named Basi Legani",VR0:"In the winter months",M1:"In 5711",VL1:"About the Rebbe becoming Rebbe",VR1:"About Chof-Daled Teves 5711",B:"Reported in New York's Jewish papers"},cards:[
  {n:"Basi Legani 5710",p:"📜",img:"fb_yudshvat_2",f:"Released for Rebbetzin Rivkah's yahrtzeit, 10 Shevat.",s:S},
  {n:"Yud-Tes Kislev 5710",p:"🥃",img:"fb_yudshvat_1",f:"The Frierdiker Rebbe's last farbrengen.",s:S},
  {n:"Basi Legani 5711",p:"👑",img:"fb_yudshvat_7",f:"The Rebbe's first maamar, said at 10:40 PM on Yud Shevat 5711.",s:S},
  {n:"The ksav hiskashrus",p:"✍️",img:"fb_yudshvat_6",f:"Elder Chassidim presented it on Chof-Daled Teves 5711; the Rebbe asked them to leave.",s:S},
  {n:"The newspapers",p:"📰",img:"fb_yudshvat_13",f:"On 26 Teves 5711 they reported that the Chassidim had crowned a new Rebbe on 24 Teves.",s:S}]}]
};
