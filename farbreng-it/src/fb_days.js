// Farbreng-It: 7 days. Facts drawn from A Chassidisher Derher (derher.org archive); source line on every card.
const MIV="Derher, Tammuz 5780: 'The Ten Mivtzoim'", TANK="Derher, Kislev 5780: 'The Mitzvah Tanks'", REC="Derher, Iyar 5777: 'Reconnecting'";
const MERK="Derher, Menachem Av 5776: 'One Spark at a Time'", AUS="Derher, Nissan 5782: 'Down Under'", CH5784="Derher, Cheshvan 5784: 'When I Went on Shlichus'";
const TAN="Derher, Adar II 5776: 'Tanya to the World'", RAD="Derher, Kislev 5776: 'Chassidus on the Front Lines'";
const FAR="Derher, Tammuz 5778: 'A Taste of Reality'", HALL="Derher, Adar 5780: 'Farbrengen Venues'", YTK="Derher, Kislev 5778: Yud-Tes Kislev farbrengens";
const H1="Derher, Nissan 5775: 'The Heartbeat of Lubavitch'", H2="Derher, Iyar 5775: 'Beis Chayeinu', part 2", E8="Derher, Iyar 5778: 'Eight Facts: 770'";
const IG="Derher, Tammuz 5776: 'Guidance for Life: Exploring the Rebbe's Igros Kodesh'";
const EZ="Derher, Teves 5780: Ezras Achim", CR="Derher, Adar 5775: 'A Crack in the Iron Curtain'";
module.exports={
mivtzoim:{
 items:[
  {n:"Mivtza Tefillin", w:"The first of the mivtzoim, launched in the days before the Six-Day War. For seven years it was the only mivtza.", p:"🙏", img:"fb_mivtzoim_0", ev:"The Rebbe launches Mivtza Tefillin before the Six-Day War", y:"5727 (1967)", s:MIV},
  {n:"Mivtza Tzedakah", w:"Begun after the Yom Kippur War, when shluchim visiting soldiers gave them coins to give tzedakah. The Rebbe asked for a pushka in every room, even visible on Shabbos.", p:"🪙", img:"fb_rd_dollars_3", ev:"Mivtza Tzedakah begins after the Yom Kippur War", y:"5734 (1973)", s:MIV},
  {n:"Mivtza Mezuzah", w:"The Rebbe called for a kosher mezuzah on every door of every Jewish home and business, and for mezuzos to be checked regularly.", p:"📜", img:"fb_mivtzoim_2", ev:"The Rebbe calls for kosher mezuzos on every door", y:"5734 (1974)", s:MIV},
  {n:"Bayis Malei Sefarim", w:"Every home should have a siddur, Chumash and Tehillim, and every child seforim of his own. Every community building should have a Torah library.", p:"📚", img:"fb_mivtzoim_3", ev:"Bayis Malei Sefarim is named among the first five mivtzoim", y:"5734 (1974)", s:MIV},
  {n:"Neshek", w:"Neiros Shabbos Kodesh: every woman and girl, from when she can say the bracha, should light Shabbos and Yom Tov candles. The Rebbe launched it in a sicha to N'shei Ubnos Chabad.", p:"🕯️", img:"fb_mivtzoim_4", ev:"The Rebbe launches Neshek, Shabbos candles for every girl", y:"5734 (1974)", s:MIV},
  {n:"Mivtza Kashrus", w:"Announced at a farbrengen at the end of 5735. A group of donors paid half the cost of making kitchens kosher, and the Rebbe asked others to set up such funds.", p:"🍽️", img:"fb_mivtzoim_5", ev:"Mivtza Kashrus is announced at a farbrengen", y:"5735 (1975)", s:MIV},
  {n:"Mivtza Chinuch", w:"Announced on Shabbos Mevarchim Iyar 5736; 5737 was declared Shnas HaChinuch. The Rebbe asked that 10 percent of places in Jewish schools be tuition-free.", p:"🏫", img:"fb_mivtzoim_6", ev:"Mivtza Chinuch is announced", y:"5736 (1976)", s:MIV},
  {n:"Sefer Torah", w:"Every Jewish child buys a letter in a children's Sefer Torah for one dollar and gets a certificate. It began in 5741 and was opened to adults in 5742.", p:"✍️", img:"fb_mivtzoim_7", ev:"The children's Sefer Torah campaign begins", y:"5741 (1981)", s:MIV}],
 chrono:{prompt:"Put these mivtzoim in the order they began.", order:[0,1,4,5,6,7], anchorIndex:0, fact:"From Mivtza Tefillin to the children's Sefer Torah is 14 years.", s:MIV},
 tot:{prompt:"Was it one of the first five mivtzoim the Rebbe named in Sivan 5734, or added later?", a:"First five", b:"Added later", cards:[
  {i:0, t:"Tefillin for every Jewish man, every weekday", ans:"a", f:"It began in 5727, and in Sivan 5734 the Rebbe named it as one of five mivtzoim, with Torah, Mezuzah, Tzedakah and Bayis Malei Sefarim.", s:TANK},
  {i:1, t:"A pushka in every room of the house", ans:"a", f:"Tzedakah was one of the five mivtzoim named at the Shabbos Parshas Bamidbar 5734 farbrengen.", s:TANK},
  {i:2, t:"A kosher mezuzah on every door", ans:"a", f:"Mezuzah was one of the five named in Sivan 5734.", s:TANK},
  {i:3, t:"A siddur, Chumash and Tehillim in every home", ans:"a", f:"Bayis Malei Sefarim was the fifth of the first five.", s:TANK},
  {i:4, t:"Every girl lights Shabbos candles", ans:"b", f:"Neshek came at the end of 5734, in a sicha to N'shei Ubnos Chabad.", s:MIV},
  {i:5, t:"Half the cost of a kosher kitchen paid by a fund", ans:"b", f:"Kashrus was announced at the end of 5735.", s:MIV},
  {i:6, t:"10% of places in Jewish schools tuition-free", ans:"b", f:"Chinuch was announced in 5736.", s:MIV},
  {i:7, t:"Every child buys a letter for one dollar", ans:"b", f:"The children's Sefer Torah began in 5741.", s:MIV}]},
 ko:[
  {q:"Which began first?", a:0, b:7, ans:"a", v:"Tefillin 5727 · Sefer Torah 5741", f:"Tefillin was the very first mivtza. The children's Sefer Torah began 14 years later.", s:MIV},
  {q:"For seven years it was the only mivtza. Which?", a:0, b:2, ans:"a", v:"Tefillin, 5727–5734", f:"Until the mivtzoim of 5734, Tefillin was the only one.", s:MIV},
  {q:"Which began first?", a:4, b:5, ans:"a", v:"Neshek end of 5734 · Kashrus end of 5735", f:"Neshek came a year before Kashrus.", s:MIV},
  {q:"The Rebbe said this should be seen even on Shabbos. Which?", a:1, b:3, ans:"a", v:"The tzedakah pushka", f:"The Rebbe said a pushka should be visible in the home on Shabbos too.", s:MIV},
  {q:"Which asked schools to make 10% of places free?", a:6, b:1, ans:"a", v:"Chinuch", f:"The Rebbe asked that 10 percent of enrollment be tuition-free.", s:MIV}],
 where:{q:"Right after the Six-Day War, where did Chabad set up a tefillin stand?", lat:31.7767, lng:35.2345, full:5, zero:1500, label:"The Kosel, Yerushalayim", f:"As soon as the Kosel was in Jewish hands, Chabad bochurim began putting tefillin on with the crowds there.", s:REC, world:1},
 when:{q:"In what year did Mivtza Tefillin begin?", era:"am", ans:5727, lo:5727, hi:5727, min:5700, max:5790, zero:20, f:"The Rebbe launched it in Iyar 5727, in the days before the Six-Day War.", s:MIV}
},
shluchim:{
 items:[
  {n:"Merkos Shlichus", w:"In winter 5708 Rabbi Leibel Posner was sent to visit Jewish communities in New Jersey, Pennsylvania and Delaware. That summer the Frierdiker Rebbe called on the bochurim to spend part of their summer on such trips.", p:"🧳", img:"fb_shluchim_0", ev:"The first Merkos Shlichus trip", y:"5708 (1948)", s:MERK},
  {n:"The nine families", w:"The Frierdiker Rebbe told nine Lubavitcher families, refugees of Communism and the war, to settle in Australia. One of them, Rabbi Serebryanski, opened a yeshiva.", p:"🦘", img:"fb_shluchim_1", ev:"The Frierdiker Rebbe sends nine families to Australia", y:"5709 (1949)", s:AUS},
  {n:"The Talmidim Hashluchim", w:"Six bochurim from America were sent to the yeshiva in Melbourne for two years. The Rebbe did not let them leave their post for even one day.", p:"✈️", img:"fb_shluchim_2", ev:"The first Talmidim Hashluchim fly to Melbourne", y:"5727 (1967)", s:AUS},
  {n:"Shluchim to Kfar Chabad", w:"After the terrorist attack in Kfar Chabad, the Rebbe sent a group of shluchim from 770 to strengthen the village.", p:"🌳", img:"fb_shluchim_3", ev:"The Rebbe sends shluchim to Kfar Chabad after the attack", y:"5716 (1956)", s:CH5784},
  {n:"The Barbados bris", w:"On Merkos Shlichus, Rabbi Shmuel Pesach Bogomilsky arranged a bris for eighteen people at once, from three months to twenty-two years old. The Rebbe called it 'super-natural success'.", p:"🏝️", img:"fb_shluchim_4", ev:"Eighteen people have a bris in Barbados", y:"5721 (1961)", s:MERK},
  {n:"The International Kinus", w:"In 5748 the Rebbe welcomed shluchim from all over the world to the first international Kinus HaShluchim.", p:"🤝", img:"fb_rd_kinus_0", ev:"The first international Kinus HaShluchim", y:"5748 (1987)", s:"Chabad.org: History of the Kinus HaShluchim"},
  {n:"Rabbi Moshe Feller", w:"As a teenager in Minnesota he met two Merkos Shlichus bochurim. He later became the Rebbe's shliach to Minnesota.", p:"❄️", img:"fb_shluchim_6", ev:"A Minnesota teen meets two Merkos bochurim", y:"5700s", s:MERK},
  {n:"Rabbi Shlomo Cunin", w:"The Rebbe's shliach to California. He once asked the Rebbe to send Rabbi Leibel Kaplan to the West Coast, and the Rebbe answered: 'I am holding him for myself.'", p:"🌴", img:"fb_shluchim_7", ev:"Rabbi Cunin goes on shlichus to California", y:"5725 (1965)", s:"Derher, Menachem Av 5780"}],
 chrono:{prompt:"Put these in order, earliest first.", order:[0,1,3,4,7,2], anchorIndex:0, fact:"From the first Merkos trip to the Talmidim Hashluchim is about 19 years.", s:MERK},
 tot:{prompt:"Did it happen in the United States, or outside it?", a:"In the US", b:"Outside the US", cards:[
  {i:0, t:"The first Merkos Shlichus trip", ans:"a", f:"Southern New Jersey, Pennsylvania and Delaware.", s:MERK},
  {i:1, t:"Nine refugee families settle", ans:"b", f:"In Australia.", s:AUS},
  {i:2, t:"Six bochurim arrive at a yeshiva", ans:"b", f:"In Melbourne, Australia.", s:AUS},
  {i:3, t:"Shluchim sent after a terror attack", ans:"b", f:"In Kfar Chabad, Eretz Yisroel.", s:CH5784},
  {i:4, t:"A bris for eighteen people at once", ans:"b", f:"On the island of Barbados.", s:MERK},
  {i:5, t:"Shluchim from around the world gather", ans:"a", f:"In 770, Brooklyn.", s:"Chabad.org"},
  {i:6, t:"A teen meets two Merkos bochurim", ans:"a", f:"In Minnesota.", s:MERK},
  {i:7, t:"A shliach is sent to the West Coast", ans:"a", f:"To California.", s:"Derher, Menachem Av 5780"}]},
 ko:[
  {q:"Which group was bigger?", a:1, b:2, ans:"a", v:"9 families · 6 bochurim", f:"Nine families went in 5709; six bochurim were chosen in 5727.", s:AUS},
  {q:"Which came first?", a:0, b:5, ans:"a", v:"Merkos Shlichus 5708 · International Kinus 5748", f:"Forty years apart.", s:MERK},
  {q:"Which was farther from 770?", a:2, b:4, ans:"a", v:"Melbourne · Barbados", f:"Melbourne is on the other side of the world; Barbados is in the Caribbean.", s:AUS},
  {q:"Which came first?", a:3, b:7, ans:"a", v:"Kfar Chabad 5716 · California 5725", f:"The Kfar Chabad shluchim went nine years earlier.", s:CH5784},
  {q:"Who was inspired by meeting two Merkos bochurim as a teen?", a:6, b:7, ans:"a", v:"Rabbi Feller", f:"He met them in Minnesota and later became the shliach there.", s:MERK}],
 where:{q:"Where did the first Talmidim Hashluchim go?", lat:-37.8136, lng:144.9631, full:30, zero:3000, label:"Melbourne, Australia", f:"Six bochurim joined the yeshiva in Melbourne for two years.", s:AUS, world:1},
 when:{q:"In what year did they leave?", era:"am", ans:5727, lo:5727, hi:5727, min:5700, max:5790, zero:20, f:"They flew out in Adar I 5727, after a yechidus with the Rebbe.", s:AUS}
},
tanya:{
 items:[
  {n:"Slavita", w:"The Tanya was first printed in Slavita (Slavuta) in Kislev 5557. Its title is Likkutei Amarim; it is also called Sefer shel Beinonim.", p:"📘", img:"fb_tanya_0", ev:"The Tanya is printed for the first time", y:"5557 (1796)", s:"Tanya, title page"},
  {n:"Tanya on the radio", w:"Weekly Tanya shiurim went out over the radio, carrying Chassidus 'to every corner of the world', as the Rebbe explained about radio waves.", p:"📻", img:"fb_tanya_1", ev:"Tanya shiurim begin on the radio", y:"5720 (1960)", s:RAD},
  {n:"The campaign begins", w:"On Motzei Shabbos Mevarchim Elul 5738 the Rebbe called for printing the Tanya everywhere, tying it to Chai Elul.", p:"📣", img:"fb_rd_tanyadist_1", ev:"The Rebbe launches the Tanya-printing campaign", y:"5738 (1978)", s:TAN},
  {n:"Erev Yom Kippur 5739", w:"Two editions were printed on the same day, and the first copy reached the Rebbe before Kol Nidrei.", p:"⏱️", img:"fb_tanya_3", ev:"Two Tanyas reach the Rebbe before Kol Nidrei", y:"5739 (1978)", s:TAN},
  {n:"Beirut", w:"During the Lebanon war, Chassidim printed Tanyas in Lebanese cities and one in Beirut itself. On Yud-Gimmel Tammuz the Rebbe held it up at a farbrengen.", p:"🛡️", img:"fb_tanya_4", ev:"A Tanya is printed in Beirut during the Lebanon war", y:"5742 (1982)", s:TAN},
  {n:"Grenada", w:"Chaplain Yaakov Goldstein printed a Tanya for the US Army, with camouflage covers and the Defense Department symbol.", p:"🎖️", img:"fb_tanya_5", ev:"A camouflage Tanya is printed for the US Army", y:"5744 (1984)", s:TAN},
  {n:"Iran", w:"A Tanya was printed in Iran. Soon after, a shell hit the press building and destroyed it.", p:"💥", img:"fb_tanya_6", ev:"A Tanya is printed in Iran", y:"5740s", s:TAN},
  {n:"Edition 744", w:"For Yud-Aleph Nissan 5744 the Rebbe asked for an edition with the title pages of all earlier editions, numbered 744 for the year.", p:"🔢", img:"fb_tanya_7", ev:"Edition 744 prints every earlier title page", y:"5744 (1984)", s:TAN}],
 chrono:{prompt:"Put these in order, earliest first.", order:[0,1,2,3,4,7], anchorIndex:0, fact:"From Slavita to edition 744 is about 187 years.", s:TAN},
 tot:{prompt:"Did it happen during a war?", a:"During a war", b:"No war", cards:[
  {i:0, t:"The very first printing of the Tanya", ans:"b", f:"Slavita, 5557.", s:"Tanya, title page"},
  {i:1, t:"Weekly Tanya shiurim over the airwaves", ans:"b", f:"Broadcast on the radio from 5720.", s:RAD},
  {i:2, t:"The Rebbe's call to print Tanyas everywhere", ans:"b", f:"Elul 5738.", s:TAN},
  {i:3, t:"Two editions reach 770 before Kol Nidrei", ans:"b", f:"Erev Yom Kippur 5739.", s:TAN},
  {i:4, t:"A Tanya printed in an enemy capital", ans:"a", f:"Beirut, during the Lebanon war of 5742.", s:TAN},
  {i:5, t:"A Tanya with camouflage covers", ans:"a", f:"For the US Army in Grenada, 5744.", s:TAN},
  {i:6, t:"A Tanya press later hit by a shell", ans:"a", f:"In Iran.", s:TAN},
  {i:7, t:"One Tanya with every earlier title page", ans:"b", f:"Edition 744, for Yud-Aleph Nissan 5744.", s:TAN}]},
 ko:[
  {q:"Which came first?", a:0, b:1, ans:"a", v:"Slavita 5557 · radio 5720", f:"The radio shiurim came about 163 years after the first printing.", s:RAD},
  {q:"Which came first?", a:2, b:3, ans:"a", v:"Elul 5738 · Erev Yom Kippur 5739", f:"Within weeks of the campaign, editions were racing to 770.", s:TAN},
  {q:"Which came first?", a:4, b:7, ans:"a", v:"Beirut 5742 · Edition 744 in 5744", f:"Beirut was two years earlier.", s:TAN},
  {q:"Which had camouflage covers?", a:5, b:4, ans:"a", v:"Grenada", f:"It was made for the US Army.", s:TAN},
  {q:"Where was the press destroyed by a shell?", a:6, b:5, ans:"a", v:"Iran", f:"The shell hit the press building after the Tanya was printed.", s:TAN}],
 where:{q:"Where was the Tanya the Rebbe held up on Yud-Gimmel Tammuz 5742 printed?", lat:33.8938, lng:35.5018, full:15, zero:2000, label:"Beirut, Lebanon", f:"Chassidim printed it in Beirut during the IDF campaign 'Peace for the Galilee'.", s:TAN, world:1},
 when:{q:"In what year was it printed?", era:"am", ans:5742, lo:5742, hi:5742, min:5700, max:5790, zero:20, f:"5742 (1982), during the Lebanon war.", s:TAN}
},
farbrengens:{
 items:[
  {n:"Riga", w:"The Rebbe first began farbrenging in Tishrei 5690, while the Frierdiker Rebbe was visiting America and the Chassidim were in Riga. He spoke for hours without a pause.", p:"🕰️", img:"fb_farbrengens_0", ev:"The Rebbe holds his first farbrengen", y:"5690 (1929)", s:FAR},
  {n:"First in America", w:"The Rebbe's first farbrengen in America was on Rosh Chodesh Tammuz 5701, in 770. From then on he never missed a Shabbos Mevarchim farbrengen for fifty years.", p:"🇺🇸", img:"fb_farbrengens_1", ev:"The Rebbe's first farbrengen in America", y:"5701 (1941)", s:H1},
  {n:"Franklin Manor", w:"A hall on Franklin Avenue. It hosted the first farbrengen ever held in a hall, Yud-Tes Kislev 5714.", p:"🏢", img:"fb_farbrengens_2", ev:"The first farbrengen in a hall", y:"5714 (1953)", s:HALL},
  {n:"The small zal", w:"The upstairs zal in 770, where the Rebbe accepted the nesius. The last farbrengen held there was on Pesach 5721.", p:"🚪", img:"fb_farbrengens_3", ev:"The last farbrengen in the small zal", y:"5721 (1961)", s:H1},
  {n:"Albany Manor", w:"A hall on Albany Avenue near Rutland Road. It hosted five farbrengens, including the last one ever held in a hall, Purim 5720.", p:"🎭", img:"fb_farbrengens_4", ev:"The last farbrengen in a hall", y:"5720 (1960)", s:HALL},
  {n:"Hookups", w:"From 5730, major farbrengens were sent live by telephone hookup to Chassidim around the world.", p:"☎️", img:"fb_farbrengens_5", ev:"Farbrengens start going out by hookup", y:"5730 (1970)", s:FAR},
  {n:"English translation", w:"Yud-Tes Kislev 5738 was the first farbrengen with live English translation over headsets. It was also the Rebbe's first full farbrengen after his heart attack that Shmini Atzeres.", p:"🎧", img:"fb_farbrengens_6", ev:"The first farbrengen with live English translation", y:"5738 (1977)", s:YTK},
  {n:"Television", w:"From 5740, major farbrengens were shown on television.", p:"📺", img:"fb_farbrengens_7", ev:"Farbrengens are shown on television", y:"5740 (1980)", s:FAR}],
 chrono:{prompt:"Put these in order, earliest first.", order:[0,1,2,4,5,7], anchorIndex:0, fact:"From the first farbrengen in Riga to television is about 50 years.", s:FAR},
 tot:{prompt:"Was it in 770, or somewhere else?", a:"In 770", b:"Somewhere else", cards:[
  {i:0, t:"The Rebbe's very first farbrengen", ans:"b", f:"In Riga, Latvia.", s:FAR},
  {i:1, t:"The Rebbe's first farbrengen in America", ans:"a", f:"In 770, Rosh Chodesh Tammuz 5701.", s:H1},
  {i:2, t:"Yud-Tes Kislev 5714", ans:"b", f:"In Franklin Manor, the first hall used for a farbrengen.", s:HALL},
  {i:3, t:"The Pesach 5721 farbrengen", ans:"a", f:"The last farbrengen in the small zal upstairs in 770.", s:H1},
  {i:4, t:"Purim 5720", ans:"b", f:"In Albany Manor, the last farbrengen held in a hall.", s:HALL},
  {i:5, t:"The first farbrengen sent out by hookup", ans:"a", f:"From 770, in 5730.", s:FAR},
  {i:6, t:"The first with live English translation", ans:"a", f:"Yud-Tes Kislev 5738, in 770.", s:YTK},
  {i:7, t:"The first farbrengen shown on television", ans:"a", f:"From 770, in 5740.", s:FAR}]},
 ko:[
  {q:"Which hall hosted more farbrengens?", a:4, b:2, ans:"a", v:"Albany Manor 5 · Franklin Manor 2", f:"The most-used hall was Gayheart Hall, with eight.", s:HALL},
  {q:"Which came first?", a:5, b:7, ans:"a", v:"Hookups 5730 · television 5740", f:"Ten years apart.", s:FAR},
  {q:"Which came first?", a:1, b:2, ans:"a", v:"770 in 5701 · Franklin Manor in 5714", f:"For the first years the small zal in 770 was enough.", s:H1},
  {q:"Which was later?", a:3, b:4, ans:"a", v:"Small zal Pesach 5721 · hall Purim 5720", f:"The last hall farbrengen came about a year before the last small-zal one.", s:HALL},
  {q:"Which happened outside America?", a:0, b:6, ans:"a", v:"Riga", f:"The Rebbe's first farbrengens were in Riga.", s:FAR}],
 where:{q:"Where did the Rebbe hold his very first farbrengen?", lat:56.9496, lng:24.1052, full:30, zero:2000, label:"Riga, Latvia", f:"The Chassidim were in Riga while the Frierdiker Rebbe visited America.", s:FAR, world:1},
 when:{q:"In what year?", era:"am", ans:5690, lo:5690, hi:5690, min:5650, max:5790, zero:25, f:"Tishrei 5690 (1929).", s:FAR}
},
seven70:{
 items:[
  {n:"The clinic", w:"770 was built in 5693 as a private clinic. The government later closed it for illegal activity. A stone with the year 1933 is still in a wall by the side entrance.", p:"🏥", img:"fb_rd_fire770_0", ev:"770 is built as a medical clinic", y:"5693 (1933)", s:H1},
  {n:"The purchase", w:"Lubavitch bought the building on 12 Menachem Av 5700. The building had an elevator, so the Frierdiker Rebbe could reach the upper floors.", p:"🔑", img:"fb_seven70_1", ev:"Lubavitch buys 770", y:"5700 (1940)", s:H1},
  {n:"Moving in", w:"The Frierdiker Rebbe moved into 770 on 19 Elul 5700, and it became the center of Lubavitch.", p:"🏠", img:"fb_seven70_2", ev:"The Frierdiker Rebbe moves into 770", y:"5700 (1940)", s:H1},
  {n:"The shalash", w:"The courtyard shalash, where summer farbrengens and about fifty chuppahs were held, became an indoor shul in 5720.", p:"⛺", img:"fb_seven70_3", ev:"The shalash becomes an indoor shul", y:"5720 (1960)", s:H2},
  {n:"The library", w:"The library building next door was bought in 5726. From 5743 the Rebbe and Rebbetzin stayed there on Shabbos and Yom Tov.", p:"📚", img:"fb_seven70_4", ev:"The library building is bought", y:"5726 (1966)", s:H1},
  {n:"The third expansion", w:"784 and 788 Eastern Parkway were joined to the shul. The Rebbe said he wouldn't daven there on Rosh Hashanah unless it was done, and it was finished just before.", p:"🏗️", img:"fb_seven70_5", ev:"The third expansion is finished on Erev Rosh Hashanah", y:"5734 (1973)", s:H2},
  {n:"The cornerstone", w:"On 17 Elul 5748 the Rebbe laid the cornerstone for a new expansion, wearing his silk kapota usually kept for Shabbos and Yom Tov.", p:"🧱", img:"fb_rd_ground770_12", ev:"The Rebbe lays a cornerstone for the expansion", y:"5748 (1988)", s:E8},
  {n:"Kuntres Beis Rabbeinu Shebebavel", w:"On 20 Cheshvan 5752 the Rebbe published a kuntres explaining that 770 is 'Beis Rabbeinu Shebebavel', the Beis HaMikdash of the galus.", p:"📄", img:"fb_seven70_7", ev:"Kuntres Beis Rabbeinu Shebebavel is published", y:"5752 (1991)", s:H2}],
 chrono:{prompt:"Put these in order, earliest first.", order:[0,1,3,4,6,7], anchorIndex:0, fact:"From the clinic to the Kuntres is 58 years.", s:H2},
 tot:{prompt:"Before the Rebbe accepted the nesius (5711), or after?", a:"Before 5711", b:"After 5711", cards:[
  {i:0, t:"The building is built as a clinic", ans:"a", f:"5693 (1933).", s:H1},
  {i:1, t:"Agudas Chassidei Chabad buys the building", ans:"a", f:"12 Menachem Av 5700.", s:H1},
  {i:2, t:"The Frierdiker Rebbe moves in", ans:"a", f:"19 Elul 5700.", s:H1},
  {i:3, t:"The courtyard shalash becomes a shul", ans:"b", f:"5720.", s:H2},
  {i:4, t:"The building next door is bought for the library", ans:"b", f:"5726.", s:H1},
  {i:5, t:"784 and 788 are joined to the shul", ans:"b", f:"Finished Erev Rosh Hashanah 5734.", s:H2},
  {i:6, t:"A cornerstone laid in a silk kapota", ans:"b", f:"17 Elul 5748.", s:E8},
  {i:7, t:"A kuntres calls 770 Beis Rabbeinu", ans:"b", f:"20 Cheshvan 5752.", s:H2}]},
 ko:[
  {q:"Which came first?", a:3, b:4, ans:"a", v:"Shalash shul 5720 · library 5726", f:"Six years apart.", s:H2},
  {q:"Which happened in Elul?", a:2, b:1, ans:"a", v:"Moving in, 19 Elul · purchase, 12 Av", f:"The Frierdiker Rebbe moved in about five weeks after the purchase.", s:H1},
  {q:"Which came first?", a:6, b:7, ans:"a", v:"Cornerstone 5748 · Kuntres 5752", f:"The Kuntres came four years later.", s:H2},
  {q:"Which came first?", a:0, b:1, ans:"a", v:"Clinic 5693 · purchase 5700", f:"The building was seven years old when Lubavitch bought it.", s:H1},
  {q:"Which was finished on Erev Rosh Hashanah?", a:5, b:6, ans:"a", v:"The third expansion", f:"Just in time for the Rebbe to daven there.", s:H2}],
 where:{q:"Where is 770?", lat:40.6690, lng:-73.9428, full:3, zero:1500, label:"770 Eastern Parkway, Crown Heights, Brooklyn", f:"In Crown Heights, Brooklyn, New York.", s:H1, world:1},
 when:{q:"In what year did Lubavitch buy it?", era:"am", ans:5700, lo:5700, hi:5700, min:5650, max:5790, zero:25, f:"12 Menachem Av 5700 (1940).", s:H1}
},
igros:{
 items:[
  {n:"The Frierdiker Rebbe's letters", w:"From 5693 the Rebbe catalogued the Frierdiker Rebbe's letters and chose which to print.", p:"🗂️", img:"fb_igros_0", ev:"The Rebbe starts cataloguing the Frierdiker Rebbe's letters", y:"5693 (1933)", s:IG},
  {n:"Letters in French", w:"Until 5701 the Rebbe wrote his letters himself, including four known letters in French.", p:"🇫🇷", img:"fb_igros_1", ev:"The Rebbe writes his own letters, some in French", y:"before 5701", s:IG},
  {n:"Kloli-proti letters", w:"From 5709 the Rebbe wrote general letters for everyone, with each recipient's name filled in.", p:"📨", img:"fb_igros_2", ev:"The first general letters with each name filled in", y:"5709 (1949)", s:IG},
  {n:"Simcha letters", w:"From 5711, standard letters for simchos were signed by the Rebbe himself; Rabbi Shalom Mendel Simpson typed them.", p:"🎉", img:"fb_igros_3", ev:"Simcha letters signed personally by the Rebbe", y:"5711 (1951)", s:IG},
  {n:"Rabbi Rodstein", w:"Rabbi Moshe Leib Rodstein drafted most of the Hebrew and Yiddish letters. After he passed away in 5728, the Rebbe answered more and more with short handwritten notes.", p:"🖋️", img:"fb_igros_4", ev:"Rabbi Rodstein passes away; more handwritten answers", y:"5728 (1968)", s:IG},
  {n:"Printing begins", w:"In 5740 the Rebbe told Rabbi Shalom Ber Levine to begin printing Igros Kodesh, which grew to include all the Rabbeim. The Rebbe ruled they be printed by date, not by topic.", p:"🖨️", img:"fb_igros_5", ev:"The Rebbe orders Igros Kodesh to be printed", y:"5740 (1980)", s:IG},
  {n:"Volume 1", w:"The first volume of the Rebbe's own letters came out in 5747, with strict privacy rules; nine volumes followed within three years.", p:"📗", img:"fb_igros_6", ev:"The first volume of the Rebbe's letters is published", y:"5747 (1987)", s:"Anash.org, 'Are people learning the letters?'"},
  {n:"Volume 10", w:"At its launch, 650 copies sold on the spot. Around then the Rebbe asked whether people were learning the letters, noting he had received no questions about them.", p:"📙", img:"fb_igros_7", ev:"Volume 10 launches; the Rebbe asks if people are learning", y:"5749 (1989)", s:IG}],
 chrono:{prompt:"Put these in order, earliest first.", order:[0,2,3,4,5,6], anchorIndex:0, fact:"From the first cataloguing to Volume 1 is 54 years.", s:IG},
 tot:{prompt:"Before the Rebbe's nesius (5711), or after?", a:"Before", b:"After", cards:[
  {i:0, t:"Cataloguing the Frierdiker Rebbe's letters", ans:"a", f:"From 5693.", s:IG},
  {i:1, t:"Four known letters written in French", ans:"a", f:"Before 5701.", s:IG},
  {i:2, t:"General letters with each name filled in", ans:"a", f:"From 5709.", s:IG},
  {i:3, t:"Simcha letters signed by the Rebbe himself", ans:"b", f:"From 5711, after the nesius.", s:IG},
  {i:4, t:"More answers in the Rebbe's own handwriting", ans:"b", f:"After 5728.", s:IG},
  {i:5, t:"An order to print the letters by date", ans:"b", f:"5740.", s:IG},
  {i:6, t:"The first volume of the Rebbe's letters", ans:"b", f:"5747.", s:"Anash.org"},
  {i:7, t:"650 copies sold at a launch", ans:"b", f:"Volume 10.", s:IG}]},
 ko:[
  {q:"Which came first?", a:2, b:4, ans:"a", v:"Kloli-proti 5709 · Rodstein 5728", f:"Nineteen years apart.", s:IG},
  {q:"Which came first?", a:5, b:6, ans:"a", v:"Printing order 5740 · Volume 1 5747", f:"Seven years apart.", s:IG},
  {q:"Which involved French?", a:1, b:6, ans:"a", v:"The Rebbe's early letters", f:"Four letters in French are known.", s:IG},
  {q:"Which came first?", a:0, b:3, ans:"a", v:"Cataloguing 5693 · simcha letters 5711", f:"Eighteen years apart.", s:IG},
  {q:"After which did the Rebbe write more short handwritten answers?", a:4, b:2, ans:"a", v:"Rabbi Rodstein's passing", f:"After 5728 the Rebbe answered more and more with maanos.", s:IG}],
 where:{q:"Where was the Rebbe's room, where he answered mail for 47 years?", lat:40.6690, lng:-73.9428, full:3, zero:1500, label:"770 Eastern Parkway, Brooklyn", f:"The Rebbe's room in 770 was his office and yechidus room for 47 years.", s:H1, world:1},
 when:{q:"In what year was the first volume of the Rebbe's letters published?", era:"am", ans:5747, lo:5747, hi:5747, min:5700, max:5790, zero:20, f:"5747 (1987).", s:"Anash.org"}
},
russia:{
 items:[
  {n:"The arrest", w:"The Frierdiker Rebbe was arrested by the Soviets in 5687 for spreading Yiddishkeit, and freed on 12–13 Tammuz. Afterwards he was forced to leave Russia.", p:"⛓️", img:"fb_russia_0", ev:"The Frierdiker Rebbe is arrested and freed", y:"5687 (1927)", s:"Derher, Tishrei 5786"},
  {n:"The great escape", w:"After the war, Chassidim escaped the Soviet Union by train with Polish papers, in the escape known as the Eshalonen.", p:"🚂", img:"fb_russia_1", ev:"The great escape of the Eshalonen", y:"5706–5707 (1946)", s:"Derher, Adar 5781: 'Transplanting the Warmth'"},
  {n:"'Nobody is moved!'", w:"At the Shavuos 5724 farbrengen the Rebbe rebuked the Chassidim for not saying l'chaim for the Jews of Russia, and sang 'Essen est zich' alone.", p:"🥃", img:"fb_rd_farb_elul_6", ev:"The Rebbe calls for a l'chaim for Russian Jews", y:"5724 (1964)", s:CR},
  {n:"Binyomin Katz", w:"A bochur from 770 sent to the Soviet Union as a wealthy American tourist. He quietly collected names so families abroad could request exit visas.", p:"🕵️", img:"fb_russia_2", ev:"Binyomin Katz's secret trip through the Soviet Union", y:"5726 (1966)", s:CR},
  {n:"Ezras Achim", w:"Started after Reb Mendel Futerfas came out in 5724. From a Brooklyn basement it sent packages, shluchim and support to Soviet Jews until Communism fell.", p:"📦", img:"fb_russia_3", ev:"Ezras Achim is founded", y:"5724 (1964)", s:EZ},
  {n:"The Marina Roscha mikveh", w:"The first mikveh, in Marina Roscha in Moscow, was built with hard-to-get cement. The authorities closed it, it became a diplomatic crisis, and it was reopened.", p:"💧", img:"fb_russia_4", ev:"A mikveh in Moscow is closed and reopened", y:"5740s", s:EZ},
  {n:"Rabbi Meir Gutnick", w:"Sent as a shochet and sofer. He hid parchment around glass jars and ink in a shoe-polish tin, and taught safrus to Russian bochurim.", p:"✒️", img:"fb_russia_5", ev:"A sofer smuggles in parchment and ink", y:"5746 (1986)", s:EZ},
  {n:"Rabbi Berel Lazar", w:"One of the first shluchim couples to move to Russia, supported by Ezras Achim, as the Soviet Union began to fall.", p:"🕍", img:"fb_russia_6", ev:"The first shluchim couples move to Russia", y:"5750 (1990)", s:EZ}],
 chrono:{prompt:"Put these in order, earliest first.", order:[0,1,2,3,6,7], anchorIndex:0, fact:"From the Frierdiker Rebbe's arrest to the first shluchim couples is 63 years.", s:EZ},
 tot:{prompt:"Did it happen in Moscow, or somewhere else?", a:"Moscow", b:"Somewhere else", cards:[
  {i:0, t:"The Frierdiker Rebbe is arrested", ans:"b", f:"In Leningrad (St. Petersburg).", s:"Derher, Tishrei 5786"},
  {i:1, t:"Chassidim escape with Polish papers", ans:"b", f:"The trains left from Lvov (Lemberg).", s:"Derher, Adar 5781"},
  {i:2, t:"'Nobody is moved!'", ans:"b", f:"At the Shavuos farbrengen in 770.", s:CR},
  {i:3, t:"An American bochur is greeted by an informer at the main shul", ans:"a", f:"In Moscow.", s:CR},
  {i:4, t:"An office for packages opens in a basement", ans:"b", f:"Reb Moishe Levertov's basement, in Brooklyn.", s:EZ},
  {i:5, t:"The first mikveh of the underground", ans:"a", f:"In Marina Roscha, Moscow.", s:EZ},
  {i:6, t:"A sofer is questioned at the airport overnight", ans:"a", f:"At the Moscow airport.", s:EZ},
  {i:7, t:"The first shluchim couples arrive", ans:"a", f:"Rabbi Berel Lazar settled in Moscow.", s:EZ}]},
 ko:[
  {q:"Which came first?", a:0, b:1, ans:"a", v:"Arrest 5687 · escape 5706", f:"Nineteen years apart.", s:EZ},
  {q:"Which came first?", a:3, b:6, ans:"a", v:"Katz 5726 · Gutnick 5746", f:"Twenty years apart.", s:EZ},
  {q:"Which was run from Brooklyn?", a:4, b:5, ans:"a", v:"Ezras Achim", f:"Its office was in a Brooklyn basement.", s:EZ},
  {q:"Who was sent as a shochet and sofer?", a:6, b:3, ans:"a", v:"Rabbi Gutnick", f:"Russia had had no sofer for years.", s:EZ},
  {q:"Which happened later?", a:7, b:6, ans:"a", v:"Lazar 5750 · Gutnick 5746", f:"The couples came as Communism fell.", s:EZ}],
 where:{q:"In which city was the Frierdiker Rebbe arrested?", lat:59.9343, lng:30.3351, full:30, zero:2000, label:"Leningrad (St. Petersburg)", f:"He was arrested there in 5687 and freed on 12–13 Tammuz.", s:"Derher, Tishrei 5786", world:1},
 when:{q:"In what year?", era:"am", ans:5687, lo:5687, hi:5687, min:5650, max:5790, zero:25, f:"5687 (1927).", s:"Derher, Tishrei 5786"}
}
};
