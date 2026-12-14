const fs=require("fs");
eval(fs.readFileSync("data_old.js","utf8").replace("const EDITIONS","global.OLD"));
eval(fs.readFileSync("links2.js","utf8").replace("const LINKS2","global.L2"));
const D=require("./days.js");
const imgs=new Set(fs.readdirSync("/home/claude/jewish-spark/img").filter(f=>f.endsWith(".jpg")).map(f=>f.slice(0,-4)));
const ED=[],P={},MAP={},LINKS={};
const LR={};for(const d of ["oil","stones","dreams","coins","names","bread","fire"])LR[d]=require(`./links_${d}.js`);
for(const d in LR) LR[d].forEach((r,ri)=>r.cards.forEach((c,i)=>{if(!imgs.has(c.img))throw "missing "+c.img;MAP[`${d}_lk_${ri}_${i}`]=c.img}));
for(const o of OLD){const d=D[o.id],it=d.items;
 for(const x of it) if(!imgs.has(x.img)) throw "missing img "+x.img;
 const ord=d.chrono.order, anchor=ord[d.chrono.anchorIndex], evs=ord.filter((_,j)=>j!==d.chrono.anchorIndex);
 const ev=i=>({t:it[i].ev,y:it[i].y,s:it[i].s,n:it[i].n});
 ED.push({id:o.id,day:o.day,title:o.title,icon:o.icon,blurb:o.blurb,
  tot:{prompt:d.tot.prompt,a:d.tot.a,b:d.tot.b,cards:d.tot.cards.map(c=>({t:c.t||it[c.i].ev,ans:c.ans,f:c.f,s:c.s}))},
  chrono:{prompt:d.chrono.prompt,anchorIndex:d.chrono.anchorIndex,anchor:ev(anchor),events:evs.map(ev),fact:d.chrono.fact,s:d.chrono.s},
  ko:d.ko.map(k=>({q:k.q,a:it[k.a].n,b:it[k.b].n,ans:k.ans,v:k.v,f:k.f,s:k.s})),
  where:d.where,when:d.when,who:it.map(x=>({n:x.n,w:x.w||x.ev,s:x.s}))});
 const l=L2[o.id];
 if(!LR[o.id]){LR[o.id]=[{title:l.title,b:l.b,cards:l.cards.map((c,j)=>({...c,n:it[d.links[j]].n,p:it[d.links[j]].p,img:it[d.links[j]].img}))}];
   LR[o.id][0].cards.forEach((c,i)=>MAP[`${o.id}_lk_0_${i}`]=c.img);}
 LINKS[o.id]={title:l.title,b:l.b,cards:l.cards.map((c,j)=>({...c,n:it[d.links[j]].n,p:it[d.links[j]].p}))};
 P[o.id]={tot:d.tot.cards.map(c=>it[c.i].p),links:d.links.map(i=>it[i].p),chrono:[anchor,...evs].map(i=>it[i].p),ko:d.ko.flatMap(k=>[it[k.a].p,it[k.b].p])};
 d.tot.cards.forEach((c,k)=>MAP[`${o.id}_tot_${k}`]=it[c.i].img);
 it.forEach((x,k)=>MAP[`${o.id}_who_${k}`]=x.img); P[o.id].who=it.map(x=>x.p);
 d.links.forEach((i,j)=>MAP[`${o.id}_lk_${j}`]=it[i].img);
 [anchor,...evs].forEach((i,j)=>MAP[`${o.id}_ch_${j}`]=it[i].img);
 d.ko.forEach((k,n)=>{MAP[`${o.id}_ko_${n*2}`]=it[k.a].img;MAP[`${o.id}_ko_${n*2+1}`]=it[k.b].img});
 MAP[`${o.id}_day_0`]=`${o.id}_day_0`;
 if(imgs.has(`${o.id}_hs_0`)) MAP[`${o.id}_hs_0`]=`${o.id}_hs_0`;
}
fs.writeFileSync("data.js","const EDITIONS="+JSON.stringify(ED,null,1)+";\n");
fs.writeFileSync("links2_gen.js","const LINKS2="+JSON.stringify(LINKS,null,1)+";\nconst LINKSR="+JSON.stringify(LR)+";\n");
fs.writeFileSync("gen_out.json",JSON.stringify({P,MAP}));
console.log("ok",ED.length,Object.keys(MAP).length);
