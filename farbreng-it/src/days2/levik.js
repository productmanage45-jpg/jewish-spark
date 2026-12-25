const L="Derher, Menachem Av 5782: Harav Levi Yitzchok", O="Derher, 'Our Days': Chof Av", A77="Derher, Menachem Av 5777: 'Broad Perception & Meticulous Precision'";
module.exports={
meta:{id:"levik", title:"Harav Levi Yitzchok", icon:"🖋️", blurb:"The Rebbe's father: rav of Yekaterinoslav, prisoner of the NKVD, and a gaon who wrote Torah in exile."},
items:[
 {n:"Podrovnah", w:"Harav Levi Yitzchok was born on Yud-Ches Nissan 5638 in Podrovnah, near Gomel, the oldest of four children.", p:"👶", img:"fb_levik_0", ev:"Harav Levi Yitzchok is born", y:"5638 (1878)", s:L},
 {n:"The chasuna", w:"On Yud-Gimmel Sivan 5660 he married Rebbetzin Chana, daughter of the rav of Nikolayev. The Rebbe Rashab suggested the shidduch.", p:"💍", img:"fb_levik_1", ev:"He marries Rebbetzin Chana", y:"5660 (1900)", s:L},
 {n:"Operation Matzah", w:"During the Russo-Japanese War he took part in sending matzah to Jewish soldiers.", p:"🫓", img:"fb_levik_2", ev:"Matzah for Jewish soldiers in the Russo-Japanese War", y:"5664 (1904)", s:L},
 {n:"Rav of Yekaterinoslav", w:"In 5668, after three of the city's four rabbonim died within five months, he became rav. The Rebbe Rashab told him to apply.", p:"🏙️", img:"fb_levik_3", ev:"He becomes rav of Yekaterinoslav", y:"5668 (1908)", s:L},
 {n:"Kalinin", w:"In 5699 he met the Soviet leader Mikhail Kalinin, who ordered that matzah baking go on.", p:"🏛️", img:"fb_levik_4", ev:"Kalinin orders matzah baking to continue", y:"5699 (1939)", s:L},
 {n:"The arrest", w:"The NKVD arrested him at 3 AM on 9 Nissan 5699, at his home on Barikadna Street.", p:"🚔", img:"fb_levik_5", ev:"He is arrested by the NKVD", y:"5699 (1939)", s:L},
 {n:"Chi'ili", w:"Sentenced to five years of exile, he arrived in the village of Chi'ili, Kazakhstan, on 19 Shevat 5700.", p:"🏜️", img:"fb_levik_6", ev:"He arrives in exile in Chi'ili", y:"5700 (1940)", s:L},
 {n:"Chof Av", w:"He was nistalek on Chof Av, before sunset, and was buried in the Jewish cemetery of Alma-Ata.", p:"🕯️", img:"fb_levik_7", ev:"His histalkus in Alma-Ata", y:"5704 (1944)", s:L}],
chrono:{prompt:"Put these in order, from Podrovnah to Alma-Ata.", order:[0,1,3,5,6,7], anchorIndex:0, fact:"He was rav of Yekaterinoslav for over 30 years before his arrest.", s:L},
tot:{prompt:"In Yekaterinoslav, or in Kazakhstan?", a:"Yekaterinoslav", b:"Kazakhstan", cards:[
 {i:3, t:"He becomes the city's rav", ans:"a", f:"5668.", s:L},
 {i:6, t:"He lives in one room of a village house", ans:"b", f:"In exile in Chi'ili.", s:L},
 {i:5, t:"Arrested at 3 AM at home", ans:"a", f:"13 Barikadna Street, 9 Nissan 5699.", s:L},
 {i:6, t:"Rebbetzin Chana arrives, a week after Purim 5700", ans:"b", f:"She came to join him in Chi'ili.", s:L},
 {i:4, t:"A Purim farbrengen in his home, a month before the arrest", ans:"a", f:"Purim 5699.", s:L},
 {i:6, t:"Rebbetzin Chana finds ink and paper in Kyzylorda", ans:"b", f:"A week before Pesach 5700, so he could write Torah.", s:L},
 {i:5, t:"Held at NKVD headquarters", ans:"a", f:"First in Yekaterinoslav, then in a jail in Kiev.", s:L},
 {i:7, t:"His histalkus on Chof Av", ans:"b", f:"In Alma-Ata.", s:L}]},
ko:[
 {q:"Which came first?", a:5, b:0, ans:"b", v:"5638 · 5699", f:"He was 61 when he was arrested.", s:L},
 {q:"Ordered that matzah baking go on. Which?", a:4, b:2, ans:"a", v:"Kalinin, 5699", f:"Even under the Soviets, matzah needed his certification.", s:L},
 {q:"At 3 AM on 9 Nissan. Which?", a:5, b:6, ans:"a", v:"The arrest", f:"At his home on Barikadna Street.", s:L},
 {q:"19 Shevat 5700. Which?", a:6, b:7, ans:"a", v:"Arriving in Chi'ili", f:"He began a five-year sentence there.", s:L},
 {q:"Three of four rabbonim had died within five months. Which?", a:1, b:3, ans:"b", v:"Rav of Yekaterinoslav", f:"He was appointed in 5668.", s:L}],
where:{q:"Where was Harav Levi Yitzchok sent into exile?", lat:44.17, lng:66.75, full:150, zero:2500, label:"Chi'ili, Kazakhstan", f:"A remote village in Kazakhstan, where he arrived on 19 Shevat 5700.", s:L, world:1},
when:{q:"In what year did he arrive in Chi'ili?", era:"am", ans:5700, lo:5700, hi:5700, min:5670, max:5730, zero:15, f:"19 Shevat 5700.", s:L},
links:[
 {title:"From Nikolayev",b:{T0:"Daughter of the rav",T1:"The rav of the city",M0:"From Nikolayev"},cards:[
  {n:"Rebbetzin Chana",p:"👩",img:"fb_levik_8",f:"She married Harav Levi Yitzchok in 5660 and later followed him to exile.",s:L},
  {n:"Reb Meir Shlomo Yanovski",p:"🧔",img:"fb_levik_9",f:"Rav of Nikolayev and father of Rebbetzin Chana.",s:L}]},
 {title:"Torah in exile",b:{T0:"Arrived about a week after Purim 5700",T1:"Found in Kyzylorda",M0:"So he could write Torah",VL0:"In Chi'ili",VR0:"Used for writing",B:"Written on the margins of his seforim"},cards:[
  {n:"Rebbetzin Chana",p:"👩",img:"fb_levik_8",f:"She came to Chi'ili to be with him.",s:L},
  {n:"Ink and paper",p:"🖋️",img:"fb_levik_10",f:"She got them in Kyzylorda a week before Pesach 5700.",s:L},
  {n:"His chiddushei Torah",p:"📜",img:"fb_levik_11",f:"Much of what he wrote in exile was on the margins of his Zohar and Tanya.",s:A77}]},
 {title:"Where he lived",b:{T0:"He became rav there in 5668",T1:"He arrived on 19 Shevat 5700",M0:"Where he lived",VL0:"In Ukraine",VR0:"In Kazakhstan",M1:"A place he lived"},cards:[
  {n:"Yekaterinoslav",p:"🏙️",img:"fb_levik_3",f:"He was the city's rav for over three decades.",s:L},
  {n:"Chi'ili",p:"🏜️",img:"fb_levik_6",f:"A remote village where he served his exile.",s:L},
  {n:"Barikadna Street",p:"🏠",img:"fb_levik_5",f:"His home in Yekaterinoslav, where the NKVD came at 3 AM.",s:L},
  {n:"Alma-Ata",p:"🏔️",img:"fb_levik_12",f:"He moved there after Pesach and was nistalek there.",s:L}]},
 {title:"Remembering him",b:{T0:"Learning for older men",T1:"Learning for women",M0:"Begun in connection with Chof Av",VL0:"Carries his name",VR0:"Started by the Rebbe",M1:"His Torah, explained by the Rebbe",VL1:"Remembering Harav Levi Yitzchok",VR1:"Every year in Menachem Av",B:"His yahrtzeit"},cards:[
  {n:"Kollel Tiferes Zekeinim",p:"👴",img:"fb_levik_13",f:"The Rebbe said 'Levi Yitzchok' should be added to the name of these kollels.",s:O},
  {n:"Beis Chochmas Nashim",p:"👩‍🏫",img:"fb_levik_9",f:"Learning for women, begun by the Rebbe in connection with Chof Av.",s:O},
  {n:"Likkutei Levi Yitzchak",p:"📚",img:"fb_levik_11",f:"His seforim, printed from what he wrote, many of them notes in the margins.",s:A77},
  {n:"Chof Av farbrengens",p:"🥃",img:"fb_levik_13",f:"At these farbrengens the Rebbe often explained his father's Torah.",s:O},
  {n:"20 Av",p:"🕯️",img:"fb_levik_7",f:"Chof Av, his yahrtzeit.",s:L}]}]
};
