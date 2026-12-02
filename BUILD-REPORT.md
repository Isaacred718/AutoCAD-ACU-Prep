# AutoCAD ACU Prep — build report

Built 2026-12-02 in ~/workspace/autocad-acu-prep/ from the prep-hub template
(tools/new-topic.mjs), FitLog design language, lime accent, app id
`acu-autocad`. Local build only: no GitHub repo created, nothing pushed or
deployed.

## Basis
- Domains are the five official Certiport "Autodesk Certified User Exam
  Objectives" for AutoCAD (Certiport, 2022, hosted copy read in full):
  1. Draw and Modify Objects (objectives 1.1-1.5)
  2. Draw with Accuracy (2.1-2.2)
  3. Basic Editing (3.1-3.6)
  4. Annotation (4.1-4.4)
  5. Layouts and Printing (5.1-5.2)
  Certiport publishes no domain weights for this exam, so the hub shows
  none (no `duties` block in topic.js; readiness is domain-based).
- Exam facts stated in the hub (verified 2026-12-02): entry level,
  50 minutes, about 30 to 35 questions, Certiport testing centers (some
  remote proctoring), voucher $94 US / $113 with retake, valid 5 years,
  aimed at roughly 150 hours of AutoCAD experience.
- The October 15 study plan (~/workspace/autocad-prep/) was folded into
  the study-plan guide and the Roadmap tab: eight-week path, the
  AV-flavored drawing reps, Certiport booking steps, and the ACP as the
  later stretch goal.

## Content counts (validator-reported)
- 67 questions: Draw and Modify Objects 14, Draw with Accuracy 13,
  Basic Editing 14, Annotation 14, Layouts and Printing 12.
- 65 flashcards: 13 / 13 / 14 / 13 / 12 across the same domains.
- 10 guides, including "How to use this app" and the study plan guide.
- 14 drills: 3 / 3 / 4 / 3 / 1 by duty.
- 2 forge generators for Endless mode (object-snap concepts, polar-array
  spacing calculation), each clean over 300 validator draws.
- All questions and drills are original, written from the objective
  domains. No exam questions were copied.

## Validation
- `node tools/validate.mjs ~/workspace/autocad-acu-prep --strict`: OK,
  exit 0. Zero errors, zero warnings. Answer-length tell: 0/67 question
  giveaways, correct answer longest in 0; drills 0/14 giveaways. (An
  earlier draft failed strict on the answer-length tell; 64 option texts
  were rebalanced and it now passes.)

## Exercised in a real browser (headless Chrome via CDP, local server)
- Overview renders with live counts (67 / 65 / 10 / 14) and the honesty
  blurb; header shows "AutoCAD ACU Prep".
- Guides tab: 10 guides listed; opening one rendered its body; back
  navigation worked.
- Flashcards: card shown, click flipped it (back text rendered),
  "Got it" advanced the deck (65 left -> 64 left) and progress persisted
  to localStorage under the acu-autocad namespace.
- Quiz: Start quiz opened a run ("Question 1 of 25"), 4 options shown,
  answering revealed the explanation, Next advanced to Question 2.
- Drills: count showed 14, Start drill run opened a scenario with
  4 options, answering revealed the explanation.
- Roadmap tab renders the week-by-week study plan checklist.
- Zero console errors during the whole session.

## Honesty rules in the app
- The overview blurb, the exam disclaimer and the "How to use this app"
  guide all state that the app builds readiness only, does not certify
  or confer proficiency, and that AutoCAD belongs on a resume or
  application only after the real Certiport exam is passed.

## Not done / unverified
- Not deployed: no repo, no GitHub Pages. Deployment is a separate step
  for Isaac to approve.
- Google sign-in sync is off (sync: null), same as a fresh template app;
  enabling it needs the Firestore rule step from TEMPLATE.md section 7.
- Offline/service-worker behavior was not separately tested beyond the
  error-free load; the engine is unchanged from the template.
