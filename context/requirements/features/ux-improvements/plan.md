# Implementation Plan: UX improvements

## Overview

The enrolment wizard and the verification visit keep every stored fact and every HTTP route. The screens change to the structure in [spec.md](spec.md), and the pictures in [design.md](design.md) are the reference. A later screen can follow `context/product/style-guide.md`. Checkboxes live in [tasks.md](tasks.md). This file is the index and the decisions. There are 10 tasks.

This plan sits on [pull request #74](https://github.com/usamah82/sokong/pull/74). Implementation starts from `main` after that pull request and this plan are merged. The feature branch is `feature/ux-improvements`. Run creates it from `main`. No new gem, no npm dependency, no route, no column, and no mail change. `GET /up` stays as it is.

Each task leaves `bin/ci` green. The enrolment phone flow is complete at the checkpoint after Task 6. The worker case structure is complete at the checkpoint after Task 9. The case list is the last task. The walkthrough in the Run prompt is not a task. It is recorded when no task remains.

## Architecture Decisions

- **No new contract.** `POST /enrolments`, the visit routes, the mark routes, and the mail stay as the approved enrolment and verification-visit specs wrote them. A task that adds a route, a column, or a gem is out of this plan.
- **Copy stays in `en.json`.** New visible strings, including Who, Family, People, Notes, Current, Not yet, Done, and Edit, are read with `t()`. Sign up and Sign in reuse the strings already in that file.
- **The step list does not navigate.** It is an ordered list of the four names above the stage heading. The open step is marked Current. A step not yet reached is marked Not yet. A step already left has its name and neither mark. Back and Next still move one stage. The headings stay "Who is enrolling", "The family", "Other people in the family", and "Notes for the community worker".
- **A named person is one row.** The row text is built in one function: name, then age when it is not blank, then `in education` when that box is checked, joined with ", ". Sarah at 15 in education is "Sarah, 15, in education". Edit opens the fields. Done closes them only when the name is not blank. Remove deletes that person. Going Back keeps a named person closed.
- **Notes reads the earlier answers.** The wizard passes the place, the head's name, the count of other people who have a name, and the help selected on that stage. The four lines sit above the fields and update as those values change. The help line is the selected labels in checkbox order, then the other-help text when it is not blank. With nothing selected and that text blank, the line is "No help was named."
- **The visit sentence stays `formatVisit`.** A saved time is shown with the existing long English sentence in the viewer's zone. `2026-11-24T01:00:00Z` is "24 November 2026 at 09:00" in `Asia/Kuala_Lumpur`. The control that changes the time may stay. Visit time, Bringing a basket, and Assigned workers are rendered in Pre-visit only.
- **House Yes and No replace those four selects.** The questions are behind on payments, water, electricity, and safe. Two buttons sit on one row. The chosen button uses the primary style. The other uses the secondary style. Neither is primary until one is chosen. The stored values stay `yes`, `no`, and empty. No on safe still opens "What feels unsafe?" Rent still opens the behind question. Other Yes and No controls on the visit stay as they are.
- **Who is here is rows, not tabs.** Each person is a row with that person's name. One row is open and shows the fields the verification-visit spec already lists. Opening a row closes the other. Switching person does not save the stage. Saving still happens when Back, Next, or the stage list leaves the stage. An enrolment person has no Remove. A person the visit added has Remove on that row.
- **One status function serves both lists.** `caseStatus` and the short time live in `web/utils/visitTime.ts`. The short time uses a fixed English month list, the viewer's zone, and 24-hour hour and minute. `2026-11-24T01:00:00Z` in `Asia/Kuala_Lumpur` is "24 Nov 09:00". The separator is ` · `. Submitter progress sentences and the case detail sentences stay as they are. The list row does not show a second line.
- **The style guide is the product file.** `context/product/style-guide.md` records the tokens and the rules in the spec. `web/assets/sokong.css` already defines the colors. This plan changes the phone padding to 16px on every side and adds no shadow, gradient, hero, or card grid.

## Task List

### Phase 1: Guide and the wizard chrome

- [x] Task 1: Write the style guide
- [x] Task 2: Name the four steps
- [x] Task 3: Show the phone example

### Checkpoint: After Tasks 1–3

- [x] `bin/ci` exits 0
- [x] The guide matches the stylesheet tokens
- [x] The wizard shows Who, Family, People, and Notes, and an empty phone shows the example

### Phase 2: Enrolment screens

- [x] Task 4: Close a named person
- [x] Task 5: Summarize the notes
- [x] Task 6: Add Sign up and Sign in

### Checkpoint: After Tasks 4–6

- [x] `bin/ci` exits 0
- [x] A named person is one row, Notes shows the four lines, and both buttons go to the right pages

### Phase 3: The visit

- [x] Task 7: Show the visit sentence once
- [x] Task 8: Put Yes and No on one row
- [x] Task 9: List Who is here as rows

### Checkpoint: After Tasks 7–9

- [x] `bin/ci` exits 0
- [x] A saved visit shows the long sentence, house questions use the two buttons, and one person row is open

### Phase 4: The case list

- [x] Task 10: Give each case one status line

### Checkpoint: After Task 10

- [x] `bin/ci` exits 0
- [x] Qualified, disqualified, visit only, and no visit each have one line
- [x] Submitter progress still uses its existing sentences
- [x] No task remains. Usamah accepted the feature on 2026-12-07 and asked for the feature branch to merge to `main`

## Risks

| Risk | What we would notice | What we do |
|---|---|---|
| The person rows drop a field or save the stage when the worker only switches person | A Who is here test fails, or a PUT fires without leaving the stage | Keep the existing field list and the leave-to-save rule. Revert the task if a second attempt still fails that rule |
| Yes and No hide a follow-up or answer a question that should stay hidden | The house tests for rent and "What feels unsafe?" fail | The buttons write the same `yes`, `no`, and empty values the selects wrote |
| The case list changes the progress page | A progress test expects "A visit is set for…" or "This family is qualified." and the detail page lost it | Change only the list row. Leave the progress and case-detail sentences alone |
| The step list becomes a control that jumps stages | A test can open Notes before Family | The names are text, not buttons |
| Padding or a long label scrolls sideways at 390px | The walkthrough shows a horizontal scrollbar | Wrap inside the column. Do not add a new layout |

## Open Questions

None.
