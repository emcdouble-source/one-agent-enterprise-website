---
on:
  workflow_run:
    workflows: ["secret-scan"]
    types: [completed]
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
    toolsets: [default]
safe-outputs:
  create-issue:
    max: 1
max-ai-credits: 150
---

# CI Failure Investigator

This workflow runs after another workflow finishes. If the triggering run concluded with success, do nothing and exit quietly.

If it failed:
1. Read the failed run's jobs and step logs and identify the first failing step.
2. Identify the error message and the file(s) and line(s) it points to.
3. Check whether the same failure already has an open issue (search issues for the failing workflow name and error). If one exists, do nothing further.
4. Otherwise create ONE issue titled "CI failure: <workflow name> — <short error summary>" containing: the run link, the failing job and step, the exact error, the likely root cause, and a concrete suggested fix.

Do not push code, do not open pull requests, and do not re-run any workflow. Investigation and reporting only.
