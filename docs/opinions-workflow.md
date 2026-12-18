# Manual Opinie refresh

Invoke `/refresh-opinions` from the repository root. There are two separate operations: inspect opinions available from each provider, then generate the TypeScript array from entries approved for website publication. Neither step connects to Astro's build or deploys anything.

## Fetch

Follow [Get credentials for Opinie](opinions-api-credentials.md) to obtain the IDs and tokens, then set them in the gitignored `.env` or the local environment.

```sh
npm run opinions:fetch -- google
npm run opinions:fetch -- facebook
```

Each command attempts to read every page for that source and prints counts, including how many opinions have text. Append `--show-json` to inspect names, text, and ratings in your own terminal. The fetch command never writes files. There is no paid provider or webhook fallback. See [source research](opinions-api-research.md) for the API limitations and why retrieving data does not automatically authorize storing or publishing it.

## Validate and generate

Prepare a JSON array containing the full list you are authorized to publish, not just new additions. The following is a synthetic example of the input format:

```json
[
  { "name": "Example A", "text": "Example review", "source": "google", "score": 5 },
  { "name": null, "text": "Example recommendation", "source": "facebook", "score": "recommended" }
]
```

Use `null` for an unavailable name, comment, or score. An opinion needs text or a score to appear in the generated list. Scores are integers from 1 to 5 for Google; Facebook supports those legacy ratings as well as `"recommended"` and `"not-recommended"`. Only the four fields shown are accepted.

```sh
npm run opinions:generate -- "/path/to/approved-opinions.json" --check
npm run opinions:generate -- "/path/to/approved-opinions.json"
```

The second command replaces `src/config/opinions.ts` only after the whole input validates. A missing, invalid, or empty input leaves the current file unchanged. The future page can import `opinions` from that module and render the text as plain text. The homepage testimonials and existing pages stay unchanged.
