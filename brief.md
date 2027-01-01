# Product Brief: AI Product Discovery Tool

Practice project, based on YC's Spring 2026 request "Cursor for Product Managers" (https://www.ycombinator.com/rfs).

A tool that turns customer interviews and usage data into a ranked, evidence-backed answer to "what should we build next?", then into a spec a coding agent can build from.

## User

A product manager at a B2B SaaS scale-up (50–500 people), owning one squad or product area.

- Works with a designer and 3–8 engineers, increasingly using coding agents.
- Has plenty of input: interview notes, support tickets, sales call notes, product analytics.
- Has little time: discovery competes with delivery, so synthesis is often skipped or done from memory.
- Has to justify roadmap choices to leadership and to the team, with evidence.

## Problem

Deciding what to build is slow, hard to justify, and loses its evidence on the way to engineering.

- **Evidence is scattered.** Interviews sit in docs, usage in analytics, requests in tickets. Patterns only exist in the PM's head.
- **Prioritisation is hard to defend.** Leadership asks "why this?" and the answer is a slide of opinions, not a chain of evidence.
- **Context is lost at handoff.** The PRD summarises; engineers and coding agents get the "what" without the "why", and the link back to customers breaks.
- **DIY AI doesn't fix it.** Connecting tools to a chat via MCP gives a one-off answer that changes each time, keeps no structured record, and can't show which quotes and numbers back each claim.

## Core job

> When I have a pile of customer feedback and usage data, help me decide what to build next and hand it to engineering with the evidence attached, so I can make and defend the call in hours, not weeks.

Success for v1: a PM goes from raw inputs to a spec they'd share with their team in one session, and can trace every requirement back to its source.

## Must-have features

Three steps in one flow, joined by one rule: every claim links to its evidence.

| # | Feature | What the PM does | What they get |
| --- | --- | --- | --- |
| 1 | **Evidence synthesis** | Uploads interview notes and a usage-data export | Themes, each with the quotes, customer count and metrics behind it; can merge, rename or reject themes |
| 2 | **Ranked opportunities** | Asks "what should we build next?" | A ranked list of opportunities, each with reasoning, the evidence it rests on, and a confidence level |
| 3 | **Spec + agent-ready tasks** | Picks an opportunity | A feature outline, proposed UI and workflow changes, and tasks a coding agent can pick up — each requirement linked to its evidence |

The evidence trail is the differentiator, not an extra: a PM can click any line of the spec and see the quotes and numbers that justify it.

## Non-goals (v1)

- **No live integrations.** No MCP or API connections to Notion, Jira or analytics tools; inputs are uploaded files.
- **No real AI.** Synthesis, rankings and specs are pre-written mock outputs for one sample dataset.
- **No accounts or collaboration.** Single user, no login, no sharing. Multiplayer is a possible v2.
- **No decision log or post-launch tracking.** Closing the loop is v2.
- **No roadmap, sprint or ticket management.** The tool ends at the spec; it does not replace Jira or Linear.
- **No mobile layout.** Desktop web only; responsive down to tablet at most.
- **No data persistence beyond the browser.** Work is kept in local storage and may be lost.

## Open questions

- [ ] Which sample product and dataset do we mock? (e.g. a fictional B2B invoicing tool with ~10 interviews and a usage CSV)
- [ ] How is confidence shown on an opportunity: a label, a score, or evidence count?
- [ ] What format are the agent-ready tasks in: a checklist in the app, or an exportable markdown file?
