# Issue Tracker: Local Markdown

Issues and specs live as Markdown files under `.scratch/`.

## Conventions

- Use one directory per feature: `.scratch/<feature-slug>/`.
- Write the spec to `.scratch/<feature-slug>/spec.md`.
- Write each implementation ticket to its own `.scratch/<feature-slug>/issues/<NN>-<slug>.md` file. Number tickets from `01`.
- Record triage state near the top as `Status:` using [the configured labels](triage-labels.md). Record the category separately as `Category: bug` or `Category: enhancement`.
- Append comments and conversation history under `## Comments`.

## Publish or fetch

When a skill says "publish to the issue tracker", write the spec or ticket at its path above, creating the directory if needed. When a skill says "fetch the relevant ticket", read the referenced file. If a ticket number matches more than one feature, ask which feature.

## Wayfinding operations

- **Map**: `.scratch/<effort>/map.md` holds Notes, Decisions-so-far, and Fog.
- **Child ticket**: use one numbered file per ticket in `.scratch/<effort>/issues/`. Put the question in the body and set `Type:` to `research`, `prototype`, `grilling`, or `task`.
- **Blocking**: record dependencies as `Blocked by: NN, NN`. A ticket is unblocked when all listed tickets are `resolved`.
- **Frontier**: pick the lowest-numbered open, unblocked, unclaimed ticket.
- **Claim**: set `Status: claimed` before starting work.
- **Resolve**: append the answer under `## Answer`, set `Status: resolved`, and add a short decision and link to the map's Decisions-so-far.
