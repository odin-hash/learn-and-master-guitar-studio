// PDF-Verified Curriculum Data: Bonus Workshop Book Sessions 7-10 (Book pp. 54-98)
// Transcribed 1:1 directly from official Bonus Resources PDF pages.
// Note: Theory worksheet-only pages (pp. 59-62, 68-73, 78-87) contain fill-in-the-blank tables.

export function getWorkshopSessions7to10(buildExerciseFromCurriculum) {
  return [
    // =========================================================================
    // WORKSHOP 7: SIXTH STRING BARRE CHORDS (Book pp. 54-62)
    // =========================================================================
    {
      sessionNumber: 7,
      sessionTitle: "Workshop 7: 6th String Barre Workouts",
      sessionSubtitle: "Sixth String Barre Chords (p. 56), More (p. 57) & Even More (p. 58)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Sixth String Barre Chords (Bonus p. 56)",
          pdfPage: 56,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w7-p56-1",
              session: 7,
              title: "Sixth String Barre Workout #1: F - F# - G (p. 56)",
              page: "Bonus p. 56",
              pdfPage: 56,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 80, goal: 100 },
              chord: "F",
              chordsUsed: ["F", "F#", "G"],
              directions: "Bonus Book p. 56 #1: Play 4 quarter strums per chord separated by a full bar of rest to shift frets cleanly.",
              measures: [
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/q@all[Down]!F, CHORD:F/q@all[Down]!F, CHORD:F/q@all[Down]!F" },
                { notes: "R/w" },
                { chord: "F#", notes: "CHORD:F#/q@all[Down]!F#, CHORD:F#/q@all[Down]!F#, CHORD:F#/q@all[Down]!F#, CHORD:F#/q@all[Down]!F#" },
                { notes: "R/w" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/q@all[Down]!G, CHORD:G/q@all[Down]!G, CHORD:G/q@all[Down]!G" },
                { notes: "R/w" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p56-2",
              session: 7,
              title: "Sixth String Barre Workout #2: Fm - Gm - Am (p. 56)",
              page: "Bonus p. 56",
              pdfPage: 56,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 80, goal: 100 },
              chord: "Fm",
              chordsUsed: ["Fm", "Gm", "Am"],
              directions: "Bonus Book p. 56 #2: Whole-step 6th-string minor barre shifts (Fm, Gm, Am) with 1-bar rests between chords.",
              measures: [
                { chord: "Fm", notes: "CHORD:Fm/q@all[Down]!Fm, CHORD:Fm/q@all[Down]!Fm, CHORD:Fm/q@all[Down]!Fm, CHORD:Fm/q@all[Down]!Fm" },
                { notes: "R/w" },
                { chord: "Gm", notes: "CHORD:Gm/q@all[Down]!Gm, CHORD:Gm/q@all[Down]!Gm, CHORD:Gm/q@all[Down]!Gm, CHORD:Gm/q@all[Down]!Gm" },
                { notes: "R/w" },
                { chord: "Am", notes: "CHORD:Am/q@all[Down]!Am, CHORD:Am/q@all[Down]!Am, CHORD:Am/q@all[Down]!Am, CHORD:Am/q@all[Down]!Am" },
                { notes: "R/w" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p56-3",
              session: 7,
              title: "Sixth String Barre Workout #3: G7 - Bb7 - C#7 (p. 56)",
              page: "Bonus p. 56",
              pdfPage: 56,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 105 },
              chord: "G7",
              chordsUsed: ["G7", "Bb7", "C#7"],
              directions: "Bonus Book p. 56 #3: Dominant 7th 6th-string barre workout in minor-third jumps with 1-bar rests.",
              measures: [
                { chord: "G7", notes: "CHORD:G7/q@all[Down]!G7, CHORD:G7/q@all[Down]!G7, CHORD:G7/q@all[Down]!G7, CHORD:G7/q@all[Down]!G7" },
                { notes: "R/w" },
                { chord: "Bb7", notes: "CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/q@all[Down]!Bb7" },
                { notes: "R/w" },
                { chord: "C#7", notes: "CHORD:C#7/q@all[Down]!C#7, CHORD:C#7/q@all[Down]!C#7, CHORD:C#7/q@all[Down]!C#7, CHORD:C#7/q@all[Down]!C#7" },
                { notes: "R/w" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p56-4",
              session: 7,
              title: "Sixth String Barre Workout #4: F - Gm - C7 (p. 56)",
              page: "Bonus p. 56",
              pdfPage: 56,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "F",
              chordsUsed: ["F", "Gm", "C7"],
              directions: "Bonus Book p. 56 #4: Crisp Down-Up pairs followed by quarter rests (F, Gm, C7) with 1-bar rests.",
              measures: [
                { chord: "F", notes: "CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, R/q, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, R/q" },
                { notes: "R/w" },
                { chord: "Gm", notes: "CHORD:Gm/8@all[Down]!Gm, CHORD:Gm/8@all[Up]!Gm, R/q, CHORD:Gm/8@all[Down]!Gm, CHORD:Gm/8@all[Up]!Gm, R/q" },
                { notes: "R/w" },
                { chord: "C7", notes: "CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7, R/q, CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7, R/q" },
                { notes: "R/w" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p56-5",
              session: 7,
              title: "Sixth String Barre Workout #5: Ab - Absus (p. 56)",
              page: "Bonus p. 56",
              pdfPage: 56,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Ab",
              chordsUsed: ["Ab", "Absus"],
              directions: "Bonus Book p. 56 #5: Down, Down-Up [tie] half-diamond strumming across Ab and Absus.",
              measures: [
                { chord: "Ab", notes: "CHORD:Ab/q@all[Down]!Ab, CHORD:Ab/8@all[Down]!Ab, CHORD:Ab/8~@all[Up]!Ab, ~CHORD:Ab/h@all[Tie]!Ab" },
                { chord: "Absus", notes: "CHORD:Absus/q@all[Down]!Absus, CHORD:Absus/8@all[Down]!Absus, CHORD:Absus/8~@all[Up]!Absus, ~CHORD:Absus/h@all[Tie]!Absus" },
                { chord: "Ab", notes: "CHORD:Ab/q@all[Down]!Ab, CHORD:Ab/8@all[Down]!Ab, CHORD:Ab/8~@all[Up]!Ab, ~CHORD:Ab/h@all[Tie]!Ab" },
                { chord: "Absus", notes: "CHORD:Absus/q@all[Down]!Absus, CHORD:Absus/8@all[Down]!Absus, CHORD:Absus/8~@all[Up]!Absus, ~CHORD:Absus/h@all[Tie]!Absus" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p56-6",
              session: 7,
              title: "Sixth String Barre Workout #6: Bm7 - A - F#sus - F#7 (p. 56)",
              page: "Bonus p. 56",
              pdfPage: 56,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bm7",
              chordsUsed: ["Bm7", "A", "F#sus", "F#7"],
              directions: "Bonus Book p. 56 #6: Down-Up, Down-Up [tie] half-diamond across Bm7 - A - F#sus - F#7.",
              measures: [
                { chord: "Bm7", notes: "CHORD:Bm7/8@all[Down]!Bm7, CHORD:Bm7/8@all[Up]!Bm7, CHORD:Bm7/8@all[Down]!Bm7, CHORD:Bm7/8~@all[Up]!Bm7, ~CHORD:Bm7/h@all[Tie]!Bm7" },
                { chord: "A", notes: "CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A, CHORD:A/8@all[Down]!A, CHORD:A/8~@all[Up]!A, ~CHORD:A/h@all[Tie]!A" },
                { chord: "F#sus", notes: "CHORD:F#sus/8@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus, CHORD:F#sus/8@all[Down]!F#sus, CHORD:F#sus/8~@all[Up]!F#sus, ~CHORD:F#sus/h@all[Tie]!F#sus" },
                { chord: "F#7", notes: "CHORD:F#7/8@all[Down]!F#7, CHORD:F#7/8@all[Up]!F#7, CHORD:F#7/8@all[Down]!F#7, CHORD:F#7/8~@all[Up]!F#7, ~CHORD:F#7/h@all[Tie]!F#7" }
              ]
            })
          ]
        },
        {
          topicTitle: "More Sixth String Barre Chords (Bonus p. 57)",
          pdfPage: 57,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w7-p57-1",
              session: 7,
              title: "More 6th String Barre #1: F - Bb - Csus - C7 (p. 57)",
              page: "Bonus p. 57",
              pdfPage: 57,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "F",
              chordsUsed: ["F", "Bb", "Csus", "C7"],
              directions: "Bonus Book p. 57 #1: Down, Down-Up [tie] Up, Down syncopated strum.",
              measures: [
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/8@all[Down]!F, CHORD:F/8~@all[Up]!F, ~CHORD:F/8@all[Tie]!F, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F" },
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8~@all[Up]!Bb, ~CHORD:Bb/8@all[Tie]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb" },
                { chord: "Csus", notes: "CHORD:Csus/q@all[Down]!Csus, CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8~@all[Up]!Csus, ~CHORD:Csus/8@all[Tie]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/q@all[Down]!Csus" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p57-2",
              session: 7,
              title: "More 6th String Barre #2: Bb - Gm7 - Cm7 - F7 (p. 57)",
              page: "Bonus p. 57",
              pdfPage: 57,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bb",
              chordsUsed: ["Bb", "Gm7", "Cm7", "F7"],
              directions: "Bonus Book p. 57 #2: Down-Up, Down-Up [tie] Up, Down rhythm.",
              measures: [
                { chord: "Bb", notes: "CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8~@all[Up]!Bb, ~CHORD:Bb/8@all[Tie]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb" },
                { chord: "Gm7", notes: "CHORD:Gm7/8@all[Down]!Gm7, CHORD:Gm7/8@all[Up]!Gm7, CHORD:Gm7/8@all[Down]!Gm7, CHORD:Gm7/8~@all[Up]!Gm7, ~CHORD:Gm7/8@all[Tie]!Gm7, CHORD:Gm7/8@all[Up]!Gm7, CHORD:Gm7/q@all[Down]!Gm7" },
                { chord: "Cm7", notes: "CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8~@all[Up]!Cm7, ~CHORD:Cm7/8@all[Tie]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/q@all[Down]!Cm7" },
                { chord: "F7", notes: "CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8~@all[Up]!F7, ~CHORD:F7/8@all[Tie]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/q@all[Down]!F7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p57-3",
              session: 7,
              title: "More 6th String Barre #3: Fm - Bbm - Fm7 - C7 (p. 57)",
              page: "Bonus p. 57",
              pdfPage: 57,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Fm",
              chordsUsed: ["Fm", "Bbm", "Fm7", "C7"],
              directions: "Bonus Book p. 57 #3: Down-Up [tie] Up [tie] Up, Down syncopated pattern in F minor.",
              measures: [
                { chord: "Fm", notes: "CHORD:Fm/8@all[Down]!Fm, CHORD:Fm/8~@all[Up]!Fm, ~CHORD:Fm/8@all[Tie]!Fm, CHORD:Fm/8~@all[Up]!Fm, ~CHORD:Fm/8@all[Tie]!Fm, CHORD:Fm/8@all[Up]!Fm, CHORD:Fm/q@all[Down]!Fm" },
                { chord: "Bbm", notes: "CHORD:Bbm/8@all[Down]!Bbm, CHORD:Bbm/8~@all[Up]!Bbm, ~CHORD:Bbm/8@all[Tie]!Bbm, CHORD:Bbm/8~@all[Up]!Bbm, ~CHORD:Bbm/8@all[Tie]!Bbm, CHORD:Bbm/8@all[Up]!Bbm, CHORD:Bbm/q@all[Down]!Bbm" },
                { chord: "Fm7", notes: "CHORD:Fm7/8@all[Down]!Fm7, CHORD:Fm7/8~@all[Up]!Fm7, ~CHORD:Fm7/8@all[Tie]!Fm7, CHORD:Fm7/8~@all[Up]!Fm7, ~CHORD:Fm7/8@all[Tie]!Fm7, CHORD:Fm7/8@all[Up]!Fm7, CHORD:Fm7/q@all[Down]!Fm7" },
                { chord: "C7", notes: "CHORD:C7/8@all[Down]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/8@all[Tie]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p57-4",
              session: 7,
              title: "More 6th String Barre #4: 3/4 Time G - Am - G - F - G (p. 57)",
              page: "Bonus p. 57",
              pdfPage: 57,
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "G",
              chordsUsed: ["G", "Am", "F"],
              directions: "Bonus Book p. 57 #4: 3/4 waltz rhythm mixing Down-Down-Up-Down bars with straight 3-quarter bars.",
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "Am", notes: "CHORD:Am/q@all[Down]!Am, CHORD:Am/q@all[Down]!Am, CHORD:Am/q@all[Down]!Am" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/q@all[Down]!F, CHORD:F/q@all[Down]!F" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p57-5",
              session: 7,
              title: "More 6th String Barre #5: A - F#m7 - Bm7 - A (p. 57)",
              page: "Bonus p. 57",
              pdfPage: 57,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "A",
              chordsUsed: ["A", "F#m7", "Bm7"],
              directions: "Bonus Book p. 57 #5: Down, Down-Up [tie] Up, Down-Up across A - F#m7 - Bm7 - A.",
              measures: [
                { chord: "A", notes: "CHORD:A/q@all[Down]!A, CHORD:A/8@all[Down]!A, CHORD:A/8~@all[Up]!A, ~CHORD:A/8@all[Tie]!A, CHORD:A/8@all[Up]!A, CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A" },
                { chord: "F#m7", notes: "CHORD:F#m7/q@all[Down]!F#m7, CHORD:F#m7/8@all[Down]!F#m7, CHORD:F#m7/8~@all[Up]!F#m7, ~CHORD:F#m7/8@all[Tie]!F#m7, CHORD:F#m7/8@all[Up]!F#m7, CHORD:F#m7/8@all[Down]!F#m7, CHORD:F#m7/8@all[Up]!F#m7" },
                { chord: "Bm7", notes: "CHORD:Bm7/q@all[Down]!Bm7, CHORD:Bm7/8@all[Down]!Bm7, CHORD:Bm7/8~@all[Up]!Bm7, ~CHORD:Bm7/8@all[Tie]!Bm7, CHORD:Bm7/8@all[Up]!Bm7, CHORD:Bm7/8@all[Down]!Bm7, CHORD:Bm7/8@all[Up]!Bm7" },
                { chord: "A", notes: "CHORD:A/q@all[Down]!A, CHORD:A/8@all[Down]!A, CHORD:A/8~@all[Up]!A, ~CHORD:A/8@all[Tie]!A, CHORD:A/8@all[Up]!A, CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p57-6",
              session: 7,
              title: "More 6th String Barre #6: B7 - F#sus (p. 57)",
              page: "Bonus p. 57",
              pdfPage: 57,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "B7",
              chordsUsed: ["B7", "F#sus"],
              directions: "Bonus Book p. 57 #6: Dotted-quarter push into half-note F#sus (Down, Up-Down [push]).",
              measures: [
                { chord: "B7", notes: "CHORD:B7/q.@all[Down]!B7, CHORD:B7/8@all[Up]!B7, CHORD:F#sus/h@all[Down]!F#sus" },
                { chord: "F#sus", notes: "CHORD:F#sus/q.@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus, CHORD:F#sus/8@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus, CHORD:F#sus/8@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus" },
                { chord: "B7", notes: "CHORD:B7/q.@all[Down]!B7, CHORD:B7/8@all[Up]!B7, CHORD:F#sus/h@all[Down]!F#sus" },
                { chord: "F#sus", notes: "CHORD:F#sus/q.@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus, CHORD:F#sus/8@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus, CHORD:F#sus/8@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus" }
              ]
            })
          ]
        },
        {
          topicTitle: "Even More Sixth String Barre Chords (Bonus p. 58)",
          pdfPage: 58,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w7-p58-1",
              session: 7,
              title: "Even More 6th String Barre #1: F - Bb - C - C7 (p. 58)",
              page: "Bonus p. 58",
              pdfPage: 58,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "F",
              chordsUsed: ["F", "Bb", "C", "C7"],
              directions: "Bonus Book p. 58 #1: Blend open C and C7 forms with 6th-string barre F and Bb.",
              measures: [
                { chord: "F", notes: "CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F, R/8, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F" },
                { chord: "Bb", notes: "CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb, R/8, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C, R/8, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "C7", notes: "CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7, R/8, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p58-2",
              session: 7,
              title: "Even More 6th String Barre #2: Dm - G7 - Cm - F7 (p. 58)",
              page: "Bonus p. 58",
              pdfPage: 58,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Dm",
              chordsUsed: ["Dm", "G7", "Cm", "F7"],
              directions: "Bonus Book p. 58 #2: Dotted-quarter push alternating with half-diamond cadences.",
              measures: [
                { chord: "Dm", notes: "CHORD:Dm/q.@all[Down]!Dm, CHORD:Dm/8@all[Up]!Dm, CHORD:Dm/q@all[Down]!Dm, CHORD:Dm/q@all[Down]!Dm" },
                { chord: "G7", notes: "CHORD:G7/q.@all[Down]!G7, CHORD:G7/8@all[Up]!G7, CHORD:G7/h@all[Down]!G7" },
                { chord: "Cm", notes: "CHORD:Cm/q.@all[Down]!Cm, CHORD:Cm/8@all[Up]!Cm, CHORD:Cm/q@all[Down]!Cm, CHORD:Cm/q@all[Down]!Cm" },
                { chord: "F7", notes: "CHORD:F7/q.@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/h@all[Down]!F7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p58-3",
              session: 7,
              title: "Even More 6th String Barre #3: Am - F - E7 - F - Esus - E (p. 58)",
              page: "Bonus p. 58",
              pdfPage: 58,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Am",
              chordsUsed: ["Am", "F", "E7", "Esus", "E"],
              directions: "Bonus Book p. 58 #3: Spanish-flavored Am - F - E7 - F - Esus - E cadence.",
              measures: [
                { chord: "Am", notes: "CHORD:Am/q@all[Down]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/8@all[Up]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/8@all[Up]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/8@all[Up]!Am" },
                { chord: "F", notes: "CHORD:F/q.@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:E7/h@all[Down]!E7" },
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F" },
                { chord: "Esus", notes: "CHORD:Esus/q.@all[Down]!Esus, CHORD:Esus/8@all[Up]!Esus, CHORD:E/h@all[Down]!E" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p58-4",
              session: 7,
              title: "Even More 6th String Barre #4: 3/4 Time F - C - Gm7 - C7 (p. 58)",
              page: "Bonus p. 58",
              pdfPage: 58,
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "F",
              chordsUsed: ["F", "C", "Gm7", "C7"],
              directions: "Bonus Book p. 58 #4: 6-bar 3/4 progression with quick F-C-F changes in bars 5-6.",
              measures: [
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F" },
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C" },
                { chord: "Gm7", notes: "CHORD:Gm7/q@all[Down]!Gm7, CHORD:Gm7/8@all[Down]!Gm7, CHORD:Gm7/8@all[Up]!Gm7, CHORD:Gm7/q@all[Down]!Gm7" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/q@all[Down]!C7, CHORD:C7/q@all[Down]!C7" },
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:C/q@all[Down]!C" },
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:F/q@all[Down]!F" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p58-5",
              session: 7,
              title: "Even More 6th String Barre #5: Bb7 - G7 - Cm7 - Fsus (p. 58)",
              page: "Bonus p. 58",
              pdfPage: 58,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bb7",
              chordsUsed: ["Bb7", "G7", "Cm7", "Fsus"],
              directions: "Bonus Book p. 58 #5: Syncopated ties moving into crisp half-rest cutoffs and suspended resolution.",
              measures: [
                { chord: "Bb7", notes: "CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8~@all[Up]!Bb7, ~CHORD:Bb7/8@all[Tie]!Bb7, CHORD:Bb7/8@all[Up]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7" },
                { chord: "G7", notes: "CHORD:G7/q.@all[Down]!G7, CHORD:G7/8@all[Up]!G7, R/h" },
                { chord: "Cm7", notes: "CHORD:Cm7/q@all[Down]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8~@all[Up]!Cm7, ~CHORD:Cm7/8@all[Tie]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7" },
                { chord: "Fsus", notes: "CHORD:Fsus/q@all[Down]!Fsus, CHORD:Fsus/8@all[Down]!Fsus, CHORD:Fsus/8~@all[Up]!Fsus, ~CHORD:Fsus/h@all[Tie]!Fsus" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p58-6",
              session: 7,
              title: "Even More 6th String Barre #6: Bm-E7 - Am-D7 - Gm-C7 - F-Bb-F (p. 58)",
              page: "Bonus p. 58",
              pdfPage: 58,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bm",
              chordsUsed: ["Bm", "E7", "Am", "D7", "Gm", "C7", "F", "Bb"],
              directions: "Bonus Book p. 58 #6: Fast ii-V-like barre hits (Down-Up, rest, Up-hit) resolving to F - Bb - F.",
              measures: [
                { chord: "Bm", notes: "CHORD:Bm/8@all[Down]!Bm, CHORD:Bm/8@all[Up]!Bm, R/8, CHORD:E7/8@all[Up]!E7, R/h" },
                { chord: "Am", notes: "CHORD:Am/8@all[Down]!Am, CHORD:Am/8@all[Up]!Am, R/8, CHORD:D7/8@all[Up]!D7, R/h" },
                { chord: "Gm", notes: "CHORD:Gm/8@all[Down]!Gm, CHORD:Gm/8@all[Up]!Gm, R/8, CHORD:C7/8@all[Up]!C7, R/h" },
                { chord: "F", notes: "CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, R/q, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, R/8, CHORD:F/8@all[Up]!F" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // WORKSHOP 8: 5TH STRING & MIXED BARRE CHORDS (Book pp. 63-73)
    // =========================================================================
    {
      sessionNumber: 8,
      sessionTitle: "Workshop 8: 5th String & Mixed Barre",
      sessionSubtitle: "5th String Barre (p. 65), More 5th String (p. 66) & Mixed Open/Barre (p. 67)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Fifth String Barre Chords (Bonus p. 65)",
          pdfPage: 65,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w8-p65-1",
              session: 8,
              title: "5th String Barre #1: Bm7 - Cm7 - Dm7 (p. 65)",
              page: "Bonus p. 65",
              pdfPage: 65,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 105 },
              chord: "Bm7",
              chordsUsed: ["Bm7", "Cm7", "Dm7"],
              directions: "Bonus Book p. 65 #1: Shift 5th-string minor 7th barre forms cleanly with 1-bar rests between chords.",
              measures: [
                { chord: "Bm7", notes: "CHORD:Bm7/q@all[Down]!Bm7, CHORD:Bm7/q@all[Down]!Bm7, CHORD:Bm7/q@all[Down]!Bm7, CHORD:Bm7/q@all[Down]!Bm7" },
                { notes: "R/w" },
                { chord: "Cm7", notes: "CHORD:Cm7/q@all[Down]!Cm7, CHORD:Cm7/q@all[Down]!Cm7, CHORD:Cm7/q@all[Down]!Cm7, CHORD:Cm7/q@all[Down]!Cm7" },
                { notes: "R/w" },
                { chord: "Dm7", notes: "CHORD:Dm7/q@all[Down]!Dm7, CHORD:Dm7/q@all[Down]!Dm7, CHORD:Dm7/q@all[Down]!Dm7, CHORD:Dm7/q@all[Down]!Dm7" },
                { notes: "R/w" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p65-2",
              session: 8,
              title: "5th String Barre #2: B7 - C7 - D7 - C7 - B7 (p. 65)",
              page: "Bonus p. 65",
              pdfPage: 65,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "B7",
              chordsUsed: ["B7", "C7", "D7"],
              directions: "Bonus Book p. 65 #2: Quarter-quarter-half rhythm ascending B7 -> C7 -> D7 and walking back down.",
              measures: [
                { chord: "B7", notes: "CHORD:B7/q@all[Down]!B7, CHORD:B7/q@all[Down]!B7, CHORD:B7/h@all[Down]!B7" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/q@all[Down]!C7, CHORD:C7/h@all[Down]!C7" },
                { chord: "D7", notes: "CHORD:D7/h@all[Down]!D7, CHORD:C7/h@all[Down]!C7" },
                { chord: "B7", notes: "CHORD:B7/q@all[Down]!B7, CHORD:B7/q@all[Down]!B7, CHORD:B7/h@all[Down]!B7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p65-3",
              session: 8,
              title: "5th String Barre #3: F - C - D - C# - C - B (p. 65)",
              page: "Bonus p. 65",
              pdfPage: 65,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "F",
              chordsUsed: ["F", "C", "D", "C#", "B"],
              directions: "Bonus Book p. 65 #3: Punchy Down-Up hits with quarter rests sliding down chromatically D -> C# -> C -> B.",
              measures: [
                { chord: "F", notes: "CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, R/q, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, R/q" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, R/q, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, R/q" },
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, R/q, CHORD:C#/8@all[Down]!C#, CHORD:C#/8@all[Up]!C#, R/q" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, R/q, CHORD:B/8@all[Down]!B, CHORD:B/8@all[Up]!B, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p65-4",
              session: 8,
              title: "5th String Barre #4: F - Dm - Csus (p. 65)",
              page: "Bonus p. 65",
              pdfPage: 65,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "F",
              chordsUsed: ["F", "Dm", "Csus"],
              directions: "Bonus Book p. 65 #4: Driving 5-strum rhythm (Down-Up Down-Up Down, rest) across F - Dm - Csus.",
              measures: [
                { chord: "F", notes: "CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F, R/q" },
                { chord: "Dm", notes: "CHORD:Dm/8@all[Down]!Dm, CHORD:Dm/8@all[Up]!Dm, CHORD:Dm/8@all[Down]!Dm, CHORD:Dm/8@all[Up]!Dm, CHORD:Dm/q@all[Down]!Dm, R/q" },
                { chord: "Csus", notes: "CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/q@all[Down]!Csus, R/q" },
                { chord: "Csus", notes: "CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/q@all[Down]!Csus, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p65-5",
              session: 8,
              title: "5th String Barre #5: D7 - Dsus (p. 65)",
              page: "Bonus p. 65",
              pdfPage: 65,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "D7",
              chordsUsed: ["D7", "Dsus"],
              directions: "Bonus Book p. 65 #5: Alternate 5th-fret D7 and Dsus barre chords with tied half-diamonds.",
              measures: [
                { chord: "D7", notes: "CHORD:D7/q@all[Down]!D7, CHORD:D7/8@all[Down]!D7, CHORD:D7/8~@all[Up]!D7, ~CHORD:D7/h@all[Tie]!D7" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@all[Down]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:Dsus/8~@all[Up]!Dsus, ~CHORD:Dsus/h@all[Tie]!Dsus" },
                { chord: "D7", notes: "CHORD:D7/q@all[Down]!D7, CHORD:D7/8@all[Down]!D7, CHORD:D7/8~@all[Up]!D7, ~CHORD:D7/h@all[Tie]!D7" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@all[Down]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:Dsus/8~@all[Up]!Dsus, ~CHORD:Dsus/h@all[Tie]!Dsus" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p65-6",
              session: 8,
              title: "5th String Barre #6: Cm7 - F7 - Bbsus - Bb (p. 65)",
              page: "Bonus p. 65",
              pdfPage: 65,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Cm7",
              chordsUsed: ["Cm7", "F7", "Bbsus", "Bb"],
              directions: "Bonus Book p. 65 #6: Down-Up Down-Up [tie] half-diamond across Cm7 - F7 - Bbsus - Bb.",
              measures: [
                { chord: "Cm7", notes: "CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8~@all[Up]!Cm7, ~CHORD:Cm7/h@all[Tie]!Cm7" },
                { chord: "F7", notes: "CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8~@all[Up]!F7, ~CHORD:F7/h@all[Tie]!F7" },
                { chord: "Bbsus", notes: "CHORD:Bbsus/8@all[Down]!Bbsus, CHORD:Bbsus/8@all[Up]!Bbsus, CHORD:Bbsus/8@all[Down]!Bbsus, CHORD:Bbsus/8~@all[Up]!Bbsus, ~CHORD:Bbsus/h@all[Tie]!Bbsus" },
                { chord: "Bb", notes: "CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8~@all[Up]!Bb, ~CHORD:Bb/h@all[Tie]!Bb" }
              ]
            })
          ]
        },
        {
          topicTitle: "More Fifth String Barre Chords (Bonus p. 66)",
          pdfPage: 66,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w8-p66-1",
              session: 8,
              title: "More 5th String Barre #1: D - Bm - Bb - C (p. 66)",
              page: "Bonus p. 66",
              pdfPage: 66,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "D",
              chordsUsed: ["D", "Bm", "Bb", "C"],
              directions: "Bonus Book p. 66 #1: Down, Down-Up [tie] Up, Down syncopated strum.",
              measures: [
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/8@all[Down]!D, CHORD:D/8~@all[Up]!D, ~CHORD:D/8@all[Tie]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D" },
                { chord: "Bm", notes: "CHORD:Bm/q@all[Down]!Bm, CHORD:Bm/8@all[Down]!Bm, CHORD:Bm/8~@all[Up]!Bm, ~CHORD:Bm/8@all[Tie]!Bm, CHORD:Bm/8@all[Up]!Bm, CHORD:Bm/q@all[Down]!Bm" },
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8~@all[Up]!Bb, ~CHORD:Bb/8@all[Tie]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb" },
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8~@all[Up]!C, ~CHORD:C/8@all[Tie]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p66-2",
              session: 8,
              title: "More 5th String Barre #2: Bb7 - Cm7 - Eb7 - Fsus (p. 66)",
              page: "Bonus p. 66",
              pdfPage: 66,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bb7",
              chordsUsed: ["Bb7", "Cm7", "Eb7", "Fsus"],
              directions: "Bonus Book p. 66 #2: Down-Up, Down-Up [tie] Up, Down rhythm across Bb7 - Cm7 - Eb7 - Fsus.",
              measures: [
                { chord: "Bb7", notes: "CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8~@all[Up]!Bb7, ~CHORD:Bb7/8@all[Tie]!Bb7, CHORD:Bb7/8@all[Up]!Bb7, CHORD:Bb7/q@all[Down]!Bb7" },
                { chord: "Cm7", notes: "CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8~@all[Up]!Cm7, ~CHORD:Cm7/8@all[Tie]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/q@all[Down]!Cm7" },
                { chord: "Eb7", notes: "CHORD:Eb7/8@all[Down]!Eb7, CHORD:Eb7/8@all[Up]!Eb7, CHORD:Eb7/8@all[Down]!Eb7, CHORD:Eb7/8~@all[Up]!Eb7, ~CHORD:Eb7/8@all[Tie]!Eb7, CHORD:Eb7/8@all[Up]!Eb7, CHORD:Eb7/q@all[Down]!Eb7" },
                { chord: "Fsus", notes: "CHORD:Fsus/8@all[Down]!Fsus, CHORD:Fsus/8@all[Up]!Fsus, CHORD:Fsus/8@all[Down]!Fsus, CHORD:Fsus/8~@all[Up]!Fsus, ~CHORD:Fsus/8@all[Tie]!Fsus, CHORD:Fsus/8@all[Up]!Fsus, CHORD:Fsus/q@all[Down]!Fsus" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p66-3",
              session: 8,
              title: "More 5th String Barre #3: Fm - C7 - Bbm - C7 (p. 66)",
              page: "Bonus p. 66",
              pdfPage: 66,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Fm",
              chordsUsed: ["Fm", "C7", "Bbm"],
              directions: "Bonus Book p. 66 #3: Syncopated Pattern #3 (Down-Up [tie] Up [tie] Up, Down) in F minor.",
              measures: [
                { chord: "Fm", notes: "CHORD:Fm/8@all[Down]!Fm, CHORD:Fm/8~@all[Up]!Fm, ~CHORD:Fm/8@all[Tie]!Fm, CHORD:Fm/8~@all[Up]!Fm, ~CHORD:Fm/8@all[Tie]!Fm, CHORD:Fm/8@all[Up]!Fm, CHORD:Fm/q@all[Down]!Fm" },
                { chord: "C7", notes: "CHORD:C7/8@all[Down]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/8@all[Tie]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" },
                { chord: "Bbm", notes: "CHORD:Bbm/8@all[Down]!Bbm, CHORD:Bbm/8~@all[Up]!Bbm, ~CHORD:Bbm/8@all[Tie]!Bbm, CHORD:Bbm/8~@all[Up]!Bbm, ~CHORD:Bbm/8@all[Tie]!Bbm, CHORD:Bbm/8@all[Up]!Bbm, CHORD:Bbm/q@all[Down]!Bbm" },
                { chord: "C7", notes: "CHORD:C7/8@all[Down]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/8@all[Tie]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p66-4",
              session: 8,
              title: "More 5th String Barre #4: 3/4 Cm7 - Bb - Fm7 - G7 (p. 66)",
              page: "Bonus p. 66",
              pdfPage: 66,
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Cm7",
              chordsUsed: ["Cm7", "Bb", "Fm7", "G7"],
              directions: "Bonus Book p. 66 #4: 3/4 waltz strumming across Cm7 - Bb - Fm7 - G7.",
              measures: [
                { chord: "Cm7", notes: "CHORD:Cm7/q@all[Down]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/q@all[Down]!Cm7" },
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb" },
                { chord: "Fm7", notes: "CHORD:Fm7/q@all[Down]!Fm7, CHORD:Fm7/8@all[Down]!Fm7, CHORD:Fm7/8@all[Up]!Fm7, CHORD:Fm7/q@all[Down]!Fm7" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down]!G7, CHORD:G7/8@all[Down]!G7, CHORD:G7/8@all[Up]!G7, CHORD:G7/q@all[Down]!G7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p66-5",
              session: 8,
              title: "More 5th String Barre #5: 3/4 Eb - Cm - Bbsus - Bb7 (p. 66)",
              page: "Bonus p. 66",
              pdfPage: 66,
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Eb",
              chordsUsed: ["Eb", "Cm", "Bbsus", "Bb7"],
              directions: "Bonus Book p. 66 #5: Steady 3/4 Down-Up, Down-Up, Down rhythm in Eb major.",
              measures: [
                { chord: "Eb", notes: "CHORD:Eb/8@all[Down]!Eb, CHORD:Eb/8@all[Up]!Eb, CHORD:Eb/8@all[Down]!Eb, CHORD:Eb/8@all[Up]!Eb, CHORD:Eb/q@all[Down]!Eb" },
                { chord: "Cm", notes: "CHORD:Cm/8@all[Down]!Cm, CHORD:Cm/8@all[Up]!Cm, CHORD:Cm/8@all[Down]!Cm, CHORD:Cm/8@all[Up]!Cm, CHORD:Cm/q@all[Down]!Cm" },
                { chord: "Bbsus", notes: "CHORD:Bbsus/8@all[Down]!Bbsus, CHORD:Bbsus/8@all[Up]!Bbsus, CHORD:Bbsus/8@all[Down]!Bbsus, CHORD:Bbsus/8@all[Up]!Bbsus, CHORD:Bbsus/q@all[Down]!Bbsus" },
                { chord: "Bb7", notes: "CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7, CHORD:Bb7/q@all[Down]!Bb7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p66-6",
              session: 8,
              title: "More 5th String Barre #6: 3/4 Em - D - C - Bsus - B (p. 66)",
              page: "Bonus p. 66",
              pdfPage: 66,
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Em",
              chordsUsed: ["Em", "D", "C", "Bsus", "B"],
              directions: "Bonus Book p. 66 #6: Syncopated 3/4 Down-Up [tie] Up, Down across descending bass chords.",
              measures: [
                { chord: "Em", notes: "CHORD:Em/8@all[Down]!Em, CHORD:Em/8~@all[Up]!Em, ~CHORD:Em/8@all[Tie]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/q@all[Down]!Em" },
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8~@all[Up]!D, ~CHORD:D/8@all[Tie]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8~@all[Up]!C, ~CHORD:C/8@all[Tie]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "Bsus", notes: "CHORD:Bsus/8@all[Down]!Bsus, CHORD:Bsus/8~@all[Up]!Bsus, ~CHORD:Bsus/8@all[Tie]!Bsus, CHORD:Bsus/8@all[Up]!Bsus, CHORD:Bsus/q@all[Down]!Bsus" },
                { chord: "B", notes: "CHORD:B/8@all[Down]!B, CHORD:B/8~@all[Up]!B, ~CHORD:B/8@all[Tie]!B, CHORD:B/8@all[Up]!B, CHORD:B/q@all[Down]!B" }
              ]
            })
          ]
        },
        {
          topicTitle: "Mixed Open and Barre Chords (Bonus p. 67)",
          pdfPage: 67,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w8-p67-1",
              session: 8,
              title: "Mixed Open & Barre #1: Key of E (E - C#m - A - B7 - G#m - C#7 - F#m, p. 67)",
              page: "Bonus p. 67",
              pdfPage: 67,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "E",
              chordsUsed: ["E", "C#m", "A", "B7", "G#m", "C#7", "F#m"],
              directions: "Bonus Book p. 67 #1: Play open shapes where possible (E, A, B7) and barre shapes for C#m, G#m, C#7, F#m.",
              measures: [
                { chord: "E", notes: "CHORD:E/8@all[Down]!E, CHORD:E/8@all[Up]!E, R/q, CHORD:E/8@all[Down]!E, CHORD:E/8@all[Up]!E, R/q" },
                { chord: "C#m", notes: "CHORD:C#m/8@all[Down]!C#m, CHORD:C#m/8@all[Up]!C#m, R/8, CHORD:C#m/8@all[Up]!C#m, R/h" },
                { chord: "A", notes: "CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A, R/q, CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A, R/q" },
                { chord: "B7", notes: "CHORD:B7/8@all[Down]!B7, CHORD:B7/8@all[Up]!B7, R/8, CHORD:B7/8@all[Up]!B7, R/h" },
                { chord: "G#m", notes: "CHORD:G#m/8@all[Down]!G#m, CHORD:G#m/8@all[Up]!G#m, CHORD:G#m/8@all[Down]!G#m, CHORD:G#m/8@all[Up]!G#m, CHORD:G#m/q@all[Down]!G#m, R/q" },
                { chord: "C#7", notes: "CHORD:C#7/8@all[Down]!C#7, CHORD:C#7/8@all[Up]!C#7, CHORD:C#7/8@all[Down]!C#7, CHORD:C#7/8@all[Up]!C#7, CHORD:C#7/q@all[Down]!C#7, R/q" },
                { chord: "F#m", notes: "CHORD:F#m/8@all[Down]!F#m, CHORD:F#m/8@all[Up]!F#m, R/q, CHORD:B7/8@all[Down]!B7, CHORD:B7/8@all[Up]!B7, R/q" },
                { chord: "E", notes: "CHORD:E/8@all[Down]!E, CHORD:E/8@all[Up]!E, R/8, CHORD:E/8@all[Up]!E, R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p67-2",
              session: 8,
              title: "Mixed Open & Barre #2: D - Bm7 - C - G - D (p. 67)",
              page: "Bonus p. 67",
              pdfPage: 67,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "D",
              chordsUsed: ["D", "Bm7", "C", "G"],
              directions: "Bonus Book p. 67 #2: Mix open D, C, G with 5th-string Bm7 barre chord.",
              measures: [
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, R/8, CHORD:D/8@all[Up]!D, R/h" },
                { chord: "Bm7", notes: "CHORD:Bm7/8@all[Down]!Bm7, CHORD:Bm7/8@all[Up]!Bm7, R/8, CHORD:Bm7/8@all[Up]!Bm7, R/h" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G" },
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, R/8, CHORD:D/8@all[Up]!D, R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p67-3",
              session: 8,
              title: "Mixed Open & Barre #3: Cm - Bb - Fm (p. 67)",
              page: "Bonus p. 67",
              pdfPage: 67,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Cm",
              chordsUsed: ["Cm", "Bb", "Fm"],
              directions: "Bonus Book p. 67 #3: Crisp two-chord rhythmic stabs in C minor into tied Fm bars.",
              measures: [
                { chord: "Cm", notes: "CHORD:Cm/8@all[Down]!Cm, CHORD:Cm/8@all[Up]!Cm, R/q, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, R/q" },
                { chord: "Fm", notes: "CHORD:Fm/q@all[Down]!Fm, CHORD:Fm/8@all[Down]!Fm, CHORD:Fm/8~@all[Up]!Fm, ~CHORD:Fm/8@all[Tie]!Fm, CHORD:Fm/8@all[Up]!Fm, CHORD:Fm/q@all[Down]!Fm" },
                { chord: "Cm", notes: "CHORD:Cm/8@all[Down]!Cm, CHORD:Cm/8@all[Up]!Cm, R/q, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, R/q" },
                { chord: "Fm", notes: "CHORD:Fm/q@all[Down]!Fm, CHORD:Fm/8@all[Down]!Fm, CHORD:Fm/8~@all[Up]!Fm, ~CHORD:Fm/8@all[Tie]!Fm, CHORD:Fm/8@all[Up]!Fm, CHORD:Fm/q@all[Down]!Fm" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p67-4",
              session: 8,
              title: "Mixed Open & Barre #4: Blues Turnaround in F (p. 67)",
              page: "Bonus p. 67",
              pdfPage: 67,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "F7",
              chordsUsed: ["F7", "Bb7", "Csus", "C7", "A7", "Ab7", "F"],
              directions: "Bonus Book p. 67 #4: 8-bar progression descending chromatically Bb7 - A7 - Ab7 into F7 - Bb7 - F.",
              measures: [
                { chord: "F7", notes: "CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8~@all[Up]!F7, ~CHORD:F7/8@all[Tie]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/q@all[Down]!F7" },
                { chord: "Bb7", notes: "CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8~@all[Up]!Bb7, ~CHORD:Bb7/h@all[Tie]!Bb7" },
                { chord: "Csus", notes: "CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8~@all[Up]!Csus, ~CHORD:Csus/8@all[Tie]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/q@all[Down]!Csus" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/h@all[Tie]!C7" },
                { chord: "Bb7", notes: "R/q, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8~@all[Up]!Bb7, ~CHORD:Bb7/h@all[Tie]!Bb7" },
                { chord: "A7", notes: "CHORD:A7/8@all[Down]!A7, CHORD:A7/8~@all[Up]!A7, ~CHORD:A7/q@all[Tie]!A7, CHORD:Ab7/8@all[Down]!Ab7, CHORD:Ab7/8~@all[Up]!Ab7, ~CHORD:Ab7/q@all[Tie]!Ab7" },
                { chord: "F7", notes: "CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/q@all[Down]!F7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7, CHORD:Bb7/q@all[Down]!Bb7" },
                { chord: "F", notes: "CHORD:F/w@all[Down]!F" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p67-5",
              session: 8,
              title: "Mixed Open & Barre #5: Eb - D - Db - C7 - F7 - Bb7 - Eb (p. 67)",
              page: "Bonus p. 67",
              pdfPage: 67,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Eb",
              chordsUsed: ["Eb", "D", "Db", "C7", "F7", "Bb7"],
              directions: "Bonus Book p. 67 #5: Chromatic cycle Eb - D - Db - C7 turning back through F7 - Bb7 - Eb.",
              measures: [
                { chord: "Eb", notes: "CHORD:Eb/q@all[Down]!Eb, CHORD:Eb/8@all[Down]!Eb, CHORD:Eb/8@all[Up]!Eb, CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D" },
                { chord: "Db", notes: "CHORD:Db/q@all[Down]!Db, CHORD:C7/8@all[Down]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" },
                { chord: "F7", notes: "CHORD:F7/q@all[Down]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7" },
                { chord: "Eb", notes: "CHORD:Eb/q@all[Down]!Eb, CHORD:Eb/8@all[Down]!Eb, CHORD:Eb/8~@all[Up]!Eb, ~CHORD:Eb/8@all[Tie]!Eb, CHORD:Eb/8@all[Up]!Eb, CHORD:Eb/q@all[Down]!Eb" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // WORKSHOP 9: STRUMMING WORKOUTS (Book pp. 74-87)
    // =========================================================================
    {
      sessionNumber: 9,
      sessionTitle: "Workshop 9: Strumming Workouts",
      sessionSubtitle: "Strumming with Eighth Notes (p. 76) & Eighth Notes & Ties (p. 77)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Strumming with Eighth Notes (Bonus p. 76)",
          pdfPage: 76,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w9-p76-1",
              session: 9,
              title: "Strumming with Eighth Notes #1: Em Motor (p. 76)",
              page: "Bonus p. 76",
              pdfPage: 76,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 104 },
              chord: "Em",
              chordsUsed: ["Em"],
              directions: "Bonus Book p. 76 #1: Smooth transition from quarter downs into steady eighth-note Down-Up motor.",
              measures: [
                { chord: "Em", notes: "CHORD:Em/q@all[Down]!Em, CHORD:Em/q@all[Down]!Em, CHORD:Em/q@all[Down]!Em, CHORD:Em/q@all[Down]!Em" },
                { chord: "Em", notes: "CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p76-2",
              session: 9,
              title: "Strumming with Eighth Notes #2: G (p. 76)",
              page: "Bonus p. 76",
              pdfPage: 76,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 108 },
              chord: "G",
              chordsUsed: ["G"],
              directions: "Bonus Book p. 76 #2: Down, Down, Down-Up, Down pattern keeping a steady wrist swing.",
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p76-3",
              session: 9,
              title: "Strumming with Eighth Notes #3: Em - G (p. 76)",
              page: "Bonus p. 76",
              pdfPage: 76,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 108 },
              chord: "Em",
              chordsUsed: ["Em", "G"],
              directions: "Bonus Book p. 76 #3: Down, Down-Up, Down, Down-Up alternating between Em and G.",
              measures: [
                { chord: "Em", notes: "CHORD:Em/q@all[Down]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/q@all[Down]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em" },
                { chord: "Em", notes: "CHORD:Em/q@all[Down]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/q@all[Down]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p76-4",
              session: 9,
              title: "Strumming with Eighth Notes #4: C - Am7 (p. 76)",
              page: "Bonus p. 76",
              pdfPage: 76,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 110 },
              chord: "C",
              chordsUsed: ["C", "Am7"],
              directions: "Bonus Book p. 76 #4: Down, Down-Up, Down-Up, Down across C and Am7.",
              measures: [
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "Am7", notes: "CHORD:Am7/q@all[Down]!Am7, CHORD:Am7/8@all[Down]!Am7, CHORD:Am7/8@all[Up]!Am7, CHORD:Am7/8@all[Down]!Am7, CHORD:Am7/8@all[Up]!Am7, CHORD:Am7/q@all[Down]!Am7" },
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "Am7", notes: "CHORD:Am7/q@all[Down]!Am7, CHORD:Am7/8@all[Down]!Am7, CHORD:Am7/8@all[Up]!Am7, CHORD:Am7/8@all[Down]!Am7, CHORD:Am7/8@all[Up]!Am7, CHORD:Am7/q@all[Down]!Am7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p76-5",
              session: 9,
              title: "Strumming with Eighth Notes #5: D - G - Em - A7 (p. 76)",
              page: "Bonus p. 76",
              pdfPage: 76,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 110 },
              chord: "D",
              chordsUsed: ["D", "G", "Em", "A7"],
              directions: "Bonus Book p. 76 #5: Down-Up, Down-Up, Down, Down across D - G - Em - A7.",
              measures: [
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D, CHORD:D/q@all[Down]!D" },
                { chord: "G", notes: "CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G, CHORD:G/q@all[Down]!G" },
                { chord: "Em", notes: "CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/q@all[Down]!Em, CHORD:Em/q@all[Down]!Em" },
                { chord: "A7", notes: "CHORD:A7/8@all[Down]!A7, CHORD:A7/8@all[Up]!A7, CHORD:A7/8@all[Down]!A7, CHORD:A7/8@all[Up]!A7, CHORD:A7/q@all[Down]!A7, CHORD:A7/q@all[Down]!A7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p76-6",
              session: 9,
              title: "Strumming with Eighth Notes #6: 3/4 E - B7 (p. 76)",
              page: "Bonus p. 76",
              pdfPage: 76,
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 110 },
              chord: "E",
              chordsUsed: ["E", "B7"],
              directions: "Bonus Book p. 76 #6: Alternating straight 3-quarter bars and Down-Down-Up-Down bars in 3/4 time.",
              measures: [
                { chord: "E", notes: "CHORD:E/q@all[Down]!E, CHORD:E/q@all[Down]!E, CHORD:E/q@all[Down]!E" },
                { chord: "E", notes: "CHORD:E/q@all[Down]!E, CHORD:E/8@all[Down]!E, CHORD:E/8@all[Up]!E, CHORD:E/q@all[Down]!E" },
                { chord: "B7", notes: "CHORD:B7/q@all[Down]!B7, CHORD:B7/q@all[Down]!B7, CHORD:B7/q@all[Down]!B7" },
                { chord: "B7", notes: "CHORD:B7/q@all[Down]!B7, CHORD:B7/8@all[Down]!B7, CHORD:B7/8@all[Up]!B7, CHORD:B7/q@all[Down]!B7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p76-7",
              session: 9,
              title: "Strumming with Eighth Notes #7: 3/4 G - D7 - C (p. 76)",
              page: "Bonus p. 76",
              pdfPage: 76,
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 110 },
              chord: "G",
              chordsUsed: ["G", "D7", "C"],
              directions: "Bonus Book p. 76 #7: 3/4 Dotted-quarter, eighth, quarter (Down, Up, Down) across G - G - D7 - C.",
              measures: [
                { chord: "G", notes: "CHORD:G/q.@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "G", notes: "CHORD:G/q.@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "D7", notes: "CHORD:D7/q.@all[Down]!D7, CHORD:D7/8@all[Up]!D7, CHORD:D7/q@all[Down]!D7" },
                { chord: "C", notes: "CHORD:C/q.@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p76-8",
              session: 9,
              title: "Strumming with Eighth Notes #8: 3/4 F - C7 (p. 76)",
              page: "Bonus p. 76",
              pdfPage: 76,
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 110 },
              chord: "F",
              chordsUsed: ["F", "C7"],
              directions: "Bonus Book p. 76 #8: 3/4 Dotted-quarter, Up, Down-Up pattern across F and C7.",
              measures: [
                { chord: "F", notes: "CHORD:F/q.@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F" },
                { chord: "F", notes: "CHORD:F/q.@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F" },
                { chord: "C7", notes: "CHORD:C7/q.@all[Down]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7" },
                { chord: "C7", notes: "CHORD:C7/q.@all[Down]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7" }
              ]
            })
          ]
        },
        {
          topicTitle: "Strumming with Eighth Notes & Ties (Bonus p. 77)",
          pdfPage: 77,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w9-p77-1",
              session: 9,
              title: "Eighth Notes & Ties #1: D - Bm - Em - A7 (p. 77)",
              page: "Bonus p. 77",
              pdfPage: 77,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "D",
              chordsUsed: ["D", "Bm", "Em", "A7"],
              directions: "Bonus Book p. 77 #1: Pattern #1 (Down, Down-Up [tie] Up, Down) across D - Bm - Em - A7.",
              measures: [
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/8@all[Down]!D, CHORD:D/8~@all[Up]!D, ~CHORD:D/8@all[Tie]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D" },
                { chord: "Bm", notes: "CHORD:Bm/q@all[Down]!Bm, CHORD:Bm/8@all[Down]!Bm, CHORD:Bm/8~@all[Up]!Bm, ~CHORD:Bm/8@all[Tie]!Bm, CHORD:Bm/8@all[Up]!Bm, CHORD:Bm/q@all[Down]!Bm" },
                { chord: "Em", notes: "CHORD:Em/q@all[Down]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8~@all[Up]!Em, ~CHORD:Em/8@all[Tie]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/q@all[Down]!Em" },
                { chord: "A7", notes: "CHORD:A7/q@all[Down]!A7, CHORD:A7/8@all[Down]!A7, CHORD:A7/8~@all[Up]!A7, ~CHORD:A7/8@all[Tie]!A7, CHORD:A7/8@all[Up]!A7, CHORD:A7/q@all[Down]!A7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p77-2",
              session: 9,
              title: "Eighth Notes & Ties #2: G - D - Em - C (p. 77)",
              page: "Bonus p. 77",
              pdfPage: 77,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "G",
              chordsUsed: ["G", "D", "Em", "C"],
              directions: "Bonus Book p. 77 #2: Pattern #2 (Down-Up, Down-Up [tie] Up, Down) across G - D - Em - C.",
              measures: [
                { chord: "G", notes: "CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8~@all[Up]!G, ~CHORD:G/8@all[Tie]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, CHORD:D/8@all[Down]!D, CHORD:D/8~@all[Up]!D, ~CHORD:D/8@all[Tie]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D" },
                { chord: "Em", notes: "CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8~@all[Up]!Em, ~CHORD:Em/8@all[Tie]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/q@all[Down]!Em" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8~@all[Up]!C, ~CHORD:C/8@all[Tie]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p77-3",
              session: 9,
              title: "Eighth Notes & Ties #3: Fm7 - Ab - Bbm7 - C7 (p. 77)",
              page: "Bonus p. 77",
              pdfPage: 77,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Fm7",
              chordsUsed: ["Fm7", "Ab", "Bbm7", "C7"],
              directions: "Bonus Book p. 77 #3: Double-tie syncopation (Down-Up [tie] Up [tie] Up, Down) on barre chords.",
              measures: [
                { chord: "Fm7", notes: "CHORD:Fm7/8@all[Down]!Fm7, CHORD:Fm7/8~@all[Up]!Fm7, ~CHORD:Fm7/8@all[Tie]!Fm7, CHORD:Fm7/8~@all[Up]!Fm7, ~CHORD:Fm7/8@all[Tie]!Fm7, CHORD:Fm7/8@all[Up]!Fm7, CHORD:Fm7/q@all[Down]!Fm7" },
                { chord: "Ab", notes: "CHORD:Ab/8@all[Down]!Ab, CHORD:Ab/8~@all[Up]!Ab, ~CHORD:Ab/8@all[Tie]!Ab, CHORD:Ab/8~@all[Up]!Ab, ~CHORD:Ab/8@all[Tie]!Ab, CHORD:Ab/8@all[Up]!Ab, CHORD:Ab/q@all[Down]!Ab" },
                { chord: "Bbm7", notes: "CHORD:Bbm7/8@all[Down]!Bbm7, CHORD:Bbm7/8~@all[Up]!Bbm7, ~CHORD:Bbm7/8@all[Tie]!Bbm7, CHORD:Bbm7/8~@all[Up]!Bbm7, ~CHORD:Bbm7/8@all[Tie]!Bbm7, CHORD:Bbm7/8@all[Up]!Bbm7, CHORD:Bbm7/q@all[Down]!Bbm7" },
                { chord: "C7", notes: "CHORD:C7/8@all[Down]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/8@all[Tie]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p77-4",
              session: 9,
              title: "Eighth Notes & Ties #4: Dsus - D - G - Asus (p. 77)",
              page: "Bonus p. 77",
              pdfPage: 77,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Dsus",
              chordsUsed: ["Dsus", "D", "G", "Asus"],
              directions: "Bonus Book p. 77 #4: Down, Down-Up [tie] Up, Down-Up across Dsus - D - G - Asus.",
              measures: [
                { chord: "Dsus", notes: "CHORD:Dsus/q@all[Down]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:Dsus/8~@all[Up]!Dsus, ~CHORD:Dsus/8@all[Tie]!Dsus, CHORD:Dsus/8@all[Up]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:Dsus/8@all[Up]!Dsus" },
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/8@all[Down]!D, CHORD:D/8~@all[Up]!D, ~CHORD:D/8@all[Tie]!D, CHORD:D/8@all[Up]!D, CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8~@all[Up]!G, ~CHORD:G/8@all[Tie]!G, CHORD:G/8@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G" },
                { chord: "Asus", notes: "CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/8@all[Down]!Asus, CHORD:Asus/8~@all[Up]!Asus, ~CHORD:Asus/8@all[Tie]!Asus, CHORD:Asus/8@all[Up]!Asus, CHORD:Asus/8@all[Down]!Asus, CHORD:Asus/8@all[Up]!Asus" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p77-5",
              session: 9,
              title: "Eighth Notes & Ties #5: Eb - C7 - F7 - Bb7 (p. 77)",
              page: "Bonus p. 77",
              pdfPage: 77,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Eb",
              chordsUsed: ["Eb", "C7", "F7", "Bb7"],
              directions: "Bonus Book p. 77 #5: Hold beat 2& across beat 3 into a crisp beat-4 Down-Up pickup.",
              measures: [
                { chord: "Eb", notes: "CHORD:Eb/q@all[Down]!Eb, CHORD:Eb/8@all[Down]!Eb, CHORD:Eb/8~@all[Up]!Eb, ~CHORD:Eb/q@all[Tie]!Eb, CHORD:Eb/8@all[Down]!Eb, CHORD:Eb/8@all[Up]!Eb" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8~@all[Up]!C7, ~CHORD:C7/q@all[Tie]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7" },
                { chord: "F7", notes: "CHORD:F7/q@all[Down]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8~@all[Up]!F7, ~CHORD:F7/q@all[Tie]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7" },
                { chord: "Bb7", notes: "CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8~@all[Up]!Bb7, ~CHORD:Bb7/q@all[Tie]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p77-6",
              session: 9,
              title: "Eighth Notes & Ties #6: Am7 - G - Dm7 - Esus - E (p. 77)",
              page: "Bonus p. 77",
              pdfPage: 77,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Am7",
              chordsUsed: ["Am7", "G", "Dm7", "Esus", "E"],
              directions: "Bonus Book p. 77 #6: Dotted-quarter into anticipating Up-strum held over beat 3, ending with Esus to E.",
              measures: [
                { chord: "Am7", notes: "CHORD:Am7/q.@all[Down]!Am7, CHORD:Am7/8~@all[Up]!Am7, ~CHORD:Am7/q@all[Tie]!Am7, CHORD:Am7/8@all[Down]!Am7, CHORD:Am7/8@all[Up]!Am7" },
                { chord: "G", notes: "CHORD:G/q.@all[Down]!G, CHORD:G/8~@all[Up]!G, ~CHORD:G/q@all[Tie]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G" },
                { chord: "Dm7", notes: "CHORD:Dm7/q.@all[Down]!Dm7, CHORD:Dm7/8~@all[Up]!Dm7, ~CHORD:Dm7/q@all[Tie]!Dm7, CHORD:Dm7/8@all[Down]!Dm7, CHORD:Dm7/8@all[Up]!Dm7" },
                { chord: "Esus", notes: "CHORD:Esus/q.@all[Down]!Esus, CHORD:E/8~@all[Up]!E, ~CHORD:E/q@all[Tie]!E, CHORD:E/8@all[Down]!E, CHORD:E/8@all[Up]!E" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p77-7",
              session: 9,
              title: "Eighth Notes & Ties #7: 3/4 Asus-A - F#m7 - Bm7 - Esus-E (p. 77)",
              page: "Bonus p. 77",
              pdfPage: 77,
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Asus",
              chordsUsed: ["Asus", "A", "F#m7", "Bm7", "Esus", "E"],
              directions: "Bonus Book p. 77 #7: 3/4 tie-across-beat-3 with mid-bar suspended-to-major resolutions.",
              measures: [
                { chord: "Asus", notes: "CHORD:Asus/8@all[Down]!Asus, CHORD:Asus/8@all[Up]!Asus, CHORD:A/8@all[Down]!A, CHORD:A/8~@all[Up]!A, ~CHORD:A/q@all[Tie]!A" },
                { chord: "F#m7", notes: "CHORD:F#m7/8@all[Down]!F#m7, CHORD:F#m7/8@all[Up]!F#m7, CHORD:F#m7/8@all[Down]!F#m7, CHORD:F#m7/8~@all[Up]!F#m7, ~CHORD:F#m7/q@all[Tie]!F#m7" },
                { chord: "Bm7", notes: "CHORD:Bm7/8@all[Down]!Bm7, CHORD:Bm7/8@all[Up]!Bm7, CHORD:Bm7/8@all[Down]!Bm7, CHORD:Bm7/8~@all[Up]!Bm7, ~CHORD:Bm7/q@all[Tie]!Bm7" },
                { chord: "Esus", notes: "CHORD:Esus/8@all[Down]!Esus, CHORD:Esus/8@all[Up]!Esus, CHORD:E/8@all[Down]!E, CHORD:E/8~@all[Up]!E, ~CHORD:E/q@all[Tie]!E" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p77-8",
              session: 9,
              title: "Eighth Notes & Ties #8: 3/4 Bb - Gm - Cm - Eb (p. 77)",
              page: "Bonus p. 77",
              pdfPage: 77,
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bb",
              chordsUsed: ["Bb", "Gm", "Cm", "Eb"],
              directions: "Bonus Book p. 77 #8: 3/4 Down-Up [tie] Up, Down syncopated waltz across Bb - Gm - Cm - Eb.",
              measures: [
                { chord: "Bb", notes: "CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8~@all[Up]!Bb, ~CHORD:Bb/8@all[Tie]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb" },
                { chord: "Gm", notes: "CHORD:Gm/8@all[Down]!Gm, CHORD:Gm/8~@all[Up]!Gm, ~CHORD:Gm/8@all[Tie]!Gm, CHORD:Gm/8@all[Up]!Gm, CHORD:Gm/q@all[Down]!Gm" },
                { chord: "Cm", notes: "CHORD:Cm/8@all[Down]!Cm, CHORD:Cm/8~@all[Up]!Cm, ~CHORD:Cm/8@all[Tie]!Cm, CHORD:Cm/8@all[Up]!Cm, CHORD:Cm/q@all[Down]!Cm" },
                { chord: "Eb", notes: "CHORD:Eb/8@all[Down]!Eb, CHORD:Eb/8~@all[Up]!Eb, ~CHORD:Eb/8@all[Tie]!Eb, CHORD:Eb/8@all[Up]!Eb, CHORD:Eb/q@all[Down]!Eb" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // WORKSHOP 10: FINGERSTYLE & DM ETUDE (Book pp. 88-98)
    // =========================================================================
    {
      sessionNumber: 10,
      sessionTitle: "Workshop 10: Fingerstyle Etudes",
      sessionSubtitle: "Finger Patterns #1-#3 (pp. 92-94), Dm Etude (p. 95) & Session 10 Intro (p. 96)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Finger Pattern #1: Thumb - 1st - 2nd - 3rd (Bonus p. 92)",
          pdfPage: 92,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w10-p92-1",
              session: 10,
              title: "Finger Pattern #1 Ex. 1: C - Am7 - Dm7 - G7 - C (p. 92)",
              page: "Bonus p. 92",
              pdfPage: 92,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "C",
              chordsUsed: ["C", "Am7", "Dm7", "G7"],
              directions: "Bonus Book p. 92 #1: Quarter-note Pattern #1 (Thumb - 1st - 2nd - 3rd) across C - Am7 - Dm7 - G7 - C.",
              measures: [
                { chord: "C", notes: "C3/q@5:3, G3/q@3:0, C4/q@2:1, E4/q@1:0" },
                { chord: "Am7", notes: "A2/q@5:0, G3/q@3:0, C4/q@2:1, E4/q@1:0" },
                { chord: "Dm7", notes: "D3/q@4:0, A3/q@3:2, C4/q@2:1, F4/q@1:1" },
                { chord: "G7", notes: "G2/q@6:3, G3/q@3:0, B3/q@2:0, F4/q@1:1" },
                { chord: "C", notes: "CHORD:C/w@5:3+4:2+3:0+2:1+1:0!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w10-p92-2",
              keySignature: "Em",
              session: 10,
              title: "Finger Pattern #1 Ex. 2: Em - D - C - B7 - Em (p. 92)",
              page: "Bonus p. 92",
              pdfPage: 92,
              timeSignature: [4, 4],
              bpm: { slow: 62, med: 84, goal: 108 },
              chord: "Em",
              chordsUsed: ["Em", "D", "C", "B7"],
              directions: "Bonus Book p. 92 #2: Eighth-note Pattern #1 across Em - D - C - B7 - Em.",
              measures: [
                { chord: "Em", notes: "E2/8@6:0, G3/8@3:0, B3/8@2:0, E4/8@1:0, E2/8@6:0, G3/8@3:0, B3/8@2:0, E4/8@1:0" },
                { chord: "D", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2, D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2" },
                { chord: "C", notes: "C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/8@1:0, C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/8@1:0" },
                { chord: "B7", notes: "B2/8@5:2, A3/8@3:2, D#4/8@2:4, F#4/8@1:2, B2/8@5:2, A3/8@3:2, D#4/8@2:4, F#4/8@1:2" },
                { chord: "Em", notes: "CHORD:Em/w@6:0+3:0+2:0+1:0!Em" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w10-p92-3",
              keySignature: "Cm",
              session: 10,
              title: "Finger Pattern #1 Ex. 3: Cm7 - Bb - Ab - G - Fm - Gsus (p. 92)",
              page: "Bonus p. 92",
              pdfPage: 92,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 104 },
              chord: "Cm7",
              chordsUsed: ["Cm7", "Bb", "Ab", "G", "Fm", "Gsus"],
              directions: "Bonus Book p. 92 #3: Minor-key 16th-note Pattern #1 across barre chords Cm7 - Bb - Ab - G - Fm - Ab - Gsus - G - Cm7.",
              measures: [
                { chord: "Cm7", notes: "C3/16@5:3, Bb3/16@3:3, Eb4/16@2:4, G4/16@1:3, CHORD:Cm7/q@all!Cm7, CHORD:Cm7/q@all!Cm7, CHORD:Cm7/q@all!Cm7" },
                { chord: "Bb", notes: "Bb2/16@6:6, D4/16@3:7, F4/16@2:6, Bb4/16@1:6, CHORD:Bb/q@all!Bb, CHORD:Bb/q@all!Bb, CHORD:Bb/q@all!Bb" },
                { chord: "Ab", notes: "Ab2/16@6:4, C4/16@3:5, Eb4/16@2:4, Ab4/16@1:4, CHORD:Ab/q@all!Ab, CHORD:Ab/q@all!Ab, CHORD:Ab/q@all!Ab" },
                { chord: "G", notes: "G2/16@6:3, B3/16@3:4, D4/16@2:3, G4/16@1:3, CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G" },
                { chord: "Fm", notes: "F2/16@6:1, Ab3/16@3:1, C4/16@2:1, F4/16@1:1, CHORD:Fm/q@all!Fm, CHORD:Fm/q@all!Fm, CHORD:Fm/q@all!Fm" },
                { chord: "Ab", notes: "Ab2/16@6:4, C4/16@3:5, Eb4/16@2:4, Ab4/16@1:4, CHORD:Ab/q@all!Ab, CHORD:Ab/q@all!Ab, CHORD:Ab/q@all!Ab" },
                { chord: "Gsus", notes: "G2/16@6:3, C4/16@3:5, D4/16@2:3, G4/16@1:3, CHORD:Gsus/q@all!Gsus, CHORD:Gsus/q@all!Gsus, CHORD:Gsus/q@all!Gsus" },
                { chord: "G", notes: "G2/16@6:3, B3/16@3:4, D4/16@2:3, G4/16@1:3, CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G" },
                { chord: "Cm7", notes: "CHORD:Cm7/w@5:3+3:3+2:4+1:3!Cm7" }
              ]
            })
          ]
        },
        {
          topicTitle: "Finger Pattern #2: Thumb - 3rd - 2nd - 1st (Bonus p. 93)",
          pdfPage: 93,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w10-p93-1",
              session: 10,
              title: "Finger Pattern #2 Ex. 1: C - A7 - D7 - G7 - C (p. 93)",
              page: "Bonus p. 93",
              pdfPage: 93,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 106 },
              chord: "C",
              chordsUsed: ["C", "A7", "D7", "G7"],
              directions: "Bonus Book p. 93 #1: Quarter-note Pattern #2 (Thumb - 3rd - 2nd - 1st), two bars per chord.",
              measures: [
                { chord: "C", notes: "C3/q@5:3, E4/q@1:0, C4/q@2:1, G3/q@3:0" },
                { chord: "C", notes: "C3/q@5:3, E4/q@1:0, C4/q@2:1, G3/q@3:0" },
                { chord: "A7", notes: "A2/q@5:0, E4/q@1:0, C#4/q@2:2, G3/q@3:0" },
                { chord: "A7", notes: "A2/q@5:0, E4/q@1:0, C#4/q@2:2, G3/q@3:0" },
                { chord: "D7", notes: "D3/q@4:0, F#4/q@1:2, C4/q@2:1, A3/q@3:2" },
                { chord: "D7", notes: "D3/q@4:0, F#4/q@1:2, C4/q@2:1, A3/q@3:2" },
                { chord: "G7", notes: "G2/q@6:3, F4/q@1:1, B3/q@2:0, G3/q@3:0" },
                { chord: "G7", notes: "G2/q@6:3, F4/q@1:1, B3/q@2:0, G3/q@3:0" },
                { chord: "C", notes: "CHORD:C/w@5:3+3:0+2:1+1:0!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w10-p93-2",
              keySignature: "A",
              session: 10,
              title: "Finger Pattern #2 Ex. 2: A - F#m - Bm7 - E - A (p. 93)",
              page: "Bonus p. 93",
              pdfPage: 93,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 106 },
              chord: "A",
              chordsUsed: ["A", "F#m", "Bm7", "E"],
              directions: "Bonus Book p. 93 #2: Eighth-note Pattern #2 across A - F#m - Bm7 - E with ascending/descending A turnaround.",
              measures: [
                { chord: "A", notes: "A2/8@5:0, E4/8@1:0, C#4/8@2:2, A3/8@3:2, A2/8@5:0, E4/8@1:0, C#4/8@2:2, A3/8@3:2" },
                { chord: "F#m", notes: "F#2/8@6:2, F#4/8@1:2, C#4/8@2:2, A3/8@3:2, F#2/8@6:2, F#4/8@1:2, C#4/8@2:2, A3/8@3:2" },
                { chord: "Bm7", notes: "B2/8@5:2, F#4/8@1:2, D4/8@2:3, A3/8@3:2, B2/8@5:2, F#4/8@1:2, D4/8@2:3, A3/8@3:2" },
                { chord: "E", notes: "E2/8@6:0, E4/8@1:0, B3/8@2:0, G#3/8@3:1, E2/8@6:0, E4/8@1:0, B3/8@2:0, G#3/8@3:1" },
                { chord: "A", notes: "A2/8@5:0, E3/8@4:2, A3/8@3:2, C#4/8@2:2, E4/8@1:0, C#4/8@2:2, A3/8@3:2, E3/8@4:2" },
                { chord: "A", notes: "A2/w@5:0" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w10-p93-3",
              keySignature: "G",
              session: 10,
              title: "Finger Pattern #2 Ex. 3: 3/4 Waltz G - Em - Am7 - D7 - G (p. 93)",
              page: "Bonus p. 93",
              pdfPage: 93,
              timeSignature: [3, 4],
              bpm: { slow: 60, med: 82, goal: 106 },
              chord: "G",
              chordsUsed: ["G", "Em", "Am7", "D7"],
              directions: "Bonus Book p. 93 #3: Flowing 3/4 arpeggio rolling up and down across G - Em - Am7 - D7 - G.",
              measures: [
                { chord: "G", notes: "G2/8@6:3, D3/8@4:0, G3/8@3:0, B3/8@2:0, G3/8@3:0, D3/8@4:0" },
                { chord: "Em", notes: "E2/8@6:0, E3/8@4:2, G3/8@3:0, B3/8@2:0, G3/8@3:0, E3/8@4:2" },
                { chord: "Am7", notes: "A2/8@5:0, E3/8@4:2, G3/8@3:0, C4/8@2:1, G3/8@3:0, E3/8@4:2" },
                { chord: "D7", notes: "D3/8@4:0, A3/8@3:2, C4/8@2:1, F#4/8@1:2, C4/8@2:1, A3/8@3:2" },
                { chord: "G", notes: "CHORD:G/h.@6:3+3:0+2:0+1:3!G" }
              ]
            })
          ]
        },
        {
          topicTitle: "Finger Pattern #3: Thumb - 2nd - 1st - 3rd (Bonus p. 94)",
          pdfPage: 94,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w10-p94-1",
              session: 10,
              title: "Finger Pattern #3 Ex. 1: C - Am7 - Dm - G - C (p. 94)",
              page: "Bonus p. 94",
              pdfPage: 94,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 106 },
              chord: "C",
              chordsUsed: ["C", "Am7", "Dm", "G"],
              directions: "Bonus Book p. 94 #1: Quarter-note Pattern #3 (Thumb - 2nd - 1st - 3rd), two bars per chord.",
              measures: [
                { chord: "C", notes: "C3/q@5:3, C4/q@2:1, G3/q@3:0, E4/q@1:0" },
                { chord: "C", notes: "C3/q@5:3, C4/q@2:1, G3/q@3:0, E4/q@1:0" },
                { chord: "Am7", notes: "A2/q@5:0, C4/q@2:1, G3/q@3:0, E4/q@1:0" },
                { chord: "Am7", notes: "A2/q@5:0, C4/q@2:1, G3/q@3:0, E4/q@1:0" },
                { chord: "Dm", notes: "D3/q@4:0, D4/q@2:3, A3/q@3:2, F4/q@1:1" },
                { chord: "Dm", notes: "D3/q@4:0, D4/q@2:3, A3/q@3:2, F4/q@1:1" },
                { chord: "G", notes: "G2/q@6:3, B3/q@2:0, G3/q@3:0, G4/q@1:3" },
                { chord: "G", notes: "G2/q@6:3, B3/q@2:0, G3/q@3:0, G4/q@1:3" },
                { chord: "C", notes: "CHORD:C/w@5:3+3:0+2:1+1:0!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w10-p94-2",
              keySignature: "A",
              session: 10,
              title: "Finger Pattern #3 Ex. 2: A - D - Bm7 - Esus - E - A (p. 94)",
              page: "Bonus p. 94",
              pdfPage: 94,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 106 },
              chord: "A",
              chordsUsed: ["A", "D", "Bm7", "Esus", "E"],
              directions: "Bonus Book p. 94 #2: Eighth-note Pattern #3 across A - D - Bm7 - Esus - E - A.",
              measures: [
                { chord: "A", notes: "A2/8@5:0, C#4/8@2:2, A3/8@3:2, E4/8@1:0, A2/8@5:0, C#4/8@2:2, A3/8@3:2, E4/8@1:0" },
                { chord: "D", notes: "D3/8@4:0, D4/8@2:3, A3/8@3:2, F#4/8@1:2, D3/8@4:0, D4/8@2:3, A3/8@3:2, F#4/8@1:2" },
                { chord: "Bm7", notes: "B2/8@5:2, D4/8@2:3, A3/8@3:2, F#4/8@1:2, B2/8@5:2, D4/8@2:3, A3/8@3:2, F#4/8@1:2" },
                { chord: "Esus", notes: "E2/8@6:0, B3/8@2:0, A3/8@3:2, E4/8@1:0, E2/8@6:0, B3/8@2:0!E, G#3/8@3:1, E4/8@1:0" },
                { chord: "A", notes: "A2/w@5:0" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w10-p94-3",
              keySignature: "G",
              session: 10,
              title: "Finger Pattern #3 Ex. 3: G - B7 - Em - C - G (p. 94)",
              page: "Bonus p. 94",
              pdfPage: 94,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 106 },
              chord: "G",
              chordsUsed: ["G", "B7", "Em", "C"],
              directions: "Bonus Book p. 94 #3: Pattern #3 (Thumb - 2nd - 1st - 3rd) in G major.",
              measures: [
                { chord: "G", notes: "G2/8@6:3, B3/8@2:0, G3/8@3:0, E4/8@1:0, G2/8@6:3, B3/8@2:0, G3/8@3:0, E4/8@1:0" },
                { chord: "B7", notes: "B2/8@5:2, B3/8@2:0, A3/8@3:2, F#4/8@1:2, B2/8@5:2, B3/8@2:0, A3/8@3:2, F#4/8@1:2" },
                { chord: "Em", notes: "E2/8@6:0, B3/8@2:0, G3/8@3:0, E4/8@1:0, E2/8@6:0, B3/8@2:0, G3/8@3:0, E4/8@1:0" },
                { chord: "C", notes: "C3/8@5:3, G3/8@3:0, E3/8@4:2, C4/8@2:1, C3/8@5:3, G3/8@3:0, E3/8@4:2, C4/8@2:1" },
                { chord: "G", notes: "CHORD:G/w@6:3+3:0+2:0+1:3!G" }
              ]
            })
          ]
        },
        {
          topicTitle: "Dm Etude & Session 10 Intro (Bonus pp. 95-96)",
          pdfPage: 95,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w10-dm-etude",
              keySignature: "Dm",
              session: 10,
              title: "Etude: Dm Etude (p. 95)",
              page: "Bonus p. 95",
              pdfPage: 95,
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 74, goal: 96 },
              chord: "Dm",
              chordsUsed: ["Dm", "A7"],
              directions: "Bonus Book p. 95: Line-cliché descending bassline over D minor (observe repeats on systems 1 & 2, ending on 10th-fret Dm).",
              measures: [
                { chord: "Dm", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, F4/8@1:1, D3/8@4:0, A3/8@3:2, D4/8@2:3, F4/8@1:1" },
                { chord: "Dm", notes: "C3/8@5:3, A3/8@3:2, D4/8@2:3, F4/8@1:1, C3/8@5:3, A3/8@3:2, D4/8@2:3, F4/8@1:1" },
                { chord: "Dm", notes: "B2/8@5:2, A3/8@3:2, D4/8@2:3, F4/8@1:1, B2/8@5:2, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0, Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "A2/8@5:0, A3/8@3:2, D4/8@2:3, E4/8@1:0, A2/8@5:0, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0, Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "B2/8@5:2, A3/8@3:2, D4/8@2:3, E4/8@1:0, B2/8@5:2, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0, Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "A2/8@5:0, A3/8@3:2, D4/8@2:3, E4/8@1:0, A2/8@5:0, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "A7", notes: "A2/8@5:0, G3/8@3:0, C#4/8@2:2, E4/8@1:0, A2/8@5:0, G3/8@3:0, C#4/8@2:2, E4/8@1:0" },
                { chord: "Dm", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, E4/8@1:0, F4/8@1:1, E4/8@1:0, D4/8@2:3, A3/8@3:2" },
                { chord: "Dm", notes: "G3/8@3:0, F3/8@4:3, E3/8@4:2, A2/8~@5:0, ~A2/h@5:0" },
                { chord: "Dm", notes: "CHORD:Dm/w@4:0+3:10+2:10+1:10!Dm" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w10-intro",
              keySignature: "D",
              session: 10,
              title: "Piece: Session 10 Intro (p. 96)",
              page: "Bonus p. 96",
              pdfPage: 96,
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 72, goal: 88 },
              chord: "D2",
              chordsUsed: ["D2", "D", "D2/C#", "Bm7", "G2", "Em9", "Em9/A", "Dsus"],
              directions: "Bonus Book p. 96: Steve Krenz's Session 10 acoustic fingerstyle intro (first & second endings).",
              measures: [
                { chord: "D2", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, E4/8@1:0!D, F#4/8@1:2, G4/16t@1:3, F#4/16t@1:2, E4/16t@1:0, D4/8@2:3, E4/8~@1:0" },
                { chord: "D2/C#", notes: "C#3/8@5:4, A3/8@3:2, D4/8@2:3, E4/8@1:0, C#3/8@5:4, D4/8@2:3, A3/8@3:2, A2/8@5:0" },
                { chord: "Bm7", notes: "B2/8@5:2, A3/8@3:2, D4/8@2:3, E4/8@1:0, E4/8@1:0, F#4/16@1:2, E4/16@1:0, D4/8@2:3, E4/8~@1:0" },
                { chord: "G2", notes: "G2/8@6:3, D3/8@4:0, G3/16@3:0, A3/16@3:2, E4/8@1:0, G2/8@6:3, A3/8@3:2, D3/8@4:0, F#2/8@6:2" },
                { chord: "Em9", notes: "E2/8@6:0, E3/16@4:2, F#3/16@4:4, G3/8@3:0, E4/8@1:0, G4/8@1:3, G3/8@3:0, F#3/8@4:4, G4/8~@1:3" },
                { chord: "Em9/A", notes: "A2/8@5:0, F#3/8@4:4, G3/8@3:0, D4/8@2:3, A2/q@5:0, C#4/8@2:2, E4/8@1:0!D" },
                { chord: "D", notes: "F#4/8@1:2, D4/8@2:3, A3/8@3:2, D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2, F#4/8@1:2!Dsus" },
                { chord: "Dsus", notes: "G4/8@1:3, F#4/16t@1:2, G4/16t@1:3, F#4/16t@1:2, E4/8@1:0!D2, D4/8@2:3, A3/8@3:2, D3/8@4:0, A3/8@3:2, D4/8@2:3" },
                { chord: "Em9/A", notes: "A2/8@5:0, F#3/8@4:4, G3/8@3:0, D4/8@2:3, A2/8@5:0, G3/8@3:0, F#3/8@4:4, A2/8@5:0!D" },
                { chord: "D", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, E4/8@1:0, F#4/8@1:2, G4/16t@1:3, F#4/16t@1:2, E4/16t@1:0, D4/8@2:3, A3/8@3:2!D2" },
                { chord: "D2", notes: "CHORD:D2/8@4:0+3:2+2:3+1:0!D2, F#4/8~@1:2!D, ~F#4/h.@1:2!D" }
              ]
            })
          ]
        }
      ]
    }
  ];
}
