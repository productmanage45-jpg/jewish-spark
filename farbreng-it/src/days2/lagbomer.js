const S="Derher, Iyar 5774: Lag B'omer throughout the years", T="Derher, Adar 5777: 'On the Front Lines'";
module.exports={
meta:{id:"lagbomer", title:"Lag B'omer Parades", icon:"🎏", blurb:"From a handful of children in 5703 to tens of thousands on Eastern Parkway and parades around the world."},
items:[
 {n:"The first rally", w:"The first Lag B'omer rally was held in 5703, with only a handful of children.", p:"🧒", img:"fb_lagbomer_0", ev:"The first Lag B'omer rally", y:"5703 (1943)", s:S},
 {n:"Ani Maamin", w:"In 5713 the Rebbe came out to a Lag B'omer rally for the first time in his nesius. Singing 'Ani Maamin' became a tradition.", p:"🎶", img:"fb_lagbomer_1", ev:"The Rebbe comes to a Lag B'omer rally for the first time", y:"5713 (1953)", s:S},
 {n:"The first parade", w:"The first real parade was in 5716. Eastern Parkway was closed to traffic, and children came in groups of twenty, each with two madrichim.", p:"🚌", img:"fb_lagbomer_2", ev:"The first real Lag B'omer parade; Eastern Parkway is closed", y:"5716 (1956)", s:S},
 {n:"The Baal Shem Tov's 200th", w:"The parade of 5720 marked 200 years since the histalkus of the Baal Shem Tov.", p:"🕯️", img:"fb_lagbomer_3", ev:"The parade marks 200 years since the Baal Shem Tov", y:"5720 (1960)", s:S},
 {n:"On the radio", w:"In 5727, before the Six-Day War, the Rebbe spoke about Eretz Yisrael and promised victory. It was broadcast on WEVD, the first time the Rebbe's voice was heard on the radio.", p:"📻", img:"fb_lagbomer_4", ev:"The Rebbe's sicha is broadcast on the radio for the first time", y:"5727 (1967)", s:S},
 {n:"A million children", w:"In 5740 hundreds of parades were held around the world and over a million children said Shema together. About 20,000 came to 770.", p:"🌍", img:"fb_lagbomer_5", ev:"Hundreds of parades around the world", y:"5740 (1980)", s:S},
 {n:"Skywriting", w:"The parade of 5747 was carried live by satellite, and a plane wrote a salute to the Rebbe in the sky.", p:"✈️", img:"fb_lagbomer_6", ev:"The parade goes out live by satellite", y:"5747 (1987)", s:S},
 {n:"The coins", w:"In 5750 the Rebbe gave out specially minted coins, made in under a week. The parade was broadcast live worldwide.", p:"🪙", img:"fb_lagbomer_7", ev:"The Rebbe gives out specially minted coins", y:"5750 (1990)", s:S}],
chrono:{prompt:"Put these in order, from the first rally to the last parade.", order:[0,1,2,4,5,7], anchorIndex:0, fact:"From the first rally to the coins of 5750 is 47 years.", s:S},
tot:{prompt:"Before or after 5730?", a:"Before 5730", b:"After 5730", cards:[
 {i:2, t:"Eastern Parkway is closed for the first time", ans:"a", f:"5716.", s:S},
 {i:5, t:"Over a million children say Shema together", ans:"b", f:"5740.", s:S},
 {i:4, t:"The Rebbe's voice is heard on the radio", ans:"a", f:"5727, on WEVD.", s:S},
 {i:6, t:"A plane writes in the sky", ans:"b", f:"5747.", s:S},
 {i:2, t:"Over eighty buses bring public school children", ans:"a", f:"5717, when the parade was opened to all Jewish public school children.", s:S},
 {i:7, t:"Coins minted in under a week", ans:"b", f:"5750.", s:S},
 {i:3, t:"Marking 200 years since the Baal Shem Tov", ans:"a", f:"5720.", s:S},
 {i:5, t:"The Rebbe stays at the parade for three full hours", ans:"b", f:"5743.", s:S}]},
ko:[
 {q:"Which came first?", a:2, b:0, ans:"b", v:"5703 · 5716", f:"The first rally came 13 years before the first real parade.", s:S},
 {q:"Broadcast on WEVD. Which?", a:4, b:6, ans:"a", v:"5727", f:"The first time the Rebbe's voice was on the radio.", s:S},
 {q:"Over a million children. Which?", a:5, b:1, ans:"a", v:"5740", f:"Hundreds of parades around the world said Shema together.", s:S},
 {q:"Made in under a week. Which?", a:6, b:7, ans:"b", v:"The coins of 5750", f:"The Rebbe gave them out at the parade.", s:S},
 {q:"The first time the Rebbe came out to a rally as Rebbe. Which?", a:1, b:2, ans:"a", v:"5713", f:"'Ani Maamin' became a Lag B'omer tradition that year.", s:S}],
where:{q:"Where was the first real Lag B'omer parade held?", lat:40.6690, lng:-73.9428, full:3, zero:1500, label:"Eastern Parkway, by 770", f:"Eastern Parkway was closed to traffic and the children were bused to 770.", s:S, world:1},
when:{q:"In what year was the first real Lag B'omer parade?", era:"am", ans:5716, lo:5716, hi:5716, min:5700, max:5760, zero:15, f:"5716.", s:S},
links:[
 {title:"Before the parades",b:{T0:"Began on Chol Hamoed Pesach 5702",T1:"Began in 5703 with a handful of children",M0:"Gatherings for children"},cards:[
  {n:"Mesibos Shabbos",p:"🍬",img:"fb_lagbomer_8",f:"Shabbos gatherings for children that later reached over ten thousand.",s:S},
  {n:"The Lag B'omer rally",p:"🧒",img:"fb_lagbomer_0",f:"The first one, in 5703, before there were parades.",s:S}]},
 {title:"The early parades",b:{T0:"Eastern Parkway closed for the first time",T1:"Opened to all public school children",M0:"Real parades",VL0:"Children came by bus",VR0:"In the 5710s",B:"Marked 200 years since the Baal Shem Tov"},cards:[
  {n:"5716",p:"🚌",img:"fb_lagbomer_2",f:"Groups of twenty, each with two madrichim, were bused to 770.",s:S},
  {n:"5717",p:"🚍",img:"fb_lagbomer_9",f:"Over eighty buses came to Crown Heights.",s:S},
  {n:"5720",p:"🕯️",img:"fb_lagbomer_3",f:"The Baal Shem Tov's histalkus was in 5520.",s:S}]},
 {title:"The Rebbe speaks",b:{T0:"Promised victory before the Six-Day War",T1:"The Rebbe stayed three full hours",M0:"The Rebbe spoke to the children",VL0:"On WEVD radio",VR0:"In the 5740s",M1:"Heard far beyond 770"},cards:[
  {n:"5727",p:"📻",img:"fb_lagbomer_4",f:"The Rebbe spoke about Eretz Yisrael weeks before the war.",s:S},
  {n:"5743",p:"⏱️",img:"fb_lagbomer_10",f:"The Rebbe was at the parade for a full three hours.",s:S},
  {n:"The first radio broadcast",p:"🎙️",img:"fb_lagbomer_11",f:"5727 was the first time the Rebbe's voice was heard on the radio.",s:S},
  {n:"5747",p:"🛰️",img:"fb_lagbomer_6",f:"Carried live by satellite, with a skywriting salute.",s:S}]},
 {title:"Lag B'omer 5740",b:{T0:"Hundreds of parades worldwide",T1:"$120 for 120 parades",M0:"In 5740",VL0:"Over a million children",VR0:"Money from the Rebbe",M1:"At 770 too",VL1:"Said aloud at the parade",VR1:"In front of 770",B:"The last one was in Russian"},cards:[
  {n:"Parades worldwide",p:"🌍",img:"fb_lagbomer_5",f:"In 5740 hundreds of parades were held around the world.",s:S},
  {n:"The Rebbe's dollars",p:"💵",img:"fb_lagbomer_12",f:"$120 for 120 American parades, $30 for 30 in South America and $300 for New York.",s:S},
  {n:"Shema Yisrael",p:"🙌",img:"fb_lagbomer_13",f:"Over a million children said Shema together on Lag B'omer 5740.",s:S},
  {n:"The New York parade",p:"🎏",img:"fb_lagbomer_9",f:"About 20,000 came, the largest Lag B'omer crowd until then.",s:S},
  {n:"Four sichos",p:"🗣️",img:"fb_lagbomer_10",f:"The Rebbe spoke four sichos that day; the last was in Russian.",s:S}]}]
};
