// Who or what read each measurement, for mechanics.mjs. The labels themselves are in vod-fights/sources.json.
// agrim: judged by agrim. printed: a number on the screen that agrim read (one a script or an AI copied is theirs). script: measured from pixels, but nobody has checked a random sample yet. ai: an AI looked at the picture.
// mixed: a script's values with an AI's corrections typed over some. It never counts, checked or not, because nothing says which values are the AI's.
import { createHash } from 'node:crypto'; import { globSync, readFileSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';

export const FIGHTS = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../vod-fights');
export const SOURCES = JSON.parse(readFileSync(path.join(FIGHTS, 'sources.json'), 'utf8'));
/** The older recordings, and what each one's damage panels are called in vod-fights/panels/. */
export const PANELS = { 'blind_2026-12-23': 'R2', 'blind_2026-12-23b': 'R3', 'blind_2026-12-23c': 'R4', 'blind_2026-12-23d': 'R5', 'blind_2026-12-24': 'R6', 'blind_2026-12-24b': 'R7' };
export const NAMES = { agrim: 'agrim', printed: 'on screen', script: 'script', mixed: 'script and AI', ai: 'AI' };
/** Who read one kind of measurement. `games`: in the two games read hex by hex, where Codex read what a script did before. */
export function readBy(kind, games) {
  const by = SOURCES.measurements[kind]?.[games ? 'games' : 'older']; if (!by) throw new Error(`${kind}: vod-fights/sources.json doesn't say who read it`); return by;
}
const hash = f => createHash('sha256').update(readFileSync(path.join(FIGHTS, f))).digest('hex').slice(0, 12), hashes = new Map(), hashOf = f => hashes.get(f) ?? hashes.set(f, hash(f)).get(f);
/** The files one kind of measurement is read from in these recordings, as `from` in sources.json says. */
export const filesOf = (kind, folders) => [...new Set(folders.flatMap(f => (SOURCES.measurements[kind]?.from ?? []).flatMap(p => globSync(p.replace('{folder}', f).replace('{panel}', PANELS[f]), { cwd: FIGHTS }).map(x => x.replaceAll('\\', '/')))))].sort();
/** agrim's check of a script (`checked` in sources.json): { kind, folders, right, of, data: { file: hash } }. It only speaks for the recordings its sample was drawn from, with no mistake in at least 59, and for
 *  the readings as they were then (none wrong in 59 means, 19 times in 20, that fewer than 1 in 20 of the rest are. 19 of 20 would leave room for 1 in 5. Claude's proposal, December 29, for agrim to confirm): when a file was read again, or a value in it was changed by hand, the check is void.
 *  `data` has to name every file the measurement comes from in those recordings and no other, so that a check can't rest on some unrelated file (found by Codex's review, December 29). */
export const approves = (c, kind, folder) => c.kind === kind && c.folders.includes(folder) && c.of >= 59 && c.right === c.of && Object.keys(c.data).length > 0 && Object.keys(c.data).sort().join() === filesOf(kind, c.folders).join() && Object.entries(c.data).every(([f, h]) => hashOf(f) === h);
/** Whether a measurement counts for the score, which proves nothing by itself: judged or read by agrim, or measured by a script that agrim has checked on a random sample of the same recordings. */
export const counts = (kind, games, folder) => { const by = readBy(kind, games); return by === 'agrim' || by === 'printed' || by === 'script' && SOURCES.checked.some(c => approves(c, kind, folder)); };
