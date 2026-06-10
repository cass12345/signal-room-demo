# Signal Room Operating Model

This demo uses a file-based database so the workflow can run through Codex and GitHub Pages without a live backend.

## Daily Workflow

1. Codex automation collects source items from the approved source list.
2. New items are appended to `database/intelligence_items.csv` with `publish_status=review`.
3. Run `npm run review:html` to create `review/review-queue.html` for local manual screening.
4. Tell Codex which item IDs to reject or keep.
5. Codex updates `database/intelligence_items.csv` and `database/rejected_items.csv`.
6. Run `npm run sync:data` to update `src/data.js`.
7. Commit and push to GitHub. GitHub Pages publishes the updated website.

## Why This Works for the Demo Stage

- CSV is easy to inspect and edit.
- Git history becomes the audit trail.
- GitHub Pages can host the published site.
- The public site only displays rows marked `published`.

## When to Upgrade

Move to a real database such as Supabase, PostgreSQL, Airtable, or an internal data platform when:

- multiple people need simultaneous review;
- source volume becomes large;
- permissions matter;
- you need live updates without Git commits;
- review history and comments need to be queryable.
