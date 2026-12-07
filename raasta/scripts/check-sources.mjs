// Raasta source checker: loads every data file, then visits every source URL
// and reports any that no longer open. Run: node scripts/check-sources.mjs
import fs from 'node:fs';
import vm from 'node:vm';

const files = ['data/careers.js', 'data/catalogue.js', 'data/market.js', 'data/growth.js', 'data/guides.js'];
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
const sources = Object.entries(ctx.window.RAASTA.sources);

const check = async ([id, s]) => {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(s.url, { method, redirect: 'follow', signal: AbortSignal.timeout(20000),
        headers: { 'user-agent': 'Mozilla/5.0 (Raasta source checker)' } });
      if (r.ok) return { id, ok: true, status: r.status };
      if (method === 'GET') return { id, ok: false, status: r.status, url: s.url, title: s.title };
    } catch (e) {
      if (method === 'GET') return { id, ok: false, status: e.cause?.code || e.name, net: true, url: s.url, title: s.title };
    }
  }
};

const results = [];
for (let i = 0; i < sources.length; i += 6) results.push(...await Promise.all(sources.slice(i, i + 6).map(check)));
const bad = results.filter(r => !r.ok);
// Many sites block bots (401/403/429), and some Pakistani sites refuse connections from the
// overseas server this runs on. Flag those as "check by hand"; only real dead pages count as broken.
const blocked = bad.filter(r => r.net || [401, 403, 429].includes(r.status));
const broken = bad.filter(r => !blocked.includes(r));

let report = `# Raasta source check, ${new Date().toISOString().slice(0, 10)}\n\n`;
report += `Checked ${results.length} sources: ${results.length - bad.length} open fine, ${blocked.length} blocked the checker, ${broken.length} broken.\n\n`;
if (broken.length) report += `## Broken (fix or replace these)\n${broken.map(r => `- **${r.id}** (${r.status}): [${r.title}](${r.url})`).join('\n')}\n\n`;
if (blocked.length) report += `## Blocked the checker (open by hand to confirm)\n${blocked.map(r => `- **${r.id}** (${r.status}): [${r.title}](${r.url})`).join('\n')}\n`;
fs.writeFileSync('source-report.md', report);
console.log(report);
process.exit(broken.length ? 1 : 0);
