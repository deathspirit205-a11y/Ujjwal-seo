# ujjwal-seo.com — project notes for Claude

Static Astro 7 site (French), deployed on Netlify. Build with `npm run build`.

## The team (agents in `.claude/agents/`)

| Name | Agent | Job |
|---|---|---|
| Claire | `claire-auditor` | Audits the site (read-only), assigns each finding an owner |
| Léa | `lea-writer` | Writes French blog articles |
| Marc | `marc-reviewer` | Fact-checks and reviews content (read-only) |
| Yann | `yann-local-seo` | Local SEO, zones-intervention pages, NAP |
| Hugo | `hugo-schema-geo` | Structured data, `llms.txt`, AI-search visibility |
| Théo | `theo-developer` | Code changes, performance, redirects, headers |
| Emma | `emma-bilingual` | English version: localizes FR pages/articles, FR↔EN page map, hreflang checks |

Agents cannot call each other directly. The main session coordinates: it runs one agent, reads its report, and passes the relevant part to the next.

**Work logs:** every agent keeps its own log in `docs/agent-logs/<name>.md` (format in `docs/agent-logs/README.md`), reads it before starting and adds an entry at the end of each task. When the main session gives an agent a direction, it quotes the owner's words in the prompt so the log records them.

**Questions for the owner:** when an agent's report has "Questions for Ujjwal", the owner has asked to be contacted: if the owner isn't answering in chat, e-mail the questions with the Gmail connector (to the owner's own address, subject starting "[ujjwal-seo] Question from <agent>"). WhatsApp isn't connected, so it isn't possible.

**English version:** decisions and schedule are in `docs/english-rollout.md`. One step per week, each verified before the next.

## Workflows

**Audit → fix ("Claire audits and the team fixes")**
1. Run Claire. Her report ends with a Hand-off section grouping findings by owner.
2. Show the user the findings and ask which to fix. Anything owned by "Owner (Ujjwal)" is a business decision: ask, never guess.
3. Send each teammate only their findings, with the evidence and files from Claire's report. Teammates whose files don't overlap can run in parallel; Théo and Hugo both touch layouts, so run them one after the other.
4. Run Claire again on the fixed items to confirm, then report what is fixed and what is still open.

**New article**
Léa writes (as `draft: true`) → Marc reviews → Léa applies Marc's fixes → user approves before `draft` is set to false.

**English version of a page or article**
Emma localizes the French page (as `draft: true` for articles) → Théo builds anything structural she hands off (routing, switcher, sitemap) → Hugo adds `inLanguage` to schema → Marc checks the English says the same as the French → user approves. French URLs never change.

## Required guidelines (always follow, no exceptions)
Every blog article and every change to the site must follow these Google guides. If a request conflicts with them, say so and don't do it until the owner decides.

| Guide | Applies to |
|---|---|
| [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | Search fundamentals and page structure |
| [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Content quality, originality and credibility |
| [Search Essentials](https://developers.google.com/search/docs/essentials) | Technical and indexing requirements, spam policies |
| [LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business) | Business information in schema (required: `name`, `address`) |
| [GA4 recommended events](https://support.google.com/analytics/answer/9267735) | Measuring enquiries and lead generation |
| [GA4 lead measurement](https://support.google.com/analytics/answer/12946393) | Tracking form submissions as meaningful events |
| [Multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) and [localized versions (hreflang)](https://developers.google.com/search/docs/specialty/international/localized-versions) | The English version: URL structure, hreflang, no language auto-redirects |

- Writers and reviewers (Léa, Marc) check articles against the Helpful Content guide and the SEO Starter Guide.
- Anyone changing schema (Hugo) checks it against the LocalBusiness guide: every `LocalBusiness`/`ProfessionalService` block needs `name` and `address`.
- Code, indexing and tracking changes (Théo) follow Search Essentials and the GA4 guides.
- Emma checks every English page against the multilingual guides; Théo follows them for i18n routing.
- Claire's audits flag anything that breaks these guides.

## Rules for everyone
- All copy (pages, articles, both languages) follows `docs/owner-voice.md`: Ujjwal's own voice, human, no machine-sounding phrases, no AI tool names.
- No invented facts, numbers, Wikidata IDs or client results.
- Don't change visible business facts (address, positioning, prices) without the owner's confirmation.
- Don't commit or push unless the user asks.
