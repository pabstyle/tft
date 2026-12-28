// Who or what read each measurement, for mechanics.mjs. The labels themselves are in vod-fights/sources.json.
// agrim: judged by agrim. printed: a number on the screen. script: measured from pixels, but nobody has checked a random sample yet. ai: an AI looked at the picture.
import { readFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';

export const FIGHTS = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vod-fights');
export const SOURCES = JSON.parse(readFileSync(path.join(FIGHTS, 'sources.json'), 'utf8'));
export const NAMES = { agrim: 'agrim', printed: 'on screen', script: 'script', ai: 'AI' };
/** Who read one kind of measurement. `games`: in the two games read hex by hex, where Codex read what a script did before. */
export function readBy(kind, games) {
  const by = SOURCES.measurements[kind]?.[games ? 'games' : 'older']; if (!by) throw new Error(`${kind}: vod-fights/sources.json doesn't say who read it`); return by;
}
/** Whether a measurement counts: judged by agrim, printed on screen, or measured by a script whose kind agrim has checked on a random sample (`checked` in sources.json). */
export const counts = (kind, games) => { const by = readBy(kind, games); return by === 'agrim' || by === 'printed' || by === 'script' && SOURCES.checked.includes(kind); };
