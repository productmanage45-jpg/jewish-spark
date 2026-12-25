const HK="Derher, Sivan 5776: 'Gather to Save the Nation: The Wonders of Hakhel'", HT="Derher, Tishrei 5783: Hakhel with the Rebbe";
module.exports={
meta:{id:"hakhel", title:"Hakhel", icon:"👥", blurb:"Every seven years: Hakhel years with the Rebbe, from Mivtza Tefillin to Tzivos Hashem and the four minim."},
items:[
 {n:"A whole year of Hakhel", w:"In 5727 the Rebbe called the whole year a 'shnas Hakhel' for the first time.", p:"📅", img:"fb_hakhel_0", ev:"The Rebbe first calls the whole year 'shnas Hakhel'", y:"5727 (1966)", s:HK},
 {n:"A promise at the parade", w:"At the Lag B'omer parade of 5727 the Rebbe spoke about Eretz Yisrael and promised a great victory.", p:"🎏", img:"fb_hakhel_1", ev:"The Rebbe promises victory at the Lag B'omer parade", y:"5727 (1967)", s:HK},
 {n:"Mivtza Tefillin", w:"The Rebbe launched Mivtza Tefillin on the Shabbos after Lag B'omer 5727.", p:"🙏", img:"fb_hakhel_2", ev:"Mivtza Tefillin is launched", y:"5727 (1967)", s:HK},
 {n:"Children's gatherings", w:"In the summer of 5733 the Rebbe urgently asked for gatherings of Jewish children.", p:"🧒", img:"fb_hakhel_3", ev:"The Rebbe asks for children's gatherings", y:"5733 (1973)", s:HK},
 {n:"The Vov Tishrei letter", w:"In a michtav klali on Vov Tishrei 5734 the Rebbe wrote about the whole year as a year of Hakhel.", p:"✉️", img:"fb_hakhel_4", ev:"The Rebbe's Hakhel letter of Vov Tishrei", y:"5734 (1973)", s:HK},
 {n:"Greater than the Six-Day War", w:"On Shabbos Toldos 5734 the Rebbe called the victory in the Yom Kippur War a miracle greater than the Six-Day War.", p:"✨", img:"fb_hakhel_5", ev:"The Rebbe calls the Yom Kippur War victory a great miracle", y:"5734 (1973)", s:HK},
 {n:"Tzivos Hashem", w:"In Tishrei 5741, a Hakhel year, the Rebbe founded Tzivos Hashem.", p:"🎖️", img:"fb_hakhel_6", ev:"Tzivos Hashem is founded", y:"5741 (1980)", s:HK},
 {n:"Four minim", w:"In the Hakhel year 5748 the Rebbe held all four minim, esrog included, through the whole Hallel instead of just the lulav.", p:"🍋", img:"fb_hakhel_7", ev:"The Rebbe holds all four minim through Hallel", y:"5748 (1987)", s:HT}],
chrono:{prompt:"Put these in order, from 5727 to 5748.", order:[0,3,4,5,6,7], anchorIndex:0, fact:"Hakhel comes every seven years: 5727, 5734, 5741, 5748.", s:HK},
tot:{prompt:"Which Hakhel year: 5727 or 5741?", a:"5727", b:"5741", cards:[
 {i:0, t:"The whole year is called Hakhel for the first time", ans:"a", f:"5727.", s:HK},
 {i:6, t:"Tzivos Hashem is founded", ans:"b", f:"Tishrei 5741.", s:HK},
 {i:1, t:"A promise of victory at the Lag B'omer parade", ans:"a", f:"5727, weeks before the Six-Day War.", s:HK},
 {i:6, t:"A Sefer Torah for children, to finish by 29 Elul", ans:"b", f:"5741.", s:HK},
 {i:2, t:"Mivtza Tefillin begins", ans:"a", f:"The Shabbos after Lag B'omer 5727.", s:HK},
 {i:6, t:"Every pilot comes home safely from Iraq", ans:"b", f:"Erev Shavuos 5741.", s:HK},
 {i:0, t:"A wedding in Yerushalayim goes ahead on time", ans:"a", f:"Rabbi Zev Katz's, as the Rebbe answered, 5727.", s:HK},
 {i:6, t:"A letter to all Jewish children on Chol Hamoed Sukkos", ans:"b", f:"5741.", s:HT}]},
ko:[
 {q:"Which came first?", a:7, b:0, ans:"b", v:"5727 · 5748", f:"Three Hakhel years apart.", s:HK},
 {q:"A michtav klali on Vov Tishrei. Which?", a:4, b:5, ans:"a", v:"5734", f:"It treated the whole year as Hakhel.", s:HK},
 {q:"'Greater than the Six-Day War.' Which?", a:4, b:5, ans:"b", v:"Shabbos Toldos 5734", f:"About the Yom Kippur War victory.", s:HK},
 {q:"All four minim through Hallel. Which?", a:6, b:7, ans:"b", v:"5748", f:"A change from the usual minhag, because of Hakhel.", s:HT},
 {q:"The Shabbos after Lag B'omer. Which?", a:2, b:1, ans:"a", v:"Mivtza Tefillin", f:"5727.", s:HK}],
where:{q:"Where did the Rebbe hold all four minim through Hallel in 5748?", lat:40.6690, lng:-73.9428, full:3, zero:1500, label:"770 Eastern Parkway", f:"In 770, during Sukkos of the Hakhel year.", s:HT, world:1},
when:{q:"In what year did the Rebbe hold all four minim through the whole Hallel?", era:"am", ans:5748, lo:5748, hi:5748, min:5720, max:5760, zero:7, f:"5748, a Hakhel year.", s:HT},
links:[
 {title:"Hakhel years",b:{T0:"The whole year called Hakhel for the first time",T1:"All four minim through Hallel",M0:"Hakhel years"},cards:[
  {n:"5727",p:"📅",img:"fb_hakhel_0",f:"The Rebbe's chiddush: the entire year is a year of Hakhel.",s:HK},
  {n:"5748",p:"🍋",img:"fb_hakhel_7",f:"The Rebbe held the esrog with the lulav for all of Hallel.",s:HT}]},
 {title:"Hakhel and protection",b:{T0:"Victory promised at Lag B'omer",T1:"'A miracle greater,' said the Rebbe",M0:"Wars in Hakhel years",VL0:"In early summer",VR0:"Tied by the Rebbe to Hakhel",B:"Every pilot came home"},cards:[
  {n:"The Six-Day War",p:"🇮🇱",img:"fb_hakhel_1",f:"The Rebbe promised victory at the Lag B'omer parade of 5727.",s:HK},
  {n:"The Yom Kippur War",p:"🕊️",img:"fb_hakhel_5",f:"A letter in Cheshvan 5734 tied Hakhel to the protection of the Jews.",s:HK},
  {n:"The Iraqi reactor",p:"✈️",img:"fb_hakhel_8",f:"Destroyed on Erev Shavuos 5741; every pilot returned safely.",s:HK}]},
 {title:"Begun in Hakhel",b:{T0:"Began the Shabbos after Lag B'omer 5727",T1:"Founded in Tishrei 5741",M0:"Begun in a Hakhel year",VL0:"In 5727",VR0:"For Jewish children",M1:"Kept to its date"},cards:[
  {n:"Mivtza Tefillin",p:"🙏",img:"fb_hakhel_2",f:"The first mivtza.",s:HK},
  {n:"Tzivos Hashem",p:"🎖️",img:"fb_hakhel_6",f:"The Rebbe's army of Jewish children.",s:HK},
  {n:"Rabbi Zev Katz's wedding",p:"💍",img:"fb_hakhel_9",f:"It went ahead in Yerushalayim on its original date, as the Rebbe answered.",s:HK},
  {n:"The children's Sefer Torah",p:"✍️",img:"fb_hakhel_10",f:"The Rebbe asked that it be finished by 29 Elul 5741.",s:HK}]},
 {title:"5733–5734",b:{T0:"A michtav klali about Hakhel",T1:"A supernatural miracle",M0:"5734",VL0:"About the Hakhel letter",VR0:"About the war",M1:"Written by the Rebbe",VL1:"Days before Yom Kippur",VR1:"Connected to Hakhel",B:"Children's gatherings asked for"},cards:[
  {n:"Vov Tishrei 5734",p:"✉️",img:"fb_hakhel_4",f:"The Rebbe's letter treated the whole year as Hakhel.",s:HK},
  {n:"Shabbos Toldos 5734",p:"✨",img:"fb_hakhel_5",f:"The Rebbe spoke about the miracle of the war.",s:HK},
  {n:"8 Tishrei 5734",p:"📝",img:"fb_hakhel_11",f:"The Rebbe asked for an addition to the Vov Tishrei letter.",s:HK},
  {n:"The Cheshvan letter",p:"📨",img:"fb_hakhel_12",f:"At the beginning of Cheshvan 5734 it linked Hakhel to protection from the attack.",s:HK},
  {n:"Shabbos Selichos 5733",p:"🧒",img:"fb_hakhel_3",f:"The Rebbe asked for children's gatherings in Selichos and the Aseres Yemei Teshuva.",s:HK}]}]
};
