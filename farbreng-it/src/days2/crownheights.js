const C="Derher, Cheshvan 5777: 'Crown Heights: The Rebbe's Effort to Uphold the Neighborhood'";
module.exports={
meta:{id:"crownheights", title:"Crown Heights", icon:"🏘️", blurb:"When Jews fled Brooklyn, the Rebbe said: stay. The story of the neighborhood of nessi doreinu."},
items:[
 {n:"Rosh Hashanah 5725", w:"A diary from Tishrei 5725 describes thousands lining Eastern Parkway on Rosh Hashanah afternoon.", p:"🛣️", img:"fb_crownheights_0", ev:"Thousands line Eastern Parkway on Rosh Hashanah", y:"5725 (1964)", s:C},
 {n:"The scare", w:"At the end of 5725 a real estate scare began, and many Jewish families fled Crown Heights.", p:"🏃", img:"fb_crownheights_1", ev:"Many Jewish families leave Crown Heights", y:"5725 (1965)", s:C},
 {n:"Mayor Lindsay", w:"On 5 Kislev 5729 Mayor John Lindsay of New York had yechidus with the Rebbe.", p:"🏛️", img:"fb_crownheights_2", ev:"Mayor John Lindsay has yechidus", y:"5729 (1968)", s:C},
 {n:"Acharon Shel Pesach 5729", w:"At the farbrengen of Acharon Shel Pesach 5729 the Rebbe spoke publicly about Jews fleeing their neighborhoods. Selling homes to non-Jews there, he said, is forbidden.", p:"🗣️", img:"fb_crownheights_3", ev:"The Rebbe speaks out against leaving the neighborhood", y:"5729 (1969)", s:C},
 {n:"Day camps", w:"On Acharon Shel Pesach 5730 the Rebbe asked Chassidim to put Crown Heights first, and day camps opened there for the first time.", p:"⛺", img:"fb_crownheights_4", ev:"Day camps open in Crown Heights for the first time", y:"5730 (1970)", s:C},
 {n:"The Chevra", w:"On Shabbos Mikeitz 5731 the Rebbe announced the 'Chevra' to buy homes, with shares at $500.", p:"🏠", img:"fb_crownheights_5", ev:"The Rebbe announces a fund to buy homes", y:"5731 (1970)", s:C},
 {n:"A wedding answer", w:"In 5739 Reb Gershon Ber Jacobson asked for a haskama for a wedding outside Crown Heights. The Rebbe answered that it would weaken the effort to build the neighborhood.", p:"💍", img:"fb_crownheights_6", ev:"The Rebbe asks that weddings stay in Crown Heights", y:"5739 (1979)", s:C},
 {n:"Nessi doreinu's neighborhood", w:"In 5747 the Rebbe called Crown Heights the neighborhood of nessi doreinu, and said he watches over it.", p:"🏘️", img:"fb_crownheights_7", ev:"'The neighborhood of nessi doreinu'", y:"5747 (1987)", s:C}],
chrono:{prompt:"Put these in order, from Rosh Hashanah 5725 to 5747.", order:[0,1,2,3,5,6], anchorIndex:0, fact:"By 5729 almost all Jews outside Lubavitch had left the neighborhood.", s:C},
tot:{prompt:"Before Acharon Shel Pesach 5729, or after?", a:"Before", b:"After", cards:[
 {i:0, t:"Thousands line Eastern Parkway on Rosh Hashanah", ans:"a", f:"Tishrei 5725.", s:C},
 {i:3, t:"Rav Moshe Feinstein writes that he agrees with the Rebbe", ans:"b", f:"In the next issue of Hapardes.", s:C},
 {i:1, t:"A real estate scare", ans:"a", f:"End of 5725.", s:C},
 {i:4, t:"Day camps in Crown Heights for the first time", ans:"b", f:"5730.", s:C},
 {i:2, t:"Mayor Lindsay's yechidus", ans:"a", f:"5 Kislev 5729.", s:C},
 {i:5, t:"Shares at $500 to buy homes", ans:"b", f:"Shabbos Mikeitz 5731.", s:C},
 {i:6, t:"The Rebbe hopes others will make weddings in Crown Heights", ans:"a", f:"His reply to Rabbi Avrohom Gerlitzky, early 5729.", s:C},
 {i:6, t:"A wedding outside Crown Heights would weaken the neighborhood", ans:"b", f:"The Rebbe's answer in 5739.", s:C}]},
ko:[
 {q:"Which came first?", a:5, b:0, ans:"b", v:"5725 · 5731", f:"The scare began years before the Chevra.", s:C},
 {q:"Mayor John Lindsay. Which?", a:2, b:3, ans:"a", v:"Yechidus, 5 Kislev 5729", f:"Months before the Rebbe spoke publicly.", s:C},
 {q:"Shares at $500. Which?", a:4, b:5, ans:"b", v:"The Chevra", f:"Announced on Shabbos Mikeitz 5731.", s:C},
 {q:"Day camps for the first time. Which?", a:4, b:6, ans:"a", v:"5730", f:"After the Rebbe asked Chassidim to put Crown Heights first.", s:C},
 {q:"Rav Moshe Feinstein agreed. Which?", a:2, b:3, ans:"b", v:"The 5729 sicha", f:"He wrote so in Hapardes.", s:C}],
where:{q:"Which neighborhood did the Rebbe ask Jews not to leave?", lat:40.6681, lng:-73.9442, full:2, zero:1500, label:"Crown Heights, Brooklyn", f:"The neighborhood around 770.", s:C, world:1},
when:{q:"In what year did the Rebbe first speak publicly about not leaving Crown Heights?", era:"am", ans:5729, lo:5729, hi:5729, min:5715, max:5760, zero:8, f:"Acharon Shel Pesach 5729.", s:C},
links:[
 {title:"City Hall",b:{T0:"Yechidus on 5 Kislev 5729",T1:"The mayor's aide the Rebbe wrote to",M0:"From New York City Hall"},cards:[
  {n:"Mayor John Lindsay",p:"🏛️",img:"fb_crownheights_2",f:"He had yechidus with the Rebbe.",s:C},
  {n:"Sid Davidoff",p:"✉️",img:"fb_crownheights_8",f:"At the end of 5730 the Rebbe wrote to him about strengthening Crown Heights.",s:C}]},
 {title:"Acharon Shel Pesach",b:{T0:"The Rebbe speaks about the flight",T1:"Day camps open",M0:"Acharon Shel Pesach",VL0:"About selling homes",VR0:"In the 5730s",B:"'Banishes Hashem from where He dwells'"},cards:[
  {n:"5729",p:"🗣️",img:"fb_crownheights_3",f:"Selling homes to non-Jews is forbidden.",s:C},
  {n:"5730",p:"⛺",img:"fb_crownheights_4",f:"Put the welfare of Crown Heights first.",s:C},
  {n:"5732",p:"🏚️",img:"fb_crownheights_9",f:"The Rebbe said selling Jewish homes banishes Hashem from where He dwells.",s:C}]},
 {title:"Staying put",b:{T0:"The Rebbe hoped they'd be in Crown Heights",T1:"Shares at $500",M0:"Ways to strengthen the neighborhood",VL0:"About weddings",VR0:"Buying houses",M1:"Staying in Crown Heights"},cards:[
  {n:"Weddings",p:"💍",img:"fb_crownheights_6",f:"The Rebbe encouraged making simchos in Crown Heights.",s:C},
  {n:"The Chevra",p:"🏠",img:"fb_crownheights_5",f:"Announced on Shabbos Mikeitz 5731.",s:C},
  {n:"Reb Gershon Ber Jacobson",p:"📰",img:"fb_crownheights_10",f:"The Rebbe answered him that a wedding outside Crown Heights would weaken the neighborhood.",s:C},
  {n:"Homes",p:"🏡",img:"fb_crownheights_11",f:"Keeping houses in Jewish hands was the heart of the campaign.",s:C}]},
 {title:"Year by year",b:{T0:"Almost all other Jews had left",T1:"The Chevra was announced",M0:"Before 5735",VL0:"Acharon Shel Pesach sichos",VR0:"About houses for Jews",M1:"In the 5730s",VL1:"Said by the Rebbe in public",VR1:"After 5732",B:"'The neighborhood of nessi doreinu'"},cards:[
  {n:"5729",p:"📅",img:"fb_crownheights_3",f:"The Rebbe spoke out on Acharon Shel Pesach.",s:C},
  {n:"5731",p:"📅",img:"fb_crownheights_5",f:"Shares at $500 to buy homes.",s:C},
  {n:"5730",p:"📅",img:"fb_crownheights_4",f:"Day camps opened, after the Acharon Shel Pesach sicha.",s:C},
  {n:"5735",p:"📅",img:"fb_crownheights_12",f:"The Rebbe spoke about the missed chance to house Jewish immigrants in empty homes.",s:C},
  {n:"5747",p:"📅",img:"fb_crownheights_7",f:"The Rebbe said he watches over the neighborhood.",s:C}]}]
};
