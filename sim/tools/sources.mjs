// Who or what read each measurement, for mechanics.mjs. The labels themselves are in vod-fights/sources.json.
// agrim: judged by agrim. printed: a number on the screen. script: measured from pixels, but nobody has checked a random sample yet. ai: an AI looked at the picture.
// mixed: a script's values with an AI's corrections typed over some. It never counts, checked or not, because nothing says which values are the AI's.
import { createHash } from 'node:crypto'; import { readFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';

export const FIGHTS = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vod-fights');
export const SOURCES = JSON.parse(readFileSync(path.join(FIGHTS, 'sources.json'), 'utf8'));
export const NAMES = { agrim: 'agrim', printed: 'on screen', script: 'script', mixed: 'script and AI', ai: 'AI' };
/** Who read one kind of measurement. `games`: in the two games read hex by hex, where Codex read what a script did before. */
export function readBy(kind, games) {
  const by = SOURCES.measurements[kind]?.[games ? 'games' : 'older']; if (!by) throw new Error(`${kind}: vod-fights/sources.json doesn't say who read it`); return by;
}
const hash = f => createHash('sha256').update(readFileSync(path.join(FIGHTS, f))).digest('hex').slice(0, 12), hashes = new Map(), hashOf = f => hashes.get(f) ?? hashes.set(f, hash(f)).get(f);
/** agrim's check of a script (`checked` in sources.json): { kind, folders, right, of, data: { file: hash } }. It only speaks for the recordings its sample was drawn from, at 19 of 20 or better, and for
 *  the readings as they were then: when a file was read again, or a value in it was changed by hand, the check is void. */
export const approves = (c, kind, folder) => c.kind === kind && c.folders.includes(folder) && c.of >= 20 && c.right >= 0.95 * c.of && Object.keys(c.data).length > 0 && Object.entries(c.data).every(([f, h]) => hashOf(f) === h);
/** Whether a measurement counts: judged by agrim, printed on screen, or measured by a script that agrim has checked on a random sample of the same recordings. */
export const counts = (kind, games, folder) => { const by = readBy(kind, games); return by === 'agrim' || by === 'printed' || by === 'script' && SOURCES.checked.some(c => approves(c, kind, folder)); };
