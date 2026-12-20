# Contributing to FreshTrack

## Run the app and tests

From the repository root, start a local server with `python3 -m http.server 8000` and open `http://localhost:8000`. Run `node --test model.test.mjs` to check deduplication, filtering, counts, and CSV export.

## Report a bug

Open a GitHub issue with your browser and version, steps to reproduce, what you expected, and what happened. Use fictional application records in examples and screenshots. Employer confirmations, notes, and exported CSVs can contain personal information.

## Propose a change

Open an issue for substantial changes so the maintainer can discuss the scope. In a pull request, describe the behavior that changed and how you verified it. If your change affects stored records, check that existing records still load. If your change affects export, check quoting and spreadsheet formula protection.
