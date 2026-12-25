const KN="Derher, Kislev 5775: 'The Story of the Kinus Hashluchim'";
module.exports={
meta:{id:"kinus", title:"Kinus Hashluchim", icon:"🤝", blurb:"From 65 shluchim in 5744 to the first international kinus: how the conference of shluchim began."},
items:[
 {n:"The proposal", w:"In Tammuz 5743 Rabbi Yehuda Krinsky proposed a kinus for American shluchim, like the one in Eretz Yisrael. The Rebbe sent it to Merkos.", p:"📝", img:"fb_kinus_0", ev:"A kinus for American shluchim is proposed", y:"5743 (1983)", s:KN},
 {n:"Chof Av 5743", w:"At the farbrengen of Shabbos Chof Av 5743, the Rebbe mentioned the kinus in Yerushalayim and wished the same would happen here.", p:"🥃", img:"fb_kinus_1", ev:"The Rebbe speaks about a kinus at a farbrengen", y:"5743 (1983)", s:KN},
 {n:"The program", w:"On 23 Cheshvan 5744 Rabbi Krinsky sent the Rebbe the program, and the Rebbe wrote a bracha for great success.", p:"✉️", img:"fb_kinus_2", ev:"The Rebbe blesses the kinus program", y:"5744 (1983)", s:KN},
 {n:"The first kinus", w:"About 65 shluchim came to the first American kinus, on Shabbos Mevorchim Kislev 5744. The Shabbos Toldos farbrengen opened it.", p:"🤝", img:"fb_kinus_3", ev:"The first kinus for American shluchim", y:"5744 (1983)", s:KN},
 {n:"A press in 770", w:"At the 5745 kinus, with about ninety shluchim, a printing press was set up on the top floor of 770 to print a special Tanya.", p:"🖨️", img:"fb_kinus_4", ev:"A Tanya is printed in 770 during the kinus", y:"5745 (1984)", s:KN},
 {n:"$200 for each shliach", w:"In 5746 the Rebbe had each shliach given $200 for personal and family needs.", p:"💵", img:"fb_kinus_5", ev:"Each shliach receives $200", y:"5746 (1985)", s:KN},
 {n:"The Shluchim Office", w:"The 5747 kinus drew about 250 shluchim and moved to Oholei Torah. The Rebbe announced the Shluchim Office.", p:"🏢", img:"fb_kinus_6", ev:"The Rebbe announces the Shluchim Office", y:"5747 (1986)", s:KN},
 {n:"The first international kinus", w:"About 600 shluchim came on Friday night to the first international kinus, in 5748. The Rebbe offered to pay up to half the travel costs.", p:"🌍", img:"fb_kinus_7", ev:"The first international Kinus Hashluchim", y:"5748 (1987)", s:KN}],
chrono:{prompt:"Put these in order, from the proposal to the first international kinus.", order:[0,2,3,4,6,7], anchorIndex:0, fact:"In four years the kinus grew from about 65 shluchim to about 600.", s:KN},
tot:{prompt:"In 5744–5746, or in 5747–5749?", a:"5744–5746", b:"5747–5749", cards:[
 {i:3, t:"About 65 shluchim", ans:"a", f:"The first kinus, 5744.", s:KN},
 {i:6, t:"The Shluchim Office is announced", ans:"b", f:"5747.", s:KN},
 {i:4, t:"A Tanya printed on the top floor of 770", ans:"a", f:"5745.", s:KN},
 {i:6, t:"About 250 shluchim at Oholei Torah", ans:"b", f:"5747.", s:KN},
 {i:5, t:"$200 for each shliach's family", ans:"a", f:"5746.", s:KN},
 {i:7, t:"Up to half the travel costs", ans:"b", f:"5748.", s:KN},
 {i:3, t:"The shluchim sign a pidyon, and the Rebbe answers", ans:"a", f:"The day after the first kinus, 5744.", s:KN},
 {i:7, t:"Two dollars for each shliach and shlucha", ans:"b", f:"5749.", s:KN}]},
ko:[
 {q:"Which came first?", a:7, b:0, ans:"b", v:"5743 · 5748", f:"The first proposal came four years before the international kinus.", s:KN},
 {q:"About 65 shluchim. Which?", a:3, b:4, ans:"a", v:"The first kinus", f:"Shabbos Mevorchim Kislev 5744.", s:KN},
 {q:"$200 each. Which?", a:6, b:5, ans:"b", v:"5746", f:"For each shliach's personal and family needs.", s:KN},
 {q:"The Shluchim Office. Which?", a:6, b:4, ans:"a", v:"5747", f:"Announced by the Rebbe at that kinus.", s:KN},
 {q:"Up to half the travel costs. Which?", a:3, b:7, ans:"b", v:"The first international kinus", f:"5748.", s:KN}],
where:{q:"Where was the first kinus for American shluchim held?", lat:40.6690, lng:-73.9428, full:3, zero:1500, label:"770 Eastern Parkway", f:"At 770, with the Shabbos Toldos farbrengen opening it.", s:KN, world:1},
when:{q:"In what year was the first kinus for American shluchim?", era:"am", ans:5744, lo:5744, hi:5744, min:5730, max:5760, zero:8, f:"Shabbos Mevorchim Kislev 5744.", s:KN},
links:[
 {title:"Behind the first kinus",b:{T0:"Proposed the kinus",T1:"His remark led to the roll call",M0:"Part of the first kinus story"},cards:[
  {n:"Rabbi Yehuda Krinsky",p:"🧔",img:"fb_kinus_0",f:"He proposed it in Tammuz 5743 and sent the program on 23 Cheshvan 5744.",s:KN},
  {n:"Rabbi Sholom Posner",p:"🧔",img:"fb_kinus_8",f:"His remark at the 5744 session led to the yearly roll call at the banquet.",s:KN}]},
 {title:"How many came",b:{T0:"Shluchim at the first American kinus",T1:"Shluchim in 5747",M0:"How many came",VL0:"At a first kinus",VR0:"From 5747 on",B:"Friday night at the first international kinus"},cards:[
  {n:"65",p:"🔢",img:"fb_kinus_3",f:"About that many came to the main session in 5744.",s:KN},
  {n:"250",p:"🔢",img:"fb_kinus_6",f:"About that many came in 5747.",s:KN},
  {n:"600",p:"🔢",img:"fb_kinus_7",f:"About that many came on Friday night in 5748.",s:KN}]},
 {title:"For the kinus",b:{T0:"On the top floor of 770",T1:"For each shliach's family",M0:"In 5745–5746",VL0:"Printed in 770",VR0:"Dollar amounts",M1:"For the kinus"},cards:[
  {n:"The printing press",p:"🖨️",img:"fb_kinus_4",f:"Set up in 770 during the 5745 kinus.",s:KN},
  {n:"$200",p:"💵",img:"fb_kinus_5",f:"Given to each shliach in 5746.",s:KN},
  {n:"A special Tanya",p:"📘",img:"fb_kinus_9",f:"Its first pages came off the press in 770.",s:KN},
  {n:"$36",p:"💵",img:"fb_kinus_10",f:"The fee was changed to a minimal thirty-six dollars.",s:KN}]},
 {title:"Year by year",b:{T0:"Shabbos Toldos opened it",T1:"The first international kinus",M0:"A first kinus",VL0:"Under 100 shluchim",VR0:"Hundreds of shluchim",M1:"Something new began",VL1:"Before 5747",VR1:"The Rebbe announced something for the shluchim",B:"$200 for each shliach"},cards:[
  {n:"5744",p:"🤝",img:"fb_kinus_3",f:"About 65 shluchim.",s:KN},
  {n:"5748",p:"🌍",img:"fb_kinus_7",f:"About 600 shluchim on Friday night.",s:KN},
  {n:"5745",p:"🖨️",img:"fb_kinus_4",f:"About ninety shluchim, and a Tanya printed in 770.",s:KN},
  {n:"5747",p:"🏢",img:"fb_kinus_6",f:"About 250 shluchim, and the Shluchim Office.",s:KN},
  {n:"5746",p:"💵",img:"fb_kinus_5",f:"The Rebbe said he too was a shliach of his father-in-law.",s:KN}]}]
};
