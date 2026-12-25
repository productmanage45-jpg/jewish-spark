const B="Derher, Kislev 5778: 'The Beis Chabad: A Permanent Home for Jewish Life'";
module.exports={
meta:{id:"battei", title:"Chabad Houses", icon:"🏠", blurb:"From a key at UCLA to hundreds of new Batei Chabad and Shnas Habinyan."},
items:[
 {n:"England", w:"In 5719 the Rebbe sent Rabbi Nachman Sudak to England to start a Merkos branch.", p:"🇬🇧", img:"fb_battei_0", ev:"Rabbi Nachman Sudak goes to England", y:"5719 (1959)", s:B},
 {n:"Florida", w:"In 5721 Rabbi Avrohom Korf moved to Florida. The Rebbe told him his mission was to fill any gap in Yiddishkeit.", p:"🌴", img:"fb_battei_1", ev:"Rabbi Avrohom Korf goes to Florida", y:"5721 (1961)", s:B},
 {n:"California", w:"In 5725 Rabbi Shlomo Cunin came to California.", p:"🌉", img:"fb_battei_2", ev:"Rabbi Shlomo Cunin comes to California", y:"5725 (1965)", s:B},
 {n:"The UCLA key", w:"In a letter dated 19 Adar 5729 the Rebbe acknowledged getting the key to the Chabad House at UCLA.", p:"🔑", img:"fb_battei_3", ev:"The Rebbe receives the key to the UCLA Chabad House", y:"5729 (1969)", s:B},
 {n:"The Berkeley key", w:"In a letter dated 14 Tammuz 5732 the Rebbe acknowledged getting the key to the Berkeley Chabad House.", p:"🗝️", img:"fb_battei_4", ev:"The Rebbe receives the key to the Berkeley Chabad House", y:"5732 (1972)", s:B},
 {n:"Ann Arbor", w:"On Yud Shevat 5735 the Ann Arbor Chabad House was given until Yud-Aleph Nissan for a groundbreaking or chanukas habayis.", p:"⏰", img:"fb_battei_5", ev:"Ann Arbor is given a deadline", y:"5735 (1975)", s:B},
 {n:"The year's mission", w:"On Simchas Torah 5747 the Rebbe declared that the year's mission was to set up Chabad Houses everywhere. At the kinus, shluchim pledged over 120.", p:"🏗️", img:"fb_battei_6", ev:"The Batei Chabad campaign becomes the year's mission", y:"5747 (1986)", s:B},
 {n:"Shnas Habinyan", w:"On Rosh Hashanah 5749 the Rebbe declared a 'year of building' and asked for a pushka on the wall of every home.", p:"🧱", img:"fb_battei_7", ev:"The Rebbe declares Shnas Habinyan", y:"5749 (1988)", s:B}],
chrono:{prompt:"Put these in order, from England to Shnas Habinyan.", order:[0,1,2,3,4,7], anchorIndex:0, fact:"Thirty years from the first shluchim in this list to Shnas Habinyan.", s:B},
tot:{prompt:"Before 5740, or after?", a:"Before 5740", b:"After 5740", cards:[
 {i:1, t:"'Fill any gap in Yiddishkeit'", ans:"a", f:"Rabbi Korf, 5721.", s:B},
 {i:6, t:"Over 120 new Chabad Houses pledged", ans:"b", f:"The kinus of 5747.", s:B},
 {i:2, t:"Rabbi Shlomo Cunin comes to California", ans:"a", f:"5725.", s:B},
 {i:6, t:"$1,000 toward each new Chabad House", ans:"b", f:"Pledged by the Rebbe in 5747.", s:B},
 {i:3, t:"The key to the first campus Chabad House", ans:"a", f:"UCLA, 5729.", s:B},
 {i:7, t:"A pushka on the wall of every home", ans:"b", f:"Rosh Hashanah 5749.", s:B},
 {i:4, t:"The key from Berkeley", ans:"a", f:"5732.", s:B},
 {i:7, t:"Groundbreaking for the 770 expansion", ans:"b", f:"17 Elul 5748.", s:B}]},
ko:[
 {q:"Which came first?", a:7, b:0, ans:"b", v:"5719 · 5749", f:"Thirty years apart.", s:B},
 {q:"'Fill any gap in Yiddishkeit.' Which?", a:1, b:2, ans:"a", v:"Florida", f:"What the Rebbe told Rabbi Korf in 5721.", s:B},
 {q:"19 Adar 5729. Which?", a:4, b:3, ans:"b", v:"The UCLA key", f:"The first campus Chabad House.", s:B},
 {q:"A deadline of Yud-Aleph Nissan. Which?", a:5, b:4, ans:"a", v:"Ann Arbor, 5735", f:"Given on Yud Shevat.", s:B},
 {q:"$100 to anyone who builds or buys a home. Which?", a:6, b:7, ans:"b", v:"Shnas Habinyan, 5749", f:"The year of building.", s:B}],
where:{q:"Where was the first campus Chabad House?", lat:34.0689, lng:-118.4452, full:5, zero:1500, label:"UCLA, Los Angeles", f:"By the UCLA campus; the Rebbe acknowledged its key on 19 Adar 5729.", s:B, world:1},
when:{q:"In what year did the Rebbe receive the key to the UCLA Chabad House?", era:"am", ans:5729, lo:5729, hi:5729, min:5710, max:5760, zero:8, f:"19 Adar 5729.", s:B},
links:[
 {title:"Keys for the Rebbe",b:{T0:"The first campus Chabad House",T1:"Its key came in 5732",M0:"Chabad Houses in California"},cards:[
  {n:"UCLA",p:"🔑",img:"fb_battei_3",f:"The Rebbe acknowledged its key on 19 Adar 5729.",s:B},
  {n:"Berkeley",p:"🗝️",img:"fb_battei_4",f:"Rabbi Cunin brought the Rebbe its key; the Rebbe wrote on 14 Tammuz 5732.",s:B}]},
 {title:"Early shluchim",b:{T0:"England, 5719",T1:"California, 5725",M0:"Early shluchim",VL0:"Sent before 5725",VR0:"In the United States",B:"Florida, 5721"},cards:[
  {n:"Rabbi Nachman Sudak",p:"🧔",img:"fb_battei_0",f:"He started a Merkos branch in England.",s:B},
  {n:"Rabbi Shlomo Cunin",p:"🧔",img:"fb_battei_2",f:"He later brought the Rebbe the keys to new Chabad Houses.",s:B},
  {n:"Rabbi Avrohom Korf",p:"🧔",img:"fb_battei_1",f:"Told to fill any gap in Yiddishkeit.",s:B}]},
 {title:"5746–5747",b:{T0:"Chabad Houses: the year's mission",T1:"Over 120 new Chabad Houses pledged",M0:"In 5747",VL0:"Launching the campaign",VR0:"For each new Chabad House",M1:"From the Rebbe"},cards:[
  {n:"Simchas Torah 5747",p:"🎉",img:"fb_battei_6",f:"The Rebbe declared the mission of the year.",s:B},
  {n:"The kinus of 5747",p:"🤝",img:"fb_battei_8",f:"Shluchim pledged more than 120 new Chabad Houses.",s:B},
  {n:"Chanukah 5746",p:"🕎",img:"fb_battei_9",f:"The Batei Chabad campaign was first mentioned, during the seforim trial.",s:B},
  {n:"$1,000",p:"💵",img:"fb_battei_10",f:"The Rebbe pledged it toward each new Chabad House.",s:B}]},
 {title:"A year of building",b:{T0:"5749, a year of building",T1:"Asked for in every home",M0:"Rosh Hashanah 5749",VL0:"For building homes",VR0:"In every home or room",M1:"For individuals and families",VL1:"Building",VR1:"Making a home for Torah",B:"Groundbreaking on 17 Elul 5748"},cards:[
  {n:"Shnas Habinyan",p:"🧱",img:"fb_battei_7",f:"The Rebbe declared it on Rosh Hashanah 5749.",s:B},
  {n:"A pushka on the wall",p:"🪙",img:"fb_battei_11",f:"Part of Shnas Habinyan.",s:B},
  {n:"$100",p:"💵",img:"fb_battei_12",f:"Given to anyone who bought or built a home in 5749.",s:B},
  {n:"A personal Beis Chabad",p:"🏡",img:"fb_battei_13",f:"Launched for children at a Tzivos Hashem rally on Chanukah 5747.",s:B},
  {n:"The 770 expansion",p:"🏛️",img:"fb_battei_8",f:"Its groundbreaking was on 17 Elul 5748.",s:B}]}]
};
