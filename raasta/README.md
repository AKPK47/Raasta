# Raasta (راستہ)
Career guide for Pakistani FSc and A Level students: realistic, well-paid careers beyond doctor and engineer,
where to study them and what it costs, a matching quiz, scholarships and low-cost courses.

- Static site: open `index.html`, no build step.
- Every number on the site has a source in `data/*.js`.
- **Automated task:** `.github/workflows/check-sources.yml` runs every Monday, visits every cited source
  (`scripts/check-sources.mjs`) and opens a GitHub issue listing any that are broken.
- **Site test:** `.github/workflows/site-test.yml` runs `scripts/site-test.py` on every upload. It opens every page
  at phone, tablet and laptop widths, runs the quiz, filters and links, and fails on any error.
