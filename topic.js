/* topic.js — AutoCAD ACU Prep.
   Prep hub for the Autodesk Certified User (ACU) exam in AutoCAD, built
   from the prep-hub template. Domains follow the official Certiport
   "Autodesk Certified User Exam Objectives" for AutoCAD (Certiport, 2022).
   Certiport publishes no domain weights for this exam, so none are shown.
   This app is practice only: it does not confer certification or
   proficiency. Only passing the real Certiport exam earns the credential. */
var TOPIC = {
  id: 'acu-autocad',

  name: 'AutoCAD ACU Prep',
  title: 'AutoCAD ACU Prep — Autodesk Certified User study app',
  version: '1.0',

  accent: 'lime',
  iconText: 'ACU',

  // One track: the single ACU exam. Track pickers hide themselves.
  trackLabel: 'Certification',
  tracks: [
    { id: 'ACU', label: 'Autodesk Certified User: AutoCAD' }
  ],
  defaultTrack: 'ACU',

  exam: {
    passMark: 70, // practice heuristic only; Certiport does not publish a pass score here
    lengths: [
      { n: 10, label: 'Quick' },
      { n: 20, label: 'Standard', default: true },
      { n: 30, label: 'Full mock' }
    ],
    // Real exam pace: about 30 to 35 questions in 50 minutes.
    simQuestions: 30,
    simMinutes: 50,
    disclaimer: 'Practice only. Scores in this app are a study benchmark, not an official result, and using this app does not make you certified or proficient. Only passing the real Certiport exam earns the Autodesk Certified User credential.'
  },

  advancedPrefix: '',

  copy: {
    blurb: 'Prep for the Autodesk Certified User exam in AutoCAD: {questions} practice questions, ' +
      '{cards} flashcards, {guides} study guides and {drills} scenario drills, all mapped to the five official ' +
      'Certiport objective domains. This app builds exam readiness only. It does not certify you, and AutoCAD ' +
      'belongs on a resume or application only after the real exam is passed.',
    readinessTitle: 'Exam readiness by domain',
    careersTitle: 'Goals',
    careersIntro: 'Ranked by your readiness in the domains each goal leans on.',
    drillsIntro: 'Short drafting scenarios that end in a decision, the way the real exam asks you to work.',
    studyLoop: [
      'Read one guide for the domain you are working on.',
      'Flip the flashcards for that domain until they feel easy.',
      'Run a 10-question Quick quiz on the same domain.',
      'Do one hands-on rep in AutoCAD or AutoCAD Web right after.',
      'Finish with the drills to practice deciding under exam conditions.'
    ]
  },

  careers: [
    { title: 'Sit the ACU exam', domains: ['Draw and Modify Objects', 'Draw with Accuracy', 'Basic Editing', 'Annotation', 'Layouts and Printing'],
      why: 'The goal itself: pass the Certiport exam and earn the Autodesk Certified User credential in AutoCAD.' },
    { title: 'Work AV drawings with supervision', domains: ['Draw and Modify Objects', 'Annotation', 'Layouts and Printing'],
      why: 'The entry-level job role the ACU describes: produce and annotate basic drawings under supervision while real proficiency keeps growing.' },
    { title: 'Next step: Certified Professional (ACP)', domains: ['Draw and Modify Objects', 'Basic Editing', 'Layouts and Printing'],
      why: 'The later stretch goal. Autodesk points ACP candidates at roughly 400 to 1,200 hours of real-world AutoCAD use.' }
  ],

  levels: ['First Sketch', 'Drafter', 'Detailer', 'Designer', 'CAD Pro'],

  difficulty: {
    hard: 'calculat|scenario|except|not true|compare|which .* never|polar|relative|midpoint between',
    easy: '^(what is|which command|what does|which key)'
  },

  rephrasePrefixes: ['Quick check: ', 'Think it through: ', 'Once more: '],

  // Roadmap tab: the week-by-week study plan as a checklist.
  roadmap: {
    title: 'Study plan',
    intro: 'A week-by-week path from first practice to exam day, at roughly 60 to 90 minutes per study session, four sessions a week. The full plan with booking steps is in the study plan guide.',
    footer: '<p>Practice in this app or in AutoCAD builds readiness only. The credential comes from one place: passing the real exam at a Certiport testing center.</p>',
    tracks: [
      { id: 'ACU', status: 'In progress', note: 'Autodesk Certified User: AutoCAD, through Certiport.',
        items: [
          'Weeks 1 to 2: interface, first objects, coordinates and snaps (domains 1 and 2)',
          'Weeks 3 to 4: editing fluency, layers, properties and blocks (domains 1 and 3)',
          'Week 5: annotation, dimensions and hatches (domain 4)',
          'Week 6: layouts, viewports, title blocks and plotting to PDF (domain 5)',
          'Week 7: full 30-question mocks at real exam pace, 50 minutes',
          'Week 8: book through Certiport, sit the exam, then update resume and LinkedIn'
        ] }
    ]
  },

  sync: null
};
