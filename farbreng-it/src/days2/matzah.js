const P="Derher, Nissan 5780: Mivtza Pesach", MG="Derher, Adar 5785: Shmura matzah from the Rebbe";
module.exports={
meta:{id:"matzah", title:"Mivtza Matzah", icon:"🫓", blurb:"Shmura matzah for every Jew: from a farbrengen in Kfar Chabad to soldiers in Iraq."},
items:[
 {n:"Kfar Chabad, 5712", w:"Reb Zalman Abelsky held a Yud-Aleph Nissan farbrengen in Kfar Chabad, and the Rebbe asked him to give shmura matzah to everyone there.", p:"🫓", img:"fb_matzah_0", ev:"The Rebbe asks for matzah for every guest at a farbrengen", y:"5712 (1952)", s:P},
 {n:"Shabbos Hachodesh 5714", w:"On Shabbos Parshas Hachodesh 5714 the Rebbe publicly asked that every Jew get shmura matzah for the sedarim.", p:"🗣️", img:"fb_matzah_1", ev:"The Rebbe calls for shmura matzah for every Jew", y:"5714 (1954)", s:P},
 {n:"Three matzos", w:"In 5714 the Rebbe sent Zalman Shazar three shmura matzos, since in Eretz Yisrael he needed matzah for only one seder.", p:"✉️", img:"fb_matzah_2", ev:"The Rebbe sends Zalman Shazar three matzos", y:"5714 (1954)", s:P},
 {n:"The fifth son", w:"The Yud-Aleph Nissan letter of 5717 spoke of the 'fifth son', the Jewish child missing from the seder.", p:"🧒", img:"fb_matzah_3", ev:"The Rebbe writes about the 'fifth son'", y:"5717 (1957)", s:P},
 {n:"Matzah for every student", w:"In 5721 Reb Yitzchok Gansburg began 'Matzah For Every Student' in Kfar Chabad.", p:"🎒", img:"fb_matzah_4", ev:"'Matzah For Every Student' begins", y:"5721 (1961)", s:P},
 {n:"Learn from Montreal", w:"In 5727, after seeing its packing boxes, the Rebbe said everyone should learn from how Montreal did Mivtza Matzah.", p:"📦", img:"fb_matzah_5", ev:"The Rebbe holds up Montreal as the model", y:"5727 (1967)", s:P},
 {n:"A surprise farbrengen", w:"On 28 Adar 5737 the Rebbe held a surprise weeknight farbrengen about increasing Mivtza Pesach.", p:"🥃", img:"fb_matzah_6", ev:"A surprise farbrengen about Mivtza Pesach", y:"5737 (1977)", s:P},
 {n:"Matzah in Iraq", w:"In 5751, during the Gulf War, Chaplain Yaakov Goldstein received matzah for American soldiers in Iraq.", p:"🪖", img:"fb_matzah_7", ev:"Matzah reaches American soldiers in Iraq", y:"5751 (1991)", s:P}],
chrono:{prompt:"Put these in order, from 5712 to 5751.", order:[0,1,3,4,5,7], anchorIndex:0, fact:"Mivtza Matzah grew over almost forty years, from one farbrengen to soldiers at war.", s:P},
tot:{prompt:"Before 5730, or after?", a:"Before 5730", b:"After 5730", cards:[
 {i:0, t:"Matzah for every guest at a Kfar Chabad farbrengen", ans:"a", f:"5712.", s:P},
 {i:6, t:"New Pesach dishes for immigrants from the Soviet Union", ans:"b", f:"The Rebbe paid for them before Pesach 5733.", s:P},
 {i:1, t:"Shmura matzah for every Jew", ans:"a", f:"Shabbos Hachodesh 5714.", s:P},
 {i:6, t:"A surprise weeknight farbrengen about Pesach", ans:"b", f:"28 Adar 5737.", s:P},
 {i:2, t:"Three matzos for Zalman Shazar", ans:"a", f:"5714.", s:P},
 {i:7, t:"Public sedarim in every city", ans:"b", f:"Suggested to the chief rabbis of Eretz Yisrael in 5746.", s:P},
 {i:5, t:"'Learn from Montreal'", ans:"a", f:"5727.", s:P},
 {i:7, t:"Matzah for soldiers in Iraq", ans:"b", f:"5751.", s:P}]},
ko:[
 {q:"Which came first?", a:7, b:0, ans:"b", v:"5712 · 5751", f:"Almost forty years apart.", s:P},
 {q:"Three matzos. Which?", a:2, b:1, ans:"a", v:"For Zalman Shazar", f:"In Eretz Yisrael there is only one seder.", s:P},
 {q:"The 'fifth son'. Which?", a:3, b:4, ans:"a", v:"The letter of 5717", f:"The Jewish child missing from the seder.", s:P},
 {q:"Learn from them. Which?", a:6, b:5, ans:"b", v:"Montreal", f:"The Rebbe saw their packing boxes in 5727.", s:P},
 {q:"For American soldiers in Iraq. Which?", a:7, b:6, ans:"a", v:"5751", f:"During the Gulf War.", s:P}],
where:{q:"Where was the farbrengen at which the Rebbe first asked for matzah for every guest?", lat:31.9886, lng:34.8519, full:5, zero:1500, label:"Kfar Chabad", f:"Reb Zalman Abelsky's Yud-Aleph Nissan farbrengen in Kfar Chabad.", s:P, world:1},
when:{q:"In what year was that farbrengen?", era:"am", ans:5712, lo:5712, hi:5712, min:5700, max:5750, zero:8, f:"Yud-Aleph Nissan 5712.", s:P},
links:[
 {title:"Matzah from the Rebbe",b:{T0:"Sent three matzos in 5714",T1:"A Yiddish writer who got matzah every year",M0:"Got matzah from the Rebbe"},cards:[
  {n:"Zalman Shazar",p:"✉️",img:"fb_matzah_2",f:"The Rebbe explained it is a custom to send shmura matzah to friends.",s:P},
  {n:"Chaim Grade",p:"📖",img:"fb_matzah_8",f:"Every Erev Pesach Reb Yisroel Duchman brought him matzah from the Rebbe.",s:MG}]},
 {title:"Matzah places",b:{T0:"Matzah for every student, 5721",T1:"The Rebbe said to learn from it",M0:"Big Mivtza Matzah efforts",VL0:"Outside America",VR0:"Outside Eretz Yisrael",B:"A public seder planned in 5749"},cards:[
  {n:"Kfar Chabad",p:"🌾",img:"fb_matzah_4",f:"Students from all over Eretz Yisrael came to its matzah bakery.",s:P},
  {n:"Montreal",p:"📦",img:"fb_matzah_5",f:"Its packing boxes impressed the Rebbe in 5727.",s:P},
  {n:"Tokyo",p:"🗼",img:"fb_matzah_9",f:"The Rebbe advised advertising the seder early.",s:P}]},
 {title:"At the seder",b:{T0:"The child missing from the seder",T1:"Every child should have one, 5747",M0:"For children at the seder",VL0:"Bringing every Jew to a seder",VR0:"Campaigns for children",M1:"Pesach campaigns of the 5740s"},cards:[
  {n:"The fifth son",p:"🧒",img:"fb_matzah_3",f:"From the Yud-Aleph Nissan letter of 5717.",s:P},
  {n:"An illustrated Haggadah",p:"📕",img:"fb_matzah_10",f:"Tzach printed them for the campaign of 5747.",s:P},
  {n:"Public sedarim",p:"🍷",img:"fb_matzah_11",f:"The Rebbe suggested one in every city in 5746.",s:P},
  {n:"The matzah ball contest",p:"🥣",img:"fb_matzah_12",f:"Nissan 5740, six months before Tzivos Hashem.",s:P}]},
 {title:"Mivtza Pesach",b:{T0:"Before Pesach begins",T1:"Money for the poor's Pesach needs",M0:"Part of Mivtza Pesach",VL0:"Getting a home ready",VR0:"Help for those in need",M1:"Before Pesach 5733",VL1:"Used on Pesach",VR1:"From slavery to freedom",B:"Every Jew should be at one"},cards:[
  {n:"Selling chametz",p:"📝",img:"fb_matzah_13",f:"Mivtza Pesach makes sure every Jew sells his chametz.",s:P},
  {n:"Maos chittim",p:"💰",img:"fb_matzah_6",f:"In 5740 the Rebbe was disappointed nothing had been done about it since Purim.",s:P},
  {n:"Pesach dishes",p:"🍽️",img:"fb_matzah_11",f:"The Rebbe paid for new ones for families from the Soviet Union.",s:P},
  {n:"Soviet immigrants",p:"✈️",img:"fb_matzah_7",f:"Hundreds came out of the Soviet Union in 5732–5733.",s:P},
  {n:"The seder",p:"🍷",img:"fb_matzah_1",f:"Mivtza Pesach makes sure every Jew takes part in one.",s:P}]}]
};
