const K="Derher, Tishrei 5779: 'The founding of Kfar Chabad'";
module.exports={
meta:{id:"kfarchabad", title:"Kfar Chabad", icon:"🌾", blurb:"A village for refugees from Russia: Shazar, Safiriyya, stone houses and a charter from the Frierdiker Rebbe."},
items:[
 {n:"A yechidus at 770", w:"In 5708 Zalman Shazar had yechidus with the Frierdiker Rebbe at 770, where the idea of a Chabad village came up.", p:"🚪", img:"fb_kfarchabad_0", ev:"Shazar's yechidus with the Frierdiker Rebbe", y:"5708 (1948)", s:K},
 {n:"Nachlas Binyamin", w:"On Yud-Tes Kislev 5709 Shazar came to the farbrengen at the Nachlas Binyamin shul in Tel Aviv, and the committee raised the idea with him.", p:"🥃", img:"fb_kfarchabad_1", ev:"The village is discussed at a Yud-Tes Kislev farbrengen", y:"5709 (1948)", s:K},
 {n:"The final approval", w:"Toward the end of Kislev 5709 the Frierdiker Rebbe gave his final approval and bracha in a letter.", p:"✉️", img:"fb_kfarchabad_2", ev:"The Frierdiker Rebbe approves the village", y:"5709 (1948)", s:K},
 {n:"The first families", w:"In the middle of Iyar 5709 the first families arrived and found the village in ruins.", p:"🏚️", img:"fb_kfarchabad_3", ev:"The first families arrive", y:"5709 (1949)", s:K},
 {n:"A Sefer Torah and a charter", w:"A few days after Lag B'omer 5709 Reb Avraham Pariz came with a Sefer Torah and the Frierdiker Rebbe's letter with the village's 'charter'.", p:"📜", img:"fb_kfarchabad_4", ev:"A Sefer Torah and the charter arrive", y:"5709 (1949)", s:K},
 {n:"The inauguration", w:"On Yud-Beis Tammuz 5709 Kfar Chabad was officially opened at a grand farbrengen led by Levi Eshkol.", p:"🎉", img:"fb_kfarchabad_5", ev:"Kfar Chabad is officially opened", y:"5709 (1949)", s:K},
 {n:"A new name", w:"In Av 5715 the village's legal name was changed from Shafrir to Kfar Chabad.", p:"🪧", img:"fb_kfarchabad_6", ev:"Shafrir is renamed Kfar Chabad", y:"5715 (1955)", s:K},
 {n:"770 in Kfar Chabad", w:"A copy of 770 was built in the village and dedicated on 15 Tammuz 5746.", p:"🏛️", img:"fb_kfarchabad_7", ev:"The copy of 770 is dedicated", y:"5746 (1986)", s:K}],
chrono:{prompt:"Put these in order, from the idea to the copy of 770.", order:[0,1,3,5,6,7], anchorIndex:0, fact:"It took just over a year from Shazar's yechidus to the village opening.", s:K},
tot:{prompt:"Before Kfar Chabad was officially opened on Yud-Beis Tammuz 5709, or after?", a:"Before", b:"After", cards:[
 {i:0, t:"Shazar's yechidus at 770", ans:"a", f:"5708.", s:K},
 {i:6, t:"Gemara by paraffin lamp, with no electricity yet", ans:"b", f:"Elul 5709.", s:K},
 {i:1, t:"A farbrengen at the Nachlas Binyamin shul", ans:"a", f:"Yud-Tes Kislev 5709.", s:K},
 {i:6, t:"The name Shafrir is changed", ans:"b", f:"Av 5715.", s:K},
 {i:2, t:"A letter with the final approval", ans:"a", f:"End of Kislev 5709.", s:K},
 {i:7, t:"A copy of 770 is dedicated", ans:"b", f:"15 Tammuz 5746.", s:K},
 {i:3, t:"The first families find ruins", ans:"a", f:"Mid-Iyar 5709.", s:K},
 {i:6, t:"Tochelet becomes part of Kfar Chabad", ans:"b", f:"The Mizrachi half was absorbed into Kfar Chabad later.", s:K}]},
ko:[
 {q:"Which came first?", a:5, b:0, ans:"b", v:"5708 · Tammuz 5709", f:"The idea came up a year before the opening.", s:K},
 {q:"Led by Levi Eshkol. Which?", a:5, b:4, ans:"a", v:"The inauguration", f:"Yud-Beis Tammuz 5709.", s:K},
 {q:"From Shafrir to Kfar Chabad. Which?", a:7, b:6, ans:"b", v:"The new name, Av 5715", f:"Six years after the village opened.", s:K},
 {q:"Reb Avraham Pariz brought it. Which?", a:4, b:3, ans:"a", v:"A Sefer Torah and the charter", f:"A few days after Lag B'omer 5709.", s:K},
 {q:"At the Nachlas Binyamin shul. Which?", a:2, b:1, ans:"b", v:"The Yud-Tes Kislev farbrengen", f:"Shazar came, and the committee spoke to him.", s:K}],
where:{q:"Where was Kfar Chabad built?", lat:31.9886, lng:34.8519, full:5, zero:300, label:"Kfar Chabad, near Lod", f:"On the site of the abandoned village of Safiriyya, near Lod.", s:K, world:1},
when:{q:"In what year was Kfar Chabad founded?", era:"am", ans:5709, lo:5709, hi:5709, min:5690, max:5740, zero:10, f:"5709. It opened on Yud-Beis Tammuz.", s:K},
links:[
 {title:"The land",b:{T0:"An abandoned village near Lod",T1:"The half given to Mizrachi",M0:"Later part of Kfar Chabad"},cards:[
  {n:"Safiriyya",p:"🏚️",img:"fb_kfarchabad_3",f:"Mizrachi offered it on condition the residents join Mizrachi; the Chassidim refused.",s:K},
  {n:"Tochelet",p:"🌾",img:"fb_kfarchabad_8",f:"Levi Eshkol split the village, and this half was later absorbed into Kfar Chabad.",s:K}]},
 {title:"The officials",b:{T0:"Met the Frierdiker Rebbe in 5708",T1:"Led the opening farbrengen",M0:"Israeli leaders",VL0:"Suggested a place for the village",VR0:"Involved in splitting the village",B:"Offered Safiriyya on a condition"},cards:[
  {n:"Zalman Shazar",p:"🎩",img:"fb_kfarchabad_9",f:"He suggested Meron; the Frierdiker Rebbe wanted the center of the country.",s:K},
  {n:"Levi Eshkol",p:"🏛️",img:"fb_kfarchabad_10",f:"Then director of the Jewish Agency; he divided Safiriyya in two.",s:K},
  {n:"Mizrachi",p:"📋",img:"fb_kfarchabad_11",f:"It offered the village if the residents joined Mizrachi.",s:K}]},
 {title:"The first months",b:{T0:"Fixed up for the first families",T1:"Where the others lived",M0:"Homes of the first settlers",VL0:"In 5709",VR0:"While the village was being built",M1:"Before the village was ready"},cards:[
  {n:"70 stone houses",p:"🧱",img:"fb_kfarchabad_3",f:"The settlers made 70 stone buildings fit to live in.",s:K},
  {n:"Clay huts",p:"🛖",img:"fb_kfarchabad_12",f:"The other families lived in them at first.",s:K},
  {n:"Paraffin lamps",p:"🪔",img:"fb_kfarchabad_13",f:"In Elul 5709 Rabbi Schneur Zalman Garelick learned Gemara with settlers by their light.",s:K},
  {n:"Six months",p:"⏳",img:"fb_kfarchabad_8",f:"The first work to set up Kfar Chabad took a full six months.",s:K}]},
 {title:"From the Frierdiker Rebbe",b:{T0:"Brought a Sefer Torah",T1:"Sent to Eretz Yisrael at the end of Nissan 5709",M0:"Sent by the Frierdiker Rebbe",VL0:"Arrived after Lag B'omer 5709",VR0:"In 5709",M1:"Letters from the Frierdiker Rebbe",VL1:"Founding the village",VR1:"Steps to opening Kfar Chabad",B:"The village was officially opened"},cards:[
  {n:"Reb Avraham Pariz",p:"🧔",img:"fb_kfarchabad_4",f:"He came a few days after Lag B'omer with a Sefer Torah and a letter.",s:K},
  {n:"Rashag",p:"✈️",img:"fb_kfarchabad_9",f:"The Frierdiker Rebbe sent him to Eretz Yisrael at the end of Nissan 5709.",s:K},
  {n:"The charter",p:"📜",img:"fb_kfarchabad_4",f:"The Frierdiker Rebbe's letter setting out the village.",s:K},
  {n:"The approval letter",p:"✉️",img:"fb_kfarchabad_2",f:"His final approval and bracha, at the end of Kislev 5709.",s:K},
  {n:"Yud-Beis Tammuz 5709",p:"🎉",img:"fb_kfarchabad_5",f:"The grand opening farbrengen.",s:K}]}]
};
