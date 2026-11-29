"""Raasta site test: serves the site over http under /raasta/ (like GitHub Pages), opens every page
at phone, tablet and laptop widths, and fails on any console error, failed request, crash or sideways scroll.
Run:  pip install playwright && playwright install chromium && python scripts/site-test.py
"""
import asyncio, functools, http.server, os, socketserver, sys, tempfile, shutil, threading
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = os.environ.get('CHROME_PATH')  # optional: use an installed Chrome


def serve():
    tmp = tempfile.mkdtemp()
    shutil.copytree(ROOT, os.path.join(tmp, 'raasta'), ignore=shutil.ignore_patterns('.git', 'node_modules'))
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    handler = functools.partial(Quiet, directory=tmp)
    srv = socketserver.TCPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{srv.server_address[1]}/raasta/'


async def main():
    base = serve()
    problems = []
    async with async_playwright() as p:
        b = await p.chromium.launch(**({'executable_path': CHROME} if CHROME else {}), args=['--no-sandbox'])

        async def page(w, **kw):
            ctx = await b.new_context(viewport={'width': w, 'height': 850}, **kw)
            pg = await ctx.new_page()
            log = []
            pg.on('console', lambda m: m.type == 'error' and log.append('console: ' + m.text))
            pg.on('pageerror', lambda e: log.append('crash: ' + str(e)))
            pg.on('requestfailed', lambda r: 'fonts.g' not in r.url and log.append('request failed: ' + r.url))
            pg.on('response', lambda r: r.status >= 400 and log.append(f'{r.status}: {r.url}'))
            return ctx, pg, log

        # 1. every page, three widths, fresh load of each URL + in-app navigation
        for w in (360, 768, 1280):
            ctx, pg, log = await page(w)
            await pg.goto(base)
            await pg.click('#skip'); await pg.wait_for_timeout(700)
            slugs = await pg.evaluate('RAASTA.catalogue.map(c => c.slug)')
            routes = ['home', 'careers', 'courses', 'scholarships', 'quiz', 'style-guide'] + ['career-' + s for s in slugs] + ['career-nope', 'zzz']
            for r in routes:
                await pg.evaluate(f"location.hash = '{r}'"); await pg.wait_for_timeout(1300)
                bad = await pg.evaluate("""() => {
                  const v = [...document.querySelectorAll('.view')].find(x => !x.hidden), out = [];
                  if (!v) return ['no page shown'];
                  if (!v.querySelector('h1')) out.push('no heading');
                  if (document.documentElement.scrollWidth > innerWidth) out.push('sideways scroll ' + document.documentElement.scrollWidth);
                  if (/undefined|NaN|\\[object Object\\]/.test(v.innerText)) out.push('broken text on page');
                  const ids = {}; document.querySelectorAll('[id]').forEach(e => ids[e.id] = (ids[e.id] || 0) + 1);
                  Object.keys(ids).filter(k => ids[k] > 1).forEach(k => out.push('duplicate id ' + k));
                  return out; }""")
                problems += [f'{w}px #{r}: {x}' for x in bad]
            for _ in range(3): await pg.go_back(); await pg.wait_for_timeout(300)
            await pg.go_forward(); await pg.wait_for_timeout(300)
            # quiz: several answer patterns
            for pick in (0, 1, -1):
                await pg.evaluate("location.hash = 'home'"); await pg.wait_for_timeout(300)
                await pg.evaluate("location.hash = 'quiz'"); await pg.wait_for_timeout(500)
                if await pg.query_selector('#qagain'): await pg.click('#qagain')
                for _ in range(7):
                    opts = pg.locator('#v-quiz .opt')
                    await opts.nth(pick if pick >= 0 else await opts.count() - 1).click()
                    await pg.click('#qnext'); await pg.wait_for_timeout(150)
                n = await pg.evaluate("document.querySelectorAll('.rrow').length")
                if n < 1: problems.append(f'{w}px quiz pattern {pick}: no results')
            # catalogue filters + empty search
            await pg.evaluate("location.hash = 'careers'"); await pg.wait_for_timeout(500)
            chips = pg.locator('#v-careers .chip')
            for i in range(await chips.count()): await chips.nth(i).click(); await pg.wait_for_timeout(100)
            await pg.locator('#v-careers #csearch').fill('zzzzqq'); await pg.wait_for_timeout(200)
            if await pg.evaluate("document.getElementById('catempty').hidden"): problems.append(f'{w}px: no "no results" message')
            problems += [f'{w}px: {x}' for x in log]
            await ctx.close()

        # 2. direct loads of deep links (what a shared link does)
        ctx, pg, log = await page(1280)
        for r in ('careers', 'career-dentistry', 'scholarships', 'quiz'):
            await pg.goto(base + '#' + r); await pg.wait_for_timeout(500)
            await pg.keyboard.press('Escape'); await pg.wait_for_timeout(700)
            if not await pg.evaluate(f"!document.getElementById('v-{r.split('-')[0]}').hidden"): problems.append(f'direct link #{r} did not open')
        problems += ['deep links: ' + x for x in log]; await ctx.close()

        # 3. reduced motion, no JavaScript, fonts blocked
        ctx, pg, log = await page(1280, reduced_motion='reduce')
        await pg.goto(base); await pg.wait_for_timeout(1200)
        if await pg.query_selector('#intro'): problems.append('reduced motion: intro still showing')
        problems += ['reduced motion: ' + x for x in log]; await ctx.close()
        ctx, pg, log = await page(1280, java_script_enabled=False)
        await pg.goto(base)
        if 'needs JavaScript' not in await pg.content(): problems.append('no-JavaScript message missing')
        await ctx.close()
        ctx, pg, log = await page(1280)
        await pg.route('**/fonts.g*/**', lambda r: r.abort())
        await pg.goto(base); await pg.click('#skip'); await pg.wait_for_timeout(700)
        # the blocked font requests themselves log ERR_FAILED; anything else is a real problem
        problems += ['fonts blocked: ' + x for x in log if 'fonts.g' not in x and 'ERR_FAILED' not in x]
        if not await pg.evaluate("document.querySelector('#v-home h1').offsetHeight > 0"): problems.append('fonts blocked: page not readable')
        await ctx.close()
        await b.close()

    if problems:
        print(f'FAILED: {len(problems)} problem(s)'); [print(' -', x) for x in problems]; sys.exit(1)
    print('PASSED: every page at 360/768/1280px, quiz, filters, deep links, back/forward, reduced motion, '
          'no-JavaScript and blocked fonts. Console errors = 0, failed requests = 0.')

asyncio.run(main())
