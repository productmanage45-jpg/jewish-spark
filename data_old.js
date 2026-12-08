const EDITIONS = [
{
 id:"oil", day:"Sunday", title:"Oil", icon:"🫒",
 blurb:"From Yaakov's stone and Dovid HaMelech to the Rambam, the Rema and the first public menorah.",
 tot:{
  prompt:"Was the oil burned as fuel, or was pouring it the main action?",
  a:"Fuel for a flame", b:"Poured out",
  cards:[
   {t:"Sesame, nut and fish oil for Shabbos lights", ans:"a", f:"The Chachamim allow many oils for the Shabbos lamp. Rabbi Tarfon holds that only olive oil may be used.", s:"Mishnah Shabbos 2:2"},
   {t:"Shemen sreifah: terumah oil that became tamei", ans:"a", f:"Tamei terumah oil may not be eaten, so its only use is to be burned. The Mishnah forbids lighting with it on Yom Tov, when it may not be destroyed.", s:"Mishnah Shabbos 2:1–2"},
   {t:"Oil for the Chanukah lights", ans:"a", f:"The Mechaber rules that every oil is kosher for Chanukah. The preference for olive oil is the Rema's gloss, added after the first printing.", s:"Shulchan Aruch OC 673:1 and Rema"},
   {t:"Yaakov at Beis El", ans:"b", f:"Yaakov poured oil on top of the stone he had slept on and called the place Beis El.", s:"Bereishis 28:18"},
   {t:"Shmuel anoints Shaul", ans:"b", f:"Shmuel took a small flask (pach) of oil and poured it on Shaul's head.", s:"Shmuel I 10:1"},
   {t:"Aharon's inauguration", ans:"b", f:"Moshe poured the anointing oil on Aharon's head to make him holy.", s:"Vayikra 8:12"},
   {t:"A metzora's purification", ans:"b", f:"The kohen pours oil into a kohen's left palm. Ideally it is another kohen's palm, though pouring into his own is valid after the fact.", s:"Vayikra 14:15; Mishnah Negaim 14:10"},
   {t:"Elisha and the widow's borrowed jars", ans:"b", f:"The widow kept pouring from one small jug until every borrowed vessel was full.", s:"Melachim II 4:4–6"}
  ],
  wrap:"All five 'Poured' cards use the same Hebrew root: יצק."
 },
 links:{
  rows:["Torah","Nach","Chazal"], cols:["Light","Anointing","Food"],
  cards:[
   {t:"\"Beaten, not ground\"", r:0,c:0, f:"Menorah oil had to be kasis: the olives were beaten, not ground in a mill, so the oil came out pure with no sediment.", s:"Shemos 27:20; Menachos 86a"},
   {t:"Smeared on the Aron, the Shulchan and the Menorah themselves", r:0,c:1, f:"Moshe anointed people and also the Mishkan's vessels themselves: the Aron, the Shulchan and the Menorah.", s:"Shemos 30:26–27"},
   {t:"The man tasted like a cake kneaded with it", r:0,c:2, f:"The man tasted like leshad hashemen, a cake rich with oil. Elsewhere the Torah says it tasted like honey wafers.", s:"Bamidbar 11:8"},
   {t:"Two olive trees beside a golden lampstand", r:1,c:0, f:"Zecharia saw a golden menorah fed by two olive trees, one on each side.", s:"Zecharia 4:2–3"},
   {t:"A horn of it for the youngest of Yishai's sons", r:1,c:1, f:"Dovid was the youngest of Yishai's sons. Shmuel anointed him with a horn (keren) of oil, not a flask.", s:"Shmuel I 16:13"},
   {t:"A widow's last handful of flour and a little jar", r:1,c:2, f:"The widow of Tzarfas had only a handful of flour and a little oil. Through Eliyahu's bracha, neither ran out for the whole famine.", s:"Melachim I 17:12–16"},
   {t:"Half a log, and how they worked out it was enough", r:2,c:0, f:"Each Menorah lamp got half a log, enough for the longest winter night. The Gemara asks whether they found that amount by starting high and working down, or starting low and working up.", s:"Menachos 89a"},
   {t:"A crown shape for kings of Beis Dovid, a different shape for kohanim", r:2,c:1, f:"Kings of Beis Dovid were anointed in a ring like a crown. Kohanim were anointed in the shape of a Greek letter, usually explained as chi. Kings were anointed only beside a spring, as a sign their kingship would last.", s:"Horayos 12a"},
   {t:"Swallowed for a sore throat, with the bracha borei pri ha'etz", r:2,c:2, f:"Drinking plain oil does you harm, so it gets no bracha. For a sore throat, though, you can drink a lot of oil mixed into vegetable broth (anigron), and the bracha is borei pri ha'etz.", s:"Berachos 35b–36a"}
  ]
 },
 chrono:{
  prompt:"From olive to Menorah oil, following the Tanna Kamma. Put the steps in order.",
  anchor:{t:"Pick the ripest olives at the top of the tree"},
  events:[
   {t:"Crush them in a mortar"},
   {t:"Put them in a basket"},
   {t:"The first oil drips out on its own"},
   {t:"Press them with a beam for the second oil"},
   {t:"Grind them and press again for the third oil"}
  ], anchorIndex:0,
  fact:"There are three harvests, and each one gives three grades of oil. Only the first oil of each harvest is fit for the Menorah. The rest goes into menachos.", s:"Mishnah Menachos 8:4–5"
 },
 ko:[
  {q:"More pesukim?", a:"Parshas Terumah (the Menorah's design)", b:"Parshas Tetzaveh (the Menorah's oil)", ans:"b", v:"Tetzaveh 101 · Terumah 96", f:"Tetzaveh opens with the command for pure, beaten olive oil.", s:"Masoretic counts"},
  {q:"Taller?", a:"The Menorah", b:"The Golden Mizbeach", ans:"a", v:"Menorah 18 tefachim · Mizbeach 2 amos", f:"The Golden Mizbeach was 2 amos tall: 12 tefachim with a 6-tefach amah, or 10 with the smaller 5-tefach amah some apply to the vessels. The Menorah is taller either way.", s:"Menachos 28b; Shemos 30:2; Keilim 17:10"},
  {q:"More oil per isaron of flour?", a:"A lamb's mincha", b:"A bull's mincha", ans:"a", v:"Lamb 3 lugin · Bull 2 lugin", f:"The bull's mincha used more oil in total (6 lugin), but the lamb's flour was richer.", s:"Bamidbar 15:4–9"},
  {q:"More by weight in the anointing oil?", a:"Aromatic cane (keneh bosem)", b:"Kidah (cassia)", ans:"b", v:"Kidah 500 · Cane 250 shekel", f:"Only the aromatic cane was measured at 250. The kidah matched the myrrh at 500.", s:"Shemos 30:23–24"},
  {q:"More oil?", a:"The Menorah's whole nightly allotment", b:"The Kohen Gadol's whole daily chavitin", ans:"a", v:"Menorah 3½ lugin · Chavitin 3 lugin", f:"Seven lamps at ½ log each. The chavitin used 1½ lugin in the morning and 1½ in the afternoon.", s:"Menachos 88a–89a"}
 ],
 where:{q:"Asher's land is 'where oil flows like a spring.' Drop a pin on Gush Chalav, in the Upper Galil, north-west of Tzfas.", lat:33.0236, lng:35.4469, full:5, zero:60, label:"Gush Chalav (today Jish)",
  f:"A buyer from Laodicea came to purchase 100 myriad worth of oil. He found a man hoeing under his olive trees. The man washed his hands and feet, dipped them in a golden basin of oil, then filled the whole order and offered more on credit. The Gemara reads it as Asher's bracha, 'he dips his foot in oil.'", s:"Menachos 85b; Devarim 33:24"},
 when:{q:"Rabbi Yosef Karo of Tzfas ruled that every oil is kosher for Chanukah. In what year was his Shulchan Aruch first printed, in Venice?", ans:1565, lo:1564, hi:1566, min:1400, max:1800, zero:100,
  f:"The first edition had no Rema. The Rema's glosses, the 'tablecloth' for Ashkenazim, were added in later printings.", s:"Some sources give 1566, so 1564–1566 all get full credit"}
},
{
 id:"stones", day:"Monday", title:"Stones", icon:"🪨",
 blurb:"Stones that were written on, moved, piled up and built with.",
 tot:{
  prompt:"Was the stone written on, or was it moved?",
  a:"Inscribed", b:"Moved",
  cards:[
   {t:"The luchos", ans:"a", f:"The writing was 'charus on the luchos'. Chazal read cherus, freedom: only one who toils in Torah is truly free.", s:"Shemos 32:16; Avos 6:2"},
   {t:"The two shoham stones on the eifod", ans:"a", f:"Each stone carried six names of the shevatim, in order of birth.", s:"Shemos 28:9–10"},
   {t:"The twelve stones of the choshen", ans:"a", f:"Each stone bore one shevet's name, in four rows of three.", s:"Shemos 28:17–21"},
   {t:"The stone on the well in Charan", ans:"b", f:"Normally every shepherd was needed to roll it off. Yaakov moved it by himself.", s:"Bereishis 29:2–10"},
   {t:"Dovid's sling stone", ans:"b", f:"It sank into Golias's forehead and he fell on his face.", s:"Shmuel I 17:49"},
   {t:"Shimi ben Gera's stones", ans:"b", f:"As Dovid fled from Avshalom, Shimi threw stones at him and cursed him. Dovid did not let his men stop him.", s:"Shmuel II 16:5–13"},
   {t:"The stone under Moshe at Refidim", ans:"b", f:"Aharon and Chur set a stone under him so he could sit while they held up his hands.", s:"Shemos 17:12"},
   {t:"Great stones on the cave at Makeida", ans:"b", f:"Yehoshua had stones rolled over the cave where five fleeing kings were hiding.", s:"Yehoshua 10:16–18"}
  ]
 },
 links:{
  rows:["Torah","Nach","Chazal"], cols:["Landmark","Mizbeach","Writing"],
  cards:[
   {t:"A heap that two men named in two languages", r:0,c:0, f:"Lavan called the heap Yegar Sahadusa in Aramaic, and Yaakov called it Gal-Ed in Hebrew. Both mean 'heap of witness.'", s:"Bereishis 31:46–48"},
   {t:"No iron may touch them", r:0,c:1, f:"The mizbeach must be built of whole stones that no iron has touched. Iron shortens life; the mizbeach lengthens it.", s:"Shemos 20:22; Devarim 27:5–6; Middos 3:4"},
   {t:"Coat them in plaster first", r:0,c:2, f:"On Har Eival the stones were coated with lime (sid), and the Torah was written on them ba'er heitev, very clearly.", s:"Devarim 27:2–8"},
   {t:"\"Until here Hashem helped us\"", r:1,c:0, f:"After a victory over the Pelishtim, Shmuel set up a stone and named it Even Ha'ezer.", s:"Shmuel I 7:12"},
   {t:"One great stone, rolled over in a hurry", r:1,c:1, f:"During a battle the people were eating meat with the blood. Shaul had a great stone rolled over to slaughter on properly. It was the first mizbeach he built.", s:"Shmuel I 14:33–35"},
   {t:"A leader copies the Torah on a mountain as the nation watches", r:1,c:2, f:"Yehoshua wrote mishneh Toras Moshe on the stones on Har Eival in front of all Yisrael.", s:"Yehoshua 8:32"},
   {t:"Where lost property was announced in Yerushalayim", r:2,c:0, f:"Even Hato'en was a stone in Yerushalayim where finders and losers met to announce lost items and claim them by their signs.", s:"Bava Metzia 28b"},
   {t:"Whitewashed twice a year, dug from virgin soil", r:2,c:1, f:"Mizbeach stones came from the Beis Kerem valley, dug below soil that had never been ploughed. They were whitewashed twice a year, before Pesach and before Sukkos.", s:"Middos 3:4"},
   {t:"Marked in ink, then split along the lines by a creature", r:2,c:2, f:"The names on the eifod stones were first written in ink. Then the shamir was shown to them, and the stone split cleanly along the letters with no iron used.", s:"Sotah 48b"}
  ]
 },
 chrono:{
  prompt:"Crossing the Yarden. Put the events in order.",
  anchor:{t:"The kohanim carrying the Aron step into the water"},
  events:[
   {t:"The water upstream stands in a single heap"},
   {t:"The whole nation crosses on dry ground"},
   {t:"One man from each shevet lifts a stone from where the kohanim stood"},
   {t:"The kohanim step out and the river returns"},
   {t:"Yehoshua sets up the twelve stones at Gilgal"}
  ], anchorIndex:0,
  fact:"There were two sets of twelve stones. Besides the stones set up at Gilgal, Yehoshua set up twelve in the riverbed, where the kohanim's feet had stood.", s:"Yehoshua 3:15–4:20; 4:9"
 },
 ko:[
  {q:"Wider?", a:"The stone Mizbeach's base", b:"The Kodesh Hakodashim", ans:"a", v:"Mizbeach 32 amos · Kodesh Hakodashim 20", f:"The outer Mizbeach's base was wider than the whole Holy of Holies.", s:"Middos 3:1, 4:7"},
  {q:"More?", a:"Names on ONE shoham stone", b:"Stones in ONE row of the choshen", ans:"a", v:"Shoham 6 · Choshen row 3", f:"Two shoham stones held all twelve names. The choshen had four rows of three stones.", s:"Shemos 28:10, 28:17"},
  {q:"Taller?", a:"The Even Hashesiyah above the floor", b:"One Luach's thickness", ans:"b", v:"Luach 3 tefachim · Even Hashesiyah 3 fingerbreadths", f:"After the Aron was hidden, the Kohen Gadol placed the incense pan on this low stone on Yom Kippur.", s:"Mishnah Yoma 5:2; Bava Basra 14a"},
  {q:"Longer?", a:"A foundation stone of Shlomo's palace complex", b:"Golias's height", ans:"a", v:"Stone 10 amos · Golias 6 amos and a zeres", f:"Shlomo's palace buildings rested on costly stones of 10 and 8 amos.", s:"Melachim I 7:1–12; Shmuel I 17:4"},
  {q:"More?", a:"Rows in the choshen", b:"Stones Dovid picked from the stream", ans:"b", v:"Dovid 5 · Choshen rows 4", f:"Dovid chose five smooth stones and needed only one.", s:"Shmuel I 17:40; Shemos 28:17"}
 ],
 where:{q:"Drop a pin on Emek Ha'elah, where Dovid fought Golias, in the Shefelah west of Beis Lechem.", lat:31.6960, lng:34.9630, full:5, zero:60, label:"Emek Ha'elah",
  f:"The Pelishtim camped on one hill and Yisrael on the other, with the valley between them.", s:"Shmuel I 17:1–3"},
 when:{q:"In what year did Hordos begin rebuilding the Beis Hamikdash?", ans:-20, lo:-23, hi:-17, min:-400, max:200, zero:150,
  f:"Historians give about 20/19 BCE. The Gemara says Bava ben Buta advised the rebuilding, and that 'whoever has not seen Hordos's building has never seen a beautiful building.'", s:"Bava Basra 3b–4a; full credit 23–17 BCE"}
},
{
 id:"dreams", day:"Tuesday", title:"Dreams", icon:"🌙",
 blurb:"Who dreamed, who explained, and how long it took to come true.",
 tot:{
  prompt:"Dreams and night visions: did the dreamer see a symbolic picture, or only hear a message?",
  a:"No symbolic picture", b:"Symbolic picture",
  cards:[
   {t:"Avimelech, after taking Sarah", ans:"a", f:"Hashem came to him in a dream at night and warned him plainly.", s:"Bereishis 20:3"},
   {t:"Lavan, chasing Yaakov", ans:"a", f:"'Be careful not to speak to Yaakov, good or bad.'", s:"Bereishis 31:24"},
   {t:"Yaakov at Be'er Sheva, on the way to Mitzrayim", ans:"a", f:"In 'night visions' Hashem told him: do not fear going down to Mitzrayim.", s:"Bereishis 46:2–4"},
   {t:"Hashem appears to Shlomo a second time", ans:"a", f:"It came 'as He appeared at Givon.' This time it held a warning along with the promise.", s:"Melachim I 9:2–9"},
   {t:"Yaakov's speckled goats", ans:"b", f:"A malach explains the picture and also tells Yaakov to go home.", s:"Bereishis 31:10–13"},
   {t:"Yosef's sun, moon and eleven stars", ans:"b", f:"Even Yaakov scolded him, but he 'kept the matter in mind.'", s:"Bereishis 37:9–11"},
   {t:"The baker's three baskets", ans:"b", f:"Birds ate from the top basket. Within three days he was hanged.", s:"Bereishis 40:16–22"},
   {t:"Pharaoh's seven ears of grain", ans:"b", f:"Seven thin ears swallowed seven full ones. It was Pharaoh's second dream that night.", s:"Bereishis 41:5–7"}
  ]
 },
 links:{
  rows:["Pharaoh (the cows)","Nevuchadnetzar (the statue)","A Midyani soldier"], cols:["What he saw","Who explained it","What it meant"],
  cards:[
   {t:"Gaunt animals swallow fat ones and look no fuller", r:0,c:0, f:"Seven lean cows ate seven fat ones, and 'it could not be known that they had eaten.'", s:"Bereishis 41:1–4, 21"},
   {t:"A young Hebrew slave, brought from prison", r:0,c:1, f:"Yosef was shaved and changed his clothes before he stood in front of Pharaoh.", s:"Bereishis 41:14"},
   {t:"Seven hungry years after seven of plenty", r:0,c:2, f:"Yosef told Pharaoh the dream was doubled because Hashem was hurrying to do it.", s:"Bereishis 41:32"},
   {t:"A head of gold, feet of iron mixed with clay", r:1,c:0, f:"Head of gold, chest of silver, belly of copper, legs of iron, feet of iron and clay. A stone shattered it all.", s:"Daniel 2:31–35"},
   {t:"A captive who first asked his friends to daven", r:1,c:1, f:"The king demanded the dream itself, not just its meaning. Daniel asked Chananya, Mishael and Azarya to daven, and it was revealed to him at night.", s:"Daniel 2:17–19"},
   {t:"Four kingdoms, then one that lasts forever", r:1,c:2, f:"Each metal is a kingdom. The stone is a kingdom Hashem sets up that will never be destroyed.", s:"Daniel 2:36–45"},
   {t:"A barley loaf tumbles into the camp and flips a tent", r:2,c:0, f:"A loaf of barley bread rolled into the Midyani camp, struck a tent and turned it over.", s:"Shoftim 7:13"},
   {t:"His tent-mate, overheard at night by an enemy", r:2,c:1, f:"Gidon crept down to the camp at night and overheard the dream and its explanation. That gave him courage.", s:"Shoftim 7:9–15"},
   {t:"The sword of Gidon", r:2,c:2, f:"'This is nothing but the sword of Gidon.' Barley, a humble grain, stood for Yisrael.", s:"Shoftim 7:14"}
  ]
 },
 chrono:{
  prompt:"Put these dreams in the order the events happened, not the order of the seforim.",
  anchor:{t:"Yosef's sheaves bow to his sheaf (Bereishis 37)"},
  events:[
   {t:"The butler's vine with three branches (Bereishis 40)"},
   {t:"Shlomo at Givon: 'Ask, what shall I give you?' (Melachim I 3)"},
   {t:"Nevuchadnetzar's great tree is cut down (Daniel 4)"},
   {t:"Daniel's four beasts from the sea, in Belshatzar's first year (Daniel 7)"},
   {t:"Zecharia's night vision of a rider among the myrtles, under Daryavesh (Zecharia 1)"}
  ], anchorIndex:0,
  fact:"Daniel 7 comes after Daniel 4 in the sefer and also in time. Belshatzar reigned after Nevuchadnetzar. Zecharia's visions came once the Persians ruled.", s:"Bereishis 37:7; 40:9; Melachim I 3:5; Daniel 4; 7:1; Zecharia 1:7–8"
 },
 ko:[
  {q:"Longer?", a:"The time the Gemara counts until Yosef's dream came true", b:"Yaakov's years with Lavan", ans:"a", v:"Yosef 22 · Yaakov 20", f:"The Gemara counts 13 years from Yosef's sale to his appointment, plus 7 of plenty and 2 of famine. It learns that a dream can take up to 22 years to come true.", s:"Berachos 55b; Bereishis 31:41"},
  {q:"More?", a:"Olos Shlomo offered at Givon", b:"Songs Shlomo composed", ans:"b", v:"Songs 1,005 · Olos 1,000", f:"He also spoke 3,000 meshalim.", s:"Melachim I 3:4, 5:12"},
  {q:"More?", a:"Dream interpreters Rabbi Bana'ah visited in Yerushalayim", b:"Judges on a Sanhedrin Ketana", ans:"a", v:"Interpreters 24 · Judges 23", f:"Each of the 24 gave a different meaning, and all of them came true. The same daf has the prayer Ribono shel olam, ani shelach that many say during Birkas Kohanim.", s:"Berachos 55b"},
  {q:"More?", a:"Yosef's age when he was sold", b:"The years until he stood before Pharaoh", ans:"a", v:"Age 17 · Years 13", f:"He was 17 at the sale and 30 when he stood before Pharaoh.", s:"Bereishis 37:2, 41:46"},
  {q:"More?", a:"Horns on Daniel's fourth beast", b:"Ears of grain on one stalk in Pharaoh's dream", ans:"a", v:"Horns 10 · Ears 7", f:"A small eleventh horn later rose among the ten.", s:"Daniel 7:7–8; Bereishis 41:5"}
 ],
 where:{q:"Drop a pin on Dotan, where Yosef found his brothers soon after his dreams.", lat:32.4140, lng:35.2470, full:5, zero:60, label:"Dotan (Tel Dotan)",
  f:"Yosef first looked for them in Shechem. A stranger sent him on to Dotan.", s:"Bereishis 37:14–17"},
 when:{q:"Rabbi Yaakov of Marvege, a Ba'al Tosafos in France, asked halachic questions in his dreams and wrote down the answers (She'elos U'Teshuvos Min HaShamayim). One responsum carries a date. What year?", ans:1203, lo:1198, hi:1208, min:1000, max:1500, zero:150,
  f:"Later poskim cited his dream answers as halachic rulings.", s:"Encyclopaedia Judaica, 'Jacob of Marvège'"}
},
{
 id:"coins", day:"Wednesday", title:"Coins", icon:"🪙",
 blurb:"Silver weighed out, coins minted, and the Rebbe's Sunday dollars.",
 tot:{
  prompt:"Was the money a payment, or a penalty?",
  a:"Payment", b:"Penalty",
  cards:[
   {t:"Redeeming a firstborn son", ans:"a", f:"Five shekalim, paid to a kohen. Chazal call the Torah's shekel a sela.", s:"Bamidbar 18:16; Bechoros 8:7"},
   {t:"Omri buys a hill from Shemer", ans:"a", f:"He paid two kikar of silver and named the city he built there Shomron, after the seller.", s:"Melachim I 16:24"},
   {t:"Dovid buys Aravna's threshing floor", ans:"a", f:"Shmuel II says 50 shekel of silver; Divrei Hayamim says 600 of gold. Zevachim 116b gives more than one way to reconcile them.", s:"Shmuel II 24:24; Divrei Hayamim I 21:25"},
   {t:"Avraham buys Me'aras Hamachpelah", ans:"a", f:"400 shekel 'over lasocher': silver weighed out at a standard merchants would accept, not coins.", s:"Bereishis 23:16"},
   {t:"An ox kills an eved", ans:"b", f:"The owner pays thirty shekel of silver, whatever the eved was worth.", s:"Shemos 21:32"},
   {t:"A thief is caught", ans:"b", f:"He pays double (kefel).", s:"Shemos 22:3"},
   {t:"A stolen ox is slaughtered or sold", ans:"b", f:"Five cattle for one ox, four sheep for one sheep.", s:"Shemos 21:37"},
   {t:"Pharaoh Necho fines Yehuda", ans:"b", f:"100 kikar of silver and one kikar of gold.", s:"Melachim II 23:33"}
  ]
 },
 links:{
  rows:["Torah","Nach","Chazal"], cols:["Buying land","A person's price","Currency & denominations"],
  cards:[
   {t:"A hundred kesitah outside Shechem", r:0,c:0, f:"Yaakov bought the field where he camped for 100 kesitah. Rabbi Akiva heard that in Africa a coin (ma'ah) is called a kesitah.", s:"Bereishis 33:19; Rosh Hashanah 26a"},
   {t:"Twenty pieces of silver", r:0,c:1, f:"The brothers sold Yosef to the Yishmaelim for twenty pieces of silver.", s:"Bereishis 37:28"},
   {t:"Twenty gera make one", r:0,c:2, f:"'Twenty gera to the shekel': the Torah defines its own unit.", s:"Shemos 30:13"},
   {t:"Seventeen shekel, and the deed sealed in a clay jar", r:1,c:0, f:"During the siege, Yirmiyahu bought his cousin's field in Anasos as a sign that fields would be bought again in Eretz Yisrael.", s:"Yirmiyahu 32:9–15"},
   {t:"\"A goodly price at which I was valued\"", r:1,c:1, f:"Zecharia's wage was weighed out as thirty silver. Hashem calls it, ironically, 'the goodly price at which I was valued.'", s:"Zecharia 11:12–13"},
   {t:"A third of a shekel, every year", r:1,c:2, f:"In Nechemia's time the people took on a yearly third of a shekel for the Beis Hamikdash's service.", s:"Nechemia 10:33"},
   {t:"\"This field I sold so I could learn Torah\"", r:2,c:0, f:"Walking with Rabbi Chiya bar Abba, Rabbi Yochanan pointed out a field, a vineyard and an olive grove he had sold so he could learn Torah.", s:"Vayikra Rabbah 30:1"},
   {t:"A child ransomed in Rome for a fortune", r:2,c:1, f:"Rabbi Yehoshua heard a captive child in Rome answer him with a pasuk. He would not leave until he had ransomed the boy for a fortune. The boy became Rabbi Yishmael ben Elisha.", s:"Gittin 58a"},
   {t:"An old couple on one side, a young couple on the other", r:2,c:2, f:"Chazal teach that Avraham's coin had an old man and woman on one side and a young man and woman on the other. This is Chazal's teaching, not a coin found by archaeologists.", s:"Bava Kamma 97b"}
  ]
 },
 chrono:{
  prompt:"Jewish coins through history. Put them in order (dates from historians and numismatists).",
  anchor:{t:"Small silver 'Yehud' coins under Persian rule"},
  events:[
   {t:"Bronze coins of the Chashmonai kings"},
   {t:"Coins of Hordos"},
   {t:"Silver shekels of the Great Revolt, 'Yerushalayim HaKedoshah'"},
   {t:"Bar Kochba revolt coins, struck over Roman ones"},
   {t:"The Rambam gives the weight of the Torah's shekel in Hilchos Shekalim"}
  ], anchorIndex:0,
  fact:"In the Torah, payments were silver weighed on a scale. Minted Jewish coins appear only in the Second Temple era. (Yehud 4th c. BCE · Chashmonai late 2nd–1st c. BCE · Hordos 37–4 BCE · Great Revolt 66–70 CE · Bar Kochba 132–135 CE · Rambam c. 1180)", s:"Historians / numismatists"
 },
 ko:[
  {q:"Higher erech?", a:"A man over 60", b:"A boy aged 5–20", ans:"b", v:"Boy 20 · Man over 60 15", f:"A man aged 20–60 is 50, but after 60 his erech drops to 15.", s:"Vayikra 27:3–7"},
  {q:"More silver?", a:"Haman's offer to Achashverosh", b:"All the silver of the Mishkan", ans:"a", v:"Haman 10,000 kikar · Mishkan about 100", f:"The Mishkan's silver came from the half-shekel: 100 kikar and 1,775 shekel.", s:"Esther 3:9; Shemos 38:25–28"},
  {q:"More?", a:"Delilah's pay from each Pelishti lord", b:"Avimelech's gift to Avraham", ans:"a", v:"Delilah 1,100 · Avimelech 1,000", f:"Five lords at 1,100 each comes to 5,500 pieces of silver.", s:"Shoftim 16:5; Bereishis 20:16"},
  {q:"Worth more?", a:"An issar", b:"A perutah", ans:"a", v:"1 issar = 8 perutos", f:"The Gemara's main reckoning is 8 perutos to an issar. Another reckoning on the same daf gives 6.", s:"Kiddushin 12a"},
  {q:"More gold?", a:"Shlomo's yearly income", b:"Malkas Sheva's gift", ans:"a", v:"Shlomo 666 kikar · Malkas Sheva 120", f:"Malkas Sheva's 120 kikar was itself a huge gift.", s:"Melachim I 10:10, 10:14"}
 ],
 where:{q:"Drop a pin on Beitar, the last fortress of the Bar Kochba revolt, south-west of Yerushalayim.", lat:31.7290, lng:35.1360, full:5, zero:60, label:"Beitar (today Battir)",
  f:"Beitar fell on Tisha B'Av.", s:"Mishnah Taanis 4:6"},
 when:{q:"In what year did the Lubavitcher Rebbe begin giving out dollars for tzedakah every Sunday?", ans:1986, lo:1985, hi:1987, min:1900, max:2020, zero:40,
  f:"The Rebbe, then in his eighties, stood for hours each week, handing each person a dollar to give to tzedakah. It applies the teaching that when two people meet, something good should come out of it for a third.", s:"Chabad.org"}
},
{
 id:"names", day:"Thursday", title:"Names", icon:"📜",
 blurb:"Who gave a name, what it meant, and how it changed.",
 tot:{
  prompt:"Did the name come from Hashem, or was it given by a person?",
  a:"From Hashem", b:"Given by a person",
  cards:[
   {t:"Yitzchak", ans:"a", f:"Hashem told Avraham the name a year before he was born.", s:"Bereishis 17:19"},
   {t:"Yishmael", ans:"a", f:"A malach told Hagar the name before birth: 'for Hashem heard your affliction.'", s:"Bereishis 16:11"},
   {t:"Yoshiyahu", ans:"a", f:"A navi named him about three hundred years before his birth, in Yeravam's time.", s:"Melachim I 13:2"},
   {t:"Moshe", ans:"b", f:"Pharaoh's daughter named him, 'for I drew him from the water.'", s:"Shemos 2:10"},
   {t:"Binyamin", ans:"b", f:"Rachel called him Ben-Oni as she died. Yaakov renamed him Binyamin.", s:"Bereishis 35:18"},
   {t:"Beltshatzar", ans:"b", f:"Ashpenaz, the chief officer, gave Daniel a Bavli name.", s:"Daniel 1:7"},
   {t:"Shadrach", ans:"b", f:"Chananya's Bavli name, given by the same officer.", s:"Daniel 1:7"},
   {t:"Yehuda", ans:"b", f:"Leah: 'This time I will thank Hashem.'", s:"Bereishis 29:35"}
  ],
  wrap:"The Yerushalmi lists four people named before they were born: Yitzchak, Yishmael, Shlomo and Yoshiyahu. (Yerushalmi Berachos 1:6)"
 },
 links:{
  rows:["Torah","Nach","Chazal"], cols:["A person","A place","A Name of Hashem"],
  cards:[
   {t:"\"This one will comfort us\"", r:0,c:0, f:"Lemech named his son Noach: 'this one will comfort us from our work.'", s:"Bereishis 5:29"},
   {t:"Named for an oath and seven ewes", r:0,c:1, f:"Avraham gave Avimelech seven ewes as witness, and both swore an oath there. Be'er Sheva holds both meanings, 'seven' and 'oath.'", s:"Bereishis 21:28–31"},
   {t:"\"I will be what I will be\"", r:0,c:2, f:"At the sneh, Moshe asked what name to give; Hashem answered Ehyeh asher ehyeh.", s:"Shemos 3:14"},
   {t:"\"From Hashem I asked for him\"", r:1,c:0, f:"Chana named Shmuel because she had asked Hashem for him.", s:"Shmuel I 1:20"},
   {t:"\"Today I rolled away the disgrace of Mitzrayim\"", r:1,c:1, f:"After the bris at the Yarden, the place was named Gilgal, from galosi, 'I rolled away.'", s:"Yehoshua 5:9"},
   {t:"\"That is My Name; My glory I give to no other\"", r:1,c:2, f:"'I am Hashem, that is My Name, and My glory I will not give to another.'", s:"Yeshayahu 42:8"},
   {t:"A sage who judged an innkeeper by his name", r:2,c:0, f:"Rabbi Meir paid attention to names. He was wary of an innkeeper named Kidor, from 'ki dor tahpuchos,' and he was right.", s:"Yoma 83b"},
   {t:"Two names joined into one", r:2,c:1, f:"Avraham called the place Yir'eh, and Shem called it Shalem. Hashem joined the two into Yerushalayim.", s:"Bereishis Rabbah 56:10"},
   {t:"Why you don't say this word in a bathhouse", r:2,c:2, f:"Shalom is one of Hashem's Names, so one does not greet a friend with 'shalom' in a bathhouse.", s:"Shabbos 10b"}
  ]
 },
 chrono:{
  prompt:"Name changes. Put them in the order they happened.",
  anchor:{t:"Avram becomes Avraham"},
  events:[
   {t:"Yaakov is first called Yisrael, by the malach he wrestled"},
   {t:"Yosef becomes Tzafnas Pane'ach"},
   {t:"Hoshea becomes Yehoshua"},
   {t:"Elyakim becomes Yehoyakim, renamed by Pharaoh Necho"},
   {t:"Matanya becomes Tzidkiyahu, renamed by Nevuchadnetzar"}
  ], anchorIndex:0,
  fact:"Hashem later confirmed Yaakov's new name himself (Bereishis 35:10). Even so, the Torah keeps calling him Yaakov too, while Avraham is never called Avram again.", s:"Bereishis 17:5; 32:29; 41:45; Bamidbar 13:16; Melachim II 23:34; 24:17; Berachos 13a"
 },
 ko:[
  {q:"More names, according to the Midrash?", a:"Moshe", b:"Yisro", ans:"a", v:"Moshe 10 · Yisro 7", f:"Of all of them, Hashem used only the name Pharaoh's daughter gave: Moshe.", s:"Vayikra Rabbah 1:3; Rashi Shemos 18:1"},
  {q:"Higher gematria?", a:"Avram", b:"Avraham", ans:"b", v:"Avraham 248 · Avram 243", f:"248 matches the count of a person's limbs. With the heh, Avraham was given mastery over all of them.", s:"Nedarim 32b"},
  {q:"Higher gematria?", a:"Hoshea", b:"Yehoshua", ans:"b", v:"Yehoshua 391 · Hoshea 381", f:"The yud taken from Sarai complained before Hashem until it was added to Yehoshua's name.", s:"Sanhedrin 107a"},
  {q:"How many people does each source say were named before birth?", a:"The Yerushalmi", b:"Pirkei d'Rabbi Eliezer", ans:"b", v:"Pirkei d'Rabbi Eliezer 6 · Yerushalmi 4", f:"Pirkei d'Rabbi Eliezer adds Moshe and the name of Moshiach.", s:"Yerushalmi Berachos 1:6; Pirkei d'Rabbi Eliezer 32"},
  {q:"More Hebrew letters?", a:"Maher-shalal-chash-baz", b:"Tzafnas Pane'ach", ans:"a", v:"Maher-shalal-chash-baz 10 · Tzafnas Pane'ach 8", f:"Yeshayahu gave his son this name as a prophecy that the spoils would soon be taken.", s:"Yeshayahu 8:1–4; Bereishis 41:45"}
 ],
 where:{q:"Drop a pin on Charan, where Avram set out from at 75, and where eleven of Yaakov's sons were born.", lat:36.8650, lng:39.0310, full:50, zero:600, label:"Charan (today Harran, Turkey)",
  f:"Avram left Charan at 75. Yaakov later worked there for Lavan for twenty years.", s:"Bereishis 12:4; 29–31"},
 when:{q:"In what year did Emperor Joseph II order the Jews of the Habsburg lands to take fixed surnames and German first names?", ans:1787, lo:1786, hi:1788, min:1600, max:1950, zero:100,
  f:"The decree is dated July 23, 1787. Most of the well-known Galitzianer surnames date from it.", s:"YIVO Encyclopedia"}
},
{
 id:"bread", day:"Friday", title:"Bread", icon:"🍞",
 blurb:"Korbanos, grain, the man, and the matzah-machine debate.",
 tot:{
  prompt:"Was this bread chametz or matzah?",
  a:"Chametz", b:"Matzah",
  cards:[
   {t:"The shtei halechem of Shavuos", ans:"a", f:"Two leavened wheat loaves, the first offering from the new wheat.", s:"Vayikra 23:17"},
   {t:"Ten of the todah's forty loaves", ans:"a", f:"A korban todah came with 30 matzah loaves and 10 chametz ones.", s:"Vayikra 7:12–13"},
   {t:"Lechem hapanim", ans:"b", f:"Twelve loaves sat on the Shulchan all week, and they were matzah.", s:"Menachos 5:1"},
   {t:"Ordinary menachos", ans:"b", f:"'No mincha you bring to Hashem may be made chametz.'", s:"Vayikra 2:11"},
   {t:"What Lot baked for his guests", ans:"b", f:"'He baked matzos and they ate,' on the night before Sedom's destruction.", s:"Bereishis 19:3"},
   {t:"The nazir's basket", ans:"b", f:"At the end of his nezirus he brings loaves and wafers of matzah.", s:"Bamidbar 6:15"},
   {t:"Bread for the kohanim's inauguration", ans:"b", f:"The milu'im used matzah loaves, cakes and wafers.", s:"Shemos 29:2"},
   {t:"The dough carried out of Mitzrayim", ans:"b", f:"It had no time to rise, so they baked ugos matzos.", s:"Shemos 12:39"}
  ],
  wrap:"Of all the menachos, only two came as chametz: the todah's loaves and the shtei halechem. (Menachos 5:1)"
 },
 links:{
  rows:["Wheat","Barley","The man"], cols:["Torah","Nach","Chazal"],
  cards:[
   {t:"Found in the field during this harvest", r:0,c:0, f:"Reuven found the duda'im 'in the days of the wheat harvest'.", s:"Bereishis 30:14"},
   {t:"A king sends 20,000 kor of it every year", r:0,c:1, f:"Shlomo paid Chiram 20,000 kor of wheat every year for the cedars and cypresses of Levanon.", s:"Melachim I 5:24–25"},
   {t:"The fruit Adam ate, according to one Tanna", r:0,c:2, f:"Rabbi Yehuda says the Tree of Knowledge was wheat, since a child cannot say 'Abba' and 'Imma' until he has tasted grain.", s:"Berachos 40a"},
   {t:"The one korban made of coarse flour of this grain", r:1,c:0, f:"The sotah brings barley flour, with no oil and no levonah.", s:"Bamidbar 5:15"},
   {t:"Twenty loaves feed a hundred men, with food left over", r:1,c:1, f:"A man brought Elisha twenty barley loaves. 'How can I set this before a hundred men?' They ate, and food was left over.", s:"Melachim II 4:42–44"},
   {t:"The Omer offering, brought on the second day of Pesach", r:1,c:2, f:"All menachos are wheat except two, the Omer and the sotah's offering, which are barley.", s:"Mishnah Sotah 2:1; Menachos 84a"},
   {t:"It tasted like honey wafers", r:2,c:0, f:"Its taste was like tzapichis bidvash, a wafer with honey.", s:"Shemos 16:31"},
   {t:"\"Grain from heaven,\" bread of the mighty", r:2,c:1, f:"'He gave them grain from heaven; each man ate the bread of the mighty.'", s:"Tehillim 78:24–25"},
   {t:"It tasted like whatever you wanted", r:2,c:2, f:"Each person tasted whatever he had in mind. That is how the Torah can describe it both as honey and as oil.", s:"Yoma 75a"}
  ]
 },
 chrono:{
  prompt:"Put these melachos in the order the Mishnah lists them. It is not necessarily the order on a farm.",
  anchor:{t:"Kotzer: reaping"},
  events:[
   {t:"Zoreia: sowing"},
   {t:"Choresh: plowing"},
   {t:"Dash: threshing"},
   {t:"Tochen: grinding"},
   {t:"Ofeh: baking"}
  ], anchorIndex:2,
  fact:"The Mishnah lists sowing before plowing. The Gemara explains that in Eretz Yisrael they plowed again after sowing.", s:"Mishnah Shabbos 7:2; Shabbos 73b"
 },
 ko:[
  {q:"Longer loaf?", a:"Lechem hapanim", b:"Shtei halechem", ans:"a", v:"Lechem hapanim 10 tefachim · Shtei halechem 7", f:"Lechem hapanim was 10 by 5 tefachim, and the shtei halechem 7 by 4.", s:"Mishnah Menachos 11:4"},
  {q:"More loaves?", a:"One korban todah", b:"The lechem hapanim", ans:"a", v:"Todah 40 · Lechem hapanim 12", f:"Ten each of four kinds. Most had to be eaten in one day and one night.", s:"Vayikra 7:12–15; Menachos 77b"},
  {q:"More flour per loaf?", a:"Lechem hapanim", b:"Shtei halechem", ans:"a", v:"Lechem hapanim 2 isaron · Shtei halechem 1", f:"Each shtei halechem loaf used one isaron, and each lechem hapanim loaf used two.", s:"Vayikra 24:5, 23:17"},
  {q:"Larger share of challah?", a:"A homemaker", b:"A professional baker", ans:"a", v:"Homemaker 1/24 · Baker 1/48", f:"A home batch is small, so a bigger share is needed for a respectable gift to the kohen.", s:"Mishnah Challah 2:7"},
  {q:"Larger by halachic volume?", a:"A kebeitzah", b:"A kezayis", ans:"a", v:"Kebeitzah is larger", f:"A common view puts a kezayis at about half a kebeitzah.", s:"Mishnah Berurah 486:1"}
 ],
 where:{q:"Drop a pin on Beis Lechem, 'the house of bread,' where Rus gleaned in the barley harvest.", lat:31.7054, lng:35.2024, full:5, zero:60, label:"Beis Lechem",
  f:"Naomi and Rus arrived at the start of the barley harvest.", s:"Rus 1:22–2:3"},
 when:{q:"In what year did Isaac Singer of Alsace build the first known machine for rolling matzah dough?", ans:1838, lo:1837, hi:1839, min:1700, max:1950, zero:80,
  f:"By the 1850s the machine had reached Eastern Europe and set off a major halachic debate. Some poskim opposed machine matzah and others permitted or even preferred it, and the debate continues today.", s:"OU; Jonathan Sarna"}
},
{
 id:"fire", day:"Motzei Shabbos", title:"Fire", icon:"🔥",
 blurb:"From Adam's first fire to the Talmud burned in Paris.",
 tot:{
  prompt:"Was the fire miraculous, or lit by people?",
  a:"Miraculous fire", b:"Lit by people",
  cards:[
   {t:"The Mishkan's first korbanos", ans:"a", f:"Fire came out from before Hashem and consumed the korban, and the people fell on their faces.", s:"Vayikra 9:24"},
   {t:"Shlomo dedicates the Beis Hamikdash", ans:"a", f:"When Shlomo finished davening, fire came down from heaven onto the mizbeach.", s:"Divrei Hayamim II 7:1"},
   {t:"Taveirah", ans:"a", f:"Fire from Hashem burned at the edge of the camp until Moshe davened. The place was named 'Burning.'", s:"Bamidbar 11:1–3"},
   {t:"Adam's first fire", ans:"b", f:"On the first Motzei Shabbos, Hashem gave Adam the idea to rub two stones together, and fire came out. That is why we make a bracha on fire at Havdalah.", s:"Pesachim 54a"},
   {t:"The Akeidah", ans:"b", f:"Avraham carried the fire and the knife himself, and Yitzchak carried the wood.", s:"Bereishis 22:6"},
   {t:"Shimshon's foxes", ans:"b", f:"He tied torches between pairs of foxes and sent them into the Pelishtim's grain.", s:"Shoftim 15:4–5"},
   {t:"Yoav's barley field", ans:"b", f:"Yoav ignored Avshalom's messages, so Avshalom had his servants set Yoav's field on fire. Yoav came at once.", s:"Shmuel II 14:29–31"},
   {t:"The first Beis Hamikdash", ans:"b", f:"Nevuzaradan burned the House of Hashem and every great house in Yerushalayim.", s:"Melachim II 25:8–9"}
  ]
 },
 links:{
  rows:["Torah","Nach","Chazal"], cols:["Punishment","Not consumed by fire","Light"],
  cards:[
   {t:"250 men holding pans of ketores", r:0,c:0, f:"Fire came out from Hashem and consumed Korach's 250 men who offered ketores.", s:"Bamidbar 16:35"},
   {t:"A bush in the wilderness", r:0,c:1, f:"'The bush was burning in fire, but the bush was not consumed.'", s:"Shemos 3:2"},
   {t:"A pillar that went ahead of them at night", r:0,c:2, f:"The pillar of fire went ahead leha'ir lahem, to give them light, so they could travel by day and by night.", s:"Shemos 13:21"},
   {t:"Two captains and their men, on a hilltop", r:1,c:0, f:"Achazya sent captains of fifty to seize Eliyahu. Fire came down twice. The third captain begged, and he was spared.", s:"Melachim II 1:9–15"},
   {t:"Three men walk out with not even the smell of smoke", r:1,c:1, f:"Chananya, Mishael and Azarya came out of the furnace without a hair singed and with no smell of fire.", s:"Daniel 3:27"},
   {t:"Ten of gold in the Heichal", r:1,c:2, f:"Shlomo made ten golden menoros for the Heichal, five on the right and five on the left.", s:"Melachim I 7:49"},
   {t:"Ours is one-sixtieth of it", r:2,c:0, f:"Chazal teach that ordinary fire is one-sixtieth of the fire of Gehinom.", s:"Berachos 57b"},
   {t:"Avraham in Ur Kasdim", r:2,c:1, f:"Nimrod threw Avraham into a fiery furnace in Ur Kasdim, and Hashem saved him.", s:"Pesachim 118a"},
   {t:"Don't make the bracha until you can use it", r:2,c:2, f:"The bracha on the Havdalah flame is said only once you can benefit from its light.", s:"Mishnah Berachos 8:6"}
  ]
 },
 chrono:{
  prompt:"Har HaCarmel. Put the events in order.",
  anchor:{t:"Eliyahu challenges the prophets of Baal"},
  events:[
   {t:"They call out and dance around their mizbeach until noon"},
   {t:"Eliyahu digs a trench and has water poured three times"},
   {t:"Eliyahu davens: 'Aneini Hashem, aneini'"},
   {t:"Fire falls and consumes the korban, the stones and the water"},
   {t:"The people cry: 'Hashem Hu HaElokim'"}
  ], anchorIndex:0,
  fact:"Twelve jars of water were poured in all, four jars three times, during a drought. We say 'Hashem Hu HaElokim' seven times at the end of Ne'ilah.", s:"Melachim I 18:21–39"
 },
 ko:[
  {q:"More?", a:"Prophets of Baal", b:"Prophets of the Asherah", ans:"a", v:"Baal 450 · Asherah 400", f:"Both groups were called to the Carmel, and they ate at Izevel's table.", s:"Melachim I 18:19"},
  {q:"More?", a:"Shimshon's foxes", b:"Korach's men with ketores", ans:"a", v:"Foxes 300 · Korach's men 250", f:"The foxes were tied in pairs, so there were 150 torches.", s:"Shoftim 15:4; Bamidbar 16:35"},
  {q:"More pesukim?", a:"Parshas Tzav (the fire that must never go out)", b:"Parshas Shemini (fire from heaven)", ans:"a", v:"Tzav 97 · Shemini 91", f:"'A constant fire shall burn on the mizbeach; it shall not go out.'", s:"Vayikra 6:6; Masoretic counts"},
  {q:"More?", a:"Dates for bringing wood for the mizbeach", b:"Days of Chanukah", ans:"a", v:"Wood 9 · Chanukah 8", f:"Families who brought wood in Ezra's time kept the privilege on fixed dates, including Tu B'Av.", s:"Mishnah Taanis 4:5"},
  {q:"More brachos?", a:"Regular Motzei Shabbos Havdalah", b:"Ordinary Friday-night Kiddush", ans:"a", v:"Havdalah 4 · Kiddush 2", f:"Wine, besamim, fire and hamavdil. At borei me'orei ha'eish we look at our fingernails by the light.", s:"Shulchan Aruch OC 296:1, 298:3"}
 ],
 where:{q:"Drop a pin on Har HaCarmel, the ridge above today's Chaifa.", lat:32.6620, lng:35.0880, full:15, zero:80, label:"Har HaCarmel (traditional site, Muhraka)",
  f:"The exact site is not certain, so anywhere along the ridge gets full credit.", s:"Melachim I 18"},
 when:{q:"In what year were 24 wagonloads of Talmud manuscripts burned in Paris?", ans:1242, lo:1240, hi:1244, min:1000, max:1500, zero:150,
  f:"The Maharam of Rothenburg saw the burning and wrote the kinah Sha'ali Serufah Ba'eish, which Ashkenazim say on Tisha B'Av.", s:"Encyclopaedia Judaica; some historians date it 1240–1244"}
}
];
