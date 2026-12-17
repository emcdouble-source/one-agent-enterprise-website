---
on: daily
permissions:
  contents: read
  issues: read
  pull-requests: read
  copilot-requests: write
network: defaults
tools:
  github:
    toolsets: [default]
safe-outputs:
  create-issue:
    max: 1
  threat-detection:
    max-ai-credits: 100
max-ai-credits: 100
max-daily-ai-credits: 1000
engine:
  id: copilot
  model: gpt-6-luna
model-routing: false
---

# Daily Repo Status Report

Review the last 24 hours of activity in this repository: merged and open pull requests, opened and closed issues, new comments, and any failing CI runs.

Create ONE issue titled "Daily repo status" that summarizes:
- What changed (merged PRs, closed issues)
- What is blocked or waiting (stale PRs, failing checks, unanswered questions in comments)
- Recommended next steps for the maintainer, in priority order

Keep it concise and factual. Only report activity you can see in the repository data. Do not create more than one issue, and do not comment on or modify any existing issue or pull request.
