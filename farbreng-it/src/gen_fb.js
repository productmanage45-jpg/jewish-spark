const fs=require("fs");
eval(fs.readFileSync("fb_meta.js","utf8").replace("const EDITIONS","global.OLD"));
const D=require("./fb_days.js"), LRall=require("./links_all.js");
const imgs=new Set(fs.readdirSync("/home/claude/jewish-spark/img").filter(f=>f.endsWith(".jpg")).map(f=>f.slice(0,-4)));
const ED=[],P={},MAP={},LINKS={},LR={},miss=new Set();
const put=(k,v)=>{if(imgs.has(v))MAP[k]=v;else miss.add(v)};
const WEEKDAYS=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Shabbos"];
const ORDER2=JSON.parse(fs.readFileSync("days2/order.json","utf8"));
OLD.forEach((o,i)=>{o.day="Week 1 · "+o.day});
ORDER2.forEach((id,j)=>{if(!fs.existsSync(`days2/${id}.js`))return;const m=require(`./days2/${id}.js`);D[id]=m;LRall[id]=m.links;const n=7+j;OLD.push({...m.meta,day:`Week ${Math.floor(n/7)+1} · ${WEEKDAYS[n%7]}`})});
for(const o of OLD){const d=D[o.id],it=d.items;LR[o.id]=LRall[o.id];
 LR[o.id].forEach((r,ri)=>r.cards.forEach((c,i)=>put(`${o.id}_lk_${ri}_${i}`,c.img)));
 const ord=d.chrono.order, anchor=ord[d.chrono.anchorIndex], evs=ord.filter((_,j)=>j!==d.chrono.anchorIndex);
 const ev=i=>({t:it[i].ev,y:it[i].y,s:it[i].s,n:it[i].n});
 ED.push({id:o.id,day:o.day,title:o.title,icon:o.icon,blurb:o.blurb,
  tot:{prompt:d.tot.prompt,a:d.tot.a,b:d.tot.b,cards:d.tot.cards.map(c=>({t:c.t||it[c.i].ev,ans:c.ans,f:c.f,s:c.s}))},
  chrono:{prompt:d.chrono.prompt,anchorIndex:d.chrono.anchorIndex,anchor:ev(anchor),events:evs.map(ev),fact:d.chrono.fact,s:d.chrono.s},
  ko:d.ko.map(k=>({q:k.q,a:it[k.a].n,b:it[k.b].n,ans:k.ans,v:k.v,f:k.f,s:k.s})),
  where:d.where,when:d.when,who:it.map(x=>({n:x.n,w:x.w||x.ev,s:x.s}))});
 const r0=LR[o.id][0];
 LINKS[o.id]={title:r0.title,b:r0.b,cards:r0.cards};
 P[o.id]={tot:d.tot.cards.map(c=>it[c.i].p),links:r0.cards.map(c=>c.p),chrono:[anchor,...evs].map(i=>it[i].p),ko:d.ko.flatMap(k=>[it[k.a].p,it[k.b].p]),who:it.map(x=>x.p)};
 d.tot.cards.forEach((c,k)=>put(`${o.id}_tot_${k}`,it[c.i].img));
 it.forEach((x,k)=>put(`${o.id}_who_${k}`,x.img));
 [anchor,...evs].forEach((i,j)=>put(`${o.id}_ch_${j}`,it[i].img));
 d.ko.forEach((k,n)=>{put(`${o.id}_ko_${n*2}`,it[k.a].img);put(`${o.id}_ko_${n*2+1}`,it[k.b].img)});
 put(`${o.id}_day_0`,`fb_${o.id}_0`);
 put(`${o.id}_hs_0`,`fb_${o.id}_hs`);
}
fs.writeFileSync("data.js","const EDITIONS="+JSON.stringify(ED,null,1)+";\n");
fs.writeFileSync("links2_gen.js","const LINKS2="+JSON.stringify(LINKS,null,1)+";\nconst LINKSR="+JSON.stringify(LR)+";\n");
fs.writeFileSync("gen_out.json",JSON.stringify({P,MAP}));
console.log("ok",ED.length,Object.keys(MAP).length,"missing photos:",miss.size);
