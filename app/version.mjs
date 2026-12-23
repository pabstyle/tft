// Which version of the code this is, read from git so that nobody has to keep a number up to date.
//   node app/version.mjs   prints it for the current code
// The number is how many commits the code has, so it only goes up on main. The commit says exactly which code it is.
import { execFileSync } from 'node:child_process'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), SIM = ['sim/src', 'sim/rules', 'sim/patches']; // what decides a fight
const git = (...a) => execFileSync('git', ['-C', REPO, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

/** { name, built, commit, edited, changes }. Without git (a downloaded zip, say) the name is "unknown version" and the page still builds. */
export function version() {
  const built = new Date().toISOString();
  try {
    const whole = git('rev-parse', '--is-shallow-repository') === 'false', commit = git('rev-parse', '--short=7', 'HEAD'), edited = git('status', '--porcelain') !== '';
    const changes = git('log', '--no-merges', '-6', '--format=%cI%x09%s', '--', ...SIM).split('\n').filter(Boolean).map(l => { const [date, what] = l.split('\t'); return { date, what }; });
    return { name: (whole ? 'v' + git('rev-list', '--count', 'HEAD') : commit) + (edited ? '+' : ''), built, commit, edited, changes };
  } catch { return { name: 'unknown version', built, commit: null, edited: false, changes: [] }; }
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) { const v = version(); console.log(`${v.name}, commit ${v.commit}${v.edited ? ' with changes not committed yet' : ''}`); }
