---
on:
  workflow_dispatch:
  schedule: weekly on monday
permissions:
  contents: read
  issues: read
  copilot-requests: write
network:
  allowed:
    - defaults
    - playwright
    - oneagententerprise.com
tools:
  playwright:
safe-outputs:
  create-issue:
    max: 1
  threat-detection:
    max-ai-credits: 200
max-ai-credits: 200
max-daily-ai-credits: 1000
engine:
  id: copilot
  model: gpt-6-luna
model-routing: false
---

# Site QA — oneagententerprise.com (Playwright, built-in CLI tool)

Use the Playwright CLI from bash (`playwright-cli`) to inspect the LIVE public site https://oneagententerprise.com — public pages only, no logins, no form submissions.

Visit these pages: /, /privacy, /terms, /refund (skip any that 404 and note it).

For each page:
1. `playwright-cli open <url>`, then `playwright-cli snapshot`.
2. Check: page loads without errors; title and main heading are sensible; navigation links resolve (follow internal links one level); images render (not broken placeholders).
3. Take one screenshot per page: `playwright-cli screenshot --filename /tmp/gh-aw/agent/qa-<page>.png` and note any obvious layout breakage visible in the snapshot text (overlapping elements, missing sections).

Then create ONE issue titled "Weekly site QA — oneagententerprise.com" with a per-page PASS/FAIL line and, for every failure, the URL, what broke, and the evidence. If everything passes, say so in one short issue. Never submit the contact form and never click purchase/checkout buttons.
