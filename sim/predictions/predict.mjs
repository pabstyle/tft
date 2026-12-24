import{readFileSync}from'fs';import{loadPatch,loadRules}from'../src/load.js';import{build,prepare}from'../src/setup.js';import{X,Y}from'../src/hex.js';import{addExtras}from'./extras.mjs';
// node predictions/predict.mjs <round> [A|B] [folder in vod-fights, default blind_2026-12-23]
const [,,r,side,dir='blind_2026-12-23']=process.argv,sp=JSON.parse(readFileSync(new URL(`../../vod-fights/${dir}/${r}.json`, import.meta.url)));
if(side==='A'||side==='B')sp.b.options={...(sp.b.options??{}),trueDamageSide:side};
// Adds what the board files don't hold. NOCHARMS=1 leaves out agrim's charms, which were found after the blind predictions.
addExtras(sp,dir,r,{charms:!process.env.NOCHARMS});
const P=prepare(sp,loadPatch('19.2b'),loadRules(),JSON.parse(process.env.RULES??'{}')),N=+(process.env.RUNS??2000),W=[0,0,0],L=[],U=[],surv={},WHERE=[0.4,1,2.5];
const near=p=>{let b=0,d=9;for(let h=0;h<56;h++){const k=Math.hypot(X[h]-p[0],Y[h]-p[1]);if(k<d-1e-6){d=k;b=h}}const f=b<28?0:1,q=f?55-b:b;return `${'ab'[f]} r${4-(q/7|0)}c${q%7+1}`};
// tools/score_all.py --rate and --why: where each unit's damage comes from, also counted only up to when the unit really died. WHY is {"b Graves": 11.9, ...}.
if(process.env.WHY){const ends=JSON.parse(process.env.WHY),out={};for(let s=1;s<=N;s++){const S=build(P,s,false),key=u=>'ab'[u.team]+' '+u.name.replace('Infernal ',''),of=u=>out[key(u)]??={alive:0,total:0,until:0,time:0,attacks:0,casts:0,by:{}};
const add=(u,amount,by)=>{const k=key(u);if(!(k in ends))return;const o=of(u),v=amount/N,x=o.by[by]??=[0,0];x[0]+=v;x[1]+=1/N;o.total+=v;if(S.time<=ends[k])o.until+=v};
for(const team of[0,1]){S.onTeam(team,'dealt',i=>add(i.src,i.dealt+i.over,i.kind+':'+(i.opt.by??'cast')));S.onTeam(team,'credit',i=>add(i.src,i.amount,'true:'+i.by))} // with overkill, as the panel counts it
S.run();for(const u of S.units){if(!(key(u)in ends))continue;const o=of(u),end=u.stats.diedAt??S.over.time;o.alive+=end/N;o.time+=Math.min(end,ends[key(u)])/N;o.attacks+=u.stats.attacks/N;o.casts+=u.stats.casts/N}}console.log(JSON.stringify(out));process.exit()}
for(let s=1;s<=N;s++){const S=build(P,s,true);S.run();const w=S.over.winner;W[w===0?0:w===1?1:2]++;L.push(S.over.time);S.units.forEach((u,i)=>{const x=U[i]??={n:'ab'[u.team]+':'+u.name,d:[],c:[],dm:[],bl:[],hs:[],at:WHERE.map(()=>({}))};x.d.push(u.stats.diedAt??1e9);WHERE.forEach((t,j)=>{const F=S.frames.find(f=>f[0]>=t+0.099),p=F?.[1][i];if(p){const h=near(p);x.at[j][h]=(x.at[j][h]??0)+1}});x.bl.push(u.stats.blocked);x.hs.push(u.stats.healed+u.stats.shielded);x.c.push(S.log.filter(e=>e.type==='cast'&&e.u===i).map(e=>e.t));x.dm.push(u.stats.damage+(u.stats.overkill??0))});
const k=(w===0||w===1?'ab'[w]:'draw')+' '+(S.units.filter(u=>!u.dead&&u.team===w).map(u=>u.name).join('+')||'-');surv[k]=(surv[k]??0)+1}
const q=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.min(a.length-1,a.length*p|0)],f=x=>x>=1e9?'lives':x.toFixed(1),t3=a=>`${f(q(a,.5))} (${f(q(a,.05))} to ${f(q(a,.95))})`,t0=a=>`${q(a,.5).toFixed(0)} (${q(a,.05).toFixed(0)} to ${q(a,.95).toFixed(0)})`,pc=x=>(100*x/N).toFixed(1)+'%';
console.log(`Win odds: a ${pc(W[0])}, b ${pc(W[1])}, draw ${pc(W[2])}. Length ${t3(L)}s.\n\nSurvivors: ${Object.entries(surv).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,n])=>`${k} ${pc(n)}`).join('; ')}\n`);
console.log('| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |\n|---|---|---|---|---|---|---|');
for(const u of U){const d=u.d.filter(x=>x<1e9),mx=Math.max(...u.c.map(c=>c.length));const cs=[];for(let i=0;i<Math.min(mx,7);i++){const v=u.c.map(c=>c[i]).filter(x=>x!=null);if(v.length>N*.2)cs.push(`${t3(v)} ${(100*v.length/N).toFixed(0)}%`)}
console.log(`| ${u.n} | ${pc(d.length)} | ${d.length?t3(d):''} | ${t0(u.dm)} | ${cs.join('; ')} | ${t0(u.bl)} | ${t0(u.hs)} |`)}
console.log(`\nWhere units stand ${WHERE.join(', ')} s after the fight starts: the likeliest hexes, on whose half (a or b) they lie, and in how many runs.\n\n| Walk | ${WHERE.map(t=>t+' s').join(' | ')} |\n|---|${WHERE.map(()=>'---|').join('')}`);
for(const u of U)console.log(`| ${u.n} | ${u.at.map(m=>{const n=Object.values(m).reduce((a,b)=>a+b,0);return Object.entries(m).sort((a,b)=>b[1]-a[1]).filter(([,k],j)=>!j||k>=n*.1).slice(0,3).map(([h,k])=>`${h} ${(100*k/n).toFixed(0)}%`).join(', ')}).join(' | ')} |`);
