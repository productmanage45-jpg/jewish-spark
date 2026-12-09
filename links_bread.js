// Bread day Links: 4 rounds (2, 3, 4, 5 cards = 14). Cards listed in spot order L0,R0,L1,R1,...,C
// Spot clues: L0:T0,M0,VL0  R0:T1,M0,VR0  L1:VL0,M1,VL1  R1:VR0,M1,VR1 ...  C (odd rounds): VLlast,VRlast,B
module.exports=[
 {title:"Matzah and chametz",
  b:{T0:"Must not rise",T1:"Must be chametz",M0:"Part of a Yom Tov"},
  cards:[
   {n:"Matzah at the Seder",p:"🫓",img:"bread_lkd_0",f:"Eaten on the first night of Pesach, to remember the dough that had no time to rise when we left Mitzrayim.",s:"Shemos 12:18, 39"},
   {n:"Shtei HaLechem",p:"🥖",img:"bread_lk_1",f:"Two loaves of chametz wheat bread, brought in the Beis HaMikdash on Shavuos.",s:"Vayikra 23:17"}]},
 {title:"Shabbos breads",
  b:{T0:"Set out on a golden table",T1:"Fell from heaven",M0:"Stayed fresh by a miracle",VL0:"Changed or eaten every Shabbos",VR0:"The Friday double portion",B:"On every Shabbos table today"},
  cards:[
   {n:"Lechem HaPanim",p:"🫓",img:"bread_lk_0",f:"Twelve loaves on the golden Shulchan, replaced every Shabbos. Chazal say they were still warm a week later.",s:"Vayikra 24:5-9; Chagigah 26b"},
   {n:"The Maan",p:"☁️",img:"bread_lk_2",f:"Maan left overnight rotted, but the double portion that fell on Friday stayed fresh for Shabbos.",s:"Shemos 16:20-24"},
   {n:"Lechem Mishneh",p:"🍞",img:"bread_lk_4",f:"Two whole loaves at every Shabbos meal, for the double portion of Maan that fell on Friday.",s:"Shemos 16:22; Shabbos 117b"}]},
 {title:"Barley and the harvest",
  b:{T0:"Starts the count to Shavuos",T1:"Brought to the kohen in a basket",M0:"From the first of the harvest",VL0:"Made of barley",VR0:"Linked to Shavuos",M1:"In the days of the Shoftim"},
  cards:[
   {n:"The Omer",p:"🌾",img:"bread_lk_3",f:"An omer of the first barley, brought on the second day of Pesach. Sefiras HaOmer counts from that day.",s:"Vayikra 23:10-16"},
   {n:"Bikkurim",p:"🍇",img:"bread_ch_1",f:"The first fruits of the seven species, brought in a basket to the Beis HaMikdash starting from Shavuos.",s:"Devarim 26:1-4; Bikkurim 1:3"},
   {n:"Gidon's barley loaf",p:"🥯",img:"bread_ch_2",f:"A Midyani soldier dreamed that a loaf of barley bread rolled into the camp and knocked over a tent. Gidon heard it and knew he would win.",s:"Shoftim 7:13-15"},
   {n:"Rus in Boaz's field",p:"🌱",img:"bread_tot_6",f:"Rus gleaned barley in Boaz's field, and he shared his bread with her. Megillas Rus is read on Shavuos.",s:"Rus 1:1, 2:14-17"}]},
 {title:"Bread from Hashem",
  b:{T0:"Brought by a malach",T1:"Her flour never ran out",M0:"Fed Eliyahu HaNavi",VL0:"Bread that appeared by a miracle",VR0:"During the drought in Achav's time",M1:"Hashem sent food in a surprising way",VL1:"Bread in a time of hunger",VR1:"Food brought to a navi",B:"Twenty loaves fed a hundred men"},
  cards:[
   {n:"Eliyahu's cake",p:"🔥",img:"bread_ko_3",f:"Eliyahu fell asleep under a broom tree. A malach woke him with a cake baked on hot stones, and he walked forty days on its strength.",s:"Melachim I 19:5-8"},
   {n:"The widow of Tzarfas",p:"🥣",img:"bread_tot_0",f:"She baked her last flour into bread for Eliyahu. Her jar of flour and jug of oil did not run out until the rain came.",s:"Melachim I 17:10-16"},
   {n:"Rabbi Chanina's oven",p:"🧱",img:"bread_tot_4",f:"Rabbi Chanina ben Dosa's wife was so poor she heated an empty oven on Erev Shabbos. A neighbor peeked in, and it was full of bread.",s:"Taanis 24b-25a"},
   {n:"Eliyahu's ravens",p:"🐦‍⬛",img:"bread_ko_1",f:"During the drought, Eliyahu hid by Nachal Kris, and ravens brought him bread and meat every morning and evening.",s:"Melachim I 17:3-6"},
   {n:"Elisha's twenty loaves",p:"🧺",img:"bread_lk_5",f:"In a famine, a man brought Elisha twenty barley loaves. A hundred men ate, and there was food left over.",s:"Melachim II 4:38, 42-44"}]}
];
