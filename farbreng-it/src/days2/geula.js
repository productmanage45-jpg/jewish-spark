const G="Derher, Sivan 5784: 'In the Lion's Den: The Frierdiker Rebbe's Arrest and Liberation'", T7="Derher, Tammuz 5777: Exploring Special Dates, Tammuz";
module.exports={
meta:{id:"geula", title:"Yud-Beis Tammuz", icon:"🔓", blurb:"The Frierdiker Rebbe's arrest in Leningrad, Shpalerka prison, Kostroma, and the geulah of Yud-Beis Tammuz."},
items:[
 {n:"Born in Lubavitch", w:"The Frierdiker Rebbe was born on Yud-Beis Tammuz 5640 in Lubavitch.", p:"👶", img:"fb_geula_0", ev:"The Frierdiker Rebbe is born", y:"5640 (1880)", s:T7},
 {n:"The Purim Katan maamar", w:"Around Purim Katan 5687 he said a public maamar that the authorities saw as a provocation.", p:"📜", img:"fb_geula_1", ev:"A public maamar angers the authorities", y:"5687 (1927)", s:G},
 {n:"The arrest", w:"At about midnight on 15 Sivan 5687 the secret police came to his home at Mokhovaya 22, led by Nachmanson and Lulav.", p:"🚔", img:"fb_geula_2", ev:"The Frierdiker Rebbe is arrested", y:"5687 (1927)", s:G},
 {n:"Shpalerka", w:"At about 2:30 AM he was taken to Shpalerka prison, a few streets away.", p:"🏢", img:"fb_geula_3", ev:"He is taken to Shpalerka prison", y:"5687 (1927)", s:G},
 {n:"The appeals", w:"When word came that the GPU had decided on the death penalty, appeals went out to Kalinin, Rikov, Menzhinsky and Madame Peshkova.", p:"📨", img:"fb_geula_4", ev:"Appeals go out to save him", y:"5687 (1927)", s:G},
 {n:"Gimmel Tammuz", w:"On Gimmel Tammuz he was released for six hours, then sent to Kostroma at 8 PM, after a farewell at the train station.", p:"🚂", img:"fb_geula_5", ev:"He is sent into exile in Kostroma", y:"5687 (1927)", s:G},
 {n:"Yud-Beis Tammuz", w:"On Yud-Beis Tammuz, his birthday, word came that he would be freed the next day.", p:"🔓", img:"fb_geula_6", ev:"Word comes that he will be freed", y:"5687 (1927)", s:G},
 {n:"Riga", w:"On 25 Tishrei 5688 he crossed the border and arrived in Riga, Latvia.", p:"🏙️", img:"fb_geula_7", ev:"He leaves Russia for Riga", y:"5688 (1927)", s:G}],
chrono:{prompt:"Put these in order, from his birth to Riga.", order:[0,1,2,5,6,7], anchorIndex:0, fact:"He was freed on his 47th birthday.", s:G},
tot:{prompt:"In Leningrad, or somewhere else?", a:"Leningrad", b:"Somewhere else", cards:[
 {i:2, t:"His home and shul at Mokhovaya 22", ans:"a", f:"On the second floor.", s:G},
 {i:0, t:"Where he was born", ans:"b", f:"Lubavitch.", s:T7},
 {i:3, t:"Shpalerka prison", ans:"a", f:"A few streets from his home.", s:G},
 {i:5, t:"About ten days of exile", ans:"b", f:"In Kostroma.", s:G},
 {i:5, t:"A farewell at the train station", ans:"a", f:"On Gimmel Tammuz, before he left for Kostroma.", s:G},
 {i:7, t:"Arriving after crossing the border", ans:"b", f:"Riga, 25 Tishrei 5688.", s:G},
 {i:6, t:"Home again on Friday, 15 Tammuz", ans:"a", f:"He came back to Leningrad.", s:G},
 {i:4, t:"Rabbi Kook's telegram about the arrest", ans:"b", f:"It reached the Joint's offices in America.", s:G}]},
ko:[
 {q:"Which came first?", a:2, b:0, ans:"b", v:"5640 · 5687", f:"He was 46 when he was arrested.", s:G},
 {q:"Led by Nachmanson and Lulav. Which?", a:2, b:4, ans:"a", v:"The arrest", f:"Two young men from Chassidic families.", s:G},
 {q:"Sent away at 8 PM. Which?", a:6, b:5, ans:"b", v:"Gimmel Tammuz", f:"He left for Kostroma after six hours at home.", s:G},
 {q:"Also his birthday. Which?", a:6, b:5, ans:"a", v:"Yud-Beis Tammuz", f:"He was born on Yud-Beis Tammuz 5640.", s:T7},
 {q:"25 Tishrei 5688. Which?", a:4, b:7, ans:"b", v:"Arriving in Riga", f:"He crossed the border into Latvia.", s:G}],
where:{q:"Where was the Frierdiker Rebbe sent into exile after prison?", lat:57.7665, lng:40.9269, full:30, zero:1500, label:"Kostroma, Russia", f:"He spent about ten days in Kostroma before he was freed.", s:G, world:1},
when:{q:"In what year was the Frierdiker Rebbe sent to Kostroma?", era:"am", ans:5687, lo:5687, hi:5687, min:5660, max:5710, zero:8, f:"Gimmel Tammuz 5687.", s:G},
links:[
 {title:"In Leningrad",b:{T0:"His home and shul",T1:"The prison a few streets away",M0:"In Leningrad"},cards:[
  {n:"Mokhovaya 22",p:"🏠",img:"fb_geula_2",f:"The secret police rang the bell while he sat down to eat.",s:G},
  {n:"Shpalerka",p:"🏢",img:"fb_geula_3",f:"He was taken there at about 2:30 AM.",s:G}]},
 {title:"The world hears",b:{T0:"His telegram reached the Joint",T1:"A German Jewish leader who pressed the Soviets",M0:"Worked to free him",VL0:"Spread the news around the world",VR0:"Outside the Soviet Union",B:"Put the arrest on the front page"},cards:[
  {n:"Rabbi Kook",p:"✉️",img:"fb_geula_4",f:"His telegram brought the news to the Joint Distribution Committee in America.",s:G},
  {n:"Dr. Leo Baeck",p:"🎩",img:"fb_geula_8",f:"With Rav Hildesheimer and Dr. Oscar Kohn he pressed the Soviets.",s:G},
  {n:"Jewish newspapers",p:"📰",img:"fb_geula_9",f:"About ten days after the arrest it was front-page news around the world.",s:G}]},
 {title:"Tammuz 5687",b:{T0:"Released for six hours",T1:"Word came he would be freed",M0:"Tammuz 5687",VL0:"A farewell from Chassidim",VR0:"Days of the geulah",M1:"In Leningrad"},cards:[
  {n:"Gimmel Tammuz",p:"🚂",img:"fb_geula_5",f:"Then he was sent to Kostroma.",s:G},
  {n:"Yud-Beis Tammuz",p:"🔓",img:"fb_geula_6",f:"His birthday, and the news he would go free.",s:G},
  {n:"The train station",p:"🚉",img:"fb_geula_10",f:"Chassidim came to say goodbye before he left for Kostroma.",s:G},
  {n:"15 Tammuz",p:"🏠",img:"fb_geula_11",f:"On Friday he arrived home in Leningrad.",s:G}]},
 {title:"Cities of his life",b:{T0:"About ten days in exile",T1:"Reached on 25 Tishrei 5688",M0:"Where he went after prison",VL0:"In the Soviet Union",VR0:"Where he lived",M1:"Where he lived in Russia",VL1:"In Russia",VR1:"Where the Rebbe Rashab lived",B:"Where he was born"},cards:[
  {n:"Kostroma",p:"🌲",img:"fb_geula_12",f:"His place of exile.",s:G},
  {n:"Riga",p:"🏙️",img:"fb_geula_7",f:"In Latvia, after he crossed the border.",s:G},
  {n:"Leningrad",p:"🏛️",img:"fb_geula_13",f:"Where he lived and was arrested.",s:G},
  {n:"Rostov",p:"🚂",img:"fb_geula_12",f:"The Rebbe Rashab moved there in World War I, and the Frierdiker Rebbe lived there too.",s:T7},
  {n:"Lubavitch",p:"🌲",img:"fb_geula_0",f:"He was born there on Yud-Beis Tammuz 5640.",s:T7}]}]
};
