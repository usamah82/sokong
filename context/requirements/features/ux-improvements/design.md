# Design

Review pictures for the screen changes in [spec.md](spec.md). The spec is still a draft. Sample names and the place "Block 4" are there so the layout can be judged. They are not default form values.

The pictures use the paper, ink, and green already on the shipped screens. Page padding is 16px on every side. The column is 390px wide. Corners are 4px. There is no gradient, no shadow, no hero, and no card grid.

## Visual language

| Token | Value |
|---|---|
| Paper | `#f3f0e8` |
| Sheet | `#fffcf7` |
| Ink | `#1c1915` |
| Muted | `#5c564c` |
| Line | `#d4cec3` |
| Accent | `#1e3a2f` |
| Accent ink | `#fffcf7` |
| Error | `#8c1d1d` |

Type is the system sans at 16px. The title is 22px. Labels are 14px. Controls are at least 44px tall.

The step list is words down the page. Current and Not yet are words. A step already left has its name and no mark. The visit keeps Current, Saved, and Not saved as words.

Patterns these screens reject: a horizontal stepper, a new palette, purple, a gradient, a shadow, a hero, and a card grid.

## Phone width

Every picture is 390 CSS pixels wide. The page scrolls vertically. It does not scroll horizontally. Open `design/preview.html` and add `?screen=` with one of the names below.

The visit time `2026-11-24T01:00:00Z` is shown to a UTC+8 viewer. The long form is "24 November 2026 at 09:00". The case-list form is "24 Nov 09:00".

## Screens

### Who is enrolling

Job: choose self or on behalf, leave a phone, and optionally an email. The four step names sit above the heading. Who is Current. The others are Not yet.

Primary action: Next. It stays on this stage until the phone matches the existing rule.

States: the phone is empty, so the example sits under it; the phone is not a number.

Copy, as in the spec:

- "Who", "Family", "People", "Notes"
- "Current"
- "Not yet"
- "Who is enrolling"
- "For example +60 12-345 6789."
- "Enter a phone number, for example +60 12-345 6789."

Pictures: [who.png](design/who.png), [who-error.png](design/who-error.png).

### The family

Job: name the place, confirm the family phone, and record the head. Who has been left, so it has no mark. Family is Current. People and Notes are Not yet.

Primary action: Next. Back returns to Who.

States: the family phone still holds the enroler's number, so the example is absent; the family phone is empty, so the example sits under it.

Copy, as in the spec:

- "The family"
- "This place was suggested from your current location."
- "You can name a different place if you are not with the family."
- "For example +60 12-345 6789."

Pictures: [family.png](design/family.png), [family-phone.png](design/family-phone.png).

### Other people in the family

Job: add anyone besides the head, or continue with no one else.

Primary action: Next, available with zero other people. Add a person opens the fields. Done closes them only when the name is not blank. A closed person is one row, with Edit and Remove.

States: nobody else; a person with a blank name, fields open; Sarah closed as "Sarah, 15, in education".

Copy, as in the spec:

- "Other people in the family"
- "You can add other people, or continue if the head is the only person."
- "Add a person"
- "Done"
- "Edit"
- "Remove"
- "Sarah, 15, in education"

Pictures: [people.png](design/people.png), [people-open.png](design/people-open.png), [people-row.png](design/people-row.png).

### Notes for the community worker

Job: show what the earlier stages already hold, then collect how to find them and the help. Every field may be empty.

Primary action: Submit.

The four lines above the fields are "Place: Block 4", "Head: Aminah", "Other people: 1", and "Food, School supplies". The help line is the boxes checked on this stage. With nothing checked and the other-help field blank, that line is "No help was named."

Picture: [notes.png](design/notes.png).

### Confirmation

Job: tell the submitter the case is in, and that no visit is set, before any account exists. There is no step list and no second submit.

Primary action: Sign up, only when an email was entered. It goes to the sign-up page.

Copy, as in the spec:

- "This case is in. No visit is set."
- "Sign up with this email to see who has looked and whether a visit is set."
- "Sign up"

Pictures: [confirmation.png](design/confirmation.png), [confirmation-no-email.png](design/confirmation-no-email.png). The second picture has no email, no sign-up sentence, and no Sign up.

### Check your email

Job: tell the person the confirmation message was queued, and give them a way to sign in after they confirm.

Primary action: Sign in. It goes to the sign-in page.

Copy, as in the spec:

- "Check your email to confirm this address. Then sign in."
- "Sign in"

Picture: [check-email.png](design/check-email.png).

### Visit, one stage open

Job: show the saved visit time as a sentence, keep the pre-visit answers in that section only, and keep one interview stage open. People on Who is here are rows.

Primary action: Change visit, until the family is marked.

The look form stays above Pre-visit on the real page. It is left off this picture so the visit time and the stage list can be judged. The enrolment facts above Pre-visit are the case, not a second copy of the visit form.

Who is here is Current and Not saved. Aminah's fields are open. Sarah is a closed row with Remove, because the visit added her. An enrolment person has no Remove.

Copy, as in the spec:

- "24 November 2026 at 09:00"
- "Pre-visit"
- "Verification Interview"
- "Current"
- "Saved"
- "Not saved"
- "Who is here"

Picture: [visit.png](design/visit.png).

### The house and the meals

Job: answer the house questions with Yes and No on one row. The chosen side is the green button. Neither is green until one is chosen.

Primary action: the stage list, Back, and Next still move the interview. This picture is the open stage.

The house and the meals is Current and Not saved. Water is Yes. Electricity is unanswered. Safe is No, so "What feels unsafe?" is open. Rent is selected, so "Are you behind on payments?" is on the screen and unanswered.

The pre-visit section sits above this stage on the real page, as in the visit picture. It is left off here so the Yes and No row can be judged.

Picture: [house.png](design/house.png).

### Case list

Job: scan the place, the head's name, and one status line.

Primary action: open the case.

Each row is the place, the name, and one of the four lines. There is no second status line.

Copy, as in the spec, for a UTC+8 viewer:

- "Qualified · Visit 24 Nov 09:00"
- "Disqualified · Visit 25 Nov 09:00"
- "Visit 26 Nov 14:30"
- "No visit."

Picture: [cases.png](design/cases.png).
