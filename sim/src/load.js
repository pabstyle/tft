// Reads patch, rules and fight files from disk (Node only; the replay page gets them built in).
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { prepare } from './setup.js';
export const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
export const loadPatch = p => { const f = path.join(ROOT, 'patches', p + '.json'); if (!fs.existsSync(f)) throw new Error(`No saved patch ${p}. Saved: ${fs.readdirSync(path.join(ROOT, 'patches')).map(x => x.replace('.json', '')).join(', ')}`); return json(f); };
export const loadRules = () => Object.fromEntries(fs.readdirSync(path.join(ROOT, 'rules')).filter(f => f.endsWith('.json')).map(f => { const r = json(path.join(ROOT, 'rules', f)); return [r.id, r]; }));
export const loadFight = (file, { patch, overrides } = {}) => { const spec = typeof file === 'string' ? json(file) : file; return prepare(spec, loadPatch(patch ?? spec.patch), loadRules(), overrides); };
