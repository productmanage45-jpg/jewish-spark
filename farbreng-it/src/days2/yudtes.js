const Y="Derher, Kislev 5780: 'The Complete Story of 19 Kislev'", A="Anash.org: Yud Tes Kislev, the Rosh Hashanah of Chassidus";
module.exports={
meta:{id:"yudtes", title:"Yud-Tes Kislev", icon:"🗝️", blurb:"The Alter Rebbe's arrest, the Petropavlovsk fortress, and the Rosh Hashanah of Chassidus."},
items:[
 {n:"The Maggid's yahrtzeit", w:"The Maggid of Mezritch was nistalek on Yud-Tes Kislev 5533 and told the Alter Rebbe, 'This day is our yom tov.'", p:"🕯️", img:"fb_yudtes_0", ev:"The Maggid of Mezritch is nistalek", y:"5533 (1772)", s:A},
 {n:"Tanya is printed", w:"The Tanya was printed two years before the arrest.", p:"📘", img:"fb_yudtes_1", ev:"The Tanya is printed", y:"5557 (1796)", s:Y},
 {n:"The Vilna Gaon", w:"The Gaon passed away on Chol Hamoed Sukkos 5558, and misnagdim in Vilna swore revenge against the Chassidim.", p:"⚖️", img:"fb_yudtes_2", ev:"The Vilna Gaon passes away", y:"5558 (1797)", s:Y},
 {n:"The Czar's order", w:"In Elul 5558 Czar Paul I ordered the arrest of the Alter Rebbe and 30 Chassidim from Vilna, to be brought to S. Petersburg.", p:"👑", img:"fb_yudtes_3", ev:"Czar Paul I orders the arrest", y:"5558 (1798)", s:Y},
 {n:"The black carriage", w:"They left Liozna on Thursday night, Isru Chag Sukkos. On the way an axle broke and a horse died, and the Alter Rebbe kept Shabbos by the side of the road.", p:"🐴", img:"fb_yudtes_4", ev:"The Alter Rebbe is taken from Liozna", y:"5559 (1798)", s:Y},
 {n:"Petropavlovsk", w:"In the fortress the Alter Rebbe put on his tallis and Rabbeinu Tam's tefillin in front of the officials.", p:"🏰", img:"fb_yudtes_5", ev:"The Alter Rebbe is imprisoned in the Petropavlovsk fortress", y:"5559 (1798)", s:Y},
 {n:"The release", w:"The Czar's ruling of 19 Kislev 5559 freed him. By mistake he was first taken to the home of a misnaged, Notkin, for nearly three hours.", p:"🗝️", img:"fb_yudtes_6", ev:"The Alter Rebbe is freed on Yud-Tes Kislev", y:"5559 (1798)", s:Y},
 {n:"The Katonti letter", w:"The next year the Alter Rebbe wrote the Katonti letter, telling Chassidim to keep the celebrations humble.", p:"✉️", img:"fb_yudtes_7", ev:"The Alter Rebbe writes the Katonti letter", y:"5560 (1799)", s:Y}],
chrono:{prompt:"Put these in order, from the Maggid to the Katonti letter.", order:[0,1,2,4,6,7], anchorIndex:0, fact:"The Alter Rebbe was freed on the Maggid's yahrtzeit, 26 years later.", s:A},
tot:{prompt:"In Liozna, or in S. Petersburg?", a:"Liozna", b:"S. Petersburg", cards:[
 {i:4, t:"Three chadarim for the Chassidim", ans:"a", f:"The Alter Rebbe founded them in Liozna.", s:Y},
 {i:5, t:"Tallis and Rabbeinu Tam's tefillin in front of the officials", ans:"b", f:"In the Petropavlovsk fortress.", s:Y},
 {i:4, t:"The Alter Rebbe hides in the cemetery", ans:"a", f:"When the black carriage and soldiers arrived.", s:Y},
 {i:5, t:"Questioned in Russian, with a translator for Chassidus", ans:"b", f:"During the interrogations in prison.", s:Y},
 {i:4, t:"Rebbetzin Sterna is struck by a soldier", ans:"a", f:"When she said she didn't know where her husband was.", s:Y},
 {i:6, t:"Three hours in the home of Notkin", ans:"b", f:"On the afternoon of the release.", s:Y},
 {i:7, t:"The maamar 'L'shana acheres kva'um'", ans:"a", f:"Said the following year in Liozna.", s:Y},
 {i:6, t:"A maamar in a cold courtyard for two simple Jews", ans:"b", f:"Right after he was freed.", s:Y}]},
ko:[
 {q:"Which came first?", a:6, b:1, ans:"b", v:"5557 · 5559", f:"The Tanya came out two years before the arrest.", s:Y},
 {q:"Tallis and Rabbeinu Tam's tefillin in front of the officials. Which?", a:4, b:5, ans:"b", v:"In the fortress", f:"He did it as he entered the prison.", s:Y},
 {q:"Chol Hamoed Sukkos 5558. Which?", a:2, b:3, ans:"a", v:"The Gaon's passing", f:"Misnagdim in Vilna then swore revenge.", s:Y},
 {q:"Ordered his release, under watch. Which?", a:3, b:6, ans:"b", v:"The ruling of 19 Kislev", f:"The Czar's ruling freed the Alter Rebbe under strict surveillance.", s:Y},
 {q:"Written to keep the celebrations humble. Which?", a:7, b:1, ans:"a", v:"The Katonti letter", f:"Written the year after the release.", s:Y}],
where:{q:"Where was the Alter Rebbe held until Yud-Tes Kislev?", lat:59.9500, lng:30.3167, full:5, zero:1500, label:"The Petropavlovsk fortress, S. Petersburg", f:"A fortress on an island in S. Petersburg.", s:Y, world:1},
when:{q:"In what year was the Alter Rebbe freed?", era:"am", ans:5559, lo:5559, hi:5559, min:5530, max:5600, zero:12, f:"Yud-Tes Kislev 5559.", s:Y},
links:[
 {title:"Chassidim who helped",b:{T0:"Told the Alter Rebbe to go with the soldiers",T1:"Brought a pidyon to Berdichev",M0:"Helped when the Alter Rebbe was taken"},cards:[
  {n:"Reb Shmuel Munkes",p:"🧔",img:"fb_yudtes_8",f:"He advised the Alter Rebbe to go with the soldiers rather than hide.",s:Y},
  {n:"Reb Yaakov Smilianer",p:"🧔",img:"fb_yudtes_9",f:"He brought a pidyon nefesh to Reb Levi Yitzchak of Berdichev, who said 'Yesh shever.'",s:Y}]},
 {title:"Who's who in Petersburg",b:{T0:"Ordered the arrest",T1:"The chief prosecutor",M0:"Russian government",VL0:"In S. Petersburg",VR0:"Spoke against the Alter Rebbe",B:"A misnaged who berated him for three hours"},cards:[
  {n:"Czar Paul I",p:"👑",img:"fb_yudtes_3",f:"He ordered the arrest in Elul 5558 and the release on 19 Kislev.",s:Y},
  {n:"Lupochin",p:"📋",img:"fb_yudtes_10",f:"His report to the Czar called for the movement to end, though he admitted the Alter Rebbe's honesty.",s:Y},
  {n:"Notkin",p:"🏠",img:"fb_yudtes_6",f:"The Alter Rebbe was taken to his home by mistake after the release.",s:Y}]},
 {title:"From Liozna to the fortress",b:{T0:"Three chadarim were founded there",T1:"The Czar's capital",M0:"Cities of the story",VL0:"Isru Chag Sukkos 5559",VR0:"On the Neva River",M1:"Guarded by soldiers"},cards:[
  {n:"Liozna",p:"🏘️",img:"fb_yudtes_11",f:"The Alter Rebbe's town, where the soldiers came for him.",s:Y},
  {n:"S. Petersburg",p:"🏙️",img:"fb_yudtes_12",f:"The journey there took several days.",s:Y},
  {n:"The black carriage",p:"🐴",img:"fb_yudtes_4",f:"It left Liozna on Thursday night, Isru Chag Sukkos.",s:Y},
  {n:"The fortress",p:"🏰",img:"fb_yudtes_5",f:"The Petropavlovsk fortress stands on an island in the Neva.",s:Y}]},
 {title:"The heavenly side",b:{T0:"Printed two years before the arrest",T1:"Nistalek on Yud-Tes Kislev 5533",M0:"Before the arrest",VL0:"Teaches Chassidus",VR0:"Visited the Alter Rebbe in prison",M1:"Began with the Baal Shem Tov",VL1:"About spreading Chassidus",VR1:"Told to him in the prison",B:"It was nullified, they said"},cards:[
  {n:"Tanya",p:"📘",img:"fb_yudtes_1",f:"Printed in 5557.",s:Y},
  {n:"The Maggid",p:"👴",img:"fb_yudtes_0",f:"He and the Baal Shem Tov came to the Alter Rebbe in prison.",s:Y},
  {n:"Chassidus",p:"🔥",img:"fb_yudtes_13",f:"After Yud-Tes Kislev the Alter Rebbe spread it even more.",s:Y},
  {n:"The Baal Shem Tov",p:"✨",img:"fb_yudtes_13",f:"He and the Maggid visited the Alter Rebbe in prison.",s:Y},
  {n:"The kitrug",p:"⚖️",img:"fb_yudtes_7",f:"They told him the kitrug against spreading Chassidus was nullified.",s:Y}]}]
};
