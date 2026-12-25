const CC="Derher, Sivan 5777: 'The Complete Story of Chof-Ches Sivan'", NW="Derher, Sivan 5778: 'The New World'", HY="Hayom Yom, Kehos 5703";
module.exports={
meta:{id:"america", title:"Chof-Ches Sivan", icon:"🚢", blurb:"From Paris to Vichy and Nice, a year waiting for visas, and the Serpa Pinto to New York."},
items:[
 {n:"War breaks out", w:"Germany invaded Poland around Rosh Hashanah 5700. The Rebbe and Rebbetzin were then living in Paris.", p:"⚔️", img:"fb_america_0", ev:"World War II breaks out; the Rebbe is in Paris", y:"5700 (1939)", s:CC},
 {n:"The Frierdiker Rebbe arrives", w:"The Frierdiker Rebbe escaped through Riga and arrived in New York on 9 Adar II 5700.", p:"🗽", img:"fb_america_1", ev:"The Frierdiker Rebbe arrives in New York", y:"5700 (1940)", s:CC},
 {n:"Fleeing Paris", w:"At the beginning of Sivan 5700 the Nazis invaded France. The Rebbe and Rebbetzin fled and reached Vichy as Shavuos came in.", p:"🚂", img:"fb_america_2", ev:"The Rebbe and Rebbetzin flee Paris for Vichy", y:"5700 (1940)", s:CC},
 {n:"An esrog from Italy", w:"In Nice, for Sukkos 5701, the Rebbe got an esrog after a trip to Italy.", p:"🍋", img:"fb_america_3", ev:"Sukkos in Nice, with an esrog from Italy", y:"5701 (1940)", s:CC},
 {n:"The visas", w:"After months of telegrams and a State Department refusal, the visas finally arrived on 20 Nissan 5701.", p:"🛂", img:"fb_america_4", ev:"The visas arrive", y:"5701 (1941)", s:CC},
 {n:"The Serpa Pinto", w:"On 17 Sivan 5701 the Rebbe and Rebbetzin boarded the Serpa Pinto in Lisbon, bound for New York.", p:"🚢", img:"fb_america_5", ev:"They board the Serpa Pinto in Lisbon", y:"5701 (1941)", s:CC},
 {n:"Chof-Ches Sivan", w:"The ship docked on Monday morning, Chof-Ches Sivan 5701. At 770 the Rebbe gave shalom aleichem to the bochurim.", p:"⚓", img:"fb_america_6", ev:"The Rebbe and Rebbetzin arrive in New York", y:"5701 (1941)", s:CC},
 {n:"The first farbrengen", w:"On the Thursday night after he arrived, the Rebbe held his first farbrengen in America. It went on until about 3 AM.", p:"🥃", img:"fb_america_7", ev:"The Rebbe's first farbrengen in America", y:"5701 (1941)", s:CC}],
chrono:{prompt:"Put these in order, from the outbreak of war to New York.", order:[0,1,2,4,5,6], anchorIndex:0, fact:"Getting the visas took about a year from when they fled Paris.", s:CC},
tot:{prompt:"Did it happen in 5700 or in 5701?", a:"5700", b:"5701", cards:[
 {i:0, t:"War breaks out while the Rebbe is in Paris", ans:"a", f:"Around Rosh Hashanah 5700.", s:CC},
 {i:3, t:"Sukkos in Nice, with an esrog from Italy", ans:"b", f:"Sukkos 5701.", s:CC},
 {i:1, t:"The Frierdiker Rebbe reaches New York", ans:"a", f:"9 Adar II 5700.", s:CC},
 {i:4, t:"The visas finally arrive", ans:"b", f:"20 Nissan 5701.", s:CC},
 {i:2, t:"Arriving in Vichy as Shavuos comes in", ans:"a", f:"Shavuos 5700.", s:CC},
 {i:5, t:"Boarding a ship in Lisbon", ans:"b", f:"17 Sivan 5701.", s:CC},
 {i:2, t:"The Nazis invade France", ans:"a", f:"Beginning of Sivan 5700.", s:CC},
 {i:7, t:"A farbrengen until 3 AM, days after arriving", ans:"b", f:"Sivan 5701.", s:CC}]},
ko:[
 {q:"Which came first?", a:5, b:2, ans:"b", v:"Sivan 5700 · Sivan 5701", f:"They fled Paris a year before they sailed.", s:CC},
 {q:"Reached as Shavuos came in. Which?", a:2, b:3, ans:"a", v:"Vichy", f:"They arrived in Vichy right at Shavuos 5700.", s:CC},
 {q:"20 Nissan 5701. Which?", a:4, b:6, ans:"a", v:"The visas", f:"A telegram on Purim had said they would come on 20 Nissan, and they did.", s:CC},
 {q:"Went on until about 3 AM. Which?", a:6, b:7, ans:"b", v:"The first farbrengen", f:"The Thursday night after the Rebbe arrived.", s:CC},
 {q:"In Lisbon. Which?", a:5, b:2, ans:"a", v:"Boarding the Serpa Pinto", f:"17 Sivan 5701.", s:CC}],
where:{q:"Where did the Rebbe and Rebbetzin board the ship to America?", lat:38.7223, lng:-9.1393, full:5, zero:1500, label:"Lisbon, Portugal", f:"They boarded the Serpa Pinto in Lisbon on 17 Sivan 5701.", s:CC, world:1},
when:{q:"In what year did the Rebbe and Rebbetzin sail to America?", era:"am", ans:5701, lo:5701, hi:5701, min:5680, max:5730, zero:15, f:"5701. They docked on Chof-Ches Sivan.", s:CC},
links:[
 {title:"After Paris",b:{T0:"Reached as Shavuos came in",T1:"Where they spent Sukkos 5701",M0:"Where they stayed after fleeing Paris"},cards:[
  {n:"Vichy",p:"🏨",img:"fb_america_8",f:"They stayed there until the end of Tammuz 5700.",s:CC},
  {n:"Nice",p:"🌊",img:"fb_america_9",f:"There the Rebbe got an esrog from Italy for Sukkos 5701.",s:CC}]},
 {title:"The visa case",b:{T0:"Ruled the Rebbe ineligible for a non-quota visa",T1:"Took up the case and suggested Marseilles",M0:"Part of the visa case",VL0:"In 5701",VR0:"From Teves 5701 on",B:"The day the visas came"},cards:[
  {n:"The State Department",p:"🏛️",img:"fb_america_10",f:"It ruled against the Rebbe at the beginning of Cheshvan 5701.",s:CC},
  {n:"HIAS",p:"🤝",img:"fb_america_11",f:"It took up the case in Teves 5701.",s:CC},
  {n:"20 Nissan 5701",p:"🛂",img:"fb_america_4",f:"The visas arrived, as a Purim telegram had said they would.",s:CC}]},
 {title:"The crossing",b:{T0:"Where they boarded",T1:"Where they landed",M0:"Ports of the Serpa Pinto",VL0:"Leaving Europe",VR0:"Arriving in America",M1:"Dates in Sivan 5701"},cards:[
  {n:"Lisbon",p:"🚢",img:"fb_america_5",f:"The Rebbe wrote a reshima there, dated a day before they sailed.",s:CC},
  {n:"New York",p:"🗽",img:"fb_america_6",f:"Family met them at the pier, and the bochurim at 770.",s:CC},
  {n:"17 Sivan 5701",p:"📅",img:"fb_america_12",f:"They boarded the Serpa Pinto.",s:CC},
  {n:"Chof-Ches Sivan 5701",p:"📅",img:"fb_america_6",f:"A Monday morning, when the ship docked.",s:CC}]},
 {title:"A new force",b:{T0:"For Jewish education",T1:"Prints seforim",M0:"The Rebbe was put in charge",VL0:"One of three new mosdos",VR0:"Published by Kehos",M1:"From the early 5700s",VL1:"Founded by the Frierdiker Rebbe",VR1:"Carries the Frierdiker Rebbe's words",B:"Declared 'America is no different'"},cards:[
  {n:"Merkos L'Inyonei Chinuch",p:"🏫",img:"fb_america_13",f:"One of the three mosdos the Frierdiker Rebbe founded and gave the Rebbe to lead.",s:NW},
  {n:"Kehos",p:"📚",img:"fb_america_12",f:"The publishing house, also put under the Rebbe.",s:NW},
  {n:"Machne Israel",p:"⛺",img:"fb_america_13",f:"The third of the new mosdos.",s:NW},
  {n:"Hayom Yom",p:"📅",img:"fb_america_10",f:"The Rebbe arranged it, with a saying of the Frierdiker Rebbe for each day, and Kehos printed it.",s:HY},
  {n:"The Frierdiker Rebbe",p:"👴",img:"fb_america_1",f:"He said 'America iz nisht andersh' and set out to make America a home for Torah.",s:NW}]}]
};
