const B="Derher, Shevat 5781: 'The Rebbe in Berlin'", CC="Derher, Sivan 5777: 'The Complete Story of Chof-Ches Sivan'", RB="Derher, Shevat 5778: 'Rebbetzin Chaya Mushka, A Biographical Sketch'";
module.exports={
meta:{id:"berlin", title:"The Rebbe in Berlin", icon:"🎓", blurb:"The university, the Rabbiner Seminar, a semicha learned overnight, and leaving Germany in 5693."},
items:[
 {n:"Arriving in Berlin", w:"The Rebbe came to Berlin on 3 Teves 5688, during the Agudas Yisroel world conference, as the Frierdiker Rebbe's representative.", p:"🚉", img:"fb_berlin_0", ev:"The Rebbe arrives in Berlin", y:"5688 (1927)", s:B},
 {n:"A visiting student", w:"On 7 Iyar 5688 the Friedrich Wilhelm University listed the Rebbe as a visiting student.", p:"🎓", img:"fb_berlin_1", ev:"The university lists the Rebbe as a visiting student", y:"5688 (1928)", s:B},
 {n:"The wedding", w:"The chasuna was on Yud-Daled Kislev 5689 in Warsaw, and the Rebbe and Rebbetzin then came back to Berlin.", p:"💍", img:"fb_berlin_2", ev:"The chasuna in Warsaw", y:"5689 (1928)", s:RB},
 {n:"At the station", w:"On 23 Tammuz 5689 the Frierdiker Rebbe stopped in Berlin, and the Rebbe and Rebbetzin met him at the station.", p:"🚂", img:"fb_berlin_3", ev:"The Frierdiker Rebbe stops in Berlin", y:"5689 (1929)", s:B},
 {n:"Daily visits", w:"In the winter of 5693 the Frierdiker Rebbe came to Berlin for medical care, and the Rebbe visited him every day.", p:"🩺", img:"fb_berlin_4", ev:"The Frierdiker Rebbe comes to Berlin for treatment", y:"5693 (1932)", s:B},
 {n:"Hitler", w:"On 3 Shevat 5693 Hitler became Chancellor of Germany, and anti-Semitism rose quickly.", p:"⚠️", img:"fb_berlin_5", ev:"Hitler becomes Chancellor", y:"5693 (1933)", s:B},
 {n:"To France", w:"In the winter of 5693 the Rebbe and Rebbetzin left Germany for France.", p:"🗼", img:"fb_berlin_6", ev:"The Rebbe and Rebbetzin leave for France", y:"5693 (1933)", s:B},
 {n:"Fleeing Paris", w:"When the Nazis invaded France in Sivan 5700, the Rebbe and Rebbetzin fled Paris for Vichy.", p:"🚗", img:"fb_berlin_7", ev:"They flee Paris", y:"5700 (1940)", s:CC}],
chrono:{prompt:"Put these in order, from arriving in Berlin to fleeing Paris.", order:[0,1,2,3,5,7], anchorIndex:0, fact:"The Rebbe lived in Berlin for about five years.", s:B},
tot:{prompt:"Torah, or university?", a:"Torah", b:"University", cards:[
 {i:1, t:"Shiurim at the Rabbiner Seminar", ans:"a", f:"The Rebbe often went there to learn and hear shiurim.", s:B},
 {i:1, t:"Physics lectures by Professor Walther Nernst", ans:"b", f:"In his first two years.", s:B},
 {i:1, t:"A Rambam shiur at Rabbi Wohlgemuth's home on Friday night", ans:"a", f:"The seminar's dean gave it.", s:B},
 {i:1, t:"'A very good lecturer': Professor Schrödinger", ans:"b", f:"The Rebbe's comment about him.", s:B},
 {i:1, t:"Learning 'Pinui Atzmos Meisim' by heart overnight", ans:"a", f:"For his semicha test with Rabbi Weinberg.", s:B},
 {i:1, t:"Listed as a visiting student on 7 Iyar 5688", ans:"b", f:"At the Friedrich Wilhelm University.", s:B},
 {i:0, t:"Letters with the Rogatchover Gaon", ans:"a", f:"The Rebbe wrote to him from Berlin.", s:B},
 {i:1, t:"A certificate needed for the Government Library", ans:"b", f:"That is why the Rebbe asked for semicha.", s:B}]},
ko:[
 {q:"Which came first?", a:5, b:0, ans:"b", v:"5688 · 5693", f:"The Rebbe was in Berlin five years before Hitler took power.", s:B},
 {q:"During the Agudas Yisroel conference. Which?", a:0, b:1, ans:"a", v:"Arriving in Berlin", f:"3 Teves 5688.", s:B},
 {q:"23 Tammuz 5689. Which?", a:3, b:4, ans:"a", v:"Meeting at the station", f:"The Frierdiker Rebbe stopped in Berlin.", s:B},
 {q:"3 Shevat 5693. Which?", a:6, b:5, ans:"b", v:"Hitler becomes Chancellor", f:"The Rebbe and Rebbetzin left that winter.", s:B},
 {q:"The Rebbe came every day. Which?", a:4, b:2, ans:"a", v:"The Frierdiker Rebbe's treatment", f:"Winter 5693.", s:B}],
where:{q:"Where did the Rebbe and Rebbetzin move when they left Germany?", lat:48.8566, lng:2.3522, full:5, zero:1500, label:"Paris, France", f:"They left Germany for France in the winter of 5693.", s:B, world:1},
when:{q:"In what year did the Rebbe and Rebbetzin leave Germany?", era:"am", ans:5693, lo:5693, hi:5693, min:5680, max:5710, zero:8, f:"Winter 5693, soon after Hitler came to power.", s:B},
links:[
 {title:"Teachers in Berlin",b:{T0:"Head of the Rabbiner Seminar",T1:"Gave a Rambam shiur on Friday nights",M0:"Rabbis of the Rabbiner Seminar"},cards:[
  {n:"Rabbi Yechiel Yaakov Weinberg",p:"🧔",img:"fb_berlin_8",f:"He tested the Rebbe for semicha on his own kuntres.",s:B},
  {n:"Rabbi Dr. Yosef Wohlgemuth",p:"🧔",img:"fb_berlin_9",f:"The seminar's dean; the Rebbe came to his shiur at home.",s:B}]},
 {title:"Professors",b:{T0:"Introductory physics, the first two years",T1:"'A very good lecturer'",M0:"Professors in Berlin",VL0:"Physicists",VR0:"Mentioned by the Rebbe",B:"Where the Rebbe was a visiting student"},cards:[
  {n:"Walther Nernst",p:"🔬",img:"fb_berlin_10",f:"The Rebbe went to his introductory physics lectures.",s:B},
  {n:"Erwin Schrödinger",p:"⚛️",img:"fb_berlin_11",f:"The Rebbe called him a very good lecturer.",s:B},
  {n:"Friedrich Wilhelm University",p:"🎓",img:"fb_berlin_1",f:"It listed the Rebbe as a visiting student on 7 Iyar 5688.",s:B}]},
 {title:"Daily life",b:{T0:"Nusach Ari, over an hour's walk",T1:"Never missed a day, said Rabbi Soloveitchik",M0:"Part of the Rebbe's day",VL0:"Where the Rebbe went to daven or learn",VR0:"Every day",M1:"Somewhere in Berlin"},cards:[
  {n:"The Dombrover shtiebel",p:"🕍",img:"fb_berlin_12",f:"Where the Rebbe mostly davened.",s:B},
  {n:"The mikveh",p:"💧",img:"fb_berlin_13",f:"Rabbi Yosef Ber Soloveitchik said the Rebbe went every day.",s:B},
  {n:"The Rabbiner Seminar",p:"🏛️",img:"fb_berlin_8",f:"The Rebbe often went there to learn and hear shiurim.",s:B},
  {n:"Visiting the Frierdiker Rebbe",p:"🩺",img:"fb_berlin_4",f:"In winter 5693 the Rebbe came to him every day.",s:B}]},
 {title:"5688",b:{T0:"The Rebbe arrived",T1:"Listed as a visiting student",M0:"In 5688",VL0:"In Teves 5688",VR0:"In Iyar 5688",M1:"Sent or written from Berlin",VL1:"Torah written by the Rebbe",VR1:"Messages sent from Berlin",B:"The Rebbe wrote to him from Berlin"},cards:[
  {n:"3 Teves 5688",p:"🚉",img:"fb_berlin_0",f:"The Rebbe arrived during the Agudas Yisroel conference.",s:B},
  {n:"7 Iyar 5688",p:"🎓",img:"fb_berlin_1",f:"The university listed him as a visiting student.",s:B},
  {n:"The first Berlin reshima",p:"📝",img:"fb_berlin_12",f:"Dated 'Teves. 88. Berlin.'",s:B},
  {n:"The telegram for Rabbi Slonim",p:"📨",img:"fb_berlin_9",f:"In Iyar 5688 the Rebbe telegraphed for his Latvian entry invitation, and it came soon after.",s:B},
  {n:"The Rogatchover Gaon",p:"✉️",img:"fb_berlin_13",f:"The Rebbe corresponded with him while in Berlin.",s:B}]}]
};
