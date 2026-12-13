// Protecție la închidere: joc cu mutări și neterminat => beforeunload cere confirmare.
// Rulare: PW_ROOT=/opt/npm-tools/package.json node tests/unload-guard.test.mjs
import {createRequire} from 'module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const URL_APP = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const b = await chromium.launch({args: ['--no-sandbox']}); const page = await b.newPage(); let fail = 0;
const chk = (n, c) => { console.log((c ? 'ok  ' : 'FAIL ') + n); if (!c) fail = 1; };
await page.goto(URL_APP + '#play');
const fire = () => page.evaluate(() => { const e = new Event('beforeunload', {cancelable: true}); window.dispatchEvent(e); return e.defaultPrevented; });
chk('deal nou, fără mutări: fără avertisment', (await fire()) === false);
// o mutare reală: undo are nevoie de istoric, deci simulăm una prin sesiune
await page.evaluate(() => { const G = __sol.G; G.ses.past.push(G.ses.st); });
chk('cu mutări: avertisment', (await fire()) === true);
await page.evaluate(() => { __sol.G.over = true; });
chk('joc terminat: fără avertisment', (await fire()) === false);
chk('unsavedGame expus', await page.evaluate(() => typeof __sol.unsavedGame === 'function'));
await b.close(); process.exit(fail);
