# Spec

Status: spec-approved

Usamah set this feature to `intent-confirmed` on 2026-12-06 and asked for this spec the same day. On 2026-12-07 he set the feature to `spec-approved`. [intent.md](intent.md) stays the confirmed intent. This file says what "done" means.

Catalog row F39. It revises the screens of the done enrolment (F04 and F05) and the done verification visit (F06 and F07). It also writes the style guide those pictures already use.

This is one capability: those screens match the accepted afters, and a later screen can follow the written guide. The enrolment changes and the visit changes share that guide and the same constraint. Cutting one would leave the guide describing a screen this feature did not update.

Where this file names a screen, it replaces that part of the enrolment spec and the verification-visit spec. Stored facts, HTTP, mail, and copy this file does not name stay as those specs wrote them.

## Objective

The person enrolling a family on a phone can see which step they are on, finish a person without leaving the fields open, and leave the confirmation with a way to sign up. After they create an account, the check-your-email screen has a way to sign in.

The community worker can read the visit time, answer a house question without a dropdown, keep one interview stage open, and scan a case list that has one status line.

Nothing new is recorded. The same enrolment is still one `POST /enrolments`. The same visit is still set, saved stage by stage, and marked qualified or disqualified.

## Tech Stack

- The Nuxt app already in `web/` (ADR-0005). This feature does not add a client.
- Rails 8.1 API in `backend/`. Ruby stays at the pin in `backend/.ruby-version`, which is 3.4.13. SQLite stays the local and test database. Module name stays `Backend`. URL paths stay unversioned (ADR-0003). This feature adds no route, column, or mail.
- User-facing copy stays in `web/i18n/locales/en.json`. `defaultLocale` stays `en`. Routing strategy stays `no_prefix` (ADR-0006). New strings in Success Criteria are added there.
- Auth, CORS, and `GET /up` stay as they are.
- The style guide is `context/product/style-guide.md`. `web/assets/sokong.css` is the stylesheet that implements it.

## Commands

Repository gate, from the root:

```bash
bin/ci
```

Web:

```bash
cd web
npm install
npm run dev -- --port 3001
npm test
npm run lint
```

The API server is unchanged and still listens on port `3000`. No new Rails test file. No new operator command.

## Project Structure

Screen structure stays in the existing Vue pages and components. Domain rules stay where the earlier specs put them.

```
context/product/style-guide.md          the tokens and the rules a later screen follows
web/assets/sokong.css                   those tokens as custom properties
web/i18n/locales/en.json                the new visible strings
web/components/EnrolmentWizard.vue      the four step names
web/components/StageEnroler.vue         the phone example under an empty field
web/components/StageFamily.vue          the same example on the family phone
web/components/StageMembers.vue         a named person as one row
web/components/StageNotes.vue           the four summary lines
web/components/EnrolmentConfirmation.vue
web/pages/sign-up.vue                   Sign in after the account is created
web/components/WorkerCase.vue           the readable visit time, once
web/components/interview/House.vue      Yes and No on one row
web/components/interview/Interview.vue  one open stage
web/components/interview/WhoIsHere.vue  people as rows
web/pages/enrolments/index.vue          one status line
web/utils/visitTime.ts                  the short case-list time
web/test/nuxt/                          the cases in Testing Strategy
```

## Code Style

Rails and the i18n rule are unchanged. New visible strings go through `t()`. The case list has one status sentence, built in one place:

```ts
function caseStatus(outcome: 'qualified' | 'disqualified' | null, when: string | null) {
  if (outcome === 'qualified') return `Qualified · Visit ${when}`
  if (outcome === 'disqualified') return `Disqualified · Visit ${when}`
  if (when) return `Visit ${when}`
  return 'No visit.'
}
```

The separator is the middle dot `·` with a space on each side. A second status element is a failure.

## Testing Strategy

`bin/ci` is the gate. No Rails integration test changes, because no HTTP contract changes.

Vitest proves the screen structure:

