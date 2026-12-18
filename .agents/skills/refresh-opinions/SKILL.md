---
name: refresh-opinions
description: Check Google and Facebook opinions and regenerate the Opinie data file from approved entries.
disable-model-invocation: true
triggers: [user]
---

# Refresh opinions

Run from the repository root. This is a manual content refresh, not a build, deployment, or change to `homeTestimonials.ts`.

1. **Fetch.** Run `npm run opinions:fetch -- google` and `npm run opinions:fetch -- facebook` independently. Report the counts, including reviews with text, and distinguish missing credentials, API errors, and a Facebook result without recommendation text. For setup or troubleshooting, read `docs/opinions-workflow.md`. Use count-only output in the agent session; the user can inspect review text in their own terminal.
2. **Confirm the input.** Use the path the user supplies to a JSON array explicitly cleared for website publication. It must contain the entire desired list, including any existing opinions that should remain. Fetched responses are for inspection and are never used as approved input automatically. If no approved input is available, report the fetch results and stop without modifying `src/config/opinions.ts`.
3. **Validate.** Run `npm run opinions:generate -- "<approved-file>" --check`. Fix no values by guessing; report the entry and field that need correction. If a provider fetch failed or returned unexpectedly incomplete data, keep its existing published entries unless the user explicitly approves their removal.
4. **Generate.** Check for uncommitted edits to `src/config/opinions.ts` and preserve any changes not superseded by the approved input. Run `npm run opinions:generate -- "<approved-file>"`, then inspect `git status --short` and the generated change. Report counts and any unresolved provider issue without quoting review text. Do not commit, deploy, or change navigation as part of this skill.
