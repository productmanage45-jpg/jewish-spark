const D="Derher, Tammuz 5774: 'A glimpse into the Sunday Dollars line'";
module.exports={
meta:{id:"dollars", title:"Sunday Dollars", icon:"💵", blurb:"Nickels, then dollars: hours in line, a bracha and a dollar for tzedakah from the Rebbe's hand."},
items:[
 {n:"No more private yechidus", w:"From 5741 the Rebbe no longer held private yechidus.", p:"🚪", img:"fb_dollars_0", ev:"Private yechidus comes to an end", y:"5741 (1981)", s:D},
 {n:"Nickels", w:"In the winter of 5746 the Rebbe began giving out nickels every Sunday to anyone near his room, for about ten minutes.", p:"🪙", img:"fb_dollars_1", ev:"The Rebbe gives out nickels on Sundays", y:"5746 (1985)", s:D},
 {n:"The first dollars", w:"On Sunday, Yud Alef Nissan 5746, the Rebbe began giving dollar bills for tzedakah.", p:"💵", img:"fb_dollars_2", ev:"The Rebbe gives out dollars for the first time", y:"5746 (1986)", s:D},
 {n:"Every Sunday", w:"Two weeks after Yud Alef Nissan the Rebbe began giving out dollars every Sunday.", p:"📅", img:"fb_dollars_3", ev:"Dollars become a weekly Sunday event", y:"5746 (1986)", s:D},
 {n:"At the Rebbe's home", w:"After Chof-Beis Shevat 5748 the Rebbe first gave dollars after Shacharis at his home, and later in the lobby of 770.", p:"🏠", img:"fb_dollars_4", ev:"Dollars are given at the Rebbe's home", y:"5748 (1988)", s:D},
 {n:"On video", w:"From the middle of 5748 Rabbi Chaim Boruch Halberstam filmed the line.", p:"📹", img:"fb_dollars_5", ev:"The line is filmed each week", y:"5748 (1988)", s:D},
 {n:"Mondays at the Ohel", w:"In 5751 the Rebbe began going to the Ohel on Mondays, and the dollars began noticeably later.", p:"🌳", img:"fb_dollars_6", ev:"The Rebbe begins Monday visits to the Ohel", y:"5751 (1990)", s:D},
 {n:"The last Sunday", w:"The last Sunday dollars were on 26 Adar I 5752.", p:"🕰️", img:"fb_dollars_7", ev:"The last Sunday dollars", y:"5752 (1992)", s:D}],
chrono:{prompt:"Put these in order, from the end of private yechidus to the last Sunday.", order:[0,1,2,3,4,7], anchorIndex:0, fact:"Sunday dollars went on for almost six years.", s:D},
tot:{prompt:"Before Chof-Beis Shevat 5748, or after?", a:"Before", b:"After", cards:[
 {i:1, t:"Nickels for about ten minutes", ans:"a", f:"Winter 5746.", s:D},
 {i:4, t:"Dollars after Shacharis at the Rebbe's home", ans:"b", f:"After Chof-Beis Shevat 5748.", s:D},
 {i:2, t:"The first dollar bills", ans:"a", f:"Yud Alef Nissan 5746.", s:D},
 {i:5, t:"Rabbi Halberstam films the line", ans:"b", f:"From the middle of 5748.", s:D},
 {i:3, t:"Dollars every Sunday", ans:"a", f:"From two weeks after Yud Alef Nissan 5746.", s:D},
 {i:6, t:"The dollars begin later because of Monday Ohel visits", ans:"b", f:"5751.", s:D},
 {i:0, t:"The end of private yechidus", ans:"a", f:"5741.", s:D},
 {i:7, t:"Mincha before the line begins", ans:"b", f:"From the last Sunday of Cheshvan 5752.", s:D}]},
ko:[
 {q:"Which came first?", a:2, b:1, ans:"b", v:"Nickels winter 5746 · Dollars Nissan 5746", f:"The nickels came a few months before the dollars.", s:D},
 {q:"Yud Alef Nissan 5746. Which?", a:2, b:3, ans:"a", v:"The first dollars", f:"Weekly dollars began two weeks later.", s:D},
 {q:"26 Adar I 5752. Which?", a:6, b:7, ans:"b", v:"The last Sunday dollars", f:"Almost six years after the first.", s:D},
 {q:"From 5741. Which?", a:0, b:1, ans:"a", v:"No more private yechidus", f:"Sunday dollars later gave thousands a moment with the Rebbe.", s:D},
 {q:"Filmed by Rabbi Halberstam. Which?", a:4, b:5, ans:"b", v:"The line, from mid-5748", f:"Copies could be had at the 'Duplicator' office.", s:D}],
where:{q:"Where did the Rebbe give out Sunday dollars?", lat:40.6690, lng:-73.9428, full:3, zero:1500, label:"770 Eastern Parkway", f:"From a special shtender by the lobby elevator in 770.", s:D, world:1},
when:{q:"In what year did the Rebbe begin giving out Sunday dollars?", era:"am", ans:5746, lo:5746, hi:5746, min:5730, max:5760, zero:8, f:"Yud Alef Nissan 5746.", s:D},
links:[
 {title:"For tzedakah",b:{T0:"Winter 5746, about ten minutes",T1:"From Yud Alef Nissan 5746",M0:"Given out on Sundays for tzedakah"},cards:[
  {n:"Nickels",p:"🪙",img:"fb_dollars_1",f:"To anyone near the Rebbe's room.",s:D},
  {n:"Dollar bills",p:"💵",img:"fb_dollars_2",f:"Each one with a bracha.",s:D}]},
 {title:"The line",b:{T0:"Built specially, by the lobby elevator",T1:"Divided in half for men and women",M0:"In 770",VL0:"At one end of the line",VR0:"Where people waited",B:"Where the line sometimes reached"},cards:[
  {n:"The shtender",p:"🪵",img:"fb_dollars_8",f:"The Rebbe stood at it to give out the dollars.",s:D},
  {n:"The main shul",p:"🕍",img:"fb_dollars_9",f:"Men and women waited in separate halves, taking turns every half hour.",s:D},
  {n:"Brooklyn Avenue",p:"🛣️",img:"fb_dollars_10",f:"Some Sundays the line went outside and down the block toward it.",s:D}]},
 {title:"Every Sunday",b:{T0:"The Rebbe's words with each dollar",T1:"Dollars on a regular Sunday",M0:"Every Sunday",VL0:"For every single person",VR0:"How big Sunday dollars got",M1:"Part of waiting in line"},cards:[
  {n:"'Brocha v'hatzlocha'",p:"💬",img:"fb_dollars_11",f:"The Rebbe's blessing as he gave each dollar.",s:D},
  {n:"6,000",p:"🔢",img:"fb_dollars_12",f:"Close to that many dollars on a regular Sunday.",s:D},
  {n:"A personal moment",p:"👀",img:"fb_dollars_13",f:"Each person got a gaze and a bracha, and many asked for brachos.",s:D},
  {n:"6 or 7 hours",p:"⏳",img:"fb_dollars_7",f:"How long the wait grew to over the years.",s:D}]},
 {title:"How Sundays changed",b:{T0:"The first dollars Sunday",T1:"The last Sunday dollars",M0:"Sundays",VL0:"In Nissan 5746",VR0:"In 5752",M1:"A change in how Sundays went",VL1:"A new weekly routine",VR1:"Moved the dollars later in the day",B:"From 5751"},cards:[
  {n:"Yud Alef Nissan 5746",p:"💵",img:"fb_dollars_2",f:"The Rebbe's birthday, on a Sunday.",s:D},
  {n:"26 Adar I 5752",p:"🕰️",img:"fb_dollars_7",f:"The last Sunday dollars.",s:D},
  {n:"Two weeks later",p:"📅",img:"fb_dollars_3",f:"Dollars began every Sunday.",s:D},
  {n:"Mincha first",p:"🙏",img:"fb_dollars_11",f:"From the last Sunday of Cheshvan 5752 the Rebbe davened Mincha before the line.",s:D},
  {n:"Mondays at the Ohel",p:"🌳",img:"fb_dollars_6",f:"The Rebbe's Monday visits meant Sunday dollars began later.",s:D}]}]
};
