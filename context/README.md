# Context index

This tree is the product memory. Read it before planning or coding. Write back before you end a session that learned something.

| Path | What it is |
|---|---|
| `product/vision.md` | Sokong, the product. Start here. |
| `product/sokong-and-mara.pdf` | The introduction. Not a PRD. |
| `product/concepts.md` | Mara, Sokong, the roles, and the worked story. |
| `product/style-guide.md` | Paper, ink, type, and the rules a later screen follows. |
| `product/master-feature-list.md` | Catalog. No row is an approved spec. |
| `product/open-questions.md` | Human answers from 2026-10-28. Agents do not reopen them. |
| `workflow/operating-model.md` | What is feasible, what is missing, and how a feature moves. |
| `workflow/flows.md` | Diagrams of sessions, status, the feature branch, and review passes. |
| `workflow/prompts.md` | The prompt for each fresh agent session. |
| `workflow/definition-of-done.md` | The standing bar for every change. |
| `requirements/features/` | One folder per feature. Status lives in that folder's README. |
| `decisions/` | ADRs. Append-only. Directory pointer: `/.adr-dir`. |
| `knowledge/how-to/` | Procedures worth repeating. |
| `knowledge/postmortems/` | What broke, why, and what changed. |

The enrolment spec (F01–F05) is approved again in `requirements/features/enrolment/spec.md`. Status is in that feature's README. The verification visit (F06 and F07) is done in `requirements/features/verification-visit/`. It is on `main`. UX improvements (F39) is implementing in `requirements/features/ux-improvements/`. Usamah set the plan to `plan-approved` on 2026-12-07. The task loop is on `feature/ux-improvements`. The catalog is `product/master-feature-list.md`. The Rails API has locality claim, enrolment records, `POST /enrolments`, `GET /localities/suggestion`, one invitation queued when an email is submitted, and `POST /accounts`, which creates an unconfirmed submitter and returns no token. `GET /up` still returns success.

Agents follow `.cursor/skills/repo-workflow/SKILL.md`.
