const B="Derher, Shevat 5778: 'Rebbetzin Chaya Mushka, A Biographical Sketch'", K="Derher, Shevat 5777: Exploring Special Dates, 22 Shevat", P="Derher, Shevat 5778: 'Horaos and Peulos of the Rebbe'";
module.exports={
meta:{id:"rebbetzin", title:"Rebbetzin Chaya Mushka", icon:"🌷", blurb:"From Babinovitch and Lubavitch to Warsaw, Berlin, Paris and President Street."},
items:[
 {n:"Babinovitch", w:"The Rebbetzin was born in Babinovitch, near Lubavitch, on Shabbos 25 Adar 5661, while the Rebbe Rashab was in Germany.", p:"👶", img:"fb_rebbetzin_0", ev:"Rebbetzin Chaya Mushka is born", y:"5661 (1901)", s:B},
 {n:"A name by telegram", w:"The Rebbe Rashab telegrammed a mazal tov and suggested the name Chaya Mushka, after the Rebbetzin of the Tzemach Tzedek.", p:"📨", img:"fb_rebbetzin_1", ev:"The Rebbe Rashab suggests the name Chaya Mushka", y:"5661 (1901)", s:B},
 {n:"Rostov", w:"During World War I, in 5676, the Rebbe Rashab left Lubavitch for Rostov with the whole household.", p:"🚂", img:"fb_rebbetzin_2", ev:"The beis harav moves from Lubavitch to Rostov", y:"5676 (1916)", s:B},
 {n:"The shidduch", w:"The shidduch with the Rebbe began in 5683, when the Rebbe first came to visit the Frierdiker Rebbe.", p:"🤝", img:"fb_rebbetzin_3", ev:"The Rebbe first visits the Frierdiker Rebbe; the shidduch begins", y:"5683 (1923)", s:B},
 {n:"Power of attorney", w:"In 5685, at 23, she was given a three-year power of attorney over the Frierdiker Rebbe's money and possessions.", p:"🔑", img:"fb_rebbetzin_4", ev:"She is given power of attorney over her father's possessions", y:"5685 (1925)", s:B},
 {n:"The wedding", w:"The chasuna was on Yud-Daled Kislev 5689, in the yeshiva Tomchei Temimim in Warsaw.", p:"💍", img:"fb_rebbetzin_5", ev:"The chasuna in Warsaw", y:"5689 (1928)", s:B},
 {n:"Berlin", w:"After eight weeks in Riga, the couple left on Yud Shevat for Berlin, where they lived for close to three years.", p:"🏙️", img:"fb_rebbetzin_6", ev:"The Rebbe and Rebbetzin move to Berlin", y:"5689 (1929)", s:B},
 {n:"Arrival in America", w:"After fleeing Paris for Vichy and Nice, the Rebbe and Rebbetzin reached the United States on Chof-Ches Sivan 5701.", p:"🗽", img:"fb_rebbetzin_7", ev:"The Rebbe and Rebbetzin arrive in America", y:"5701 (1941)", s:B}],
chrono:{prompt:"Put these in order, from her birth to America.", order:[0,2,3,4,5,7], anchorIndex:0, fact:"From Babinovitch to New York is forty years.", s:B},
tot:{prompt:"Before or after the chasuna on Yud-Daled Kislev 5689?", a:"Before", b:"After", cards:[
 {i:2, t:"The household moves to Rostov", ans:"a", f:"5676, during World War I.", s:B},
 {i:6, t:"Moving to Berlin", ans:"b", f:"They left Riga for Berlin on Yud Shevat, two months after the chasuna.", s:B},
 {i:3, t:"The Rebbe's first visit to the Frierdiker Rebbe", ans:"a", f:"5683, five years before the chasuna.", s:B},
 {i:7, t:"Arriving in New York", ans:"b", f:"Chof-Ches Sivan 5701.", s:B},
 {i:4, t:"A three-year power of attorney", ans:"a", f:"5685, when she was 23.", s:B},
 {i:7, t:"An apartment on President Street, for about fifteen years", ans:"b", f:"They lived there soon after they came to America.", s:B},
 {i:0, t:"Born on Shabbos, 25 Adar", ans:"a", f:"5661.", s:B},
 {i:5, t:"A farbrengen for 25 years since the chasuna", ans:"b", f:"Yud-Daled Kislev 5714.", s:B}]},
ko:[
 {q:"Which came first?", a:0, b:5, ans:"a", v:"5661 · 5689", f:"She was born 28 years before the chasuna.", s:B},
 {q:"In Tomchei Temimim in Warsaw. Which?", a:6, b:5, ans:"b", v:"The chasuna", f:"Yud-Daled Kislev 5689.", s:B},
 {q:"After eight weeks in Riga they moved here. Which?", a:6, b:2, ans:"a", v:"Berlin", f:"They lived in Berlin for close to three years.", s:B},
 {q:"Suggested by the Rebbe Rashab in a telegram. Which?", a:1, b:3, ans:"a", v:"Her name", f:"Chaya Mushka, after the Tzemach Tzedek's Rebbetzin.", s:B},
 {q:"Chof-Ches Sivan 5701. Which?", a:6, b:7, ans:"b", v:"Arrival in America", f:"They came after fleeing France.", s:B}],
where:{q:"Where was the chasuna of the Rebbe and Rebbetzin?", lat:52.2297, lng:21.0122, full:5, zero:1500, label:"Warsaw, Poland", f:"In the yeshiva Tomchei Temimim in Warsaw.", s:B, world:1},
when:{q:"In what year was the chasuna?", era:"am", ans:5689, lo:5689, hi:5689, min:5660, max:5720, zero:15, f:"Yud-Daled Kislev 5689.", s:B},
links:[
 {title:"Her early years",b:{T0:"Where she was born",T1:"Where she grew up until 14",M0:"Her childhood"},cards:[
  {n:"Babinovitch",p:"🏡",img:"fb_rebbetzin_0",f:"She was born there, near Lubavitch.",s:B},
  {n:"Lubavitch",p:"🌲",img:"fb_rebbetzin_8",f:"She grew up there until 14, with the Frierdiker Rebbe overseeing her education.",s:B}]},
 {title:"Out of Europe",b:{T0:"Where they moved after the Nazis came to power",T1:"Reached by train, by way of Vichy",M0:"In France",VL0:"Where they lived for years",VR0:"Where they fled to",B:"Reached on Chof-Ches Sivan 5701"},cards:[
  {n:"Paris",p:"🗼",img:"fb_rebbetzin_9",f:"The Rebbetzin took great care to find kosher food there.",s:B},
  {n:"Nice",p:"🌊",img:"fb_rebbetzin_10",f:"When the Nazis neared Paris they fled south to Vichy and then Nice.",s:B},
  {n:"New York",p:"🗽",img:"fb_rebbetzin_7",f:"They arrived on Chof-Ches Sivan 5701.",s:B}]},
 {title:"Yud-Daled Kislev",b:{T0:"In Warsaw, 5689",T1:"Marked at a farbrengen in 5714",M0:"Yud-Daled Kislev",VL0:"In 5689",VR0:"In Crown Heights",M1:"Where they lived"},cards:[
  {n:"The chasuna",p:"💍",img:"fb_rebbetzin_5",f:"In Tomchei Temimim in Warsaw; she wore colored gowns at the Frierdiker Rebbe's request.",s:B},
  {n:"25 years",p:"🥃",img:"fb_rebbetzin_11",f:"On Yud-Daled Kislev 5714 the Rebbe farbrenged for the 25th anniversary.",s:B},
  {n:"Riga",p:"🏘️",img:"fb_rebbetzin_12",f:"They stayed eight weeks after the chasuna before moving to Berlin.",s:B},
  {n:"President Street",p:"🏠",img:"fb_rebbetzin_13",f:"A small apartment at President Street and New York Avenue, for about fifteen years.",s:B}]},
 {title:"In her memory",b:{T0:"Its name spells her initials",T1:"Sichos about the Jewish woman",M0:"Started by the Rebbe for her",VL0:"Chof-Beis Shevat 5748",VR0:"Made in her memory",M1:"In 5748",VL1:"Remembered around the world",VR1:"In her zechus",B:"Tens of schools and mosdos carry her name"},cards:[
  {n:"Keren Hachomesh",p:"💰",img:"fb_rebbetzin_13",f:"Set up on Chof-Beis Shevat after the levaya; the name spells 'Harabonis Chaya Mushka Schneerson'.",s:K},
  {n:"Kovetz Chof-Beis Shevat",p:"📗",img:"fb_rebbetzin_8",f:"For the yahrtzeit in 5752 the Rebbe gave out a booklet of sichos about the Jewish woman.",s:K},
  {n:"Chof-Beis Shevat",p:"🕯️",img:"fb_rebbetzin_11",f:"The Rebbetzin's yahrtzeit.",s:K},
  {n:"Sifrei Torah",p:"✍️",img:"fb_rebbetzin_12",f:"Right after Chof-Beis Shevat 5748 several sifrei Torah were commissioned in her zechus.",s:P},
  {n:"Mosdos named for her",p:"🏫",img:"fb_rebbetzin_9",f:"Tens of mosdos were set up and named in her memory.",s:P}]}]
};
