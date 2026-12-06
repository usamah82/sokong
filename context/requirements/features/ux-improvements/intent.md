# Intent

Confirmed by Usamah on 2026-12-06 with "Yes everything looks good. Let's proceed."

- Outcome: The enrolment and verification-visit screens match the after pictures he accepted, and Sokong has a style guide taken from the pictures that already shipped.
- User: The person enrolling a family on a phone, and the community worker recording the visit and scanning the case list.
- Why now: Both features are done. A Screenrove pass showed structural changes that fit those pictures.
- Success: Each accepted after is what the screen shows, and the style guide is the paper, ink, and green from the existing pictures, written so a later screen can follow it.
- Constraint: The style guide comes from the existing pictures. A Screenrove change that fights those pictures is rebuilt to fit them. Step names are words down the page. The visit keeps Current, Saved, and Not saved as words. There is no horizontal stepper, and no new palette.
- Out of scope: A look taken from a Screenrove product. Purple, a gradient, a shadow, a hero, or a card grid. Any change to what an enrolment or a visit records, beyond the screen structure below.

The accepted afters:

- Enrolment names the steps Who, Family, People, and Notes. The current step is marked Current. A step not reached yet is marked Not yet. The phone example sits under the empty field: "For example +60 12-345 6789."
- "This case is in. No visit is set." keeps its sentences and adds Sign up.
- "Check your email to confirm this address. Then sign in." keeps its sentences and adds Sign in.
- A person who already has a name is one row, "Sarah, 15, in education," with Remove on that row. The fields open only while editing.
- Notes shows four lines before the fields: place, head, how many other people, and which help. Then the fields and Submit.
- Visit time shows a readable value, "24 November 2026 at 09:00," not an empty box.
- Yes and No for a house question sit on one row. The chosen side is the green button.
- The visit stage list stays vertical. One stage is open. People on Who is here are rows. The pre-visit form is not repeated above the interview.
- A case row is the place, the name, and one status line, such as "Qualified · Visit 24 Nov 09:00" or "No visit."

The style guide records the tokens already used: paper `#f3f0e8`, sheet `#fffcf7`, ink `#1c1915`, muted `#5c564c`, line `#d4cec3`, accent `#1e3a2f`. Type is the system sans at 16px, the title at 22px, labels at 14px. Controls are at least 44px tall. Corners are 4px. Page padding is 16px. The column is 390px wide.

Specs and plans consume this file. They do not replace it.
