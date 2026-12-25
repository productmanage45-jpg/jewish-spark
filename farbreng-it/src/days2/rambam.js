const R="Derher, Shevat 5774: The launch of Mivtza Rambam", RI="Derher, Iyar 5783: The Rambam", CR="Chabad.org: What Is Daily Rambam?";
module.exports={
meta:{id:"rambam", title:"Mivtza Rambam", icon:"📗", blurb:"From a Yud-Tes Kislev farbrengen and shluchim in Morocco to every Jew learning Rambam every day."},
items:[
 {n:"Chof Kislev 5744", w:"At the Yud-Tes Kislev farbrengen, on Shabbos Chof Kislev 5744, the Rebbe said it was time to learn the Mishneh Torah together, like Chalukas HaShas.", p:"🥃", img:"fb_rambam_0", ev:"The Rebbe speaks of learning Mishneh Torah together", y:"5744 (1983)", s:R},
 {n:"Casablanca", w:"Shluchim in Casablanca divided up the Rambam from Yud Shevat, aiming to finish by Yud Alef Nissan. Every part was taken within two weeks.", p:"🕌", img:"fb_rambam_1", ev:"Shluchim in Morocco divide up the whole Rambam", y:"5744 (1984)", s:R},
 {n:"The hadran", w:"On Yud Alef Nissan 5744 the Rebbe made a hadran on the Rambam.", p:"🎂", img:"fb_rambam_2", ev:"The Rebbe makes a hadran on the Rambam", y:"5744 (1984)", s:R},
 {n:"Acharon Shel Pesach", w:"Eleven days later, on Acharon Shel Pesach 5744, the Rebbe launched the takana of learning Rambam every day.", p:"📣", img:"fb_rambam_3", ev:"The takana of daily Rambam is launched", y:"5744 (1984)", s:R},
 {n:"Three or one", w:"On 25 Nissan 5744 the Rebbe announced two tracks: three perakim a day or one perek a day.", p:"3️⃣", img:"fb_rambam_4", ev:"The three-perakim and one-perek tracks are announced", y:"5744 (1984)", s:R},
 {n:"The first cycle", w:"The first cycle began on Sunday, 27 Nissan 5744.", p:"▶️", img:"fb_rambam_5", ev:"The first cycle of daily Rambam begins", y:"5744 (1984)", s:R},
 {n:"Sefer Hamitzvos", w:"On Shabbos Parshas Kedoshim 5744 the Rebbe added Sefer Hamitzvos, so women and children could take part too.", p:"👧", img:"fb_rambam_6", ev:"Sefer Hamitzvos is added for women and children", y:"5744 (1984)", s:R},
 {n:"The first siyum", w:"On Yud Alef Nissan 5745 the Rebbe held a farbrengen and made a siyum on the Mishneh Torah.", p:"🎉", img:"fb_rambam_7", ev:"The Rebbe makes the first siyum on the Mishneh Torah", y:"5745 (1985)", s:R}],
chrono:{prompt:"Put these in order, from Chof Kislev 5744 to the first siyum.", order:[0,2,3,4,5,7], anchorIndex:0, fact:"The cycles were designed to end around 14 Nissan, the Rambam's birthday.", s:R},
tot:{prompt:"Before Acharon Shel Pesach 5744, or after?", a:"Before", b:"After", cards:[
 {i:0, t:"Learning Mishneh Torah like Chalukas HaShas", ans:"a", f:"Chof Kislev 5744.", s:R},
 {i:4, t:"Three perakim a day, or one", ans:"b", f:"25 Nissan 5744.", s:R},
 {i:1, t:"Every part of the Rambam pledged in two weeks", ans:"a", f:"In Morocco, from Yud Shevat 5744.", s:R},
 {i:5, t:"The first daily cycle begins", ans:"b", f:"Sunday, 27 Nissan 5744.", s:R},
 {i:2, t:"A hadran on the Rambam", ans:"a", f:"Yud Alef Nissan 5744.", s:R},
 {i:6, t:"Sefer Hamitzvos for women and children", ans:"b", f:"Shabbos Kedoshim 5744.", s:R},
 {i:1, t:"A letter from the Rebbe to the bochurim in Morocco", ans:"a", f:"Early Adar I 5744.", s:R},
 {i:7, t:"A siyum at the House of the Rambam in Fez", ans:"b", f:"Chai Nissan 5748.", s:R}]},
ko:[
 {q:"Which came first?", a:3, b:0, ans:"b", v:"Kislev 5744 · Nissan 5744", f:"The idea came at the Yud-Tes Kislev farbrengen, four months before the launch.", s:R},
 {q:"Shluchim in Casablanca. Which?", a:1, b:6, ans:"a", v:"Dividing up the Rambam", f:"Every part was pledged within two weeks.", s:R},
 {q:"Three perakim a day, or one. Which?", a:2, b:4, ans:"b", v:"25 Nissan 5744", f:"The two tracks of daily Rambam.", s:R},
 {q:"So women and children could take part. Which?", a:6, b:5, ans:"a", v:"Sefer Hamitzvos", f:"Added on Shabbos Kedoshim 5744.", s:R},
 {q:"Sunday, 27 Nissan 5744. Which?", a:7, b:5, ans:"b", v:"The first cycle begins", f:"Two days after the tracks were announced.", s:R}],
where:{q:"Where did shluchim first divide up the whole Rambam to learn together?", lat:33.5731, lng:-7.5898, full:10, zero:2000, label:"Casablanca, Morocco", f:"Shluchim in Casablanca planned it from Yud Shevat to Yud Alef Nissan.", s:R, world:1},
when:{q:"In what year did the shluchim in Morocco divide up the Rambam?", era:"am", ans:5744, lo:5744, hi:5744, min:5720, max:5770, zero:10, f:"5744, a few months before the takana was launched.", s:R},
links:[
 {title:"Two tracks",b:{T0:"About a year a cycle",T1:"About three years a cycle",M0:"Announced on 25 Nissan 5744"},cards:[
  {n:"Three perakim a day",p:"3️⃣",img:"fb_rambam_4",f:"The whole Mishneh Torah in about a year.",s:CR},
  {n:"One perek a day",p:"1️⃣",img:"fb_rambam_8",f:"The whole Mishneh Torah in about three years.",s:CR}]},
 {title:"Rambam places",b:{T0:"Where shluchim divided up the Rambam",T1:"A siyum at the House of the Rambam",M0:"In Morocco",VL0:"On the water",VR0:"Where the Rambam lived or rests",B:"Where the Rambam is buried"},cards:[
  {n:"Casablanca",p:"🕌",img:"fb_rambam_1",f:"On the Atlantic coast of Morocco.",s:R},
  {n:"Fez",p:"🏘️",img:"fb_rambam_9",f:"A siyum was held there on Chai Nissan 5748.",s:R},
  {n:"Teverya",p:"🌊",img:"fb_rambam_10",f:"The Rambam's matzeva is in Teverya, by the Kinneret.",s:RI}]},
 {title:"Building up to the takana",b:{T0:"Time to learn the Mishneh Torah",T1:"The takana is launched",M0:"Farbrengens of 5744",VL0:"Linked to Yud-Tes Kislev",VR0:"In Nissan 5744",M1:"Finishing a whole sefer"},cards:[
  {n:"Chof Kislev 5744",p:"🥃",img:"fb_rambam_0",f:"The Yud-Tes Kislev farbrengen, held that year on Shabbos.",s:R},
  {n:"Acharon Shel Pesach 5744",p:"📣",img:"fb_rambam_3",f:"Eleven days after the hadran.",s:R},
  {n:"Chalukas HaShas",p:"📚",img:"fb_rambam_11",f:"Divided up each Yud-Tes Kislev so all of Shas is learned.",s:R},
  {n:"The hadran of Yud Alef Nissan 5744",p:"🎂",img:"fb_rambam_2",f:"The Rebbe made a hadran on the Rambam.",s:R}]},
 {title:"Who learns Rambam",b:{T0:"Rambam helps them cover more",T1:"Sefer Hamitzvos was added for them",M0:"The Rebbe spoke about them in 5744",VL0:"Yeshiva students",VR0:"Learn Sefer Hamitzvos",M1:"Part of the daily Rambam",VL1:"In 5751–5752",VR1:"Open to every Jew",B:"'It's for everyone, not only yeshiva students'"},cards:[
  {n:"Bochurim",p:"🧑‍🎓",img:"fb_rambam_12",f:"On Shabbos Korach 5744 the Rebbe spoke about Rambam helping yeshiva students.",s:R},
  {n:"Women and children",p:"👩‍👧",img:"fb_rambam_6",f:"Sefer Hamitzvos was added for them on Shabbos Kedoshim 5744.",s:R},
  {n:"The last yechidus",p:"🚪",img:"fb_rambam_13",f:"At the end of Tishrei 5752 the Rebbe stressed daily Rambam to Talmidei HaYeshivos.",s:R},
  {n:"Sefer Hamitzvos",p:"📗",img:"fb_rambam_8",f:"The track for women and children.",s:R},
  {n:"Rosh Chodesh Kislev 5751",p:"📅",img:"fb_rambam_13",f:"The Rebbe said Rambam is for everyone, not only yeshiva students.",s:R}]}]
};