- The wizard shows Who, Family, People, and Notes. The open step says Current. A later step says Not yet. A step already left says neither. Back still returns the typed values. "Step 1 of 4" is absent.
- An empty enroler phone, and an empty family phone, show "For example +60 12-345 6789." A non-empty field does not. An invalid phone still shows "Enter a phone number, for example +60 12-345 6789."
- After submit with an email, the confirmation keeps "This case is in. No visit is set." and the sign-up sentence, and offers Sign up to `/sign-up`. With no email, that button and that sentence are absent.
- After a 201 from sign-up, the screen keeps "Check your email to confirm this address. Then sign in." and offers Sign in to `/sign-in`.
- A person with a name is the row, with Edit and Remove. Done closes the fields. Edit opens them. A person with no name stays open, and Done does not close them. Next still requires a name on every added person.
- Notes shows the four lines, and they follow the place, the head, the named other people, and the help selected on that stage.
- A saved visit shows "24 November 2026 at 01:00" for `2026-11-24T01:00:00Z` when the viewer is on UTC, and "24 November 2026 at 09:00" when the viewer is at UTC+8. The pre-visit fields are not shown again above the stage list.
- Water, electricity, safe, and behind-on-payments use Yes and No on one row. The chosen button is the green one. No on safe still opens "What feels unsafe?"
- One interview stage's fields are present. The stage words stay Current, Saved, and Not saved.
- Who is here lists people as rows. One row is open. There is no person tab.
- A case row has the place, the head's name, and one status line. Qualified, disqualified, visit only, and no visit use the four sentences in Success Criteria. A second line is absent.

A browser pass at 390 CSS pixels wide checks each wizard stage, the confirmation, the check-your-email screen, the worker case with one stage open, and the case list. Those pages scroll vertically and do not scroll horizontally.

## Boundaries

- Always: keep copy in `en.json`. Keep the six named colors. Keep controls at least 44px tall and corners at 4px. Run `bin/ci` before a code change is called done.
- Ask first: a new color, a new route, a new column, or a change to what an enrolment or a visit stores.
- Never: a horizontal stepper, a second palette, purple, a gradient, a shadow, a hero, or a card grid. Do not commit secrets, edit vendored skills, or drop a failing test to make the gate green.

This feature will not:

- Change `POST /enrolments`, the visit routes, the mark routes, mail, or auth.
- Rename the stage headings "Who is enrolling", "The family", "Other people in the family", or "Notes for the community worker".
- Let the wizard jump to a step from the step list. Back and Next still move one stage.
- Change the head's fields. The head is still not listed on People.
- Change which answers a visit stores, or which follow-up an answer opens.
- Replace Current, Saved, and Not saved with icons.
- Change submitter progress sentences, including "This case is in. No one has looked. No visit is set."
- Add Flutter, a production host, or a locale other than English.

## Success Criteria

### Style guide

`context/product/style-guide.md` is the guide a later screen reads. It records these tokens, and no others as the palette:

| Token | Value | Use |
|---|---|---|
| paper | `#f3f0e8` | page background |
| sheet | `#fffcf7` | the 390px column |
| ink | `#1c1915` | text |
| muted | `#5c564c` | secondary text |
| line | `#d4cec3` | borders and dividers |
| accent | `#1e3a2f` | the green on a primary control |
| accent ink | `#fffcf7` | text on that green |
| error | `#8c1d1d` | error text |

Input backgrounds stay `#fff`, as the shipped stylesheet already does. That is not a new palette color.

The guide also records: system sans; body 16px; title 22px; labels 14px; controls at least 44px tall; corners 4px; page padding 16px; column 390px wide. It forbids a horizontal stepper, a new palette, purple, a gradient, a shadow, a hero, and a card grid.

`web/assets/sokong.css` defines those tokens as custom properties. The phone column is 390px wide, with 16px padding on every side. Buttons, links styled as buttons, and inputs are at least 44px tall. Corners on those controls are 4px. The stylesheet sets no `box-shadow` and no gradient.

### Enrolment

The four stages, their fields, validation, and the single `POST /enrolments` stay as the enrolment spec wrote them. These criteria replace the step indicator, the empty-phone hint, the person block, the notes header, and the two buttons.

