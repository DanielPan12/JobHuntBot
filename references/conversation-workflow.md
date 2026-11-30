# Conversation and Standalone Dashboard

Use the current Codex conversation, or another compatible AI coding assistant, for job-search instructions, comparisons, missing facts and choices. The standalone dashboard displays progress, classifications, outcomes, the action queue and calendar. It does not run an agent or submit applications.

## Preserve decisions and progress

- Show the official role comparison, evidence, gaps, application limits and recommended resume before a new role/resume decision. An unshown file or a list of names is not an informed comparison.
- Track authorization by target, recruiting cycle, materials and action. Reuse valid authorization when resuming unchanged work. A new browser session, interface or software version does not revoke it, and a previous application does not authorize another one.
- If the user authorizes local drafts from an incomplete comparison, complete that bounded work while preserving unresolved external requirements. A draft neither establishes eligibility nor authorizes uploading or submitting it.
- On resume, read the checkpoint and actual saved page. Use new evidence to update only affected facts, choices and fields. Do not duplicate experiences or recreate a completed application.
- A pause preserves the completed work, evidence and outstanding gaps. Wait for a request to resume before continuing the paused application.

## Fill, verify and record

Follow the application playbook: finish all reachable fields supported by facts and authorization, verify related fields together, then consolidate the remaining questions. Distinguish field, section and application-wide blockers. Save a private checkpoint using `templates/application-progress.template.json`, including unsaved and uninspected sections; never store credentials or session tokens.

Read-only research must not enter a flow that creates an application or saves candidate information. A tool denial is not permission to switch channels to bypass it. Saving a draft, clicking Submit or an agent's own summary is not confirmation evidence. Check actual application history before retrying an uncertain submission.

Preserve prior outcomes and historical attachments. Do not rewrite an old submission when updating a resume or workflow. Keep the latest facts, confirmation date and scope in the private candidate profile, and use the answer bank for reusable wording.

## Starting the dashboard

Copy the dashboard into the private workspace before filling it with personal records. In the public checkout, all starter CSVs and classification records remain empty.

- Windows: `Start-Dashboard.cmd`, or `dashboard/start-dashboard.bat`.
- macOS/Linux: `sh dashboard/start-dashboard.sh`.
- Any supported platform: `node dashboard/start.js`; add `--no-open` for an environment without a browser.
- The older `Start-JobHuntBot.cmd` name is a compatibility alias for the same dashboard.

The launcher waits for a healthy local server and reuses it only when its data-directory identifier matches this checkout. If port 8420 belongs to another service or another workspace, it reports the conflict without stopping that process. Logs are written under the private workspace's `.tmp/` directory. The foreground `node dashboard/server.js` entry remains available for debugging and stops with Ctrl+C.

The retired separate agent workbench, runner, browser profile and optimization experiments are not prerequisites. The shipped server rejects retired workbench routes. Do not launch an old runner or recover its tasks to continue normal conversation-led work.

## Workflow improvements

Reproduce a specific failure with synthetic cases, identify the smallest responsible rule or implementation, and rerun the relevant checks. Check proposed next actions as well as status labels. Preserve failed evidence and judge versions; a later successful recheck does not erase an earlier failure. Stop bounded experiments when they produce no improvement. Only validated changes within the user's authorized scope become active rules. Improving the workflow does not resume a paused application or authorize a real application or public release.
