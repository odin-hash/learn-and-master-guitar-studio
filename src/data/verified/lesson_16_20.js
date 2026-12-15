// PDF-Verified Curriculum Data: Lesson Book Sessions 16-20 (Book pp. 85-105)
// Transcribed directly from official Lesson Book PDF pages.

export function getLessonSessions16to20(buildExerciseFromCurriculum) {
  return [
    // =========================================================================
    // SESSION 16: ADVANCED STRUMMING - GOING BEYOND THE BASICS (Book pp. 85-88)
    // =========================================================================
    {
      sessionNumber: 16,
      sessionTitle: "Session 16: Advanced Strumming",
      sessionSubtitle: "Sixteenth notes, strumming with accents & syncopated funk/rock grooves",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Sixteenth Note Rhythms & Strumming",
          pdfPage: 85,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l16-16th-1",
              session: 16,
              title: "Sixteenth Notes Drill 1 (Quarters -> 8ths -> 16ths)",
              page: "p. 85",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 74, goal: 96 },
              chord: "C",
              directions: "Practice subdividing evenly on open G string (or muted chord): 1 bar quarters, 1 bar eighths, 1 bar sixteenths.",
              measures: [
                { notes: "C4/q@2:1, C4/q@2:1, C4/q@2:1, C4/q@2:1" },
                { notes: "C4/8@2:1, C4/8@2:1, C4/8@2:1, C4/8@2:1, C4/8@2:1, C4/8@2:1, C4/8@2:1, C4/8@2:1" },
                { notes: "C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1, C4/16@2:1" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l16-16th-2",
              session: 16,
              title: "Sixteenth Notes Drill 2 (Eighth & Sixteenth Mix)",
              page: "p. 85",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 74, goal: 96 },
              chord: "C",
              directions: "Read changing subdivisions cleanly while ascending the C major scale.",
              measures: [
                { notes: "C4/8@2:1, C4/8@2:1, D4/8@2:3, D4/8@2:3, E4/16@1:0, E4/16@1:0, E4/16@1:0, E4/16@1:0, F4/16@1:1, F4/16@1:1, F4/16@1:1, F4/16@1:1" },
                { notes: "G4/8@1:3, G4/8@1:3, A4/8@1:5, A4/8@1:5, B4/16@1:7, B4/16@1:7, B4/16@1:7, B4/16@1:7, C5/16@1:8, C5/16@1:8, C5/16@1:8, C5/16@1:8" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l16-16th-3",
              session: 16,
              title: "Sixteenth Notes Drill 3 (8+16 Combinations)",
              page: "p. 85",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 72, goal: 92 },
              chord: "C",
              directions: "Master common 1-e-&-a, 1-&-a, and 1-e-& combinations.",
              measures: [
                { notes: "C4/8@2:1, D4/8@2:3, E4/8@1:0, F4/8@1:1, G4/8@1:3, G4/16@1:3, G4/16@1:3, G4/8@1:3, G4/16@1:3, G4/16@1:3" },
                { notes: "C4/16@2:1, D4/16@2:3, E4/16@1:0, F4/16@1:1, G4/8@1:3, F4/8@1:1, G4/16@1:3, F4/16@1:1, E4/16@1:0, D4/16@2:3, C4/16@2:1, D4/16@2:3, E4/16@1:0, F4/16@1:1" },
                { notes: "G4/h@1:3, R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l16-strum-4",
              session: 16,
              title: "Sixteenth Note Strumming Ex. 1-4 (G Chord Motor)",
              page: "p. 85",
              timeSignature: [4, 4],
              bpm: { slow: 55, med: 72, goal: 92 },
              chord: "G",
              chordsUsed: ["G"],
              directions: "Four progressive 16th-note right-hand motor patterns on G: Ex 1 (all 8ths), Ex 2 (8ths + 16ths), Ex 3 (alternating), Ex 4 (all 16ths).",
              measures: [
                { chord: "G", notes: "CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G" },
                { chord: "G", notes: "CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G" },
                { chord: "G", notes: "CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G" },
                { chord: "G", notes: "CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l16-accents-7-8",
              session: 16,
              title: "Strumming with Accents Ex. 6-8 (p. 86)",
              page: "p. 86",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 74, goal: 96 },
              chord: "G",
              chordsUsed: ["G", "Em", "C", "D"],
              directions: "Lesson Book p. 86 #6-#8: Syncopated dotted-eighth + 16th ties across G - Em - C - D (2 bars per chord).",
              measures: [
                { chord: "G", notes: "CHORD:G/8.@all[Down]!G, CHORD:G/16~@all[Up]!G, ~CHORD:G/8@all[Tie]!G, CHORD:G/8~@all[Down]!G, ~CHORD:G/8.@all[Tie]!G, CHORD:G/16@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "G", notes: "CHORD:G/8.@all[Down]!G, CHORD:G/16~@all[Up]!G, ~CHORD:G/8@all[Tie]!G, CHORD:G/8~@all[Down]!G, ~CHORD:G/8.@all[Tie]!G, CHORD:G/16@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G" },
                { chord: "G", notes: "CHORD:G/8.@all[Down]!G, CHORD:G/16~@all[Up]!G, ~CHORD:G/8@all[Tie]!G, CHORD:G/8~@all[Down]!G, ~CHORD:G/8.@all[Tie]!G, CHORD:G/16@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G" },
                { chord: "Em", notes: "CHORD:Em/8.@all[Down]!Em, CHORD:Em/16~@all[Up]!Em, ~CHORD:Em/8@all[Tie]!Em, CHORD:Em/8~@all[Down]!Em, ~CHORD:Em/8.@all[Tie]!Em, CHORD:Em/16@all[Up]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/16@all[Down]!Em, CHORD:Em/16@all[Up]!Em" },
                { chord: "Em", notes: "CHORD:Em/8.@all[Down]!Em, CHORD:Em/16~@all[Up]!Em, ~CHORD:Em/8@all[Tie]!Em, CHORD:Em/8~@all[Down]!Em, ~CHORD:Em/8.@all[Tie]!Em, CHORD:Em/16@all[Up]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/16@all[Down]!Em, CHORD:Em/16@all[Up]!Em" },
                { chord: "C", notes: "CHORD:C/8.@all[Down]!C, CHORD:C/16~@all[Up]!C, ~CHORD:C/8@all[Tie]!C, CHORD:C/8~@all[Down]!C, ~CHORD:C/8.@all[Tie]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/8.@all[Down]!C, CHORD:C/16~@all[Up]!C, ~CHORD:C/8@all[Tie]!C, CHORD:C/8~@all[Down]!C, ~CHORD:C/8.@all[Tie]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C" },
                { chord: "D", notes: "CHORD:D/8.@all[Down]!D, CHORD:D/16~@all[Up]!D, ~CHORD:D/8@all[Tie]!D, CHORD:D/8~@all[Down]!D, ~CHORD:D/8.@all[Tie]!D, CHORD:D/16@all[Up]!D, CHORD:D/8@all[Down]!D, CHORD:D/16@all[Down]!D, CHORD:D/16@all[Up]!D" },
                { chord: "D", notes: "CHORD:D/8.@all[Down]!D, CHORD:D/16~@all[Up]!D, ~CHORD:D/8@all[Tie]!D, CHORD:D/8~@all[Down]!D, ~CHORD:D/8.@all[Tie]!D, CHORD:D/16@all[Up]!D, CHORD:D/8@all[Down]!D, CHORD:D/16@all[Down]!D, CHORD:D/16@all[Up]!D" },
                { chord: "G", notes: "CHORD:G/w@all[Down]!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l16-strum-ex1",
              session: 16,
              title: "Strumming Exercise #1: G - C - G (p. 87)",
              page: "p. 87",
              timeSignature: [4, 4],
              bpm: { slow: 58, med: 76, goal: 96 },
              chord: "G",
              chordsUsed: ["G", "C"],
              directions: "Lesson Book p. 87 #1: 4 bars of G into 4 bars of C using the tied 16th-note groove, ending on whole-diamond G.",
              measures: [
                { chord: "G", notes: "CHORD:G/8.@all[Down]!G, CHORD:G/16~@all[Up]!G, ~CHORD:G/8@all[Tie]!G, CHORD:G/8~@all[Down]!G, ~CHORD:G/8.@all[Tie]!G, CHORD:G/16@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "G", notes: "CHORD:G/8.@all[Down]!G, CHORD:G/16~@all[Up]!G, ~CHORD:G/8@all[Tie]!G, CHORD:G/8~@all[Down]!G, ~CHORD:G/8.@all[Tie]!G, CHORD:G/16@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "G", notes: "CHORD:G/8.@all[Down]!G, CHORD:G/16~@all[Up]!G, ~CHORD:G/8@all[Tie]!G, CHORD:G/8~@all[Down]!G, ~CHORD:G/8.@all[Tie]!G, CHORD:G/16@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "G", notes: "CHORD:G/8.@all[Down]!G, CHORD:G/16~@all[Up]!G, ~CHORD:G/8@all[Tie]!G, CHORD:G/8~@all[Down]!G, ~CHORD:G/8.@all[Tie]!G, CHORD:G/16@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "C", notes: "CHORD:C/8.@all[Down]!C, CHORD:C/16~@all[Up]!C, ~CHORD:C/8@all[Tie]!C, CHORD:C/8~@all[Down]!C, ~CHORD:C/8.@all[Tie]!C, CHORD:C/16@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "C", notes: "CHORD:C/8.@all[Down]!C, CHORD:C/16~@all[Up]!C, ~CHORD:C/8@all[Tie]!C, CHORD:C/8~@all[Down]!C, ~CHORD:C/8.@all[Tie]!C, CHORD:C/16@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "C", notes: "CHORD:C/8.@all[Down]!C, CHORD:C/16~@all[Up]!C, ~CHORD:C/8@all[Tie]!C, CHORD:C/8~@all[Down]!C, ~CHORD:C/8.@all[Tie]!C, CHORD:C/16@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "C", notes: "CHORD:C/8.@all[Down]!C, CHORD:C/16~@all[Up]!C, ~CHORD:C/8@all[Tie]!C, CHORD:C/8~@all[Down]!C, ~CHORD:C/8.@all[Tie]!C, CHORD:C/16@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "G", notes: "CHORD:G/w@all[Down]!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l16-strum-ex2",
              session: 16,
              title: "Strumming Exercise #2: E - F#m - A - B7 - E (p. 87)",
              page: "p. 87",
              timeSignature: [4, 4],
              bpm: { slow: 58, med: 76, goal: 96 },
              chord: "E",
              chordsUsed: ["E", "F#m", "A", "B7"],
              directions: "Lesson Book p. 87 #2: Two bars per chord across E - F#m - A - B7, resolving to E.",
              measures: [
                { chord: "E", notes: "CHORD:E/8.@all[Down]!E, CHORD:E/16~@all[Up]!E, ~CHORD:E/8@all[Tie]!E, CHORD:E/8~@all[Down]!E, ~CHORD:E/8.@all[Tie]!E, CHORD:E/16@all[Up]!E, CHORD:E/q@all[Down]!E" },
                { chord: "E", notes: "CHORD:E/8.@all[Down]!E, CHORD:E/16~@all[Up]!E, ~CHORD:E/8@all[Tie]!E, CHORD:E/8~@all[Down]!E, ~CHORD:E/8.@all[Tie]!E, CHORD:E/16@all[Up]!E, CHORD:E/q@all[Down]!E" },
                { chord: "F#m", notes: "CHORD:F#m/8.@all[Down]!F#m, CHORD:F#m/16~@all[Up]!F#m, ~CHORD:F#m/8@all[Tie]!F#m, CHORD:F#m/8~@all[Down]!F#m, ~CHORD:F#m/8.@all[Tie]!F#m, CHORD:F#m/16@all[Up]!F#m, CHORD:F#m/q@all[Down]!F#m" },
                { chord: "F#m", notes: "CHORD:F#m/8.@all[Down]!F#m, CHORD:F#m/16~@all[Up]!F#m, ~CHORD:F#m/8@all[Tie]!F#m, CHORD:F#m/8~@all[Down]!F#m, ~CHORD:F#m/8.@all[Tie]!F#m, CHORD:F#m/16@all[Up]!F#m, CHORD:F#m/q@all[Down]!F#m" },
                { chord: "A", notes: "CHORD:A/8.@all[Down]!A, CHORD:A/16~@all[Up]!A, ~CHORD:A/8@all[Tie]!A, CHORD:A/8~@all[Down]!A, ~CHORD:A/8.@all[Tie]!A, CHORD:A/16@all[Up]!A, CHORD:A/q@all[Down]!A" },
                { chord: "A", notes: "CHORD:A/8.@all[Down]!A, CHORD:A/16~@all[Up]!A, ~CHORD:A/8@all[Tie]!A, CHORD:A/8~@all[Down]!A, ~CHORD:A/8.@all[Tie]!A, CHORD:A/16@all[Up]!A, CHORD:A/q@all[Down]!A" },
                { chord: "B7", notes: "CHORD:B7/8.@all[Down]!B7, CHORD:B7/16~@all[Up]!B7, ~CHORD:B7/8@all[Tie]!B7, CHORD:B7/8~@all[Down]!B7, ~CHORD:B7/8.@all[Tie]!B7, CHORD:B7/16@all[Up]!B7, CHORD:B7/q@all[Down]!B7" },
                { chord: "B7", notes: "CHORD:B7/8.@all[Down]!B7, CHORD:B7/16~@all[Up]!B7, ~CHORD:B7/8@all[Tie]!B7, CHORD:B7/8~@all[Down]!B7, ~CHORD:B7/8.@all[Tie]!B7, CHORD:B7/16@all[Up]!B7, CHORD:B7/q@all[Down]!B7" },
                { chord: "E", notes: "CHORD:E/w@all[Down]!E" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l16-strum-ex3",
              session: 16,
              title: "Strumming Exercise #3: D2 - Bm11 - G2 - Em7 - Asus - D2 (p. 87)",
              page: "p. 87",
              timeSignature: [4, 4],
              bpm: { slow: 58, med: 76, goal: 96 },
              chord: "D2",
              chordsUsed: ["D2", "Bm11", "G2", "Em7", "Asus"],
              directions: "Lesson Book p. 87 #3: Modern acoustic groove with 16th-note Beat 4 turnaround across D2 - Bm11 - G2 - Em7 - Asus - D2.",
              measures: [
                { chord: "D2", notes: "CHORD:D2/8.@all[Down]!D2, CHORD:D2/16~@all[Up]!D2, ~CHORD:D2/8@all[Tie]!D2, CHORD:D2/8~@all[Down]!D2, ~CHORD:D2/8.@all[Tie]!D2, CHORD:D2/16@all[Up]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/16@all[Down]!D2, CHORD:D2/16@all[Up]!D2" },
                { chord: "Bm11", notes: "CHORD:Bm11/8.@all[Down]!Bm11, CHORD:Bm11/16~@all[Up]!Bm11, ~CHORD:Bm11/8@all[Tie]!Bm11, CHORD:Bm11/8~@all[Down]!Bm11, ~CHORD:Bm11/8.@all[Tie]!Bm11, CHORD:Bm11/16@all[Up]!Bm11, CHORD:Bm11/8@all[Down]!Bm11, CHORD:Bm11/16@all[Down]!Bm11, CHORD:Bm11/16@all[Up]!Bm11" },
                { chord: "G2", notes: "CHORD:G2/8.@all[Down]!G2, CHORD:G2/16~@all[Up]!G2, ~CHORD:G2/8@all[Tie]!G2, CHORD:G2/8~@all[Down]!G2, ~CHORD:G2/8.@all[Tie]!G2, CHORD:G2/16@all[Up]!G2, CHORD:G2/8@all[Down]!G2, CHORD:G2/16@all[Down]!G2, CHORD:G2/16@all[Up]!G2" },
                { chord: "Em7", notes: "CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/q@all[Down]!Em7, CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/q@all[Down]!Asus" },
                { chord: "D2", notes: "CHORD:D2/w@all[Down]!D2" }
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs (Session 16)",
          pdfPage: 87,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l16-rolling-along",
              session: 16,
              title: "Song: Rolling Along",
              page: "p. 87",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 78, goal: 96 },
              chord: "G2",
              chordsUsed: ["G2", "C2", "D2", "Em7", "Am7", "Dsus"],
              directions: "Relaxed Acoustic Feel (CD #4 Track 11): Sustain dotted-8th + 16th groove across G2, C2, D2, Em7, Am7, and Dsus.",
              measures: [
                { chord: "G2", notes: "CHORD:G2/8.@all[Down]!G2, CHORD:G2/16@all[Up]~!G2, CHORD:G2/q@all[Tie]!G2, CHORD:G2/8.@all[Down]!G2, CHORD:G2/16@all[Up]~!G2, CHORD:G2/q@all[Tie]!G2" },
                { chord: "G2", notes: "CHORD:G2/8.@all[Down]!G2, CHORD:G2/16@all[Up]~!G2, CHORD:G2/q@all[Tie]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2" },
                { chord: "G2", notes: "CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2" },
                { chord: "G2", notes: "CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2" },
                { chord: "C2", notes: "CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2" },
                { chord: "C2", notes: "CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2" },
                { chord: "D2", notes: "CHORD:D2/8.@all[Down]!D2, CHORD:D2/16@all[Up]!D2, R/q, R/h" },
                { chord: "C2", notes: "CHORD:C2/8.@all[Down]!C2, CHORD:C2/16@all[Up]!C2, R/q, R/h" },
                { chord: "Em7", notes: "CHORD:Em7/8.@all[Down]!Em7, CHORD:Em7/16@all[Up]!Em7, CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/8.@all[Down]!Em7, CHORD:Em7/16@all[Up]!Em7, CHORD:Em7/q@all[Down]!Em7" },
                { chord: "Em7", notes: "CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/q@all[Down]!Em7" },
                { chord: "D2", notes: "CHORD:D2/8.@all[Down]!D2, CHORD:D2/16@all[Up]!D2, R/q, R/h" },
                { chord: "C2", notes: "CHORD:C2/8.@all[Down]!C2, CHORD:C2/16@all[Up]!C2, R/q, R/h" },
                { chord: "Am7", notes: "CHORD:Am7/8.@all[Down]!Am7, CHORD:Am7/16@all[Up]!Am7, CHORD:Am7/q@all[Down]!Am7, CHORD:Am7/8.@all[Down]!Am7, CHORD:Am7/16@all[Up]!Am7, CHORD:Am7/q@all[Down]!Am7" },
                { chord: "Dsus", notes: "CHORD:Dsus/w@all[Down]!Dsus" },
                { chord: "G2", notes: "CHORD:G2/w@all[Down]!G2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l16-little-rocky",
              keySignature: "D",
              session: 16,
              title: "Song: A Little Bit Rocky",
              page: "p. 88",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 110 },
              chord: "A",
              chordsUsed: ["A", "G", "D", "Dsus", "Bm", "G5", "G2", "D5"],
              directions: "Aggressive Acoustic (CD #4 Track 12): Punchy 8th-and-16th acoustic rock riff (A - G - D - Dsus - D).",
              measures: [
                { chord: "A", notes: "CHORD:A/8@all[Down]!A, R/q, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G, R/q" },
                { chord: "D", notes: "CHORD:D/8.@all[Down]!D, CHORD:Dsus/16@all[Up]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:D/8@all[Up]!D, CHORD:D/8.@all[Down]!D, CHORD:Dsus/16@all[Up]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:D/16@all[Up]!D, CHORD:D/16@all[Down]!D" },
                { chord: "A", notes: "CHORD:A/8@all[Down]!A, R/q, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G, R/q" },
                { chord: "D", notes: "CHORD:D/8.@all[Down]!D, CHORD:Dsus/16@all[Up]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:D/8@all[Up]!D, CHORD:D/8.@all[Down]!D, CHORD:Dsus/16@all[Up]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:D/16@all[Up]!D, CHORD:D/16@all[Down]!D" },
                { chord: "A", notes: "CHORD:A/q@all[Down]!A, R/q, CHORD:G/q@all[Down]!G, R/q" },
                { chord: "Bm", notes: "CHORD:Bm/8.@all[Down]!Bm, CHORD:Bm/16@all[Up]!Bm, CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A, CHORD:Bm/8.@all[Down]!Bm, CHORD:Bm/16@all[Up]!Bm, CHORD:Bm/16@all[Down]!Bm, CHORD:Bm/16@all[Up]!Bm, CHORD:Bm/8@all[Down]!Bm" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, R/q, CHORD:A/q@all[Down]!A, R/q" },
                { chord: "D", notes: "CHORD:D/8.@all[Down]!D, CHORD:Dsus/16@all[Up]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:D/8@all[Up]!D, CHORD:D/8@all[Down]!D, CHORD:D/16@all[Up]!D, CHORD:D/16@all[Down]!D, CHORD:D/8@all[Up]!D, CHORD:D/8@all[Down]!D" },
                { chord: "Bm", notes: "CHORD:Bm/8@all[Down]!Bm, CHORD:Bm/8@all[Up]!Bm, CHORD:Bm/8@all[Down]!Bm, CHORD:Bm/8@all[Up]!Bm, CHORD:Bm/8@all[Down]!Bm, CHORD:Bm/8@all[Up]!Bm, CHORD:Bm/8@all[Down]!Bm, CHORD:Bm/8@all[Up]!Bm" },
                { chord: "G5", notes: "CHORD:G5/q@all[Down]!G5, CHORD:G5/q@all[Down]!G5, CHORD:G5/q@all[Down]!G5, CHORD:G5/q@all[Down]!G5" },
                { chord: "Bm", notes: "CHORD:Bm/q@all[Down]!Bm, CHORD:Bm/q@all[Down]!Bm, CHORD:Bm/q@all[Down]!Bm, CHORD:Bm/q@all[Down]!Bm" },
                { chord: "G2", notes: "CHORD:G2/8@all[Down]!G2, CHORD:G2/8@all[Up]!G2, CHORD:G2/8@all[Down]!G2, CHORD:G2/8@all[Up]!G2, CHORD:A/q@all[Down]!A, R/q" },
                { chord: "D5", notes: "CHORD:D5/w@all[Down]!D5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l16-electric-funk",
              session: 16,
              title: "Song: Electric Funk",
              page: "p. 88",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 108 },
              chord: "G5",
              chordsUsed: ["G5", "F2"],
              directions: "Medium Funk Groove (CD #4 Track 13): Syncopated 16th-note stabs (G5 & F2) followed by a funky minor-pentatonic bassline riff.",
              measures: [
                { chord: "G5", notes: "CHORD:G5/8.@all[Down]!G5, CHORD:F2/16@all[Up]!F2, R/q, R/h" },
                { chord: "G5", notes: "CHORD:G5/8.@all[Down]!G5, CHORD:F2/16@all[Up]!F2, R/q, R/h" },
                { chord: "G5", notes: "CHORD:G5/8.@all[Down]!G5, CHORD:F2/16@all[Up]!F2, R/q, R/h" },
                { chord: "G5", notes: "CHORD:G5/8.@all[Down]!G5, CHORD:F2/16@all[Up]!F2, R/q, R/h" },
                { chord: "G5", notes: "G2/8@6:3, G2/8@6:3, Bb2/8@5:1, C3/8@5:3, D3/8@5:5, F3/8@4:3, G3/8@4:5, A3/8@3:2" },
                { chord: "F2", notes: "CHORD:F2/8.@all[Down]!F2, CHORD:F2/16@all[Up]!F2, R/q, R/h" },
                { chord: "G5", notes: "G2/8@6:3, G2/8@6:3, Bb2/8@5:1, C3/8@5:3, D3/8@5:5, F3/8@4:3, G3/8@4:5, A3/8@3:2" },
                { chord: "G5", notes: "Bb3/8@3:3, A3/8@3:2, G3/8@4:5, F3/8@4:3, D3/8@5:5, C3/8@5:3, Bb2/8@5:1, G2/8@6:3" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 17: GOING BEYOND THE FIRST POSITION (Book pp. 89-92)
    // =========================================================================
    {
      sessionNumber: 17,
      sessionTitle: "Session 17: Beyond the First Position",
      sessionSubtitle: "7 three-note-per-string scale forms, 7th chord formulas & Pop Ballad / ZZ Shuffle",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Three-Note-Per-String Scales & Triplet Practice",
          pdfPage: 89,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l17-3nps-all",
              keySignature: "F",
              session: 17,
              title: "Triplet Scale Practice (F Major Forms 1-7)",
              page: "p. 91",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 76, goal: 100 },
              chord: "F",
              chordsUsed: ["F", "Gm7", "Am7", "Bbmaj7", "Dm7", "C7"],
              directions: "CD #5 Tracks 2-4: Play all 7 three-note-per-string forms in F Major as smooth eighth-note triplets up and down the neck.",
              measures: [
                // Form 1
                { chord: "F", notes: "F2/8t@6:1, G2/8t@6:3, A2/8t@6:5, Bb2/8t@5:1!Gm7, C3/8t@5:3, D3/8t@5:5, E3/8t@4:2!Am7, F3/8t@4:3, G3/8t@4:5, A3/8t@3:2, Bb3/8t@3:3, C4/8t@3:5" },
                { chord: "Bbmaj7", notes: "D4/8t@2:3, E4/8t@2:5, F4/8t@2:6, G4/8t@1:3, A4/8t@1:5, Bb4/8t@1:6, C5/h@1:8" },
                { chord: "Am7", notes: "Bb4/8t@1:6, A4/8t@1:5, G4/8t@1:3, F4/8t@2:6, E4/8t@2:5, D4/8t@2:3, C4/8t@3:5!Gm7, Bb3/8t@3:3, A3/8t@3:2, G3/8t@4:5, F3/8t@4:3, E3/8t@4:2" },
                { chord: "F", notes: "D3/8t@5:5, C3/8t@5:3, Bb2/8t@5:1, A2/8t@6:5, G2/8t@6:3, F2/8t@6:1, F2/h@6:1" },
                // Form 2
                { chord: "Gm7", notes: "G2/8t@6:3, A2/8t@6:5, Bb2/8t@6:6, C3/8t@5:3!Dm7, D3/8t@5:5, E3/8t@5:7, F3/8t@4:3!Am7, G3/8t@4:5, A3/8t@4:7, Bb3/8t@3:3, C4/8t@3:5, D4/8t@3:7" },
                { chord: "Bbmaj7", notes: "E4/8t@2:5, F4/8t@2:6, G4/8t@2:8, A4/8t@1:5, Bb4/8t@1:6, C5/8t@1:8, D5/h@1:10" },
                { chord: "Am7", notes: "C5/8t@1:8, Bb4/8t@1:6, A4/8t@1:5, G4/8t@2:8, F4/8t@2:6, E4/8t@2:5, D4/8t@3:7!Gm7, C4/8t@3:5, Bb3/8t@3:3, A3/8t@4:7, G3/8t@4:5, F3/8t@4:3" },
                { chord: "C7", notes: "E3/8t@5:7, D3/8t@5:5, C3/8t@5:3, Bb2/8t@6:6, A2/8t@6:5, G2/8t@6:3, G2/h@6:3" },
                // Form 3
                { chord: "F", notes: "A2/8t@6:5, Bb2/8t@6:6, C3/8t@6:8, D3/8t@5:5!Gm7, E3/8t@5:7, F3/8t@5:8, G3/8t@4:5!Dm7, A3/8t@4:7, Bb3/8t@4:8, C4/8t@3:5, D4/8t@3:7, E4/8t@3:9" },
                { chord: "Am7", notes: "F4/8t@2:6, G4/8t@2:8, A4/8t@2:10, Bb4/8t@1:6!Bbmaj7, C5/8t@1:8, D5/8t@1:10, E5/h@1:12" },
                { chord: "Am7", notes: "D5/8t@1:10, C5/8t@1:8, Bb4/8t@1:6, A4/8t@2:10, G4/8t@2:8, F4/8t@2:6, E4/8t@3:9!Gm7, D4/8t@3:7, C4/8t@3:5, Bb3/8t@4:8, A3/8t@4:7, G3/8t@4:5" },
                { chord: "F", notes: "F3/8t@5:8, E3/8t@5:7, D3/8t@5:5, C3/8t@6:8, Bb2/8t@6:6, A2/8t@6:5, A2/h@6:5" },
                // Form 4
                { chord: "Gm7", notes: "Bb2/8t@6:6, C3/8t@6:8, D3/8t@6:10, E3/8t@5:7!Dm7, F3/8t@5:8, G3/8t@5:10, A3/8t@4:7!Am7, Bb3/8t@4:8, C4/8t@4:10, D4/8t@3:7, E4/8t@3:9, F4/8t@3:10" },
                { chord: "Bbmaj7", notes: "G4/8t@2:8, A4/8t@2:10, Bb4/8t@2:11, C5/8t@1:8, D5/8t@1:10, E5/8t@1:12, F5/h@1:13" },
                { chord: "Am7", notes: "E5/8t@1:12, D5/8t@1:10, C5/8t@1:8, Bb4/8t@2:11, A4/8t@2:10, G4/8t@2:8, F4/8t@3:10!Gm7, E4/8t@3:9, D4/8t@3:7, C4/8t@4:10, Bb3/8t@4:8, A3/8t@4:7" },
                { chord: "C7", notes: "G3/8t@5:10, F3/8t@5:8, E3/8t@5:7, D3/8t@6:10, C3/8t@6:8, Bb2/8t@6:6, Bb2/h@6:6" },
                // Form 5
                { chord: "F", notes: "C3/8t@6:8, D3/8t@6:10, E3/8t@6:12, F3/8t@5:8!Gm7, G3/8t@5:10, A3/8t@5:12, Bb3/8t@4:8!Dm7, C4/8t@4:10, D4/8t@4:12, E4/8t@3:9, F4/8t@3:10, G4/8t@3:12" },
                { chord: "Am7", notes: "A4/8t@2:10, Bb4/8t@2:11, C5/8t@2:13, D5/8t@1:10, E5/8t@1:12, F5/8t@1:13, G5/h@1:15" },
                { chord: "Dm7", notes: "F5/8t@1:13, E5/8t@1:12, D5/8t@1:10, C5/8t@2:13, Bb4/8t@2:11, A4/8t@2:10, G4/8t@3:12!Gm7, F4/8t@3:10, E4/8t@3:9, D4/8t@4:12, C4/8t@4:10, Bb3/8t@4:8" },
                { chord: "C7", notes: "A3/8t@5:12, G3/8t@5:10, F3/8t@5:8, E3/8t@6:12, D3/8t@6:10, C3/8t@6:8, C3/h@6:8" },
                // Form 6
                { chord: "Gm7", notes: "D3/8t@6:10, E3/8t@6:12, F3/8t@6:13, G3/8t@5:10!Am7, A3/8t@5:12, Bb3/8t@5:13, C4/8t@4:10!Gm7, D4/8t@4:12, E4/8t@4:14, F4/8t@3:10!Am7, G4/8t@3:12, A4/8t@3:14" },
                { chord: "Gm7", notes: "Bb4/8t@2:11, C5/8t@2:13, D5/8t@2:15, E5/8t@1:12, F5/8t@1:13, G5/8t@1:15, A5/h@1:17" },
                { chord: "Gm7", notes: "G5/8t@1:15, F5/8t@1:13, E5/8t@1:12, D5/8t@2:15, C5/8t@2:13, Bb4/8t@2:11, A4/8t@3:14!Am7, G4/8t@3:12, F4/8t@3:10, E4/8t@4:14, D4/8t@4:12, C4/8t@4:10" },
                { chord: "Bbmaj7", notes: "Bb3/8t@5:13, A3/8t@5:12, G3/8t@5:10, F3/8t@6:13, E3/8t@6:12, D3/8t@6:10, D3/h@6:10" },
                // Form 7
                { chord: "Am7", notes: "E3/8t@6:12, F3/8t@6:13, G3/8t@6:15, A3/8t@5:12!Bbmaj7, Bb3/8t@5:13, C4/8t@5:15, D4/8t@4:12!Am7, E4/8t@4:14, F4/8t@4:15, G4/8t@3:12, A4/8t@3:14, Bb4/8t@3:15" },
                { chord: "Bbmaj7", notes: "C5/8t@2:13, D5/8t@2:15, E5/8t@2:17, F5/8t@1:13, G5/8t@1:15, A5/8t@1:17, Bb5/h@1:18" },
                { chord: "Am7", notes: "A5/8t@1:17, G5/8t@1:15, F5/8t@1:13, E5/8t@2:17, D5/8t@2:15, C5/8t@2:13, Bb4/8t@3:15!Gm7, A4/8t@3:14, G4/8t@3:12, F4/8t@4:15, E4/8t@4:14, D4/8t@4:12" },
                { chord: "C7", notes: "C4/8t@5:15, Bb3/8t@5:13, A3/8t@5:12, G3/8t@6:15, F3/8t@6:13, E3/8t@6:12, F2/h@6:1" }
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs (Session 17)",
          pdfPage: 92,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l17-pop-ballad",
              session: 17,
              title: "Song: Pop Ballad Groove",
              page: "p. 92",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 74, goal: 88 },
              chord: "C2",
              chordsUsed: ["C2", "Fmaj7", "Dm7", "Gsus", "Am7", "Em7", "Asus", "D2", "Gmaj7"],
              directions: "Slow Ballad (CD #5 Track 5): Play chords, 1st/2nd endings, and modulate up to D major (D2 - Gmaj7 - Em7 - Asus).",
              measures: [
                { chord: "C2", notes: "CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2" },
                { chord: "C2", notes: "CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2" },
                { chord: "Fmaj7", notes: "CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7" },
                { chord: "Fmaj7", notes: "CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7" },
                { chord: "C2", notes: "CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2" },
                { chord: "C2", notes: "CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2" },
                { chord: "Dm7", notes: "CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7" },
                { chord: "Gsus", notes: "CHORD:Gsus/q@all!Gsus, CHORD:Gsus/q@all!Gsus, CHORD:Gsus/q@all!Gsus, CHORD:Gsus/q@all!Gsus" },
                { chord: "Am7", notes: "CHORD:Am7/q.@all!Am7, CHORD:Am7/8@all~!Am7, CHORD:Am7/h@all!Am7" },
                { chord: "Em7", notes: "CHORD:Em7/q.@all!Em7, CHORD:Em7/8@all~!Em7, CHORD:Em7/h@all!Em7" },
                { chord: "Am7", notes: "CHORD:Am7/q.@all!Am7, CHORD:Am7/8@all~!Am7, CHORD:Am7/h@all!Am7" },
                { chord: "Fmaj7", notes: "CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7" },
                { chord: "Am7", notes: "CHORD:Am7/q.@all!Am7, CHORD:Am7/8@all~!Am7, CHORD:Am7/h@all!Am7" },
                { chord: "Em7", notes: "CHORD:Em7/q.@all!Em7, CHORD:Em7/8@all~!Em7, CHORD:Em7/h@all!Em7" },
                { chord: "Dm7", notes: "CHORD:Dm7/q.@all!Dm7, CHORD:Dm7/8@all~!Dm7, CHORD:Dm7/h@all!Dm7" },
                { chord: "Gsus", notes: "CHORD:Gsus/q@all!Gsus, CHORD:Gsus/q@all!Gsus, CHORD:Gsus/q@all!Gsus, CHORD:Gsus/q@all!Gsus" },
                { chord: "Gsus", notes: "CHORD:Gsus/h@all!Gsus, CHORD:Asus/h@all!Asus" },
                { chord: "D2", notes: "CHORD:D2/q@all!D2, CHORD:D2/q@all!D2, CHORD:D2/q@all!D2, CHORD:D2/q@all!D2" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7" },
                { chord: "D2", notes: "CHORD:D2/q@all!D2, CHORD:D2/q@all!D2, CHORD:D2/q@all!D2, CHORD:D2/q@all!D2" },
                { chord: "Em7", notes: "CHORD:Em7/h@all!Em7, CHORD:Asus/h@all!Asus" },
                { chord: "D2", notes: "CHORD:D2/w@all!D2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l17-zz-shuffle",
              session: 17,
              title: "Song: ZZ Shuffle",
              page: "p. 92",
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 105, goal: 132 },
              chord: "E5",
              chordsUsed: ["E5", "C5", "D5"],
              directions: "Rock Shuffle (CD #5 Track 6): Drive E5 power chords then lock in the classic C5 -> D5 -> E5 turnaround stops.",
              measures: [
                { chord: "E5", notes: "CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5" },
                { chord: "E5", notes: "CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5" },
                { chord: "E5", notes: "CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5" },
                { chord: "C5", notes: "CHORD:C5/q.@all!C5, CHORD:D5/8@all~!D5, CHORD:D5/q.@all!D5, CHORD:E5/8@all~!E5" },
                { chord: "E5", notes: "CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5" },
                { chord: "E5", notes: "CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5" },
                { chord: "E5", notes: "CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5" },
                { chord: "C5", notes: "CHORD:C5/q.@all!C5, CHORD:D5/8@all~!D5, CHORD:D5/q.@all!D5, CHORD:E5/8@all~!E5" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 18: JAZZ (Book pp. 93-97)
    // =========================================================================
    {
      sessionNumber: 18,
      sessionTitle: "Session 18: Jazz",
      sessionSubtitle: "Color tones, ii-V-I jazz progressions, 9ths/13ths, Swingin & Jazz Blues",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Jazz Harmony, Color Tones & ii-V Progressions",
          pdfPage: 94,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l18-color-tones",
              session: 18,
              title: "Adding Color Tones (Cmaj7 - Am11 - Dm9 - G9)",
              page: "p. 94",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Cmaj7",
              chordsUsed: ["Cmaj7", "Am11", "Dm9", "G9"],
              directions: "Compare basic C - Am - Dm - G against colorful jazz voicings: Cmaj7 - Am11 - Dm9 - G9.",
              measures: [
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7" },
                { chord: "Am11", notes: "CHORD:Am11/q@all!Am11, CHORD:Am11/q@all!Am11, CHORD:Am11/q@all!Am11, CHORD:Am11/q@all!Am11" },
                { chord: "Dm9", notes: "CHORD:Dm9/q@all!Dm9, CHORD:Dm9/q@all!Dm9, CHORD:Dm9/q@all!Dm9, CHORD:Dm9/q@all!Dm9" },
                { chord: "G9", notes: "CHORD:G9/q@all!G9, CHORD:G9/q@all!G9, CHORD:G9/q@all!G9, CHORD:G9/q@all!G9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l18-iiv-3",
              session: 18,
              title: "Adding ii-V Progressions (Cmaj7 - Gm7-C7 - Fmaj7 - Dm7-G7)",
              page: "p. 95",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Cmaj7",
              chordsUsed: ["Cmaj7", "Gm7", "C7", "Fmaj7", "Dm7", "G7"],
              directions: "Ex. 3: Target Fmaj7 with its ii-V (Gm7 - C7) and return to Cmaj7 with its ii-V (Dm7 - G7).",
              measures: [
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7" },
                { chord: "Gm7", notes: "CHORD:Gm7/q@all!Gm7, CHORD:Gm7/q@all!Gm7, CHORD:C7/q@all!C7, CHORD:C7/q@all!C7" },
                { chord: "Fmaj7", notes: "CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7" },
                { chord: "Dm7", notes: "CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7, CHORD:G7/q@all!G7, CHORD:G7/q@all!G7" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/w@all!Cmaj7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l18-dom-color",
              session: 18,
              title: "Jazz Extensions: Cm9 - F13 - Bbmaj13 - G+7 - Cm9",
              page: "p. 95",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Cm9",
              chordsUsed: ["Cm9", "F13", "Bbmaj13", "G+7"],
              directions: "Ex. 6: Adding color tones to everything in a Bb ii-V-I turnaround with G+7.",
              measures: [
                { chord: "Cm9", notes: "CHORD:Cm9/q@all!Cm9, CHORD:Cm9/q@all!Cm9, CHORD:Cm9/q@all!Cm9, CHORD:Cm9/q@all!Cm9" },
                { chord: "F13", notes: "CHORD:F13/q@all!F13, CHORD:F13/q@all!F13, CHORD:F13/q@all!F13, CHORD:F13/q@all!F13" },
                { chord: "Bbmaj13", notes: "CHORD:Bbmaj13/q@all!Bbmaj13, CHORD:Bbmaj13/q@all!Bbmaj13, CHORD:Bbmaj13/q@all!Bbmaj13, CHORD:Bbmaj13/q@all!Bbmaj13" },
                { chord: "G+7", notes: "CHORD:G+7/q@all!G+7, CHORD:G+7/q@all!G+7, CHORD:G+7/q@all!G+7, CHORD:G+7/q@all!G+7" },
                { chord: "Cm9", notes: "CHORD:Cm9/w@all!Cm9" }
              ]
            })
          ]
        },
        {
          topicTitle: "Jazz Repertoire (Session 18)",
          pdfPage: 96,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l18-swingin",
              session: 18,
              title: "Song: Swingin",
              page: "p. 96",
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 108, goal: 132 },
              chord: "Cmaj7",
              chordsUsed: ["Cmaj7", "E7", "A7", "Dm", "Am", "D7", "Dm7", "G7", "F", "Fm"],
              directions: "Medium Swing (CD #5 Tracks 7-8): Play the melody with quarter-note triplets, then comp and solo over the 32-bar AABA form.",
              measures: [
                { chord: "Cmaj7", notes: "G3/8, A3/8, B3/8, D4/8~, ~D4/h" },
                { chord: "Cmaj7", notes: "~D4/h, C4/qt, B3/qt, A3/qt" },
                { chord: "E7", notes: "B3/8, G#3/8~, ~G#3/h." },
                { chord: "E7", notes: "~G#3/w" },
                { chord: "A7", notes: "E3/8, G3/8, A3/8, C4/8~, ~C4/h" },
                { chord: "A7", notes: "~C4/q, R/q, B3/qt, A3/qt, C4/qt" },
                { chord: "Dm", notes: "B3/h, A3/h~" },
                { chord: "Dm", notes: "~A3/w" },
                { chord: "E7", notes: "B3/8, Bb3/8, A3/8, E3/8~, ~E3/h" },
                { chord: "E7", notes: "~E3/h, G3/qt, G#3/qt, B3/qt" },
                { chord: "Am", notes: "D4/h, C4/h~" },
                { chord: "Am", notes: "~C4/w" },
                { chord: "D7", notes: "C4/8, Bb3/8, A3/8, C4/8~, ~C4/h" },
                { chord: "D7", notes: "~C4/h, B3/qt, A3/qt, C4/qt" },
                { chord: "Dm7", notes: "B3/w" },
                { chord: "G7", notes: "D4/w" },
                { chord: "Cmaj7", notes: "G3/8, A3/8, B3/8, D4/8~, ~D4/h" },
                { chord: "Cmaj7", notes: "~D4/h, C4/qt, B3/qt, A3/qt" },
                { chord: "E7", notes: "B3/8, G#3/8~, ~G#3/h." },
                { chord: "E7", notes: "~G#3/w" },
                { chord: "A7", notes: "E3/8, G3/8, A3/8, C4/8~, ~C4/h" },
                { chord: "A7", notes: "~C4/q, R/q, B3/qt, A3/qt, C4/qt" },
                { chord: "Dm", notes: "E4/w~" },
                { chord: "Dm", notes: "~E4/w" },
                { chord: "F", notes: "F4/h, E4/qt, D4/qt, C4/qt" },
                { chord: "Fm", notes: "C4/q, R/q, A3/qt, B3/qt, C4/qt" },
                { chord: "Cmaj7", notes: "B3/h, A3/qt, G3/qt, E3/qt" },
                { chord: "A7", notes: "F3/h., D3/q" },
                { chord: "Dm7", notes: "E3/h, C4/h" },
                { chord: "G7", notes: "B3/h, D4/h" },
                { chord: "Cmaj7", notes: "C4/w~" },
                { chord: "Cmaj7", notes: "~C4/w" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l18-jazz-blues",
              keySignature: "F",
              session: 18,
              title: "Song: Jazz Blues (In F)",
              page: "p. 97",
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 100, goal: 114 },
              chord: "F",
              chordsUsed: ["F", "Ab13", "G13", "Gb13", "Bb9", "Cm7", "F7", "D7", "Gm7", "C7", "Bb", "Cm9", "F13", "Bo", "E", "Eb", "Gm9", "C13", "Am7", "Fmaj7", "Eø", "A7", "Dm7", "C#m7", "F7/B", "Bbmaj7", "Bbm6", "D7(#9)", "C+", "Db13", "F9", "F6/9"],
              directions: "Medium Swing (CD #5 Track 9, q = 114): Three 12-bar choruses moving from standard Bb-style F blues changes into chromatic turnaround and minor-ii-V jazz substitutions.",
              measures: [
                // Intro
                { chord: "F", notes: "CHORD:F/q@all!F, R/8, CHORD:Ab13/8@all~!Ab13, CHORD:Ab13/h@all!Ab13" },
                { chord: "G13", notes: "CHORD:G13/h@all!G13, R/8, CHORD:Gb13/8@all~!Gb13, CHORD:Gb13/q@all!Gb13" },
                { chord: "F", notes: "CHORD:F/h.@all!F, CHORD:F/8@all!F, R/8" },
                // Chorus 1
                { chord: "F", notes: "CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:Bb9/8@all!Bb9, CHORD:Bb9/8@all~!Bb9" },
                { chord: "Bb9", notes: "CHORD:Bb9/w@all!Bb9" },
                { chord: "F", notes: "CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F" },
                { chord: "Cm7", notes: "CHORD:Cm7/h@all!Cm7, CHORD:F7/h@all!F7" },
                { chord: "Bb9", notes: "CHORD:Bb9/w@all!Bb9" },
                { chord: "F", notes: "CHORD:F/h@all!F, CHORD:D7/8@all!D7, CHORD:D7/q.@all!D7" },
                { chord: "Gm7", notes: "CHORD:Gm7/q@all!Gm7, CHORD:Gm7/q@all!Gm7, CHORD:Gm7/q@all!Gm7, CHORD:Gm7/q@all!Gm7" },
                { chord: "C7", notes: "CHORD:C7/q@all!C7, CHORD:C7/q@all!C7, CHORD:C7/q@all!C7, CHORD:C7/q@all!C7" },
                { chord: "F", notes: "CHORD:F/q@all!F, R/8, CHORD:Ab13/8@all!Ab13, R/8, CHORD:G13/8@all!G13, R/8, CHORD:Gb13/8@all!Gb13" },
                // Chorus 2 Highlights (Turnaround & Substitutions)
                { chord: "F", notes: "CHORD:F/h@all!F, CHORD:E/q@all!E, CHORD:Eb/q@all!Eb" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "Gm9", notes: "CHORD:Gm9/q@all!Gm9, CHORD:Gm9/q@all!Gm9, CHORD:C13/q@all!C13, CHORD:C13/q@all!C13" },
                { chord: "Am7", notes: "CHORD:Am7/q@all!Am7, CHORD:D7/8@all!D7, R/8, CHORD:Gm7/q@all!Gm7, CHORD:C7/8@all!C7, R/8" },
                // Chorus 3 & Ending
                { chord: "Fmaj7", notes: "CHORD:Fmaj7/w@all!Fmaj7" },
                { chord: "Eø", notes: "CHORD:Eø/h@all!Eø, CHORD:A7/h@all!A7" },
                { chord: "Dm7", notes: "CHORD:Dm7/q@all!Dm7, CHORD:C#m7/q@all!C#m7, CHORD:Cm7/q@all!Cm7, CHORD:F7/B/q@all!F7/B" },
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/w@all!Bbmaj7" },
                { chord: "Bbm6", notes: "CHORD:Bbm6/w@all!Bbm6" },
                { chord: "Am7", notes: "CHORD:Am7/h@all!Am7, CHORD:D7(#9)/h@all!D7(#9)" },
                { chord: "Gm7", notes: "CHORD:Gm7/q@all!Gm7, CHORD:Gm7/q@all!Gm7, CHORD:C+/q@all!C+, CHORD:C+/q@all!C+" },
                { chord: "F6/9", notes: "CHORD:F6/9/w@all!F6/9" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 19: SOLOING (Book pp. 98-101)
    // =========================================================================
    {
      sessionNumber: 19,
      sessionTitle: "Session 19: Soloing & Ear Training",
      sessionSubtitle: "Chord-tone arpeggio soloing, ear training drills & Stevie's Groove",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Chord Tone Soloing & Ear Training",
          pdfPage: 99,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l19-ct-1",
              session: 19,
              title: "Chord Tone Soloing Ex. 1-2 (Cmaj7 - Fmaj7 & II-V-I)",
              page: "p. 99",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Cmaj7",
              chordsUsed: ["Cmaj7", "Fmaj7", "C", "Am", "Dm7", "G7"],
              directions: "Practice spelling chord arpeggio tones over changing harmony (Ex. 1: Cmaj7 - Fmaj7; Ex. 2: C - Am - Dm7 - G7).",
              measures: [
                { chord: "Cmaj7", notes: "C3/q, E3/q, G3/q, B3/q" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7" },
                { chord: "Fmaj7", notes: "F3/q, A3/q, C4/q, E4/q" },
                { chord: "Fmaj7", notes: "CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7" },
                { chord: "C", notes: "C3/q, E3/q, G3/q, R/q" },
                { chord: "Am", notes: "A3/q, C4/q, E4/q, R/q" },
                { chord: "Dm7", notes: "D3/q, F3/q, A3/q, C4/q" },
                { chord: "G7", notes: "G3/q, B3/q, D4/q, F4/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l19-ct-3-5",
              session: 19,
              title: "Chord Tone Soloing Ex. 3-5 (Jazz, Rock & Soft Rock Guides)",
              page: "p. 99",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 108 },
              chord: "C",
              chordsUsed: ["C", "Am", "Dm7", "G7", "C2", "Am9", "Dm9", "G2", "Cmaj9", "Am7", "G"],
              directions: "Memorize the target chord tones for Ex. 3 Jazz (C - Am - Dm7 - G7), Ex. 4 Rock (C2 - Am9 - Dm9 - G2), and Ex. 5 Soft Rock (Cmaj9 - Am7 - Dm7 - G).",
              measures: [
                { chord: "C", notes: "C3/q, E3/q, G3/q, B3/q" },
                { chord: "Am", notes: "A3/q, C4/q, E4/q, G4/q" },
                { chord: "Dm7", notes: "D3/q, F3/q, A3/q, C4/q" },
                { chord: "G7", notes: "G3/q, B3/q, D4/q, F4/q" },
                { chord: "C2", notes: "C3/q, D3/q, E3/q, G3/q" },
                { chord: "Am9", notes: "A3/q, B3/q, C4/q, E4/q" },
                { chord: "Dm9", notes: "D3/q, E3/q, F3/q, A3/q" },
                { chord: "G2", notes: "G3/q, A3/q, B3/q, D4/q" },
                { chord: "Cmaj9", notes: "C3/8, D3/8, E3/8, G3/8, B3/q, D4/q" },
                { chord: "Am7", notes: "A3/q, C4/q, E4/q, G4/q" },
                { chord: "Dm7", notes: "D3/q, F3/q, A3/q, C4/q" },
                { chord: "G", notes: "G3/q, B3/q, D4/q, G3/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l19-ear-1-3",
              session: 19,
              title: "Ear Training Progressions 1-3 (Pop, Jazz & Rock)",
              page: "p. 100",
              timeSignature: [4, 4],
              bpm: { slow: 70, med: 90, goal: 112 },
              chord: "C",
              chordsUsed: ["C", "Dm", "G7", "Fmaj7", "Fm7", "C7", "Bbmaj7", "Em7", "Am7", "B7", "Cmaj7", "D2", "Em9"],
              directions: "CD #5 Tracks 10-12: Call-and-response ear training chords across Pop (C-Dm-G7-C), Jazz (Fmaj7-Fm7-C7-Bbmaj7), and Rock (Em7-Am7-Em7-B7-Cmaj7-D2-Em9).",
              measures: [
                { chord: "C", notes: "E3/q, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "Dm", notes: "F3/q, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm" },
                { chord: "G7", notes: "G3/q, CHORD:G7/q@all!G7, CHORD:G7/q@all!G7, CHORD:G7/q@all!G7" },
                { chord: "C", notes: "CHORD:C/w@all!C" },
                { chord: "Fmaj7", notes: "A3/q, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7" },
                { chord: "Fm7", notes: "Ab3/q, CHORD:Fm7/q@all!Fm7, CHORD:Fm7/q@all!Fm7, CHORD:Fm7/q@all!Fm7" },
                { chord: "C7", notes: "CHORD:C7/q@all!C7, CHORD:C7/q@all!C7, CHORD:C7/q@all!C7, CHORD:C7/q@all!C7" },
                { chord: "Bbmaj7", notes: "F3/q, CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Bbmaj7/q@all!Bbmaj7" },
                { chord: "Em7", notes: "E3/q, CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7" },
                { chord: "Am7", notes: "C4/q, CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7" },
                { chord: "B7", notes: "B3/q, CHORD:B7/q@all!B7, CHORD:B7/q@all!B7, CHORD:B7/q@all!B7" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:D2/q@all!D2, CHORD:D2/q@all!D2" },
                { chord: "Em9", notes: "CHORD:Em9/w@all!Em9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l19-stevies-groove",
              session: 19,
              title: "Song: Stevie's Groove",
              page: "p. 101",
              timeSignature: [4, 4],
              bpm: { slow: 58, med: 74, goal: 92 },
              chord: "C",
              chordsUsed: ["C", "Csus", "G", "Gsus", "Am", "F", "Dm"],
              directions: "Slow Blues Rock (CD #5 Track 13): Hendrix/SRV-style chord embellishments (Part A 4x, Part B 2x) with triplet fills.",
              measures: [
                { chord: "C", notes: "C3/q@6:8, C5/8@1:8, C5/8@1:8!Csus, C5/8@1:8!C, R/8, G2/q@6:3!G" },
                { chord: "Gsus", notes: "G4/q@1:3, G4/8@1:3, G4/8~@1:3!G, ~G4/h@1:3" },
                { chord: "Am", notes: "A2/q.@6:5, C4/16t@3:5, D4/16t@3:7, C4/16t@3:5, A3/8@4:7, G3/16t@4:5, A3/16t@4:7, G3/16t@4:5, E3/8@5:7, C3/8@6:8" },
                { chord: "F", notes: "F2/q@6:1, F3/q@4:3, C5/8@1:8, A4/8@2:10, G4/8@2:8, D4/8@3:7" },
                { chord: "Dm", notes: "CHORD:Dm/8.@all!Dm, CHORD:Dm/16@all!Dm, CHORD:Dm/8@all!Dm, CHORD:Dm/8@all~!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm" },
                { chord: "Am", notes: "CHORD:Am/8.@all!Am, CHORD:Am/16@all!Am, CHORD:Am/8@all!Am, CHORD:Am/8@all~!Am, CHORD:Am/q@all!Am, CHORD:Am/q@all!Am" },
                { chord: "Dm", notes: "CHORD:Dm/8.@all!Dm, CHORD:Dm/16@all!Dm, CHORD:Dm/8@all!Dm, CHORD:Dm/8@all~!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm" },
                { chord: "G", notes: "CHORD:G/h.@all!G, R/8, CHORD:F/8@all~!F" },
                { chord: "F", notes: "CHORD:F/w@all!F" },
                { chord: "C", notes: "CHORD:C/w@all!C" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 20: ALL THE CHORDS YOU NEED TO KNOW (Book pp. 102-105)
    // =========================================================================
    {
      sessionNumber: 20,
      sessionTitle: "Session 20: All The Chords You Need",
      sessionSubtitle: "Inversions, alternate bass chords, open drones, altered dominants, Friend & Funky Groove",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Chord Exercises & Finale Repertoire",
          pdfPage: 104,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l20-chord-1",
              keySignature: "G",
              session: 20,
              title: "Chord Exercise 1 (Walking Slash-Bass in G)",
              page: "p. 104",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "G",
              chordsUsed: ["G", "D/F#", "Em", "Dsus", "C2", "G/B", "D"],
              directions: "CD #5 Track 14: Practice smooth descending slash-bass voice leading (G -> D/F# -> Em -> Dsus -> C2 -> G/B).",
              measures: [
                { chord: "G", notes: "CHORD:G/8.@all!G, CHORD:G/16@all!G, CHORD:G/8@all!G, CHORD:G/8@all~!G, CHORD:G/8@all[Tie]!G, CHORD:G/8@all!G, CHORD:G/8@all!G, CHORD:G/16@all!G, CHORD:G/16@all!G" },
                { chord: "D/F#", notes: "CHORD:D/F#/q@all!D/F#, CHORD:D/F#/q@all!D/F#, CHORD:D/F#/q@all!D/F#, CHORD:D/F#/q@all!D/F#" },
                { chord: "Em", notes: "CHORD:Em/q@all!Em, CHORD:Em/q@all!Em, CHORD:Em/q@all!Em, CHORD:Em/q@all!Em" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@all!Dsus, CHORD:Dsus/q@all!Dsus, CHORD:Dsus/q@all!Dsus, CHORD:Dsus/q@all!Dsus" },
                { chord: "C2", notes: "CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2" },
                { chord: "G/B", notes: "CHORD:G/B/q@all!G/B, CHORD:G/B/q@all!G/B, CHORD:G/B/q@all!G/B, CHORD:G/B/q@all!G/B" },
                { chord: "C2", notes: "CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2" },
                { chord: "G/B", notes: "CHORD:G/B/q@all!G/B, CHORD:G/B/q@all!G/B, CHORD:G/B/q@all!G/B, CHORD:G/B/q@all!G/B" },
                { chord: "C2", notes: "CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2, CHORD:C2/q@all!C2" },
                { chord: "G/B", notes: "CHORD:G/B/q@all!G/B, CHORD:G/B/q@all!G/B, CHORD:G/B/q@all!G/B, CHORD:G/B/q@all!G/B" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@all!Dsus, CHORD:Dsus/q@all!Dsus, CHORD:Dsus/q@all!Dsus, CHORD:Dsus/q@all!Dsus" },
                { chord: "D", notes: "CHORD:D/h@all!D, CHORD:D/F#/h@all!D/F#" },
                { chord: "G", notes: "CHORD:G/w@all!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l20-chord-2",
              session: 20,
              title: "Chord Exercise 2 (Cm9 - Fm7 - G+7 - Cm9)",
              page: "p. 105",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Cm9",
              chordsUsed: ["Cm9", "Fm7", "G+7"],
              directions: "CD #5 Track 15: Resolve the altered G+7 (augmented 7th) tension smoothly back to Cm9.",
              measures: [
                { chord: "Cm9", notes: "CHORD:Cm9/8.@all!Cm9, CHORD:Cm9/16@all!Cm9, CHORD:Cm9/8@all!Cm9, CHORD:Cm9/8@all~!Cm9, CHORD:Cm9/8@all[Tie]!Cm9, CHORD:Cm9/8@all!Cm9, CHORD:Cm9/8@all!Cm9, CHORD:Cm9/16@all!Cm9, CHORD:Cm9/16@all!Cm9" },
                { chord: "Cm9", notes: "CHORD:Cm9/q@all!Cm9, CHORD:Cm9/q@all!Cm9, CHORD:Cm9/q@all!Cm9, CHORD:Cm9/q@all!Cm9" },
                { chord: "Fm7", notes: "CHORD:Fm7/q@all!Fm7, CHORD:Fm7/q@all!Fm7, CHORD:Fm7/q@all!Fm7, CHORD:Fm7/q@all!Fm7" },
                { chord: "G+7", notes: "CHORD:G+7/q@all!G+7, CHORD:G+7/q@all!G+7, CHORD:G+7/q@all!G+7, CHORD:G+7/q@all!G+7" },
                { chord: "Cm9", notes: "CHORD:Cm9/w@all!Cm9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l20-friend",
              session: 20,
              title: "Song: Friend",
              page: "p. 105",
              timeSignature: [4, 4],
              bpm: { slow: 72, med: 96, goal: 120 },
              chord: "E5",
              chordsUsed: ["E5", "C#-7", "F#m11", "E", "Esus", "A2", "Bsus", "G#m11"],
              directions: "Up Tempo Acoustic (CD #5 Track 16): Ring open E-B drone voicings (E5, C#-7, F#m11, A2, Bsus, G#m11), then solo in E major.",
              measures: [
                { chord: "E5", notes: "CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5, CHORD:E5/q@all!E5" },
                { chord: "C#-7", notes: "CHORD:C#-7/q@all!C#-7, CHORD:C#-7/q@all!C#-7, CHORD:C#-7/q@all!C#-7, CHORD:C#-7/q@all!C#-7" },
                { chord: "F#m11", notes: "CHORD:F#m11/q@all!F#m11, CHORD:F#m11/q@all!F#m11, CHORD:F#m11/q@all!F#m11, CHORD:F#m11/q@all!F#m11" },
                { chord: "E", notes: "CHORD:E/q@all!E, CHORD:Esus/h@all!Esus, CHORD:E/q@all!E" },
                { chord: "A2", notes: "CHORD:A2/q.@all!A2, CHORD:Bsus/8@all~!Bsus, CHORD:Bsus/h@all!Bsus" },
                { chord: "A2", notes: "CHORD:A2/q.@all!A2, CHORD:Bsus/8@all~!Bsus, CHORD:Bsus/h@all!Bsus" },
                { chord: "F#m11", notes: "CHORD:F#m11/h@all!F#m11, CHORD:G#m11/h@all!G#m11" },
                { chord: "A2", notes: "CHORD:A2/q@all!A2, CHORD:Bsus/q@all!Bsus, CHORD:Bsus/8@all!Bsus, CHORD:Bsus/8@all!Bsus, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l20-funky-groove",
              keySignature: "Eb",
              session: 20,
              title: "Song: Funky Groove (In Eb)",
              page: "p. 105",
              timeSignature: [4, 4],
              bpm: { slow: 68, med: 90, goal: 112 },
              chord: "AbΔ7",
              chordsUsed: ["AbΔ7", "Eb/G", "F-7", "EbΔ7", "Ab/Bb", "G+7", "C-7", "Db/Eb"],
              directions: "Medium Funk (CD #5 Track 17): Tight 16th-note syncopated groove across AbΔ7 - Eb/G - F-7 - EbΔ7 - Ab/Bb, then Part B bridge (AbΔ7 - G+7 - C-7 - Db/Eb).",
              measures: [
                { chord: "AbΔ7", notes: "CHORD:AbΔ7/q@all!AbΔ7, CHORD:AbΔ7/8@all!AbΔ7, CHORD:Eb/G/8@all~!Eb/G, CHORD:Eb/G/h@all!Eb/G" },
                { chord: "F-7", notes: "CHORD:F-7/q@all!F-7, CHORD:F-7/8@all!F-7, CHORD:EbΔ7/8@all~!EbΔ7, CHORD:EbΔ7/h@all!EbΔ7" },
                { chord: "AbΔ7", notes: "CHORD:AbΔ7/q@all!AbΔ7, CHORD:AbΔ7/8@all!AbΔ7, CHORD:Eb/G/8@all~!Eb/G, CHORD:Eb/G/h@all!Eb/G" },
                { chord: "F-7", notes: "CHORD:F-7/q@all!F-7, CHORD:F-7/8@all!F-7, CHORD:Ab/Bb/8@all~!Ab/Bb, CHORD:Ab/Bb/h@all!Ab/Bb" },
                { chord: "AbΔ7", notes: "CHORD:AbΔ7/q@all!AbΔ7, CHORD:AbΔ7/q@all!AbΔ7, CHORD:AbΔ7/q@all!AbΔ7, CHORD:AbΔ7/q@all!AbΔ7" },
                { chord: "G+7", notes: "CHORD:G+7/q@all!G+7, CHORD:G+7/q@all!G+7, CHORD:G+7/q@all!G+7, CHORD:G+7/q@all!G+7" },
                { chord: "C-7", notes: "CHORD:C-7/q@all!C-7, CHORD:C-7/q@all!C-7, CHORD:C-7/q@all!C-7, CHORD:C-7/q@all!C-7" },
                { chord: "Db/Eb", notes: "CHORD:Db/Eb/q@all!Db/Eb, CHORD:Db/Eb/q@all!Db/Eb, CHORD:Db/Eb/q@all!Db/Eb, CHORD:Db/Eb/q@all!Db/Eb" }
              ]
            })
          ]
        }
      ]
    }
  ];
}
