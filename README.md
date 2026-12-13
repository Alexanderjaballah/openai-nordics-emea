# OpenAI Nordic growth proposal

Prepared by Alexander Jaballah. Revised 13 December 2026.

Published at https://alexanderjaballah.github.io/openai-nordics-emea/ through GitHub Pages. The existing URL is retained; the current operating plan is Nordic-specific. Public access does not require sign-in.

## Executive story

Seven chapters cover the Nordic opportunity, trust and delay risks, required capabilities, Alexander’s leadership, customer access, the Talent Bridge and lighthouse-led growth. Section 06 includes the 30/60/90-day commercial scorecard. The dashboard, printable brief and presentation share the chapter content.

## Model

The market scenario is $12bn full-adoption annual spend across Nordic-headquartered enterprise groups’ global operations. It is calculated from 5.625m assumed eligible global workers at $100/month ($6.75bn) plus $5.25bn assumed incremental API budgets, not an independently measured market. The opportunity slide links Eurostat and Statistics Sweden for adoption; these do not validate the model inputs. Sensitivities are $5.6625bn lower-spend and $20.025bn breakout. The full account register retains 34 names; the proposed 31-account Nordic-priority subset is $1,893,412,000, not a strict legal-headquarters classification. Market and portfolio figures overlap.

Year-one Nordic ambition: 160 qualified opportunities × 25% conversion × $2.5m recurring ARR = $100m. The illustrative capacity curve totals 177.5 productive seller-months. At three wins per productive seller-year, that implies 44.375 wins of capacity. A one-month delay reduces capacity to 39.125 wins. Conversion, timing and productivity are assumptions.

Aggregate cost assumptions yield $9,231,666.67 in first-year people costs plus $1.5m activation, or $10,731,666.67. The modeled annual people cost at steady state is $10.88m. The scenario excludes product delivery, inference and central overhead.

## Preview and verify

Run `python3 -m http.server 4173 --bind 127.0.0.1` and open http://127.0.0.1:4173. No build, database or API key is required. Run `node --test model.test.mjs` for financial scenario and account-scope checks.

Push to `main` to publish. Keep `.nojekyll`. Printing produces the short executive story. This is an independent proposal, not an official OpenAI website. Relationship and career claims are self-reported; references are available privately.

## Presentation and account access

Use **Present** in the top bar to open a 14-slide, 16:9 presentation. It requests full screen when the browser permits it; the same presentation also runs inside the window. Use the arrows, Space / Page Down, Home / End or the slide chooser. Escape or Exit returns to reading. Account slides contain at most seven rows so every prior-business account remains readable.

Required-capability rows alternate green and white in both modes. Customer scorecards list 27 prior-business accounts separately from six connection-only accounts. The consolidated scorecard retains all 34 accounts; Hafslund remains named as pending relationship confirmation. Nine proposed lighthouse priorities share the same icon in the main scorecards and presentation.

`account-access.js` stores only user-supplied aggregate access counts. Null means unknown; zero means an explicitly supplied zero; `{min,max}` preserves a stated range. Summary tiles consolidate access across all 34 named accounts. A person may be both a champion and an economic buyer; totals across roles are not unique people. No individual contact information is published. TAM is modeled annual full-adoption spend; workflow opportunities and deal values require qualification.

Access update, 11 November 2026: nine account-specific entries are preserved (including LEGO); the user supplied 1–2 champions and one economic buyer for each of the remaining 25 accounts. These are self-reported counts and ranges, not independently verified relationships.


Update, 11 November 2026: customer logos are served locally and their origins are recorded in `logos/sources.json`. Relationship counts now appear only in the consolidated 34-account scorecard; account tables, details and exports focus on TAM and opportunity. Earlier nine account-specific counts remain unchanged. Remaining accounts use the user-directed rule of two champions for large accounts, one for smaller accounts, and one EB. The explicit sizing convention is 10,000+ people in the existing account planning data. The BCG statistic is explained as four in 100 companies reporting at least five times their AI investment, not a claim that other companies receive no value.
