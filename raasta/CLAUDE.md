# CLAUDE.md: Raasta

## Project
Raasta (راستہ): a free, mobile-first site that helps students finishing FSc, ICS,
ICom or A Levels in Pakistan find realistic, well-paid careers beyond doctor and
engineer, match themselves to them, and find affordable ways to get there.
Full brief: BRIEF.md. NUST Business School "Build anything with Claude Code" capstone.

## Rules: facts
- Never invent a salary, fee, deadline or scholarship. Every number lives in
  data/*.json with a source URL and a checked_on date.
- Fees and admissions only from official university / HEC pages. Salaries as
  ranges labelled "estimate", from named sources.
- Unknown = show "Not yet verified" (the .unverified style). Never blank, never 0.
- Don't rank universities or call one career "better". Show trade-offs.
- Encouraging tone; never dismissive of medicine or engineering.

## Site structure
- Tabs run along the top of the notebook (sticky). Logo is large (~340px) at the top of Home.
- Large empty areas get a spot doodle (data-spot: kite, chai, books, cap, cricket) in a .withspot row;
  spots hide below 900px wide.
- Tabs: Home (#home), Careers (#careers, 27-card catalogue), Courses (#courses, free/low-cost programmes),
  Scholarships (#scholarships), Quiz (#quiz). No job-market page: the user found unemployment stats discouraging.
  Keep the tone hopeful; only positive, sourced signals on career cards.
  data/market.js holds courses and 10 extra careers. data/growth.js gives EVERY career one positive, sourced
  'growing field' infographic (bar series or big stat) shown on its page; its `short` line shows on the catalogue card. Career pages: #career-<slug>. Style guide: #style-guide (footer link).
- data/careers.js = sources + fully researched careers (only physiotherapy so far).
  data/catalogue.js = catalogue cards (descriptions only, no numbers), scholarships, quiz questions + tags.
  js/pages.js renders catalogue, career pages, scholarships, quiz. js/book.js decorates (RaastaDecorate) and routes.
- A catalogue career without a researched entry shows a 'guide coming soon' page. Never add numbers to catalogue blurbs.

## Rules: look (approved style guide: index.html, css/notebook.css)
- Audience: Pakistani students, gender-neutral. Avoid pink-heavy or hearts-everywhere
  styling; no pig imagery (use a clay gullak for savings). Local touches welcome: chai,
  kites (patang), cricket, Urdu.
- Look: bullet journal. Spiral notebook, off-white ruled paper with a faint background
  doodle layer (--doodles tile: kite, cricket ball, chai, pencil, grad cap, bulb, book,
  plane, stars) so no large area is empty. Black fine-liner ink.
- Page colours: sage, dusty blue, kraft; mustard highlighter; red only for warnings.
- Pieces: torn sage/blue/kraft notes, tape, binder clip, polaroids, black label strips,
  sage banners, dashed "playlist" cards with a star to save.
- Logo: signpost with two arrows (sage, mustard) + dotted winding road under the
  'Raasta' wordmark ending in a star. No character (user rejected adding a person).
  Defined as LOGO in js/book.js; use data-logo.
- Opening animation: the black journal on the desk (logo in cream directly on the cover)
  opens slowly every time the site loads (no quick version): cover from 2.2s, first page
  from 5.6s, done by ~9.3s; Skip button. The original book flip. User rejected a fork-in-the-road story intro; keep the book.
- Mascot 'Copy': an ORIGINAL little spiral-notebook buddy with dot eyes, stick arms and a
  handwritten caption (hi!, wait…, yay!, hmm?, psst!) placed in empty spots
  (data-buddy). Always in the page flow, beside the text they 'say' (.says row) or in a
  clear grid gap; never floating over or between content. Each has its own accessory and,
  when tapped, jumps with happy eyes + stars and shows its own prop/costume and replies:
  hi (header) = scarf + 'need help?' → holds a map and opens a help bubble ('What are you
  looking for?') with links to Careers, Quiz, Universities, Scholarships (unbuilt = 'coming soon'); wait = glasses → magnifying glass ('read the fine
  print!'); yay = star badge → graduation cap ('mubarak ho!'); hmm on a career page = dresses as
  that profession (physio: stethoscope, headband); psst on quiz = pencil → clipboard.
  Replies show in a speech bubble above the head; the caption under the buddy never changes. Do not copy existing characters (e.g. Flork).
- Logo star spins slowly; the letters of 'Raasta' write in one by one, then fade, on a loop.
- Pen cursor: click draws a tick; moving the mouse leaves a fading trail of chemical
  formulas (CH₄, O₂, H₂O…), mouse only, off with reduce motion.
- Section headings (h2): handwritten title on a tilted, notched paper ribbon (sage, blue,
  kraft, mustard in turn) with burst marks either side; the whole label tilts
  side to side like a seesaw (±5°, 4.5s). Style only h2>span (letters are inner spans).
- Fonts: Dancing Script (titles), Patrick Hand (headings), Courier Prime (notes),
  Nunito (body), Gulzar (Urdu).
- Illustrations: cute pastel icons (mint, lavender, sky, butter yellow, terracotta) with
  sketchy dark outlines (#sk filter), small stars and sparkles; slow loops. In js/book.js ART.
  No brand logos. (User rejected a watercolour/fine-art version and Parisienne/Kalam/Quicksand.)
- Build every page from the style-guide parts; don't invent new visual pieces
  without asking.
- Headings in the handwritten font; body text stays in Nunito for readability.
- Highlighter only behind the lower part of text; check contrast in light and dark.
- Every animation has a reduced-motion fallback. Page flip under 0.7s.
- Doodles are inline SVG, original. No GIFs over 100 KB, no copyrighted characters.

## Rules: product
- Works at 360px wide, usable on 3G within ~3s. Plain HTML/CSS/JS.
- No sign-up, no tracking; quiz answers stay in the browser.
- sessionStorage / localStorage always wrapped in try/catch.

## How to check
- Open index.html at 1200px and 360px, light and dark, and with reduce motion on.
- No horizontal scroll at 360px. No console errors.
- Run scripts/check_stale.py once data exists: flags data older than 6 months.

## Workflow
- Plan mode before changing the quiz scoring, the data format or the look.
- Commit after each working change.
- Log every agent mistake in MISTAKES.md and add a rule here if it could recur.

## Mistakes not to repeat
- Book cover label showed mirrored when the cover opened: give anything printed
  on a turning page backface-visibility:hidden.
- Page titles on Careers, Courses and Scholarships use penTitle() in js/pages.js: letters write in one by one (like the logo),
  the highlighter swipes under (no pen nib: the user asked to remove it), and a page doodle (briefcase / open book / grad cap) draws itself. 7s loop.
- Every scholarship links to its official page (RAASTA.apply in data/catalogue.js, keyed by scholarship name).
  Cards show an "Official page ↗" button with a short how-to-apply line; the "being checked next" list links each name.
- Every career except physiotherapy has a researched guide in data/guides.js (pay, where to study with the fee AS PUBLISHED,
  entry tests). The "Expected Fall 2027" column is Raasta's estimate: published fee x 1.05-1.10 per year to 2027
  (RAASTA.FEE_RISE, with the sources that justify the range). Never present it as a real fee.
