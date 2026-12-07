# Tasks

Ordered by dependency. Each task is one session. Checkboxes live here. Decisions are in [plan.md](plan.md). The contract is [spec.md](spec.md). The phone pictures are [design.md](design.md).

A `Checkpoint` is a review gate. Check it after the tasks above it. Do not open a pull request for a checkpoint.

A task is done only when its acceptance lines are true and [definition of done](../../../workflow/definition-of-done.md) is met. `bin/ci` from the repository root is the gate. It already runs the web tests and the web lint.

The feature branch is `feature/ux-improvements`, created from `main` after [pull request #74](https://github.com/usamah82/sokong/pull/74) and this plan are merged. Each task branches from that feature branch.

## Task 1: Write the style guide

**Description:** Record the tokens and the rules from the spec in `context/product/style-guide.md`, and point the context index at that file. Set the phone column padding to 16px on every side. Leave the existing colors in place. Add no shadow, gradient, hero, or card grid.

**Acceptance criteria:**
- [x] The guide names paper `#f3f0e8`, sheet `#fffcf7`, ink `#1c1915`, muted `#5c564c`, line `#d4cec3`, accent `#1e3a2f`, accent ink `#fffcf7`, and error `#8c1d1d`. It records system sans, body 16px, title 22px, labels 14px, controls at least 44px tall, corners 4px, page padding 16px, and a 390px column. It forbids a horizontal stepper, a new palette, purple, a gradient, a shadow, a hero, and a card grid.
- [x] `web/assets/sokong.css` defines those tokens, pads `.phone` by 16px on every side, and sets no `box-shadow` and no gradient.
- [x] `context/README.md` links the guide.

**Verification:**
- [x] Tests pass: `cd web && npm test -- test/nuxt/style-guide.spec.ts`
- [x] Build succeeds: `bin/ci` from the repository root
- [x] Manual check: none. The test reads the stylesheet.

**Dependencies:** None

**Files likely touched:**
- `context/product/style-guide.md`
- `context/README.md`
- `web/assets/sokong.css`
- `web/test/nuxt/style-guide.spec.ts`

**Estimated scope:** Small: 4 files

## Task 2: Name the four steps

**Description:** Replace "Step {current} of {total}" with the four names down the page. The open step says Current. A later step says Not yet. A step already left says neither. The list is not a control. Stage headings and Back and Next stay.

**Acceptance criteria:**
- [x] Who, Family, People, and Notes appear in that order above the heading. On Who, Who says Current and the other three say Not yet. On Family, Who has no mark, Family says Current, and People and Notes say Not yet. People and Notes follow the same rule.
- [x] The text "Step 1 of 4", and the same shape for the other numbers, is absent. The headings stay "Who is enrolling", "The family", "Other people in the family", and "Notes for the community worker".
- [x] Clicking a step name does not change the stage. Back and Next still move one stage and keep typed values.

**Verification:**
- [x] Tests pass: `cd web && npm test -- test/nuxt/enrolment-wizard.spec.ts`
- [x] Build succeeds: `bin/ci` from the repository root
- [x] Manual check: `design/preview.html?screen=who` matches the step list on the running wizard.

**Dependencies:** Task 1

**Files likely touched:**
- `web/components/EnrolmentWizard.vue`
- `web/i18n/locales/en.json`
- `web/assets/sokong.css`
- `web/test/nuxt/enrolment-wizard.spec.ts`

**Estimated scope:** Small: 4 files

## Task 3: Show the phone example

**Description:** While Your phone is empty, and while the family phone is empty, show "For example +60 12-345 6789." under that field. Typing removes that field's hint. An invalid phone still shows the existing error and still blocks Next.

**Acceptance criteria:**
- [x] An empty enroler phone shows the example. A typed enroler phone does not. "Mary at the shop" still shows "Enter a phone number, for example +60 12-345 6789." and does not advance.
- [x] An empty family phone shows the example. The automatic self-enrolment copy, and a typed family phone, do not.
- [x] A dotted phone that already passes the phone rule still advances.

**Verification:**
- [x] Tests pass: `cd web && npm test -- test/nuxt/enrolment-wizard.spec.ts`
- [x] Build succeeds: `bin/ci` from the repository root
- [x] Manual check: `design/preview.html?screen=who` and `?screen=family-phone` match the hints.

**Dependencies:** Task 2

**Files likely touched:**
- `web/components/StageEnroler.vue`
- `web/components/StageFamily.vue`
- `web/i18n/locales/en.json`
- `web/test/nuxt/enrolment-wizard.spec.ts`

**Estimated scope:** Small: 4 files

## Checkpoint: After Tasks 1–3

- [x] `bin/ci` from the repository root exits 0
- [x] The style guide and the stylesheet name the same tokens, and the phone padding is 16px
- [x] The four step names and the empty-phone example are on the wizard
- [x] `GET /up` still returns success

## Task 4: Close a named person

**Description:** On People, Add a person opens the same fields the head has. Done closes those fields only when the name is not blank. A closed person is one row with Edit and Remove. A blank name stays open. Next still allows zero other people and still blocks a blank name.

**Acceptance criteria:**
- [x] A person with no name shows the fields, and Done leaves them open. Sarah, age 15, with in education checked, closes to "Sarah, 15, in education". Sarah with no age and education unchecked closes to "Sarah".
- [x] The closed row shows Edit and Remove and hides the other fields. Edit opens the fields. Remove deletes that person.
- [x] Next works with nobody else. Next stays blocked while any added person has a blank name. Back and return keep each named person closed and keep what was typed.

**Verification:**
- [x] Tests pass: `cd web && npm test -- test/nuxt/enrolment-wizard.spec.ts`
- [x] Build succeeds: `bin/ci` from the repository root
- [x] Manual check: `design/preview.html?screen=people-row` matches the closed row.

**Dependencies:** Task 3

**Files likely touched:**
- `web/components/StageMembers.vue`
- `web/i18n/locales/en.json`
- `web/assets/sokong.css`
- `web/test/nuxt/enrolment-wizard.spec.ts`

**Estimated scope:** Medium: 4 files

## Task 5: Summarize the notes

**Description:** Above the notes fields, show the place, the head, the count of other people who have a name, and the help selected on that stage. The lines update as those values change. The fields under them stay how to find them, the help choices, the other-help field, and Submit.

**Acceptance criteria:**
- [x] The lines are `Place: {place name}`, `Head: {head name}`, and `Other people: {count}`. The count ignores an added person whose name is blank.
- [x] The help line joins the selected labels in checkbox order with ", ". A non-blank other-help value is the last item, joined the same way. With nothing selected and that field blank, the line is "No help was named."
- [x] Changing a checkbox or the other-help text updates the help line. Submit still sends the same enrolment body.

**Verification:**
- [x] Tests pass: `cd web && npm test -- test/nuxt/enrolment-wizard.spec.ts`
- [x] Build succeeds: `bin/ci` from the repository root
- [x] Manual check: `design/preview.html?screen=notes` matches the four lines.

**Dependencies:** Task 4

**Files likely touched:**
- `web/components/StageNotes.vue`
- `web/components/EnrolmentWizard.vue`
- `web/i18n/locales/en.json`
- `web/test/nuxt/enrolment-wizard.spec.ts`

**Estimated scope:** Small: 4 files

## Task 6: Add Sign up and Sign in

**Description:** After a successful enrolment that included an email, add Sign up beside the existing sentences. It goes to `/sign-up` and does not submit again. After sign-up returns 201, add Sign in beside the existing sentence. It goes to `/sign-in`. With no email, Sign up and the sign-up sentence stay absent.

**Acceptance criteria:**
- [x] The confirmation heading stays "This case is in. No visit is set." With an email, the screen still shows "Sign up with this email to see who has looked and whether a visit is set." and that email, and Sign up goes to `/sign-up`.
- [x] With no email, Sign up is absent and the sign-up sentence is absent.
- [x] After a 201, the heading stays "Check your email to confirm this address. Then sign in." The typed email stays. Sign in goes to `/sign-in`. No token is stored.

**Verification:**
- [x] Tests pass: `cd web && npm test -- test/nuxt/enrolment-wizard.spec.ts test/nuxt/sign-up.spec.ts`
- [x] Build succeeds: `bin/ci` from the repository root
- [x] Manual check: `design/preview.html?screen=confirmation` and `?screen=check-email` match the buttons.

**Dependencies:** Task 5

**Files likely touched:**
- `web/components/EnrolmentConfirmation.vue`
- `web/pages/sign-up.vue`
- `web/test/nuxt/enrolment-wizard.spec.ts`
- `web/test/nuxt/sign-up.spec.ts`

**Estimated scope:** Small: 4 files

## Checkpoint: After Tasks 4–6

- [x] `bin/ci` from the repository root exits 0
- [x] A named person closes to one row, Notes shows the four lines, and Sign up and Sign in go to the right pages
- [x] An enrolment with no email still has no Sign up
- [x] The submitted enrolment body is unchanged

## Task 7: Show the visit sentence once

**Description:** When a visit time is saved, the worker case shows the existing long sentence in the viewer's zone. Visit time, Bringing a basket, and Assigned workers appear in Pre-visit only. The control that sets or changes the time may stay.

**Acceptance criteria:**
- [x] `2026-11-24T01:00:00Z` is "24 November 2026 at 01:00" in UTC and "24 November 2026 at 09:00" in `Asia/Kuala_Lumpur`. The sentence is on screen whenever a time is saved.
- [x] The interview section does not show Visit time, Bringing a basket, or Assigned workers.
- [x] An empty or unparseable time still shows "Visit time is invalid" and does not send. Changing the time still works.

**Verification:**
- [x] Tests pass: `cd web && npm test -- test/nuxt/worker-case.spec.ts`
- [x] Build succeeds: `bin/ci` from the repository root
- [x] Manual check: `design/preview.html?screen=visit` matches the sentence above the stage list.

**Dependencies:** Task 1

**Files likely touched:**
- `web/components/WorkerCase.vue`
- `web/test/nuxt/worker-case.spec.ts`

**Estimated scope:** Small: 2 files

## Task 8: Put Yes and No on one row

**Description:** On The house and the meals, replace the selects for behind on payments, water, electricity, and safe with a row of two buttons, Yes and No. The chosen button is the primary control. The other is secondary. Neither is primary until one is chosen. Follow-ups stay as they are. Other Yes and No controls on the visit stay selects or radios.

**Acceptance criteria:**
- [x] Those four questions are buttons on one row. Water chosen as Yes paints Yes with the accent fill. Safe chosen as No paints No and still shows "What feels unsafe?"
- [x] Behind on payments is absent until the place is Rent, and it starts with neither button primary. Electricity can stay unanswered.
- [x] A saved house still renders as text. A bad room count still stays on the stage. Working, school, consent, and the other Yes and No questions are unchanged.

**Verification:**
- [x] Tests pass: `cd web && npm test -- test/nuxt/worker-case.spec.ts`
- [x] Build succeeds: `bin/ci` from the repository root
- [x] Manual check: `design/preview.html?screen=house` matches the button rows.

**Dependencies:** Task 7

**Files likely touched:**
- `web/components/interview/House.vue`
- `web/assets/sokong.css`
- `web/test/nuxt/worker-case.spec.ts`

**Estimated scope:** Medium: 3 files

## Task 9: List Who is here as rows

**Description:** Replace the person tabs with one row per person. The row shows the name. One row is open and shows the fields the verification-visit spec already lists. Opening a row closes the other and does not save the stage. An enrolment person has no Remove. A person the visit added has Remove on that row.

**Acceptance criteria:**
- [x] There is no person tab. Aminah's row can be open while Sarah's row shows her name and Remove. Opening Sarah closes Aminah's fields.
- [x] Switching person does not send a PUT. Next, Back, and the stage list still save Who is here by the existing rule.
- [x] The open row still has Full name, Birth date, Gender, Phone, Identity, Documents, and Absent. An enrolment person cannot be removed. A blank added name still stays on the stage.

**Verification:**
- [x] Tests pass: `cd web && npm test -- test/nuxt/worker-case.spec.ts`
- [x] Build succeeds: `bin/ci` from the repository root
- [x] Manual check: the people on `design/preview.html?screen=visit` match the rows.

**Dependencies:** Task 8

**Files likely touched:**
- `web/components/interview/WhoIsHere.vue`
- `web/assets/sokong.css`
- `web/test/nuxt/worker-case.spec.ts`

**Estimated scope:** Medium: 3 files

## Checkpoint: After Tasks 7–9

- [x] `bin/ci` from the repository root exits 0
- [x] A saved visit shows the long sentence once, the four house questions are button rows, and Who is here is rows
- [x] Switching person does not save, and leaving the stage still does
- [x] The mark, the mail, and the stored visit are unchanged

## Task 10: Give each case one status line

**Description:** Each row on the enrolments list is the place, the head's name, and one status line. The short time uses a fixed English month list and the viewer's zone. Submitter progress and the case detail keep their existing sentences.

**Acceptance criteria:**
- [x] For `2026-11-24T01:00:00Z` in `Asia/Kuala_Lumpur`, qualified is "Qualified · Visit 24 Nov 09:00", disqualified is "Disqualified · Visit 24 Nov 09:00", and no outcome is "Visit 24 Nov 09:00". No visit is "No visit."
- [x] The row has no second status line. "A visit is set for…", "No visit is set.", "This family is qualified.", and "This family is disqualified." are absent from the list.
- [x] Submitter progress still says "A visit is set for {time}." and "This case is in. No one has looked. No visit is set." The worker case still says "This family is qualified." and "This family is disqualified."

**Verification:**
- [x] Tests pass: `cd web && npm test -- test/nuxt/progress.spec.ts test/nuxt/worker-case.spec.ts`
- [x] Build succeeds: `bin/ci` from the repository root
- [x] Manual check: `design/preview.html?screen=cases` matches the four lines, with the zone used in that picture.

**Dependencies:** Task 9

**Files likely touched:**
- `web/utils/visitTime.ts`
- `web/pages/enrolments/index.vue`
- `web/test/nuxt/progress.spec.ts`
- `web/test/nuxt/worker-case.spec.ts`

**Estimated scope:** Small: 4 files

## Checkpoint: After Task 10

- [x] `bin/ci` from the repository root exits 0
- [x] The four list lines match the spec, and the progress sentences are unchanged
- [x] No unchecked task remains
- [x] Usamah accepted the feature on 2026-12-07 and asked for `feature/ux-improvements` to merge to `main`. The running-app walkthrough was not recorded in this session.
