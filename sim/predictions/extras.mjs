// What is known about a recorded fight but isn't in its board file, because it was read or guessed later. The board files stay as
// they were when the blind predictions were saved. predict.mjs and the app both add it, so they run the same fight.
// Fight files from the sixth recording (blind_2026-12-24) on hold everything themselves, so nothing is added to those.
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

const RECORDINGS = {
  // K'Sante's Bramble Vest goes on during the fight: a Chain Vest at 1.4s, whole by 5.4s. The damage panel shows it working (194 to 276 every 2.2 to 2.8s from 3.1s on, next to attacks of 86), so he holds it from the start here.
  'blind_2026-12-23': { extra: FIRST, gloves: [['5-1', 'b', "K'Sante", ['Bramble Vest']]] },
  'blind_2026-12-23b': { extra: THIRD, gloves: [['4-5', 'b', "K'Sante", ['Last Whisper', 'Void Staff']], ['5-5', 'b', 'Syndra', ['Spirit Visage', "Titan's Resolve"]]] },
  'blind_2026-12-23c': { extra: FOURTH, gloves: [['5-3', 'b', 'Locke', ['Sunfire Cape', 'Giant Slayer']], ['6-1', 'a', "K'Sante", ["Titan's Resolve", 'Edge of Night']], ['6-2', 'a', "K'Sante", ['Void Staff', "Nashor's Tooth"]]], charms: [['4-6', 'Jinx', 'Fearless Charm'], ['5-1', 'Shyvana', 'Joyous Charm'], ['5-3', 'Gwen', 'Passion Charm'], ['5-6', 'Jinx', 'Energetic Charm'], ['6-2', 'Gwen', 'Passion Charm']] },
  'blind_2026-12-23d': { extra: FIFTH, gloves: GLOVES },
};
/** Which side True Damage was on, team b, worked out from the Bling. The rest are A-Side, the engine's default. predict.mjs takes the side as an argument instead. */
export const TRUE_DAMAGE = { 'blind_2026-12-23b': { '6-1': 'B', '6-5': 'B' } };

/** Rounds kept in the app although an item went on during the fight. agrim's rule leaves them out of scores and tuning, so the app labels them. */
export const LATE_ITEMS = { 'blind_2026-12-23': { '5-1': "K'Sante's Bramble Vest" } };

/** A board can hold units whose name couldn't be read (champion: null). Each becomes a Training Dummy with a usual champion's Health, so
 *  that it still stands in the way and can be attacked. An unread star counts as 2, and an unread item is left out. Codex lists the Infernal
 *  Idol among the units as well as in the options, which is once too many. */
export function fillGaps(spec) {
  for (const T of [spec.a, spec.b]) {
    for (const u of T.units) { u.star ??= 2; if (u.items) u.items = u.items.filter(Boolean); }
    const nameless = T.units.filter(u => !u.champion);
    if (nameless.length) T.others = [...(T.others ?? []), ...nameless.map(u => ({ name: 'Training Dummy', star: 1, row: u.row, col: u.col, health: Math.round(1000 * 1.8 ** (u.star - 1)) }))];
    T.units = T.units.filter(u => u.champion && u.champion !== 'Idol'); T.level ??= undefined;
  }
  return spec;
}
/** Adds it to a fight file's spec, in place. gloves: what Thief's Gloves held. charms: what agrim used, and the first round each counts in. */
export function addExtras(spec, folder, round, { charms = true } = {}) {
  fillGaps(spec);
  const R = RECORDINGS[folder]; if (!R) return spec;
  for (const [r, side, name, items] of R.gloves ?? []) if (r === round) { const u = spec[side].units.find(u => u.champion === name); if (!u) throw new Error(`${folder} ${round}: no ${name}`); (u.items ??= []).push(...items); }
  if (charms) for (const [from, name, charm] of R.charms ?? []) { const u = round >= from && spec.a.units.find(u => u.champion === name); if (u) (u.consumables ??= []).push(charm); }
  for (const [side, options] of Object.entries(R.extra[round] ?? {})) spec[side].options = { ...(spec[side].options ?? {}), ...options };
  return spec;
}