1. Above the stage heading, the four names are listed down the page, in order: Who, Family, People, Notes. The open stage is marked Current. A stage not yet reached is marked Not yet. A stage already left has its name and neither of those marks. The list is not a horizontal stepper. The text "Step 1 of 4", and the same shape for the other numbers, is absent. The stage headings stay "Who is enrolling", "The family", "Other people in the family", and "Notes for the community worker".
2. While Your phone is empty, the hint under it is "For example +60 12-345 6789." While the family phone is empty, the same hint sits under that field. Typing in the field removes its hint. A phone that fails the existing rule still shows "Enter a phone number, for example +60 12-345 6789." and still blocks Next.
3. On People, Add a person opens that person's fields. The fields are name, Age, Gender, description, in education, working, and, when working, job and the rough monthly amount. Done is on that open form. Done closes the fields only when the name is not blank. A blank name stays open.
4. A closed person is one row. The row text joins the present parts with ", ": the name; the age when it is not blank; `in education` when that box is checked. Sarah, age 15, education checked, is "Sarah, 15, in education". Sarah with no age and education unchecked is "Sarah". The row has Edit and Remove. Edit opens the fields and hides the summary until Done. Remove deletes that person. The closed row does not show the other fields.
5. Next on People is still available when there are no other people, and it is still blocked while any added person has a blank name. Going Back and returning keeps each named person closed and keeps what was typed.
6. On Notes, four lines sit above the fields. They update as the earlier answers, and the help on this stage, change.
   - `Place: {place name}`
   - `Head: {head name}`
   - `Other people: {count}` where the count is the other people who have a name
   - Help: the selected labels in checkbox order, joined with ", ". When the other-help text is not blank, it is the last item, also joined with ", ". When nothing is selected and the other-help text is blank, the line is "No help was named."
   The fields under those lines stay how to find them, the help choices, the other-help field, and Submit.
7. After a successful submit the heading stays "This case is in. No visit is set." When an email was entered, the screen still says "Sign up with this email to see who has looked and whether a visit is set." and still shows that email, and it adds a control labeled Sign up. That control goes to `/sign-up` and does not submit again. When no email was entered, Sign up is absent and the sign-up sentence is absent.
8. After sign-up returns 201, the heading stays "Check your email to confirm this address. Then sign in." The typed email stays on screen. A control labeled Sign in goes to `/sign-in`.

### Verification visit

The visit, the six stages, the post-visit mark, and their HTTP stay as the verification-visit spec wrote them. These criteria replace the visit-time presentation, the house Yes/No controls, the person tabs, and the case-list lines.

9. When a visit time is saved, the worker case shows it as a readable sentence in the viewer's time zone: day, full English month, year, "at", and 24-hour hour and minute. `2026-11-24T01:00:00Z` is "24 November 2026 at 01:00" for a viewer in UTC, and "24 November 2026 at 09:00" for a viewer at UTC+8. The sentence is visible whenever a time is saved. It is not replaced by an empty box. The control that sets or changes the time may stay.
10. Visit time, Bringing a basket, and Assigned workers appear in the Pre-visit section only. They are not shown again above the stage list.
11. On The house and the meals, these questions are a row of two buttons, Yes and No: "Are you behind on payments?" when the place is Rent, "Does it have water?", "Does it have electricity?", and "Is this place safe?" The chosen button is filled with the accent green and the accent ink. The other button is the secondary control. Neither is filled until one is chosen. No on safe still opens "What feels unsafe?" Yes and No elsewhere on the visit stay as those specs wrote them.
12. The stage list stays vertical and stays on screen. Its words stay Current, Saved, and Not saved. The open stage shows Current, and also Saved or Not saved. Exactly one stage's fields are on screen. Opening another stage still saves the one being left, by the existing rule.
13. On Who is here, each person is a row showing that person's name. One row is open, and its fields are the fields the verification-visit spec already lists. The other rows do not show those fields. Opening a row closes the one that was open. There is no tab list of people. An enrolment person still cannot be removed. An added person has Remove on that row. Add a person still adds someone the visit found.
14. Each case on the enrolments list is the place, the head's name, and one status line. There is no second status line. The short time is the day, a three-letter English month, and 24-hour hour and minute, in the viewer's time zone. The months are Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec. `2026-11-24T01:00:00Z` in UTC is "24 Nov 01:00".
    - Qualified, with a visit: "Qualified · Visit 24 Nov 01:00"
    - Disqualified, with a visit: "Disqualified · Visit 24 Nov 01:00"
    - No outcome, with a visit: "Visit 24 Nov 01:00"
    - No visit: "No visit."
    "A visit is set for…", "No visit is set.", "This family is qualified.", and "This family is disqualified." stay off this list. They stay on the case and on submitter progress, as the earlier specs wrote them.
15. At 390 CSS pixels wide, each wizard stage, the confirmation, the check-your-email screen, the worker case, and the case list scroll vertically and do not scroll horizontally.

## Open Questions

None.
