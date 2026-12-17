---
on:
  workflow_run:
    workflows: ["secret-scan"]
    types: [completed]
    conclusion: failure
    branches: [main]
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
    max-ai-credits: 150
max-ai-credits: 150
max-daily-ai-credits: 1000
engine:
  id: copilot
  model: gpt-6-luna
model-routing: false
---

# CI Failure Investigator

This workflow runs after another workflow finishes. If the triggering run concluded with success, do not create an issue — finish by calling the `noop` safe-output tool as required by the Completion contract below.

If it failed:
1. Read the failed run's jobs and step logs and identify the first failing step.
2. Identify the error message and the file(s) and line(s) it points to.
3. Check whether the same failure already has an open issue (search issues for the failing workflow name and error). If one exists, do not create another issue — finish by calling the `noop` safe-output tool, naming the existing issue in the message (see the Completion contract below).
4. Otherwise create ONE issue titled "CI failure: <workflow name> — <short error summary>" containing: the run link, the failing job and step, the exact error, the likely root cause, and a concrete suggested fix. The `create_issue` call is your final action — do not call `noop` after it.

Do not push code, do not open pull requests, and do not re-run any workflow. Investigation and reporting only.

## Completion contract (MANDATORY — every run)

Every run MUST end with exactly one terminal safe-output call. Ending with a plain text response does NOT complete the run: the run is recorded as FAILED (failure classification `missing_terminal_safe_output`) and a failure issue is filed against this workflow. Exactly one of these is your final action:

- New failure investigated and reported → the `create_issue` call in step 4.
- No action needed (the triggering run succeeded, or an issue for this failure already exists) → you MUST call the `noop` tool with a message explaining why: {"noop": {"message": "No action needed: <brief explanation>"}}
- You could not complete the investigation (run logs or data unavailable, a needed tool missing) → call `report_incomplete` with a message explaining the blocker.

`report_missing_data` and `report_missing_tool` are diagnostics only — they never complete a run. If you call one, you must still finish with one of the terminal calls above.
