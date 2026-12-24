---
on: daily
permissions:
  contents: read
  actions: read
  issues: read
  pull-requests: read
  copilot-requests: write
network: defaults
tools:
  github:
    toolsets: [default, actions]
safe-outputs:
  create-issue:
    max: 1
  noop:
    max: 1
    report-as-issue: false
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

## How to gather the data

- Pull requests and issues: use the pull-request and issue tools (list_pull_requests, list_issues, search_pull_requests, search_issues) for the last 24 hours.
- CI / workflow runs: you DO have the Actions tools — use actions_list to enumerate this repository's workflow runs from the last 24 hours, and actions_get (and get_job_logs when a failure needs a cause) for any run whose conclusion was failure. "Failing checks" in the report comes from that run listing, never from guessing.
- If a tool call fails or returns nothing, retry it once; if it still fails, treat that source as a coverage gap (below) and continue with the sources that did answer.

Create ONE issue titled "Daily repo status" that summarizes:
- What changed (merged PRs, closed issues)
- What is blocked or waiting (stale PRs, failing checks, unanswered questions in comments)
- Recommended next steps for the maintainer, in priority order

Keep it concise and factual. Only report activity you can see in the repository data. Do not create more than one issue, and do not comment on or modify any existing issue or pull request.

## Coverage gaps — partial data never blocks this report

A data source can return an item whose contents you cannot read, or return nothing for one category. That is a coverage gap, not a failed task:

- Still create the "Daily repo status" issue from everything you could read.
- Add a "Coverage gaps" section naming each source or item you could not read and what you therefore could not confirm (for example: "one issue returned without readable contents — its status is unconfirmed").
- Never abandon the report, and never declare the task incomplete, because one source was partial or one item was unreadable.

## Completion contract (MANDATORY)

End the run with exactly ONE terminal safe output:

- **create_issue** — the normal ending, for every run in which you could read the repository at all, including reports that carry a "Coverage gaps" section. A partial-coverage report is a completed report.
- **report_incomplete** — ONLY when you could not read the repository at all (every GitHub tool call failed). Never use it for partial data, an unreadable item, or a single unavailable data source.
- **noop** — only if the status issue was already created by this run and no further output is due.

report_missing_data and report_missing_tool are diagnostics, never terminal outputs — do not end the run on either. Never end the run in plain prose without a terminal safe-output call.
