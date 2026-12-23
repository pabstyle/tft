import{readFileSync}from'fs';import{loadPatch,loadRules}from'../src/load.js';import{build,prepare}from'../src/setup.js';
// node predictions/predict.mjs <round> [A|B] [folder in vod-fights, default blind_2026-12-23]
const [,,r,side,dir='blind_2026-12-23']=process.argv,third=dir.endsWith('b'),fourth=dir.endsWith('c'),sp=JSON.parse(readFileSync(new URL(`../../vod-fights/${dir}/${r}.json`, import.meta.url)));
if(side==='A'||side==='B')sp.b.options={...(sp.b.options??{}),trueDamageSide:side};
// What the board files say in words: agrim's Illbeats mix, and where the Infernal Idol stands.
const FIRST={'3-2':{b:{idol:{row:1,col:5}}},'3-5':{a:{mixer:{health:5,ad:5}}},'4-2':{b:{idol:{row:2,col:5}}},'4-1':{b:{bling:408}},'4-5':{b:{bling:560}},'5-2':{b:{bling:560}},'5-1':{b:{seraphineForm:'Superstar'}}}; // Bling read off the record player; hidden in 5-2, so 4-5's number
for(const x of ['3-6','4-1','4-2','4-3','4-5','4-6','5-1','5-2'])(FIRST[x]??={}).a={mixer:{health:10,ad:6}};
// The third recording. Hype levels are the reward steps already passed. Seraphine: Superstar with four 3-star champions on the board, first form with none.
const THIRD={'3-1':{b:{hypeLevel:2,hype:31}},'4-3':{b:{hypeLevel:4,hype:174}},'5-6':{b:{hypeLevel:5,hype:327,seraphineForm:'Rising Star'}},'4-5':{b:{seraphineForm:'Superstar'}},'4-2':{b:{bling:45}}};
for(const x of ['5-5','5-6','6-1','6-2','6-5'])(THIRD[x]??={}).a={spotlight:{row:4,col:7}};
for(const x of ['5-5','5-6','6-1','6-2','6-5'])((THIRD[x]??={}).a??={}).contracts=['Zeri']; // who holds the contract isn't read: Zeri is a guess
for(const x of ['5-6','6-1','6-2','6-5'])THIRD[x].a.contractKills=4; // added after scoring: his 404 heal in 5-6 fits 3,060 Health before Pumped Up, 100 more than the board gives. Later rounds may have more
// The fourth recording. 586 Hype is past seven reward steps; 2-2 shows 0 Hype. Three 3-star champions make Seraphine a Rising Star.
// Guesses: Alune is the Bias in 4-5 and 5-2, and Zeri holds the Record Contract in 5-1 (likely: papers lie at her feet).
const FOURTH={'4-3':{b:{hypeLevel:7,hype:586,seraphineForm:'Rising Star'}},'4-5':{b:{biases:['Alune']}},'5-2':{b:{biases:['Alune']}},'5-1':{b:{contracts:['Zeri']}}};
const EXTRA=fourth?FOURTH:third?THIRD:FIRST;
if(third||fourth){
  const put=(k,n,l)=>{const u=sp[k].units.find(u=>u.champion===n);if(!u)throw new Error(n);return (u[l]??=[])};
  for(const [x,k,n,items] of fourth?[['5-3','b','Locke',['Sunfire Cape','Giant Slayer']],['6-1','a',"K'Sante",["Titan's Resolve",'Edge of Night']],['6-2','a',"K'Sante",['Void Staff',"Nashor's Tooth"]]]:[['4-5','b',"K'Sante",['Last Whisper','Void Staff']],['5-5','b','Syndra',['Spirit Visage',"Titan's Resolve"]]])if(r===x)put(k,n,'items').push(...items); // what Thief's Gloves held
}
for(const k in EXTRA[r]??{})sp[k].options={...(sp[k].options??{}),...EXTRA[r][k]};
const P=prepare(sp,loadPatch('19.2b'),loadRules(),JSON.parse(process.env.RULES??'{}')),N=+(process.env.RUNS??2000),W=[0,0,0],L=[],U=[],surv={};
for(let s=1;s<=N;s++){const S=build(P,s,true);S.run();const w=S.over.winner;W[w===0?0:w===1?1:2]++;L.push(S.over.time);S.units.forEach((u,i)=>{const x=U[i]??={n:'ab'[u.team]+':'+u.name,d:[],c:[],dm:[],bl:[],hs:[]};x.d.push(u.stats.diedAt??1e9);x.bl.push(u.stats.blocked);x.hs.push(u.stats.healed+u.stats.shielded);x.c.push(S.log.filter(e=>e.type==='cast'&&e.u===i).map(e=>e.t));x.dm.push(u.stats.damage+(u.stats.overkill??0))});
const k=(w===0||w===1?'ab'[w]:'draw')+' '+(S.units.filter(u=>!u.dead&&u.team===w).map(u=>u.name).join('+')||'-');surv[k]=(surv[k]??0)+1}
const q=(a,p)=>a.slice().sort((x,y)=>x-y)[Math.min(a.length-1,a.length*p|0)],f=x=>x>=1e9?'lives':x.toFixed(1),t3=a=>`${f(q(a,.5))} (${f(q(a,.05))} to ${f(q(a,.95))})`,t0=a=>`${q(a,.5).toFixed(0)} (${q(a,.05).toFixed(0)} to ${q(a,.95).toFixed(0)})`,pc=x=>(100*x/N).toFixed(1)+'%';
console.log(`Win odds: a ${pc(W[0])}, b ${pc(W[1])}, draw ${pc(W[2])}. Length ${t3(L)}s.\n\nSurvivors: ${Object.entries(surv).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,n])=>`${k} ${pc(n)}`).join('; ')}\n`);
console.log('| Unit | Dies in | When it dies, s | Total damage | Casts, s (share of runs) | Blocked | Shields and healing |\n|---|---|---|---|---|---|---|');
for(const u of U){const d=u.d.filter(x=>x<1e9),mx=Math.max(...u.c.map(c=>c.length));const cs=[];for(let i=0;i<Math.min(mx,7);i++){const v=u.c.map(c=>c[i]).filter(x=>x!=null);if(v.length>N*.2)cs.push(`${t3(v)} ${(100*v.length/N).toFixed(0)}%`)}
console.log(`| ${u.n} | ${pc(d.length)} | ${d.length?t3(d):''} | ${t0(u.dm)} | ${cs.join('; ')} | ${t0(u.bl)} | ${t0(u.hs)} |`)}
