// Captures de pàgina sencera. Ús (des de la carpeta d'una web amb playwright accessible):
//   node _eines/shot.mjs [ca|es] [mobil|escriptori] [clar|fosc] [carpeta-sortida]
import { createRequire } from 'module';
const require = createRequire('D:/marc/CLAUDE/webs-les-corts/_eines/');
const { chromium } = require('playwright');
const [lang = 'ca', mode = 'escriptori', tema = 'clar', out = '.'] = process.argv.slice(2);
const w = mode === 'mobil' ? 390 : 1440;
const b = await chromium.launch({ channel: 'chrome', headless: true });
const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1, colorScheme: tema === 'fosc' ? 'dark' : 'light', reducedMotion: 'no-preference' });
const errs = [];
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
p.on('pageerror', e => errs.push(e.message));
p.on('requestfailed', r => errs.push('FAIL ' + r.url()));
await p.goto(`http://localhost:8204/${lang === 'es' ? 'es/' : ''}`, { waitUntil: 'networkidle' });
await p.evaluate(() => { document.querySelectorAll('.reveal').forEach(e => e.classList.add('is-in')); document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager'); const st = document.createElement('style'); st.textContent = '.nav{position:absolute!important}'; document.head.appendChild(st); });
await p.waitForLoadState('networkidle'); await p.waitForTimeout(2200);
const h = await p.evaluate(() => document.documentElement.scrollHeight);
const sw = await p.evaluate(() => document.documentElement.scrollWidth);
await p.screenshot({ path: `${out}/shot-${lang}-${mode}-${tema}.png`, fullPage: true });
console.log(lang, mode, tema, 'alçada', h, 'amplada', sw, 'errors', JSON.stringify(errs));
await b.close();
