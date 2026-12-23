import{readFileSync}from'fs';import{loadPatch,loadRules}from'../src/load.js';import{build,prepare}from'../src/setup.js';
const [,,r,side]=process.argv,sp=JSON.parse(readFileSync(new URL(`../../vod-fights/blind_2026-12-23/${r}.json`, import.meta.url)));
if(side)sp.b.options={...(sp.b.options??{}),trueDamageSide:side};
// What the board files say in words: agrim's Illbeats mix, and where the Infernal Idol stands.
const EXTRA={'3-2':{b:{idol:{row:1,col:5}}},'3-5':{a:{mixer:{health:5,ad:5}}},'4-2':{b:{idol:{row:2,col:5}}},'4-1':{b:{bling:408}},'4-5':{b:{bling:560}},'5-2':{b:{bling:560}},'5-1':{b:{seraphineForm:'Superstar'}}}; // Bling read off the record player; hidden in 5-2, so 4-5's number
for(const x of ['3-6','4-1','4-2','4-3','4-5','4-6','5-1','5-2'])(EXTRA[x]??={}).a={mixer:{health:10,ad:6}};
if(r==='5-1')sp.b.units.find(u=>u.champion==="K'Sante").added=[{item:'Bramble Vest',at:5.4}]; // put on during the fight
for(const k in EXTRA[r]??{})sp[k].options={...(sp[k].options??{}),...EXTRA[r][k]};
const P=prepare(sp,loadPatch('19.2b'),loadRules(),{}),N=2000,W=[0,0,0],L=[],U=[],surv={};
for(let s=1;s<=N;s++){const S=build(P,s,true);S.run();const w=S.over.winner;W[w===0?0:w===1?1:2]++;L.push(S.over.time);S.units.forEach((u,i)=>{const x=U[i]??={n:'ab'[u.team]+':'+u.name,d:[],c:[],dm:[]};x.d.push(u.stats.diedAt??1e9);x.c.push(S.log.filter(e=>e.type==='cast'&&e.u===i).map(e=>e.t));x.dm.push(u.stats.damage+(u.stats.overkill??0))});
const k=(w===0||w===1?'ab'[w]:'draw')+' '+(S.units.filter(u=>!u.dead&&u.team===w).map(u=>u.name).join('+')||'-');surv[k]=(surv[k]??0)+1}
const q=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.min(a.length-1,a.length*p|0)],f=x=>x>=1e9?'lives':x.toFixed(1),t3=a=>`${f(q(a,.5))} (${f(q(a,.05))} to ${f(q(a,.95))})`,pc=x=>(100*x/N).toFixed(1)+'%';
console.log(`Win odds: a ${pc(W[0])}, b ${pc(W[1])}, draw ${pc(W[2])}. Length ${t3(L)}s.\n\nSurvivors: ${Object.entries(surv).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,n])=>`${k} ${pc(n)}`).join('; ')}\n`);
console.log('| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) |\n|---|---|---|---|---|');
for(const u of U){const d=u.d.filter(x=>x<1e9),mx=Math.max(...u.c.map(c=>c.length));const cs=[];for(let i=0;i<Math.min(mx,7);i++){const v=u.c.map(c=>c[i]).filter(x=>x!=null);if(v.length>N*.2)cs.push(`${t3(v)} ${(100*v.length/N).toFixed(0)}%`)}
console.log(`| ${u.n} | ${pc(d.length)} | ${d.length?t3(d):''} | ${q(u.dm,.5).toFixed(0)} (${q(u.dm,.05).toFixed(0)} to ${q(u.dm,.95).toFixed(0)}) | ${cs.join('; ')} |`)}
