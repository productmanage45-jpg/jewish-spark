// Farbreng-It Links: 4 rounds per day (2,3,4,5 = 14). Spot order L0,R0,L1,R1,...,C
const MIV="Derher, Tammuz 5780: 'The Ten Mivtzoim'", TANK="Derher, Kislev 5780: 'The Mitzvah Tanks'", REC="Derher, Iyar 5777: 'Reconnecting'";
const MERK="Derher, Menachem Av 5776: 'One Spark at a Time'", AUS="Derher, Nissan 5782: 'Down Under'";
const TAN="Derher, Adar II 5776: 'Tanya to the World'", FAR="Derher, Tammuz 5778: 'A Taste of Reality'", HALL="Derher, Adar 5780: 'Farbrengen Venues'";
const H1="Derher, Nissan 5775: 'The Heartbeat of Lubavitch'", H2="Derher, Iyar 5775: 'Beis Chayeinu', part 2", IG="Derher, Tammuz 5776: 'Guidance for Life'";
const EZ="Derher, Teves 5780: Ezras Achim", CR="Derher, Adar 5775: 'A Crack in the Iron Curtain'";
const c=(n,p,img,f,s)=>({n,p,img,f,s});
module.exports={
mivtzoim:[
 {title:"Tefillin everywhere",b:{T0:"'Tanks against assimilation'",T1:"Began right after the Six-Day War",M0:"Helping Jews put on tefillin"},cards:[
  c("The Mitzvah Tanks","🚚","fb_mivtzoim_8","The Rebbe told Rabbi Krinsky to tell the New York Times: 'These are the tanks against assimilation.'",TANK),
  c("The Kosel tefillin stand","🧱","fb_mivtzoim_9","As soon as the Kosel was liberated, bochurim began putting tefillin on with Jews there.",REC)]},
 {title:"Added after the first five",b:{T0:"Every girl, from when she can say the bracha",T1:"A fund paid half the cost",M0:"Added after the first five mivtzoim",VL0:"Starts with young children",VR0:"Money set aside to help families",B:"5737 was declared its year"},cards:[
  c("Neshek","🕯️","fb_mivtzoim_4","Shabbos and Yom Tov candles for every woman and girl.",MIV),
  c("Mivtza Kashrus","🍽️","fb_mivtzoim_5","Donors paid half the cost of kashering kitchens, and the Rebbe asked others to set up funds too.",MIV),
  c("Mivtza Chinuch","🏫","fb_mivtzoim_6","10% of places in Jewish schools tuition-free; 5737 was Shnas HaChinuch.",MIV)]},
 {title:"The Rebbe and the tankistim",b:{T0:"Said for the New York Times",T1:"A father asked to keep his son home",M0:"In the summer of 5734",VL0:"The Rebbe explains what the tanks are for",VR0:"Honoring the tankistim",M1:"In 5735"},cards:[
  c("'Tanks against assimilation'","📰","fb_mivtzoim_11","The trucks became 'Mitzvah Tanks' and the bochurim 'tankistim', names the Rebbe chose.",TANK),
  c("'He is a tankist!'","🧒","fb_mivtzoim_10","On Shiva Asar B'Tammuz a father asked the Rebbe to keep his sick son off the tank; the Rebbe answered, 'He is a tankist!'",TANK),
  c("'I am going with every tankist'","🗣️","fb_mivtzoim_12","When someone called the tankistim a 'terror brigade', the Rebbe said on Yud Shevat 5735: 'I am going with every one of the tankistim!'",TANK),
  c("A hakafa for the tankistim","💃","fb_mivtzoim_13","On Simchas Torah 5735 the Rebbe dedicated a hakafa to the tankistim.",TANK)]},
 {title:"More of the ten",b:{T0:"One possuk and one saying of Chazal for soldiers",T1:"A kosher one on every door",M0:"Among the first five, 5734",VL0:"All about learning and seforim",VR0:"Written by a sofer on parchment",M1:"Children get something of their own",VL1:"Something every shul should have",VR1:"About uniting all Jews",B:"Announced on Chai Elul 5736"},cards:[
  c("Mivtza Torah","📖","fb_mivtzoim_13","Each person should set a time to learn Torah every day.",MIV),
  c("Mivtza Mezuzah","📜","fb_mivtzoim_2","A kosher mezuzah on every door, checked regularly.",MIV),
  c("Bayis Malei Sefarim","📚","fb_mivtzoim_3","Children should have seforim of their own, and every community building a Torah library.",MIV),
  c("The children's Sefer Torah","✍️","fb_mivtzoim_7","Every child buys a letter, so all Jewish children are joined in one Sefer Torah.",MIV),
  c("Ahavas Yisroel","❤️","fb_mivtzoim_12","Love every Jew like yourself; every shul and study group should have a free-loan fund.",MIV)]}],
shluchim:[
 {title:"Bochurim on shlichus",b:{T0:"For the summer",T1:"For two years, without leaving for a day",M0:"Bochurim sent by the Rebbe"},cards:[
  c("Merkos Shlichus","🧳","fb_shluchim_0","Each summer bochurim travel to visit far-off Jewish communities.",MERK),
  c("Talmidim Hashluchim","✈️","fb_shluchim_2","Bochurim sent to strengthen a yeshiva far away for two years.",AUS)]},
 {title:"Merkos Shlichus stories",b:{T0:"A plane problem made the Rebbe's wish come true",T1:"A bris for eighteen people",M0:"On the Caribbean",VL0:"A question about flying",VR0:"The Rebbe answered or praised it",B:"Where it never gets dark in summer"},cards:[
  c("Maracaibo","🛬","fb_shluchim_8","A mechanical problem forced the plane to stop in Maracaibo, so the bochurim visited a second city in Venezuela, as the Rebbe had asked.",MERK),
  c("Barbados","🏝️","fb_shluchim_4","The Rebbe called the bris 'super-natural success' and honored the children at hakafos.",MERK),
  c("Alaska","🛩️","fb_shluchim_9","Asked when to daven where it never gets dark, the Rebbe said to follow 770's times. He said no to flying a single-engine plane to the pipeline workers.",MERK)]},
 {title:"Down Under",b:{T0:"Opened a yeshiva first in Shepparton",T1:"Chosen on 7 Adar I 5727",M0:"Linked to the yeshiva in Melbourne",VL0:"Sent by the Frierdiker Rebbe",VR0:"Got matzah from the Rebbe before Pesach",M1:"Settled or served in Australia"},cards:[
  c("Rabbi Serebryanski","🏫","fb_shluchim_11","He opened a small yeshiva in Shepparton, then in Melbourne.",AUS),
  c("The six bochurim","👥","fb_shluchim_2","Avrohom Altein, Leibel Kaplan, Hirshel Lipsker, Shlomo Majesky, Hirshel Marozov and Yosef Minkowitz.",AUS),
  c("The nine families","🦘","fb_shluchim_1","Refugee families the Frierdiker Rebbe sent to Australia in 5709.",AUS),
  c("The afikoman of 5729","🫓","fb_shluchim_13","Before Pesach 5729 the Rebbe gave each shliach a full matzah and shared his afikoman, saying, 'They are the members of my family.'",AUS)]},
 {title:"Shluchim everywhere",b:{T0:"About 400 bochurim each summer",T1:"Began with about 65 shluchim",M0:"Happens every year",VL0:"Started by meeting Merkos bochurim",VR0:"Shluchim in America",M1:"A shliach to a U.S. state far from New York",VL1:"Sent on shlichus by the Rebbe",VR1:"Rabbi Cunin wanted him in California",B:"Led the first bochurim to Australia"},cards:[
  c("Merkos Shlichus today","🌎","fb_shluchim_12","About 400 bochurim go each summer, compared with ten in the early years.",MERK),
  c("The Kinus HaShluchim","🤝","fb_shluchim_5","The first conference had about 65 shluchim from the US and Canada.","Chabad.org: History of the Kinus HaShluchim"),
  c("Rabbi Moshe Feller","❄️","fb_shluchim_6","He met two Merkos bochurim as a teen and later became shliach to Minnesota.",MERK),
  c("Rabbi Shlomo Cunin","🌴","fb_shluchim_7","The Rebbe's shliach to California.","Derher, Menachem Av 5780"),
  c("Rabbi Leibel Kaplan","🕯️","fb_shluchim_10","He led the first Talmidim Hashluchim to Australia. When Rabbi Cunin asked for him, the Rebbe said, 'I am holding him for myself.'","Derher, Menachem Av 5780")]}],
tanya:[
 {title:"Names of the Tanya",b:{T0:"'Collected sayings'",T1:"A book for the in-between person",M0:"A name of the Tanya"},cards:[
  c("Likkutei Amarim","📘","fb_tanya_7","The title on the Tanya's title page.","Tanya, title page"),
  c("Sefer shel Beinonim","⚖️","fb_tanya_2","The Tanya is also called the book of the beinonim, those in between.","Tanya, title page")]},
 {title:"Tanyas for soldiers",b:{T0:"Held up by the Rebbe at a farbrengen",T1:"Camouflage covers",M0:"Printed for or near an army",VL0:"In the Middle East",VR0:"During fighting",B:"A shell destroyed the press"},cards:[
  c("Beirut","🛡️","fb_tanya_4","The Rebbe held up a Beirut Tanya on Yud-Gimmel Tammuz 5742.",TAN),
  c("Grenada","🎖️","fb_tanya_5","Printed for the US Army with the Defense Department symbol.",TAN),
  c("Iran","💥","fb_tanya_6","After printing, a shell hit the press building.",TAN)]},
 {title:"Before Kol Nidrei",b:{T0:"Two editions on the same day",T1:"Printed in a Christian school",M0:"Reached the Rebbe before Kol Nidrei",VL0:"Two editions",VR0:"A country with hardly any Jews",M1:"Took a long time to get permission"},cards:[
  c("Erev Yom Kippur 5739","⏱️","fb_tanya_3","Two editions printed in one day, the first copy in the Rebbe's hands before Kol Nidrei.",TAN),
  c("Lebanon, 5739","🏔️","fb_tanya_13","Rabbi Yosef Gerlitzky of Tzfas printed in a Christian school in Lebanon and flew the copies to the Rebbe for Kol Nidrei.",TAN),
  c("Egypt","🐪","fb_tanya_8","Printing in Cairo and Alexandria took about two years of permits; two editions were printed.",TAN),
  c("China","🏯","fb_tanya_9","Censors had to review an English translation first, and then printing was approved.",TAN)]},
 {title:"Thousands of editions",b:{T0:"Its number matches the year 5744",T1:"Seventeen new editions in one Shabbos",M0:"In 5744",VL0:"Asked for or praised by the Rebbe",VR0:"Lots of people took part",M1:"Involved giving dollars",VL1:"Far from 770",VR1:"Printed in a home of Chabad",B:"Edition 3,899, in 5752"},cards:[
  c("Edition 744","🔢","fb_tanya_7","With the title pages of all earlier editions, for Yud-Aleph Nissan 5744.",TAN),
  c("Parshas Bo 5744","🎊","fb_tanya_12","Seventeen new editions from Eretz Yisroel arrived in 770 that Shabbos, and the Rebbe held a special farbrengen.",TAN),
  c("Brazil","🇧🇷","fb_tanya_10","Rabbi Shabse Alpern brought 100 editions; the Rebbe gave each of them $50 for tzedakah.",TAN),
  c("The Crown Heights Tanya","🏙️","fb_tanya_12","Each resident gave a dollar to print a Tanya in the upper floors of 770.",TAN),
  c("The former Soviet Union","🪆","fb_tanya_11","The 3,899th edition was printed there in 5752, and the Rebbe asked for about 100 more before Chanukah ended.",TAN)]}],
farbrengens:[
 {title:"At the farbrengen",b:{T0:"A talk, often on the parsha or the day",T1:"Everyone stands",M0:"Said by the Rebbe at a farbrengen"},cards:[
  c("A sicha","🗣️","fb_farbrengens_13","The first sichos usually spoke about the parsha, the day, the month or the Yom Tov.",FAR),
  c("A maamar","📜","fb_farbrengens_3","A Chassidic discourse; everyone stood while the Rebbe said it.",FAR)]},
 {title:"Farbrengen halls",b:{T0:"Closest to 770",T1:"Farthest from 770",M0:"A hall used for farbrengens",VL0:"Hosted a Purim farbrengen",VR0:"Used for five farbrengens",B:"The last farbrengen held in a hall"},cards:[
  c("Gayheart Hall","🏢","fb_farbrengens_10","At Nostrand Avenue and Eastern Parkway; the most-used hall, with eight farbrengens.",HALL),
  c("Biltmore Hall","🚌","fb_farbrengens_2","On Church Avenue near Flatbush; five farbrengens.",HALL),
  c("Albany Manor","🎭","fb_farbrengens_4","Five farbrengens, the last one on Purim 5720.",HALL)]},
 {title:"Will there be a farbrengen?",b:{T0:"From 5725 to 5748",T1:"Encouraged during davening",M0:"A sign a farbrengen was coming",VL0:"On Shabbos",VR0:"In 770's shul",M1:"About the crowd"},cards:[
  c("A Rashi announced","📖","fb_farbrengens_13","From 5725 to 5748 the Rebbe discussed a Rashi at Shabbos farbrengens, so announcing a Rashi meant a farbrengen.",FAR),
  c("Singing at Ha'aderes","🎶","fb_farbrengens_12","Encouraging the singing of Ha'aderes V'haemuna signaled a farbrengen.",FAR),
  c("A surprise after musaf","⏰","fb_farbrengens_11","Some Shabbos farbrengens were announced only after musaf, and few people were there.",FAR),
  c("Coming at 5 a.m.","🌅","fb_farbrengens_1","In the early 5720s people came to 770 at 5 or 6 a.m. to get a spot.",FAR)]},
 {title:"Farbrengen dates",b:{T0:"The Alter Rebbe's release",T1:"The day the Rebbe accepted the nesius",M0:"A yearly major farbrengen",VL0:"Tied to a tzaddik's yahrzeit or release",VR0:"Tied to the Frierdiker Rebbe",M1:"In the summer",VL1:"Tied to the Rebbe's own family",VR1:"A Rebbe's birthday",B:"Held only from 5731 to 5745"},cards:[
  c("Yud-Tes Kislev","🎉","fb_farbrengens_6","The Rosh Hashanah of Chassidus, the Alter Rebbe's release.",FAR),
  c("Yud Shevat","👑","fb_farbrengens_1","The Frierdiker Rebbe's yahrtzeit, and the day the Rebbe accepted the nesius in 5711.",FAR),
  c("Chof Av","🕯️","fb_farbrengens_8","The yahrtzeit of the Rebbe's father, Rabbi Levi Yitzchak.",FAR),
  c("Yud-Beis Tammuz","🗝️","fb_farbrengens_9","The Frierdiker Rebbe's release from prison, and his birthday.",FAR),
  c("Yud-Aleph Nissan","🎂","fb_farbrengens_7","The Rebbe's birthday; yearly farbrengens were held on it from 5731 to 5745.",FAR)]}],
seven70:[
 {title:"Rooms of 770",b:{T0:"The Rebbe worked there for 47 years",T1:"Where the Rebbe accepted the nesius",M0:"In the original 770 building"},cards:[
  c("The Rebbe's room","🚪","fb_seven70_9","The Rebbe's office and yechidus room for 47 years.",H1),
  c("The small zal","🪑","fb_seven70_3","The upstairs zal where the Rebbe accepted the nesius on Yud Shevat 5711.",H1)]},
 {title:"The Rebbe's daily path",b:{T0:"The hallway outside the Rebbe's room",T1:"Part of the routine after Shmini Atzeres 5738",M0:"Part of the Rebbe's daily path",VL0:"On the way to and from the Rebbe's room",VR0:"Changed for the Rebbe's needs",B:"Used from 25 Adar I 5746"},cards:[
  c("Gan Eden HaTachton","🚶","fb_seven70_9","The corridor outside the Rebbe's room, where panim and lekach were given.",H1),
  c("The elevator","🛗","fb_seven70_8","After the heart attack of Shmini Atzeres 5738 it became part of the Rebbe's weekday routine.",H1),
  c("The side entrance","🚗","fb_seven70_10","From 25 Adar I 5746 the Rebbe used the side entrance, closer to his car.",H2)]},
 {title:"Around 770",b:{T0:"About fifty chuppahs, with the Rebbe as mesader kiddushin",T1:"The Rebbe stayed there on Shabbos from 5743",M0:"Next to the original building",VL0:"Added or changed in the 5720s",VR0:"Full of seforim",M1:"Something you pass in the hallway"},cards:[
  c("The shalash","⛺","fb_seven70_3","About fifty chuppahs took place in the courtyard between 5714 and 5720.",H2),
  c("The library","📚","fb_seven70_4","Bought in 5726; from 5743 the Rebbe and Rebbetzin stayed there on Shabbos and Yom Tov.",H1),
  c("The pushka","🪙","fb_seven70_11","Installed in 5723 for Keren Schneur.",H1),
  c("The Kehos showcase","🪟","fb_seven70_13","A display case of seforim, built in 5714.",H1)]},
 {title:"Growing 770",b:{T0:"Bochurim knocked down the last wall on Hoshana Rabba",T1:"Finished on Erev Rosh Hashanah 5734",M0:"Finished just before a Yom Tov",VL0:"Grew the shul downstairs",VR0:"Built onto the neighbors' land",M1:"Started after a special Chabad date",VL1:"Making room for everyone who wants to come",VR1:"From 5751–5752",B:"Published on 20 Cheshvan 5752"},cards:[
  c("The second expansion","🔨","fb_seven70_5","Bochurim tore down the last wall on Hoshana Rabba 5728, in time for Simchas Torah.",H2),
  c("The third expansion","🏗️","fb_seven70_5","784 and 788 were joined; finished just before Erev Rosh Hashanah 5734.",H2),
  c("The first expansion","🧱","fb_seven70_6","Decided after the Yud-Beis Tammuz 5720 farbrengen; the Rebbe wished 770 could hold 5,000, and later 10,000.",H2),
  c("The fourth expansion","🏢","fb_seven70_6","Construction north of 770 began on 11 Nissan 5751.",H2),
  c("Kuntres Beis Rabbeinu Shebebavel","📄","fb_seven70_7","770 is Beis Rabbeinu, and must be expanded to fit all who want to come.",H2)]}],
igros:[
 {title:"Answers from the Rebbe",b:{T0:"In the Rebbe's own handwriting",T1:"Drafted by a secretary, edited by the Rebbe",M0:"An answer from the Rebbe"},cards:[
  c("A maaneh","✍️","fb_igros_10","A short answer in the Rebbe's own hand, often written on the person's letter.",IG),
  c("A typed letter","⌨️","fb_igros_3","Drafted in mazkirus, edited and usually signed by the Rebbe.",IG)]},
 {title:"In mazkirus",b:{T0:"Drafted most Hebrew and Yiddish letters",T1:"Drafted English and Russian letters",M0:"Drafted letters after the nesius",VL0:"Worked on letters in Hebrew",VR0:"Worked with the Rebbe for decades",B:"Typed the standard simcha letters"},cards:[
  c("Rabbi Moshe Leib Rodstein","🖋️","fb_igros_4","He drafted most of the Hebrew and Yiddish letters until 5728.",IG),
  c("Rabbi Nissan Mindel","📝","fb_igros_11","He drafted the English and Russian letters for close to forty years.",IG),
  c("Rabbi Shalom Mendel Simpson","🎉","fb_igros_2","From 5711 he typed the standard letters for simchos, which the Rebbe signed.",IG)]},
 {title:"How a letter was made",b:{T0:"Carbon paper made three at once",T1:"The Rebbe refused this shortcut",M0:"How letters were copied or signed",VL0:"Part of the letter-writing work",VR0:"About the Rebbe's signature",M1:"The Rebbe's personal mail"},cards:[
  c("Three copies","📄","fb_igros_8","Drafts were typed with carbon paper, making three copies; the Rebbe's edits were copied onto the archive copy.",IG),
  c("No rubber stamp","🚫","fb_igros_9","The Rebbe rejected signing letters with a rubber stamp.",IG),
  c("Five or six hours a week","⏳","fb_igros_11","Rabbi Mindel estimated the Rebbe spent five to six hours a week on personal mail.",IG),
  c("Signing personally","✒️","fb_igros_10","The Rebbe signed letters about personal requests or special Torah content himself.",IG)]},
 {title:"Printing the letters",b:{T0:"Published in 5747",T1:"650 copies sold at its launch",M0:"A volume of Igros Kodesh",VL0:"Printed by date, as the Rebbe ruled",VR0:"Linked to volume 10",M1:"The Rebbe's rule or question about the letters",VL1:"A rule for printing the letters",VR1:"Something the Rebbe said about the letters",B:"Some letters must never be printed"},cards:[
  c("Volume 1","📗","fb_igros_6","The first volume of the Rebbe's own letters.","Anash.org"),
  c("Volume 10","📙","fb_igros_7","650 copies sold on the spot at its launch.",IG),
  c("Printed by date","📅","fb_igros_5","The Rebbe ruled that Igros be printed by date, not by topic.",IG),
  c("'Are people learning them?'","❓","fb_igros_13","In 5749 the Rebbe asked whether anyone was learning the letters, since he had received no questions about them.",IG),
  c("Private letters","🔒","fb_igros_0","The Rebbe insisted that private letters not be published.",IG)]}],
russia:[
 {title:"Helping Soviet Jews",b:{T0:"Sent packages to Russian Jews",T1:"Left on trains with Polish papers",M0:"Helped Jews of the Soviet Union"},cards:[
  c("Ezras Achim","📦","fb_russia_4","From 5724 until Communism fell it sent packages, shluchim and money.",EZ),
  c("The Eshalonen","🚂","fb_russia_1","The great escape of Chassidim after the war.","Derher, Adar 5781")]},
 {title:"Smuggling for a sofer",b:{T0:"Hidden in a shoe-polish tin",T1:"Wrapped around glass jars",M0:"Smuggled into the Soviet Union",VL0:"Disguised by Rabbi Gutnick",VR0:"Brought for a sofer or shochet",B:"A shochet's knife called a cheese cutter"},cards:[
  c("Safrus ink","🖤","fb_russia_5","Ink for a sofer, described at the airport as shoe polish.",EZ),
  c("Parchment","📜","fb_russia_11","Wrapped around glass jars so it wouldn't be found.",EZ),
  c("A chalaf","🔪","fb_russia_6","A shechita knife, passed off as a cheese cutter.",EZ)]},
 {title:"Binyomin Katz's trip",b:{T0:"Greeted by an informer at the main shul",T1:"Jews blocked trucks from taking their shul",M0:"On Binyomin Katz's 5726 trip",VL0:"Linked to the Moscow Chassidim",VR0:"In the Caucasus or Central Asia",M1:"Not on his official tour"},cards:[
  c("Moscow","🏛️","fb_russia_3","An informer greeted him at the main shul; he learned to avoid that man.",CR),
  c("Tbilisi","⛪","fb_russia_8","Georgian Jews told him how they had blocked trucks from seizing their shul under Stalin.",CR),
  c("Rostov","🕯️","fb_russia_10","He visited the Ohel of the Rebbe Rashab on behalf of the Moscow Chassidim.",CR),
  c("Tashkent","🕌","fb_russia_9","An unofficial stop, where he gave the community his own copy of the Rebbe's maamarim.",CR)]},
 {title:"People of the underground",b:{T0:"Got out in 5724 and urged sending packages",T1:"Ran a secret minyan in a fifth-floor apartment",M0:"Lived in the Soviet underground",VL0:"Crossed the Iron Curtain",VR0:"Became frum under the Soviets",M1:"Helped by Ezras Achim",VL1:"In Moscow",VR1:"Kept Yiddishkeit under the Communists",B:"Warned shluchim not to talk in shul"},cards:[
  c("Reb Mendel Futerfas","🧔","fb_russia_2","He received an exit visa in 5724 and urged New York anash to send packages.",EZ),
  c("Reb Yitzchok Kogan","🏢","fb_russia_13","He ran a secret Friday-night minyan in his fifth-floor apartment in Leningrad.",EZ),
  c("Rabbi Berel Lazar","🕍","fb_russia_7","Among the first shluchim couples to move to Russia, sent with Ezras Achim's support.",EZ),
  c("Prof. Yirmiyahu Branover","🔬","fb_russia_12","Ezras Achim paid the huge fee the Soviets charged him to emigrate.",EZ),
  c("Reb Mottel der Shochet","🔪","fb_russia_6","A member of the Moscow underground who warned shluchim not to talk in shul.",EZ)]}]
};
