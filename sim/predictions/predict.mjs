import{readFileSync}from'fs';import{loadPatch,loadRules}from'../src/load.js';import{build,prepare}from'../src/setup.js';import{X,Y}from'../src/hex.js';
// node predictions/predict.mjs <round> [A|B] [folder in vod-fights, default blind_2026-12-23]
const [,,r,side,dir='blind_2026-12-23']=process.argv,third=dir==='blind_2026-12-23b',fourth=dir==='blind_2026-12-23c',fifth=dir==='blind_2026-12-23d',sp=JSON.parse(readFileSync(new URL(`../../vod-fights/${dir}/${r}.json`, import.meta.url)));
if(side==='A'||side==='B')sp.b.options={...(sp.b.options??{}),trueDamageSide:side};
// What the board files say in words: agrim's Illbeats mix, and where the Infernal Idol stands.
const FIRST={'3-2':{b:{idol:{row:1,col:5}}},'3-5':{a:{mixer:{health:5,ad:5}}},'4-2':{b:{idol:{row:2,col:5}}},'4-1':{b:{bling:408}},'4-5':{b:{bling:560}},'5-2':{b:{bling:560}},'5-1':{b:{seraphineForm:'Superstar'}}}; // Bling read off the record player; hidden in 5-2, so 4-5's number
for(const x of ['3-6','4-1','4-2','4-3','4-5','4-6','5-1','5-2'])(FIRST[x]??={}).a={mixer:{health:10,ad:6}};
// The third recording. Hype levels are the reward steps already passed. Seraphine: Superstar with four 3-star champions on the board, first form with none.
const THIRD={'3-1':{b:{hypeLevel:2,hype:31}},'4-3':{b:{hypeLevel:4,hype:174}},'5-6':{b:{hypeLevel:5,hype:327,seraphineForm:'Rising Star'}},'4-5':{b:{seraphineForm:'Superstar'}},'4-2':{b:{bling:45}}};
for(const x of ['5-5','5-6','6-1','6-2','6-5'])(THIRD[x]??={}).a={spotlight:{row:4,col:7}};
for(const x of ['5-5','5-6','6-1','6-2','6-5'])((THIRD[x]??={}).a??={}).contracts=['Zeri',...(x>'6'?['Vi']:[]),...(x==='6-5'?['Sona']:[])]; // read from the contract tooltips on December 24. Vi in 6-5 only if agrim didn't bench them after 6-2
for(const x of ['5-6','6-1','6-2','6-5'])THIRD[x].a.contractKills=4; // added after scoring: his 404 heal in 5-6 fits 3,060 Health before Pumped Up, 100 more than the board gives. Later rounds have more: his trait tooltip shows 575 Health just before 6-5
THIRD['6-5'].a.contractKills=23;
// The fourth recording. 586 Hype is past seven reward steps; 2-2 shows 0 Hype. Three 3-star champions make Seraphine a Rising Star.
// Guesses: Alune is the Bias in 4-5 and 5-2, and Zeri holds the Record Contract in 5-1 (likely: papers lie at her feet).
const FOURTH={'4-3':{b:{hypeLevel:7,hype:586,seraphineForm:'Rising Star'}},'4-5':{b:{biases:['Alune']}},'5-2':{b:{biases:['Alune']}},'5-1':{b:{contracts:['Zeri']}}};
// The fifth recording. INSTRUMENTS: Mystical Instruments agrim holds, read from the shop and the Composer tooltip (0 before 4-2).
// GIFTS: how many gifts player 4's Ionic Spark fans have given isn't readable, so these are guesses. They add 1 to 6% AD and AP.
const FIFTH={},INSTRUMENTS={'4-2':3,'4-3':3,'4-5':3,'4-6':3,'5-1':3,'5-2':3,'5-3':3,'5-5':4,'5-6':5,'6-3':5},GIFTS={'3-3':50,'4-2':100,'5-3':200,'5-6':250,'6-3':300};
for(const x in INSTRUMENTS)(FIFTH[x]??={}).a={mysticalInstruments:INSTRUMENTS[x]};
for(const x in GIFTS)(FIFTH[x]??={}).b={fanGifts:GIFTS[x]};
const GLOVES=[['3-2','b','Renekton',['Tear Of The Goddess',"Nashor's Tooth"]],['4-5','b','Swain',["Striker's Flail","Protector's Vow"]],['5-2','b','Swain',['Hand Of Justice',"Nashor's Tooth"]]];
// Fight files from the sixth recording on hold everything themselves, so nothing is added.
const later=dir>='blind_2026-12-24',EXTRA=later?{}:fifth?FIFTH:fourth?FOURTH:third?THIRD:FIRST;
if(third||fourth||fifth){
  const put=(k,n,l)=>{const u=sp[k].units.find(u=>u.champion===n);if(!u)throw new Error(n);return (u[l]??=[])};
  for(const [x,k,n,items] of fifth?GLOVES:fourth?[['5-3','b','Locke',['Sunfire Cape','Giant Slayer']],['6-1','a',"K'Sante",["Titan's Resolve",'Edge of Night']],['6-2','a',"K'Sante",['Void Staff',"Nashor's Tooth"]]]:[['4-5','b',"K'Sante",['Last Whisper','Void Staff']],['5-5','b','Syndra',['Spirit Visage',"Titan's Resolve"]]])if(r===x)put(k,n,'items').push(...items); // what Thief's Gloves held
}
// Charms agrim used in the fourth recording, and the first round each counts in. Added after the blind predictions; NOCHARMS=1 leaves them out.
if(fourth&&!process.env.NOCHARMS)for(const [from,n,charm] of [['4-6','Jinx','Fearless Charm'],['5-1','Shyvana','Joyous Charm'],['5-3','Gwen','Passion Charm'],['5-6','Jinx','Energetic Charm'],['6-2','Gwen','Passion Charm']]){const u=r>=from&&sp.a.units.find(u=>u.champion===n);if(u)(u.consumables??=[]).push(charm)}
for(const k in EXTRA[r]??{})sp[k].options={...(sp[k].options??{}),...EXTRA[r][k]};
const P=prepare(sp,loadPatch('19.2b'),loadRules(),JSON.parse(process.env.RULES??'{}')),N=+(process.env.RUNS??2000),W=[0,0,0],L=[],U=[],surv={},WHERE=[0.4,1,2.5];
const near=p=>{let b=0,d=9;for(let h=0;h<56;h++){const k=Math.hypot(X[h]-p[0],Y[h]-p[1]);if(k<d-1e-6){d=k;b=h}}const f=b<28?0:1,q=f?55-b:b;return `${'ab'[f]} r${4-(q/7|0)}c${q%7+1}`};
// tools/score_all.py --rate and --why: where each unit's damage comes from, also counted only up to when the unit really died. WHY is {"b Graves": 11.9, ...}.
if(process.env.WHY){const ends=JSON.parse(process.env.WHY),out={};for(let s=1;s<=N;s++){const S=build(P,s,false),key=u=>'ab'[u.team]+' '+u.name.replace('Infernal ',''),of=u=>out[key(u)]??={alive:0,total:0,until:0,time:0,attacks:0,casts:0,by:{}};
for(const team of[0,1])S.onTeam(team,'dealt',i=>{const k=key(i.src);if(!(k in ends))return;const o=of(i.src),v=(i.dealt+i.over)/N,x=o.by[i.kind+':'+(i.opt.by??'cast')]??=[0,0];x[0]+=v;x[1]+=1/N;o.total+=v;if(S.time<=ends[k])o.until+=v}); // with overkill, as the panel counts it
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
