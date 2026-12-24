// Sync planning and its encoding helpers. No network: planSync is pure.

import { loadApp, createChecker } from './harness.js';

await loadApp(['planSync', 'encodeBase64', 'decodeBase64', 'parseCourseIndex', 'courseFileName']);

const app = globalThis;
const { check, report } = createChecker('sync');

const entry  = { file: 'e4.pgn', name: 'e4', orientation: 'w' };
const linked = { id: 1, name: 'e4', orientation: 'w', pgn: 'x', file: 'e4.pgn', sha: 's1' };
const fresh  = { id: 2, name: 'd4', orientation: 'b', pgn: 'y' };
const remote = (entries, shas = { 'e4.pgn': 's1' }) => ({ entries, shas: new Map(Object.entries(shas)) });
const summary = plan => ({
  down: plan.download.map(d => d.entry.file),
  up:   plan.upload.map(c => c.id),
  gone: plan.removeLocal.map(c => c.id),
});

check('nothing to do when in step', summary(app.planSync([linked], remote([entry]))), { down: [], up: [], gone: [] });
check('an emptied browser downloads everything', summary(app.planSync([], remote([entry]))), { down: ['e4.pgn'], up: [], gone: [] });
check('a course added here is uploaded', summary(app.planSync([linked, fresh], remote([entry]))), { down: [], up: [2], gone: [] });
check('a changed PGN is downloaded', summary(app.planSync([linked], remote([entry], { 'e4.pgn': 's2' }))), { down: ['e4.pgn'], up: [], gone: [] });
check('a renamed course is refreshed', summary(app.planSync([linked], remote([{ ...entry, name: 'new' }]))), { down: ['e4.pgn'], up: [], gone: [] });
check('a course deleted elsewhere is removed', summary(app.planSync([linked], remote([]))), { down: [], up: [], gone: [1] });
check('a missing index deletes nothing and re-uploads', summary(app.planSync([linked], remote(null, {}))), { down: [], up: [1], gone: [] });
check('a listed but missing PGN leaves the local copy', summary(app.planSync([linked], remote([entry], {}))), { down: [], up: [], gone: [] });

const text = 'Café — ♞ Queen’s Gambit';
check('base64 survives non-ASCII comments', app.decodeBase64(app.encodeBase64(text)), text);
check('file names are safe', /^1-e4-e5-caf-[a-z0-9]+\.pgn$/.test(app.courseFileName('1.e4 e5: Caf/é')), true);

let error = '';
try { app.parseCourseIndex('{"oops":1}'); } catch (e) { error = e.message; }
check('a malformed index is refused', error, 'courses.json in the repository is not valid.');

report();
