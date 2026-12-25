const T="Derher, Adar 5777: 'On the Front Lines: The Founding of Tzivos Hashem'", TN="Tanach: Bereishis 23; Shmuel II 24", TH="Tzivos Hashem: Our History";
module.exports={
meta:{id:"tzivos", title:"Tzivos Hashem", icon:"🎖️", blurb:"Twelve pesukim, rallies at the holy places, 'We Want Moshiach Now', and an army of Jewish children."},
items:[
 {n:"The Twelve Pesukim", w:"Chosen when the Rebbe launched Mivtza Chinuch on Shabbos Mevorchim Iyar 5736.", p:"📜", img:"fb_tzivos_0", ev:"The Twelve Pesukim are chosen", y:"5736 (1976)", s:T},
 {n:"Veheishiv lev avos", w:"At a surprise farbrengen on Erev Rosh Chodesh Nissan 5740 the Rebbe announced a new mivtza for children: 'Veheishiv lev avos al banim'.", p:"👨‍👧", img:"fb_tzivos_1", ev:"The Rebbe announces 'Veheishiv lev avos al banim'", y:"5740 (1980)", s:T},
 {n:"The matzah ball contest", w:"On Pesach 5740 a children's matzah ball contest reached more than fifty thousand children.", p:"🥣", img:"fb_tzivos_2", ev:"A matzah ball contest reaches 50,000 children", y:"5740 (1980)", s:T},
 {n:"Three rallies", w:"On Shabbos Ki Savo 5740 the Rebbe asked for children's rallies at the Kosel, Me'aras Hamachpela, Kever Rochel and 770.", p:"📣", img:"fb_tzivos_3", ev:"The Rebbe asks for three children's rallies", y:"5740 (1980)", s:T},
 {n:"'Tzivos Hashem'", w:"At the rally in 770 on Chol Hamoed Sukkos 5741, the Rebbe's letter used the name 'Tzivos Hashem' for the first time. The Rebbe came in person.", p:"🎖️", img:"fb_tzivos_4", ev:"The name 'Tzivos Hashem' is used for the first time", y:"5741 (1980)", s:T},
 {n:"We Want Moshiach Now", w:"On Simchas Torah 5741, after a children's hakafa, the crowd sang until about 3 AM, chanting 'We Want Moshiach Now'.", p:"🎉", img:"fb_tzivos_5", ev:"'We Want Moshiach Now' until 3 AM on Simchas Torah", y:"5741 (1980)", s:T},
 {n:"The first mailing", w:"On Chanukah 5741 the first mailing went out: ID cards, wallets, booklets and a letter, all addressed by hand.", p:"📬", img:"fb_tzivos_6", ev:"The first Tzivos Hashem mailing goes out", y:"5741 (1980)", s:T},
 {n:"The ranks", w:"The Rebbe edited the staff's system of ranks before approving it, and blessed the children that every private should become an officer.", p:"⭐", img:"fb_tzivos_7", ev:"The Rebbe approves the ranks", y:"5741 (1980)", s:T}],
chrono:{prompt:"Put these in order, from the Twelve Pesukim to the first mailing.", order:[0,1,3,4,5,6], anchorIndex:0, fact:"The name came only after almost five years of children's mivtzoim.", s:T},
tot:{prompt:"Before or after the name 'Tzivos Hashem' was first used, on Chol Hamoed Sukkos 5741?", a:"Before", b:"After", cards:[
 {i:0, t:"The Twelve Pesukim are chosen", ans:"a", f:"Iyar 5736.", s:T},
 {i:5, t:"Chanting 'We Want Moshiach Now' until 3 AM", ans:"b", f:"Simchas Torah 5741, days after the rally.", s:T},
 {i:2, t:"A matzah ball contest for 50,000 children", ans:"a", f:"Pesach 5740.", s:T},
 {i:6, t:"ID cards and wallets in the mail", ans:"b", f:"Chanukah 5741.", s:T},
 {i:3, t:"Rallies at Kever Rochel and Me'aras Hamachpela", ans:"a", f:"Asked for on Shabbos Ki Savo 5740.", s:T},
 {i:7, t:"The Rebbe edits the system of ranks", ans:"b", f:"Chanukah 5741.", s:T},
 {i:1, t:"'Veheishiv lev avos al banim' is announced", ans:"a", f:"Erev Rosh Chodesh Nissan 5740.", s:T},
 {i:6, t:"Rabbi Yerachmiel Benjaminson becomes director", ans:"b", f:"Late 5741.", s:T}]},
ko:[
 {q:"Which came first?", a:6, b:0, ans:"b", v:"5736 · 5741", f:"The Twelve Pesukim came almost five years before the first mailing.", s:T},
 {q:"More than 50,000 children. Which?", a:2, b:3, ans:"a", v:"The matzah ball contest", f:"Pesach 5740.", s:T},
 {q:"At Kever Rochel and Me'aras Hamachpela. Which?", a:6, b:3, ans:"b", v:"The rallies", f:"The Rebbe asked for them at the end of 5740.", s:T},
 {q:"Until about 3 AM. Which?", a:5, b:4, ans:"a", v:"Simchas Torah 5741", f:"The crowd chanted 'We Want Moshiach Now'.", s:T},
 {q:"Addressed by hand. Which?", a:6, b:7, ans:"a", v:"The first mailing", f:"Chanukah 5741.", s:T}],
where:{q:"Where was the rally at which the name 'Tzivos Hashem' was first used?", lat:40.6690, lng:-73.9428, full:3, zero:1500, label:"770 Eastern Parkway", f:"The last rally of the series, on Chol Hamoed Sukkos, was in 770, and the Rebbe came in person.", s:T, world:1},
when:{q:"In what year was the name 'Tzivos Hashem' first used?", era:"am", ans:5741, lo:5741, hi:5741, min:5720, max:5760, zero:10, f:"Chol Hamoed Sukkos 5741.", s:T},
links:[
 {title:"The first officers",b:{T0:"Given mashke 'for Tzivos Hashem'",T1:"Appointed director",M0:"Led Tzivos Hashem at the start"},cards:[
  {n:"Rabbi Yaakov Yehuda Hecht",p:"🧔",img:"fb_tzivos_8",f:"On Simchas Torah 5741 the Rebbe gave him mashke and asked for a rally that Wednesday.",s:T},
  {n:"Rabbi Yerachmiel Benjaminson",p:"🧔",img:"fb_tzivos_9",f:"Appointed director at a meeting of Lubavitch mosdos in 5741.",s:T}]},
 {title:"Rally at the holy places",b:{T0:"Near Beis Lechem",T1:"In Chevron",M0:"Kevarim of the Avos and Imahos",VL0:"Close to Yerushalayim",VR0:"Bought with money in Tanach",B:"In the Old City of Yerushalayim"},cards:[
  {n:"Kever Rochel",p:"🕍",img:"fb_tzivos_10",f:"One of the places the Rebbe asked for a children's rally.",s:T},
  {n:"Me'aras Hamachpela",p:"🪨",img:"fb_tzivos_11",f:"Avraham bought it for 400 shekel; a rally was held there too.",s:TN},
  {n:"The Kosel",p:"🧱",img:"fb_tzivos_12",f:"Dovid Hamelech bought the place of the Beis Hamikdash from Aravna.",s:TN}]},
 {title:"Sukkos 5741",b:{T0:"On Shemini Atzeres",T1:"On Chol Hamoed",M0:"In Tishrei 5741",VL0:"At hakafos",VR0:"The Rebbe's letter, read aloud",M1:"Words that became Tzivos Hashem's"},cards:[
  {n:"The fifth hakafa",p:"💃",img:"fb_tzivos_5",f:"Children were honored with the fifth hakafa, and the Rebbe took a Sefer Torah.",s:T},
  {n:"The 770 rally",p:"📣",img:"fb_tzivos_4",f:"The last of the three rallies; the Rebbe came in person.",s:T},
  {n:"We Want Moshiach Now",p:"🎶",img:"fb_tzivos_13",f:"Chanted at the children's hakafa on Simchas Torah and later Tzivos Hashem's motto.",s:T},
  {n:"The name",p:"🎖️",img:"fb_tzivos_4",f:"'Tzivos Hashem' appeared first in the Rebbe's letter at the 770 rally.",s:T}]},
 {title:"Building the army",b:{T0:"Came with wallets",T1:"The Rebbe edited it before approving",M0:"Chanukah 5741",VL0:"In the first mailing",VR0:"Every private should become an officer",M1:"Brought Torah to children",VL1:"Made by bochurim after Shabbos Toldos",VR1:"Part of the new army",B:"Designed under the Rebbe's eye"},cards:[
  {n:"ID cards",p:"🪪",img:"fb_tzivos_6",f:"Sent to every new soldier in the first mailing.",s:T},
  {n:"The ranks",p:"⭐",img:"fb_tzivos_7",f:"The Rebbe edited the staff's proposal before approving it.",s:T},
  {n:"The booklets",p:"📗",img:"fb_tzivos_0",f:"After the Rebbe asked why they were late, bochurim printed the Yud Beis Pesukim booklets.",s:T},
  {n:"The Chanukah rally",p:"🕎",img:"fb_tzivos_8",f:"The Rebbe blessed the children that every private should become an officer.",s:T},
  {n:"The emblem",p:"🛡️",img:"fb_tzivos_9",f:"Bochurim began work on it after Shabbos Toldos 5741.",s:TH}]}]
};
