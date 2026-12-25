const H="Derher, Teves 5777 supplement: 'Hei Teves Timeline'";
module.exports={
meta:{id:"heiteves", title:"Didan Notzach", icon:"⚖️", blurb:"The seforim case: thefts from the library, the Rebbetzin's testimony, and the victory of Hei Teves."},
items:[
 {n:"The thefts", w:"Around Yud Shevat 5745 the librarians noticed that seforim were being stolen. Within a few months a video camera caught the burglar.", p:"📚", img:"fb_heiteves_0", ev:"Librarians notice seforim are being stolen", y:"5745 (1985)", s:H},
 {n:"'Hu bachayim'", w:"On Yud-Beis Tammuz 5745 the Rebbe told the story at a farbrengen and declared 'hu bachayim'.", p:"🗣️", img:"fb_heiteves_1", ev:"The Rebbe speaks about the seforim at a farbrengen", y:"5745 (1985)", s:H},
 {n:"The restraining order", w:"In Av 5745 Agudas Chassidei Chabad went to court to stop any more seforim being sold.", p:"🛑", img:"fb_heiteves_2", ev:"Agudas files for a restraining order", y:"5745 (1985)", s:H},
 {n:"The Rebbetzin's testimony", w:"On 26 Cheshvan 5746 the Rebbetzin testified that the seforim belonged to the Chassidim, because her father belonged to the Chassidim.", p:"🌷", img:"fb_heiteves_3", ev:"The Rebbetzin testifies", y:"5746 (1985)", s:H},
 {n:"The trial", w:"The trial began on Chof Kislev 5746, a week after word came that the Rebbe would not have to testify.", p:"🏛️", img:"fb_heiteves_4", ev:"The trial begins", y:"5746 (1985)", s:H},
 {n:"Hei Teves", w:"On Hei Teves 5747 the judge ruled that the library belonged only to Agudas Chassidei Chabad. Seven days of celebration followed.", p:"⚖️", img:"fb_heiteves_5", ev:"The judge rules: Didan Notzach", y:"5747 (1987)", s:H},
 {n:"The appeal", w:"The appeal was overruled on Tuesday, Chof-Hei Cheshvan 5748.", p:"🔨", img:"fb_heiteves_6", ev:"The appeal is overruled", y:"5748 (1987)", s:H},
 {n:"The seforim come home", w:"The seforim came back to 770 on Beis Kislev 5748, the same week as the first Kinus Hashluchim Ha'olami.", p:"🏠", img:"fb_heiteves_7", ev:"The seforim return to 770", y:"5748 (1987)", s:H}],
chrono:{prompt:"Put these in order, from the thefts to the seforim coming home.", order:[0,1,3,4,5,7], anchorIndex:0, fact:"From the thefts being noticed to the seforim coming home took almost three years.", s:H},
tot:{prompt:"Before the ruling on Hei Teves 5747, or after?", a:"Before", b:"After", cards:[
 {i:0, t:"A video camera catches the burglar", ans:"a", f:"In 5745.", s:H},
 {i:5, t:"Seven days of celebration", ans:"b", f:"Right after Hei Teves 5747.", s:H},
 {i:1, t:"The Rebbe says 'hu bachayim'", ans:"a", f:"Yud-Beis Tammuz 5745.", s:H},
 {i:6, t:"The appeal is overruled", ans:"b", f:"Chof-Hei Cheshvan 5748.", s:H},
 {i:2, t:"Over ten thousand letters gathered as evidence", ans:"a", f:"Fall 5745.", s:H},
 {i:7, t:"The seforim are back in 770", ans:"b", f:"Beis Kislev 5748.", s:H},
 {i:3, t:"'My father belonged to the Chassidim'", ans:"a", f:"The Rebbetzin's testimony, 26 Cheshvan 5746.", s:H},
 {i:7, t:"The last thirteen volumes are returned", ans:"b", f:"Chof-Ches Elul 5750.", s:H}]},
ko:[
 {q:"Which came first?", a:5, b:0, ans:"b", v:"5745 · 5747", f:"The thefts were noticed two years before the ruling.", s:H},
 {q:"'My father belonged to the Chassidim.' Which?", a:3, b:4, ans:"a", v:"The Rebbetzin's testimony", f:"26 Cheshvan 5746.", s:H},
 {q:"'Hu bachayim.' Which?", a:2, b:1, ans:"b", v:"Yud-Beis Tammuz 5745", f:"The Rebbe told the story at the farbrengen.", s:H},
 {q:"The same week as the first Kinus Hashluchim Ha'olami. Which?", a:7, b:6, ans:"a", v:"The seforim come home", f:"Beis Kislev 5748.", s:H},
 {q:"On a Tuesday in Cheshvan 5748. Which?", a:5, b:6, ans:"b", v:"The appeal is overruled", f:"Chof-Hei Cheshvan 5748.", s:H}],
where:{q:"Where did the seforim come home to?", lat:40.6690, lng:-73.9428, full:3, zero:1500, label:"770 Eastern Parkway", f:"They came back to the library at 770.", s:H, world:1},
when:{q:"In what year did the seforim come home?", era:"am", ans:5748, lo:5748, hi:5748, min:5730, max:5770, zero:10, f:"Beis Kislev 5748.", s:H},
links:[
 {title:"Didan Notzach!",b:{T0:"The judge ruled",T1:"The appeal was overruled",M0:"A victory for the Chassidim"},cards:[
  {n:"Hei Teves 5747",p:"⚖️",img:"fb_heiteves_5",f:"The library belongs to Agudas Chassidei Chabad.",s:H},
  {n:"Chof-Hei Cheshvan 5748",p:"🔨",img:"fb_heiteves_6",f:"Two days later the judge ordered the seforim returned to 770.",s:H}]},
 {title:"The evidence",b:{T0:"Caught the burglar",T1:"Pointed to Agudas as the owner",M0:"In 5745",VL0:"Used as evidence",VR0:"Showed who the seforim belong to",B:"'My father belonged to the Chassidim'"},cards:[
  {n:"The video camera",p:"📹",img:"fb_heiteves_0",f:"Within months of the thefts being noticed it identified the burglar.",s:H},
  {n:"Ten thousand letters",p:"✉️",img:"fb_heiteves_8",f:"The librarians gathered them in the fall of 5745.",s:H},
  {n:"The Rebbetzin's testimony",p:"🌷",img:"fb_heiteves_3",f:"26 Cheshvan 5746.",s:H}]},
 {title:"The Rebbe speaks",b:{T0:"'Hu bachayim'",T1:"Three farbrengens in quick succession",M0:"The Rebbe farbrenged",VL0:"Summer 5745",VR0:"Kislev 5746",M1:"While the case went on"},cards:[
  {n:"Yud-Beis Tammuz 5745",p:"🗣️",img:"fb_heiteves_1",f:"The Rebbe told the story of the seforim.",s:H},
  {n:"Chanukah 5746",p:"🕎",img:"fb_heiteves_9",f:"During the trial the Rebbe farbrenged three times in quick succession.",s:H},
  {n:"Shabbos Pinchas 5745",p:"📅",img:"fb_heiteves_10",f:"The last of five times the Rebbe spoke about the seforim that summer.",s:H},
  {n:"Chof Kislev 5746",p:"🏛️",img:"fb_heiteves_4",f:"The trial began.",s:H}]},
 {title:"Coming home",b:{T0:"The seforim came home",T1:"The last thirteen volumes came back",M0:"Seforim returned to 770",VL0:"In Kislev 5748",VR0:"When the case was over",M1:"Words from the Rebbe",VL1:"In 770",VR1:"The second lawsuit",B:"The judge dismissed the second case"},cards:[
  {n:"Beis Kislev 5748",p:"🏠",img:"fb_heiteves_7",f:"The seforim came back to 770.",s:H},
  {n:"Chof-Ches Elul 5750",p:"📦",img:"fb_heiteves_11",f:"Thirteen volumes from the Frierdiker Rebbe's desk, the last to return.",s:H},
  {n:"The first Kinus Hashluchim Ha'olami",p:"🌍",img:"fb_heiteves_12",f:"Held the same week the seforim came home.",s:H},
  {n:"'Nu, yetzt ken men zogen divrei Torah'",p:"💬",img:"fb_heiteves_13",f:"What the Rebbe said when told the case was finally over, in 5750.",s:H},
  {n:"Yud-Tes Teves 5750",p:"📅",img:"fb_heiteves_10",f:"The judge dismissed the case; the Rebbe stayed in 770 instead of going to the Ohel.",s:H}]}]
};
