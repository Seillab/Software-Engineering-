# NTPU Software Engineering — End-of-Course Impact Survey

**Systems Engineering and Innovation Lab (SEIL) · Department of Electrical Engineering · National Taipei University**

## Fall 2026 student feedback

[Open the live student survey](https://ntpu-se-course-impact-2026.staywithme216.chatgpt.site)

All students are expected to complete one end-of-course feedback form after their final assessment. Individual items may be skipped; answers will not affect grades. Use the class code distributed by the instructor.

## Instrument 2026.2

The bilingual instrument covers perceived learning gains in six practical software engineering competencies (before/now confidence); twenty teaching, engagement, assessment, innovation, EMI and overall items; helpful activities; up to three future improvement priorities; and three optional open questions. The [evidence and analysis plan](docs/EVIDENCE_MAPPING.md) maps domains to publicly posted NTPU teaching and promotion criteria. This independent survey complements official university evaluations and other evidence; it is not an official survey or validated research instrument.

## Privacy

No names, student IDs or email addresses are requested. Responses and class code are not stored on GitHub. The public form submits to a private D1 database using a shared class code; the code cannot verify unique submissions. Aggregate, de-identified summaries may support internal teaching portfolios, academic promotion and teaching-award applications. No individual responses are publicly displayed. Hosting may retain connection logs. Obtain any necessary institutional approval and separate consent for research or publication; create a retention policy and do not expose raw responses, identifiable remarks or small subgroup results.

## Independent deployment

This project is separate from the Smart Campus AI service desk. The existing form is already hosted. GitHub source updates do not automatically deploy to that service. For a fresh instance use Node.js 22.13+, install dependencies from the lockfile (`npm ci`), run TypeScript checks (`npx tsc --noEmit`), then build (`npm run build`). Configure a new compatible hosting identity, D1 binding (DB), and CLASS_CODE runtime secret (at least 12 characters), and apply migrations under drizzle/. Never commit secrets or response data. Test the student and storage paths separately before a new deployment.

## Data and analysis

Table feedback stores random submission IDs, submission dates in Taiwan time, JSON before/now/teaching ratings, helpful activities, written comments, improvement priorities and instrument version. No public read endpoint. Authorized Site owners can access responses through private database tools. See the [evidence plan](docs/EVIDENCE_MAPPING.md). Report denominators, missing/N/A values, paired confidence differences and balanced qualitative themes. Do not claim causal or measured achievement on self-report alone.

For a private JSON export of complete feedback rows, the offline aggregate-only report helper is `python analysis/summarize_feedback.py private-export.json --output private-report.md`. It excludes legacy instrument versions by default, excludes missing ratings from means, never prints raw comments and does not treat submission counts as unique students. The public repository must not contain the input or output with actual data.
