// PDF-Verified Curriculum Data: Bonus Workshop Book Sessions 7-10 (Book pp. 54-98)
// Transcribed directly from official Bonus Resources PDF pages.
// Note: Theory/Scale/Key-Signature/Interval worksheet-only pages (pp. 59-62, 68-73, 78-87) contain fill-in-the-blank theory tables rather than playable notation.

export function getWorkshopSessions7to10(buildExerciseFromCurriculum) {
  return [
    // =========================================================================
    // WORKSHOP 7: MORE BARRE CHORDS ON THE 6TH STRING (Book pp. 54-62)
    // =========================================================================
    {
      sessionNumber: 7,
      sessionTitle: "Workshop 7: 6th String Barre Workouts",
      sessionSubtitle: "Bonus sixth-string & mixed open/barre rhythm drills (Book pp. 56-58)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Sixth String Barre Chords (Bonus p. 56)",
          pdfPage: 56,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w7-p56-1",
              session: 7,
              title: "Sixth String Barre Workout 1 (F - F# - G)",
              page: "Bonus p. 56",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 80, goal: 100 },
              chord: "F",
              chordsUsed: ["F", "F#", "G"],
              directions: "Bonus Book p. 56 Ex. 1: Move the 6th-string major barre shape smoothly by half steps in whole notes.",
              measures: [
                { chord: "F", notes: "CHORD:F/w@all[Down]!F" },
                { chord: "F#", notes: "CHORD:F#/w@all[Down]!F#" },
                { chord: "G", notes: "CHORD:G/w@all[Down]!G" },
                { chord: "F#", notes: "CHORD:F#/w@all[Down]!F#" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p56-2",
              session: 7,
              title: "Sixth String Barre Workout 2 (Fm - Gm - Am)",
              page: "Bonus p. 56",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 80, goal: 100 },
              chord: "Fm",
              chordsUsed: ["Fm", "Gm", "Am"],
              directions: "Bonus Book p. 56 Ex. 2: Whole-step 6th-string minor barre shifts (Fm, Gm, Am).",
              measures: [
                { chord: "Fm", notes: "CHORD:Fm/h@all[Down]!Fm, CHORD:Fm/h@all[Down]!Fm" },
                { chord: "Gm", notes: "CHORD:Gm/h@all[Down]!Gm, CHORD:Gm/h@all[Down]!Gm" },
                { chord: "Am", notes: "CHORD:Am/h@all[Down]!Am, CHORD:Am/h@all[Down]!Am" },
                { chord: "Gm", notes: "CHORD:Gm/h@all[Down]!Gm, CHORD:Gm/h@all[Down]!Gm" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p56-3",
              session: 7,
              title: "Sixth String Barre Workout 3 (G7 - Bb7 - C#7)",
              page: "Bonus p. 56",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 105 },
              chord: "G7",
              chordsUsed: ["G7", "Bb7", "C#7"],
              directions: "Bonus Book p. 56 Ex. 3: Dominant 7th 6th-string barre workout in minor-third jumps (G7, Bb7, C#7).",
              measures: [
                { chord: "G7", notes: "CHORD:G7/q@all[Down]!G7, CHORD:G7/q@all[Down]!G7, CHORD:G7/h@all[Down]!G7" },
                { chord: "Bb7", notes: "CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/h@all[Down]!Bb7" },
                { chord: "C#7", notes: "CHORD:C#7/q@all[Down]!C#7, CHORD:C#7/q@all[Down]!C#7, CHORD:C#7/h@all[Down]!C#7" },
                { chord: "G7", notes: "CHORD:G7/w@all[Down]!G7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p56-4",
              session: 7,
              title: "Sixth String Barre Workout 4 (F - Gm - C7)",
              page: "Bonus p. 56",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "F",
              chordsUsed: ["F", "Gm", "C7"],
              directions: "Bonus Book p. 56 Ex. 4: Quarter, Eighth-Eighth, Half rhythm across F - Gm - C7 - F.",
              measures: [
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/h@all[Down]!F" },
                { chord: "Gm", notes: "CHORD:Gm/q@all[Down]!Gm, CHORD:Gm/8@all[Down]!Gm, CHORD:Gm/8@all[Up]!Gm, CHORD:Gm/h@all[Down]!Gm" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/h@all[Down]!C7" },
                { chord: "F", notes: "CHORD:F/w@all[Down]!F" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p56-5",
              session: 7,
              title: "Sixth String Barre Workout 5 (Ab - Absus)",
              page: "Bonus p. 56",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Ab",
              chordsUsed: ["Ab", "Absus"],
              directions: "Bonus Book p. 56 Ex. 5: Toggle 2nd/4th fingers between Ab major and Absus at the 4th fret.",
              measures: [
                { chord: "Ab", notes: "CHORD:Ab/q@all[Down]!Ab, CHORD:Ab/h@all[Down]!Ab, CHORD:Ab/q@all[Up]!Ab" },
                { chord: "Absus", notes: "CHORD:Absus/q@all[Down]!Absus, CHORD:Absus/h@all[Down]!Absus, CHORD:Absus/q@all[Up]!Absus" },
                { chord: "Ab", notes: "CHORD:Ab/w@all[Down]!Ab" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p56-6",
              session: 7,
              title: "Sixth String Barre Workout 6 (Bm7 - A - F#sus - F#7)",
              page: "Bonus p. 56",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bm7",
              chordsUsed: ["Bm7", "A", "F#sus", "F#7"],
              directions: "Bonus Book p. 56 Ex. 6: Practice clean 6th-string barre transitions across Bm7, A, F#sus, and F#7.",
              measures: [
                { chord: "Bm7", notes: "CHORD:Bm7/q@all[Down]!Bm7, CHORD:Bm7/8@all[Down]!Bm7, CHORD:Bm7/8@all[Up]!Bm7, CHORD:Bm7/h@all[Down]!Bm7" },
                { chord: "A", notes: "CHORD:A/q@all[Down]!A, CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A, CHORD:A/h@all[Down]!A" },
                { chord: "F#sus", notes: "CHORD:F#sus/q@all[Down]!F#sus, CHORD:F#sus/h@all[Down]!F#sus, CHORD:F#sus/q@all[Up]!F#sus" },
                { chord: "F#7", notes: "CHORD:F#7/w@all[Down]!F#7" }
              ]
            })
          ]
        },
        {
          topicTitle: "More & Even More Sixth String Barre Chords (Bonus pp. 57-58)",
          pdfPage: 57,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w7-p57-1",
              session: 7,
              title: "More 6th String Barre Ex. 1 (F - Bb - Csus - C7)",
              page: "Bonus p. 57",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "F",
              chordsUsed: ["F", "Bb", "Csus", "C7"],
              directions: "Bonus Book p. 57 Ex. 1: Down, Down-Up [tie] Up, Down syncopated strum.",
              measures: [
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]~!F, CHORD:F/8@all[Tie]!F, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F" },
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]~!Bb, CHORD:Bb/8@all[Tie]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb" },
                { chord: "Csus", notes: "CHORD:Csus/q@all[Down]!Csus, CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8@all[Up]~!Csus, CHORD:Csus/8@all[Tie]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/q@all[Down]!Csus" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]~!C7, CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p57-2",
              session: 7,
              title: "More 6th String Barre Ex. 2 (Bb - Gm7 - Cm7 - F7)",
              page: "Bonus p. 57",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bb",
              chordsUsed: ["Bb", "Gm7", "Cm7", "F7"],
              directions: "Bonus Book p. 57 Ex. 2: Down-Up, Down-Up [tie] Up, Down rhythm.",
              measures: [
                { chord: "Bb", notes: "CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]~!Bb, CHORD:Bb/8@all[Tie]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb" },
                { chord: "Gm7", notes: "CHORD:Gm7/8@all[Down]!Gm7, CHORD:Gm7/8@all[Up]!Gm7, CHORD:Gm7/8@all[Down]!Gm7, CHORD:Gm7/8@all[Up]~!Gm7, CHORD:Gm7/8@all[Tie]!Gm7, CHORD:Gm7/8@all[Up]!Gm7, CHORD:Gm7/q@all[Down]!Gm7" },
                { chord: "Cm7", notes: "CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]~!Cm7, CHORD:Cm7/8@all[Tie]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/q@all[Down]!Cm7" },
                { chord: "F7", notes: "CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]~!F7, CHORD:F7/8@all[Tie]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/q@all[Down]!F7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p57-4",
              session: 7,
              title: "More 6th String Barre Ex. 4 (3/4 Time: G - Am - G - F)",
              page: "Bonus p. 57",
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "G",
              chordsUsed: ["G", "Am", "F"],
              directions: "Bonus Book p. 57 Ex. 4: 3/4 waltz rhythm (Down, Down-Up, Down).",
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "Am", notes: "CHORD:Am/q@all[Down]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/8@all[Up]!Am, CHORD:Am/q@all[Down]!Am" },
                { chord: "Am", notes: "CHORD:Am/q@all[Down]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/8@all[Up]!Am, CHORD:Am/q@all[Down]!Am" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p57-6",
              session: 7,
              title: "More 6th String Barre Ex. 6 (B7 - F#sus)",
              page: "Bonus p. 57",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "B7",
              chordsUsed: ["B7", "F#sus"],
              directions: "Bonus Book p. 57 Ex. 6: Dotted-quarter push into half-note F#sus (Down, Up-Down [push]).",
              measures: [
                { chord: "B7", notes: "CHORD:B7/q.@all[Down]!B7, CHORD:B7/8@all[Up]!B7, CHORD:F#sus/h@all[Down]!F#sus" },
                { chord: "F#sus", notes: "CHORD:F#sus/q.@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus, CHORD:F#sus/8@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus, CHORD:F#sus/8@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus" },
                { chord: "B7", notes: "CHORD:B7/q.@all[Down]!B7, CHORD:B7/8@all[Up]!B7, CHORD:F#sus/h@all[Down]!F#sus" },
                { chord: "F#sus", notes: "CHORD:F#sus/q.@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus, CHORD:F#sus/8@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus, CHORD:F#sus/8@all[Down]!F#sus, CHORD:F#sus/8@all[Up]!F#sus" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p58-1-3",
              session: 7,
              title: "Even More 6th String Barre Ex. 1-3 (F-Bb-C, Dm-G7-Cm-F7, Am-F-Esus-E)",
              page: "Bonus p. 58",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "F",
              chordsUsed: ["F", "Bb", "C", "C7", "Dm", "G7", "Cm", "F7", "Am", "E7", "Esus", "E"],
              directions: "Bonus Book p. 58 Ex. 1-3: Combine open chords and 6th-string barre chords cleanly.",
              measures: [
                { chord: "F", notes: "CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F, R/8, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F" },
                { chord: "Bb", notes: "CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb, R/8, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C, R/8, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "C7", notes: "CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7, R/8, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" },
                { chord: "Am", notes: "CHORD:Am/q@all[Down]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/8@all[Up]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/8@all[Up]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/8@all[Up]!Am" },
                { chord: "F", notes: "CHORD:F/q.@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:E7/h@all[Down]!E7" },
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F" },
                { chord: "Esus", notes: "CHORD:Esus/q.@all[Down]!Esus, CHORD:Esus/8@all[Up]!Esus, CHORD:E/h@all[Down]!E" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w7-p58-4-6",
              session: 7,
              title: "Even More 6th String Barre Ex. 4-6 (Bb7-G7-Cm7-Fsus, Bm-E7-Am-D7-Gm-C7)",
              page: "Bonus p. 58",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bb7",
              chordsUsed: ["Bb7", "G7", "Cm7", "Fsus", "Bm", "E7", "Am", "D7", "Gm", "C7", "F", "Bb"],
              directions: "Bonus Book p. 58 Ex. 5-6: Move smoothly across 7th, minor 7th, and cycle-of-fifths changes.",
              measures: [
                { chord: "Bb7", notes: "CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7" },
                { chord: "G7", notes: "CHORD:G7/q.@all[Down]!G7, CHORD:G7/8@all[Up]!G7, R/h" },
                { chord: "Cm7", notes: "CHORD:Cm7/q@all[Down]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]~!Cm7, CHORD:Cm7/8@all[Tie]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7" },
                { chord: "Fsus", notes: "CHORD:Fsus/q@all[Down]!Fsus, CHORD:Fsus/8@all[Down]!Fsus, CHORD:Fsus/8@all[Up]~!Fsus, CHORD:Fsus/8@all[Tie]!Fsus, CHORD:Fsus/8@all[Up]~!Fsus, CHORD:Fsus/q@all[Tie]!Fsus" },
                { chord: "Bm", notes: "CHORD:Bm/q@all[Down]!Bm, CHORD:Bm/8@all[Up]!Bm, R/8, CHORD:E7/h@all[Down]!E7" },
                { chord: "Am", notes: "CHORD:Am/q@all[Down]!Am, CHORD:Am/8@all[Up]!Am, R/8, CHORD:D7/h@all[Down]!D7" },
                { chord: "Gm", notes: "CHORD:Gm/q@all[Down]!Gm, CHORD:Gm/8@all[Up]!Gm, R/8, CHORD:C7/h@all[Down]!C7" },
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/q@all[Up]!F, CHORD:Bb/q@all[Down]!Bb, R/8, CHORD:F/8@all[Up]!F" }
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
      sessionSubtitle: "Bonus 5th-string & mixed open/barre rhythm drills (Book pp. 65-67)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Fifth String Barre Chords (Bonus p. 65)",
          pdfPage: 65,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w8-p65-1-3",
              session: 8,
              title: "5th String Barre Ex. 1-3 (Bm7-Cm7-Dm7, B7-C7-D7, F-C-D-C#-C-B)",
              page: "Bonus p. 65",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "B7",
              chordsUsed: ["B7", "C7", "D7", "F", "C", "D", "C#", "B"],
              directions: "Bonus Book p. 65 Ex. 2-3: Half-step & whole-step 5th-string shifts, plus syncopated down-up hits with quarter rests.",
              measures: [
                { chord: "B7", notes: "CHORD:B7/q@all[Down]!B7, CHORD:B7/q@all[Down]!B7, CHORD:B7/h@all[Down]!B7" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/q@all[Down]!C7, CHORD:C7/h@all[Down]!C7" },
                { chord: "D7", notes: "CHORD:D7/h@all[Down]!D7, CHORD:C7/h@all[Down]!C7" },
                { chord: "B7", notes: "CHORD:B7/q@all[Down]!B7, CHORD:B7/q@all[Down]!B7, CHORD:B7/h@all[Down]!B7" },
                { chord: "F", notes: "CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, R/q, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, R/q" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, R/q, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, R/q" },
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, R/q, CHORD:C#/8@all[Down]!C#, CHORD:C#/8@all[Up]!C#, R/q" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, R/q, CHORD:B/8@all[Down]!B, CHORD:B/8@all[Up]!B, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p65-4-6",
              session: 8,
              title: "5th String Barre Ex. 4-6 (F-Dm-Csus, D7-Dsus, Cm7-F7-Bbsus-Bb)",
              page: "Bonus p. 65",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Cm7",
              chordsUsed: ["F", "Dm", "Csus", "D7", "Dsus", "Cm7", "F7", "Bbsus", "Bb"],
              directions: "Bonus Book p. 65 Ex. 5-6: Eighth-note syncopations leading into half-note chord holds.",
              measures: [
                { chord: "F", notes: "CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F, R/q" },
                { chord: "Dm", notes: "CHORD:Dm/8@all[Down]!Dm, CHORD:Dm/8@all[Up]!Dm, CHORD:Dm/8@all[Down]!Dm, CHORD:Dm/8@all[Up]!Dm, CHORD:Dm/q@all[Down]!Dm, R/q" },
                { chord: "Csus", notes: "CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/q@all[Down]!Csus, R/q" },
                { chord: "Cm7", notes: "CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/h@all[Down]!Cm7" },
                { chord: "F7", notes: "CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/h@all[Down]!F7" },
                { chord: "Bbsus", notes: "CHORD:Bbsus/8@all[Down]!Bbsus, CHORD:Bbsus/8@all[Up]!Bbsus, CHORD:Bbsus/8@all[Down]!Bbsus, CHORD:Bbsus/8@all[Up]!Bbsus, CHORD:Bbsus/h@all[Down]!Bbsus" },
                { chord: "Bb", notes: "CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/h@all[Down]!Bb" }
              ]
            })
          ]
        },
        {
          topicTitle: "More 5th String & Mixed Open/Barre (Bonus pp. 66-67)",
          pdfPage: 66,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w8-p66-1-3",
              session: 8,
              title: "More 5th String Barre Ex. 1-3 (4/4 Pop Ties)",
              page: "Bonus p. 66",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "D",
              chordsUsed: ["D", "Bm", "Bb", "C", "Bb7", "Cm7", "Eb7", "Fsus", "Fm", "C7", "Bbm"],
              directions: "Bonus Book p. 66 Ex. 1 & 3: Mix D-Bm-Bb-C and Fm-C7-Bbm-C7 with steady eighth-note tie strumming.",
              measures: [
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]~!D, CHORD:D/8@all[Tie]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D" },
                { chord: "Bm", notes: "CHORD:Bm/q@all[Down]!Bm, CHORD:Bm/8@all[Down]!Bm, CHORD:Bm/8@all[Up]~!Bm, CHORD:Bm/8@all[Tie]!Bm, CHORD:Bm/8@all[Up]!Bm, CHORD:Bm/q@all[Down]!Bm" },
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]~!Bb, CHORD:Bb/8@all[Tie]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb" },
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]~!C, CHORD:C/8@all[Tie]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "Fm", notes: "CHORD:Fm/8@all[Down]!Fm, CHORD:Fm/8@all[Up]~!Fm, CHORD:Fm/8@all[Tie]!Fm, CHORD:Fm/8@all[Up]~!Fm, CHORD:Fm/8@all[Tie]!Fm, CHORD:Fm/8@all[Up]!Fm, CHORD:Fm/q@all[Down]!Fm" },
                { chord: "C7", notes: "CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]~!C7, CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]~!C7, CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" },
                { chord: "Bbm", notes: "CHORD:Bbm/8@all[Down]!Bbm, CHORD:Bbm/8@all[Up]~!Bbm, CHORD:Bbm/8@all[Tie]!Bbm, CHORD:Bbm/8@all[Up]~!Bbm, CHORD:Bbm/8@all[Tie]!Bbm, CHORD:Bbm/8@all[Up]!Bbm, CHORD:Bbm/q@all[Down]!Bbm" },
                { chord: "C7", notes: "CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]~!C7, CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]~!C7, CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p66-4-6",
              session: 8,
              title: "More 5th String Barre Ex. 4-6 (3/4 Waltz Rhythm)",
              page: "Bonus p. 66",
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Cm7",
              chordsUsed: ["Cm7", "Bb", "Fm7", "G7", "Eb", "Cm", "Bbsus", "Bb7", "Em", "D", "C", "Bsus", "B"],
              directions: "Bonus Book p. 66 Ex. 4-6: Switch rapidly in 3/4 time across Cm7-Bb-Fm7-G7, Eb-Cm-Bbsus-Bb7, and Em-D-C-Bsus-B.",
              measures: [
                { chord: "Cm7", notes: "CHORD:Cm7/q@all[Down]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/q@all[Down]!Cm7" },
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb" },
                { chord: "Fm7", notes: "CHORD:Fm7/q@all[Down]!Fm7, CHORD:Fm7/8@all[Down]!Fm7, CHORD:Fm7/8@all[Up]!Fm7, CHORD:Fm7/q@all[Down]!Fm7" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down]!G7, CHORD:G7/8@all[Down]!G7, CHORD:G7/8@all[Up]!G7, CHORD:G7/q@all[Down]!G7" },
                { chord: "Em", notes: "CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]~!Em, CHORD:Em/8@all[Tie]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/q@all[Down]!Em" },
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D" },
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "Bsus", notes: "CHORD:Bsus/q@all[Down]!Bsus, CHORD:Bsus/8@all[Down]!Bsus, CHORD:Bsus/8@all[Up]!Bsus, CHORD:Bsus/q@all[Down]!Bsus" },
                { chord: "B", notes: "CHORD:B/h.@all[Down]!B" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w8-p67-mixed",
              session: 8,
              title: "Mixed Open & Barre Progressions (Bonus p. 67)",
              page: "Bonus p. 67",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "E",
              chordsUsed: ["E", "C#m", "A", "B7", "G#m", "C#7", "F#m", "F7", "Bb7", "Csus", "C7", "A7", "Ab7", "F", "Eb", "D", "Db"],
              directions: "Bonus Book p. 67 Ex. 1 & 4-5: Blend open shapes with 5th & 6th string barre chords seamlessly.",
              measures: [
                { chord: "E", notes: "CHORD:E/8@all[Down]!E, CHORD:E/8@all[Up]!E, R/q, CHORD:E/8@all[Down]!E, CHORD:E/8@all[Up]!E, R/q" },
                { chord: "C#m", notes: "CHORD:C#m/q@all[Down]!C#m, R/8, CHORD:C#m/8@all[Up]!C#m, R/h" },
                { chord: "A", notes: "CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A, R/q, CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A, R/q" },
                { chord: "B7", notes: "CHORD:B7/q@all[Down]!B7, R/8, CHORD:B7/8@all[Up]!B7, R/h" },
                { chord: "G#m", notes: "CHORD:G#m/8@all[Down]!G#m, CHORD:G#m/8@all[Up]!G#m, CHORD:G#m/q@all[Down]!G#m, CHORD:G#m/q@all[Down]!G#m, R/q" },
                { chord: "C#7", notes: "CHORD:C#7/8@all[Down]!C#7, CHORD:C#7/8@all[Up]!C#7, CHORD:C#7/q@all[Down]!C#7, CHORD:C#7/q@all[Down]!C#7, R/q" },
                { chord: "F#m", notes: "CHORD:F#m/q@all[Down]!F#m, CHORD:F#m/q@all[Down]!F#m, CHORD:B7/q@all[Down]!B7, R/q" },
                { chord: "E", notes: "CHORD:E/q@all[Down]!E, R/8, CHORD:E/8@all[Up]!E, R/h" },
                { chord: "Eb", notes: "CHORD:Eb/8@all[Down]!Eb, CHORD:Eb/8@all[Up]!Eb, CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D, CHORD:D/q@all[Down]!D" },
                { chord: "Db", notes: "CHORD:Db/8@all[Down]!Db, CHORD:Db/8@all[Up]!Db, CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7, CHORD:C7/q@all[Down]!C7" },
                { chord: "F7", notes: "CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7, CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/q@all[Down]!Bb7" },
                { chord: "Eb", notes: "CHORD:Eb/w@all[Down]!Eb" }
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
      sessionSubtitle: "Bonus eighth-note & syncopated tie strumming patterns (Book pp. 76-77)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Eighth-Note & Tied Strumming Patterns (Bonus pp. 76-77)",
          pdfPage: 76,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w9-p76-4-4",
              session: 9,
              title: "Bonus Eighth-Note Strumming Ex. 1-5 (4/4)",
              page: "Bonus p. 76",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 110 },
              chord: "C",
              chordsUsed: ["Em", "G", "C", "Am7", "D", "A7"],
              directions: "Bonus Book p. 76 Ex. 1-5: Keep your wrist swinging constantly in Down-Up eighths up to 100+ BPM.",
              measures: [
                { chord: "Em", notes: "CHORD:Em/q@all[Down]!Em, CHORD:Em/q@all[Down]!Em, CHORD:Em/q@all[Down]!Em, CHORD:Em/q@all[Down]!Em" },
                { chord: "Em", notes: "CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em" },
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "Am7", notes: "CHORD:Am7/q@all[Down]!Am7, CHORD:Am7/8@all[Down]!Am7, CHORD:Am7/8@all[Up]!Am7, CHORD:Am7/8@all[Down]!Am7, CHORD:Am7/8@all[Up]!Am7, CHORD:Am7/q@all[Down]!Am7" },
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D, CHORD:D/q@all[Down]!D" },
                { chord: "G", notes: "CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G, CHORD:G/q@all[Down]!G" },
                { chord: "Em", notes: "CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/q@all[Down]!Em, CHORD:Em/q@all[Down]!Em" },
                { chord: "A7", notes: "CHORD:A7/8@all[Down]!A7, CHORD:A7/8@all[Up]!A7, CHORD:A7/8@all[Down]!A7, CHORD:A7/8@all[Up]!A7, CHORD:A7/q@all[Down]!A7, CHORD:A7/q@all[Down]!A7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p76-3-4",
              session: 9,
              title: "Bonus Eighth-Note Strumming Ex. 6-8 (3/4 Waltz)",
              page: "Bonus p. 76",
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 88, goal: 110 },
              chord: "E",
              chordsUsed: ["E", "B7", "G", "D7", "C", "F", "C7"],
              directions: "Bonus Book p. 76 Ex. 6-8: Steady 3/4 strumming (E-B7, G-D7-C, F-C7).",
              measures: [
                { chord: "E", notes: "CHORD:E/q@all[Down]!E, CHORD:E/q@all[Down]!E, CHORD:E/q@all[Down]!E" },
                { chord: "E", notes: "CHORD:E/q@all[Down]!E, CHORD:E/8@all[Down]!E, CHORD:E/8@all[Up]!E, CHORD:E/q@all[Down]!E" },
                { chord: "B7", notes: "CHORD:B7/q@all[Down]!B7, CHORD:B7/8@all[Down]!B7, CHORD:B7/8@all[Up]!B7, CHORD:B7/q@all[Down]!B7" },
                { chord: "G", notes: "CHORD:G/q.@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "D7", notes: "CHORD:D7/q.@all[Down]!D7, CHORD:D7/8@all[Up]!D7, CHORD:D7/q@all[Down]!D7" },
                { chord: "C", notes: "CHORD:C/q.@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "F", notes: "CHORD:F/q.@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F" },
                { chord: "C7", notes: "CHORD:C7/q.@all[Down]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w9-p77-ties",
              session: 9,
              title: "Bonus Syncopated Tie Strumming Ex. 1-6 (Bonus p. 77)",
              page: "Bonus p. 77",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "D",
              chordsUsed: ["D", "Bm", "Em", "A7", "G", "C", "Dsus", "Asus", "Am7", "Dm7", "Esus", "E"],
              directions: "Bonus Book p. 77 Ex. 1, 2, 4 & 6: Practice all four signature pop/folk tie patterns across open and barre chords.",
              measures: [
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]~!D, CHORD:D/8@all[Tie]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D" },
                { chord: "Bm", notes: "CHORD:Bm/q@all[Down]!Bm, CHORD:Bm/8@all[Down]!Bm, CHORD:Bm/8@all[Up]~!Bm, CHORD:Bm/8@all[Tie]!Bm, CHORD:Bm/8@all[Up]!Bm, CHORD:Bm/q@all[Down]!Bm" },
                { chord: "Em", notes: "CHORD:Em/q@all[Down]!Em, CHORD:Em/8@all[Down]!Em, CHORD:Em/8@all[Up]~!Em, CHORD:Em/8@all[Tie]!Em, CHORD:Em/8@all[Up]!Em, CHORD:Em/q@all[Down]!Em" },
                { chord: "A7", notes: "CHORD:A7/q@all[Down]!A7, CHORD:A7/8@all[Down]!A7, CHORD:A7/8@all[Up]~!A7, CHORD:A7/8@all[Tie]!A7, CHORD:A7/8@all[Up]!A7, CHORD:A7/q@all[Down]!A7" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@all[Down]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:Dsus/8@all[Up]~!Dsus, CHORD:Dsus/8@all[Tie]!Dsus, CHORD:Dsus/8@all[Up]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:Dsus/8@all[Up]!Dsus" },
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]~!D, CHORD:D/8@all[Tie]!D, CHORD:D/8@all[Up]!D, CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]~!G, CHORD:G/8@all[Tie]!G, CHORD:G/8@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G" },
                { chord: "Asus", notes: "CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/8@all[Down]!Asus, CHORD:Asus/8@all[Up]~!Asus, CHORD:Asus/8@all[Tie]!Asus, CHORD:Asus/8@all[Up]!Asus, CHORD:Asus/8@all[Down]!Asus, CHORD:Asus/8@all[Up]!Asus" }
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
      sessionSubtitle: "Bonus finger patterns #1-3, Dm Etude & Session 10 Intro (Book pp. 92-98)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Bonus Finger Patterns #1, #2 & #3 (Bonus pp. 92-94)",
          pdfPage: 92,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w10-p92-fp1",
              session: 10,
              title: "Finger Pattern #1 Ex. 1-3 (C - Am7 - Dm7 - G7 & Cm7-Bb-Ab-G)",
              page: "Bonus p. 92",
              timeSignature: [4, 4],
              bpm: { slow: 62, med: 84, goal: 108 },
              chord: "Em",
              chordsUsed: ["Em", "D", "C", "B7"],
              directions: "Bonus Book p. 92 Ex. 2: Pattern #1 (Thumb-1st-2nd-3rd) in steady eighth notes across Em - D - C - B7 - Em.",
              measures: [
                { chord: "Em", notes: "E2/8@6:0, G3/8@3:0, B3/8@2:0, E4/8@1:0, E2/8@6:0, G3/8@3:0, B3/8@2:0, E4/8@1:0" },
                { chord: "D", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2, D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2" },
                { chord: "C", notes: "C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/8@1:0, C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/8@1:0" },
                { chord: "B7", notes: "B2/8@5:2, A3/8@3:2, B3/8@2:0, F#4/8@1:2, B2/8@5:2, A3/8@3:2, B3/8@2:0, F#4/8@1:2" },
                { chord: "Em", notes: "CHORD:Em/w@all!Em" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w10-p93-fp2",
              session: 10,
              title: "Finger Pattern #2 Ex. 2 (A - F#m - Bm7 - E)",
              page: "Bonus p. 93",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 106 },
              chord: "A",
              chordsUsed: ["A", "F#m", "Bm7", "E"],
              directions: "Bonus Book p. 93 Ex. 2: Pattern #2 (Thumb-3rd-2nd-1st) across A - F#m - Bm7 - E with hammered closing turn.",
              measures: [
                { chord: "A", notes: "A2/8@5:0, E4/8@1:0, C#4/8@2:2, A3/8@3:2, A2/8@5:0, E4/8@1:0, C#4/8@2:2, A3/8@3:2" },
                { chord: "F#m", notes: "F#2/8@6:2, F#4/8@1:2, C#4/8@2:2, A3/8@3:2, F#2/8@6:2, F#4/8@1:2, C#4/8@2:2, A3/8@3:2" },
                { chord: "Bm7", notes: "B2/8@5:2, F#4/8@1:2, D4/8@2:3, A3/8@3:2, B2/8@5:2, F#4/8@1:2, D4/8@2:3, A3/8@3:2" },
                { chord: "E", notes: "E2/8@6:0, E4/8@1:0, B3/8@2:0, G#3/8@3:1, E2/8@6:0, E4/8@1:0, B3/8@2:0, G#3/8@3:1" },
                { chord: "A", notes: "A2/8@5:0, A3/8@3:2, C#4/8@2:2, E4/8@1:0, C#4/8@2:2, A3/8@3:2, A2/q@5:0" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w10-p94-fp3",
              session: 10,
              title: "Finger Pattern #3 Ex. 3 (G - B7 - Em - C - G)",
              page: "Bonus p. 94",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 106 },
              chord: "G",
              chordsUsed: ["G", "B7", "Em", "C"],
              directions: "Bonus Book p. 94 Ex. 3: Pattern #3 (Thumb-2nd-1st-3rd) in G major.",
              measures: [
                { chord: "G", notes: "G2/8@6:3, B3/8@2:0, G3/8@3:0, G4/8@1:3, G2/8@6:3, B3/8@2:0, G3/8@3:0, G4/8@1:3" },
                { chord: "B7", notes: "B2/8@5:2, B3/8@2:0, A3/8@3:2, F#4/8@1:2, B2/8@5:2, B3/8@2:0, A3/8@3:2, F#4/8@1:2" },
                { chord: "Em", notes: "E2/8@6:0, B3/8@2:0, G3/8@3:0, E4/8@1:0, E2/8@6:0, B3/8@2:0, G3/8@3:0, E4/8@1:0" },
                { chord: "C", notes: "C3/8@5:3, C4/8@2:1, G3/8@3:0, E4/8@1:0, C3/8@5:3, C4/8@2:1, G3/8@3:0, E4/8@1:0" },
                { chord: "G", notes: "CHORD:G/w@all!G" }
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
              session: 10,
              title: "Etude: Dm Etude",
              page: "Bonus p. 95",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 74, goal: 96 },
              chord: "Dm",
              chordsUsed: ["Dm", "A7"],
              directions: "Bonus Book p. 95: Line-cliché descending bassline over Dm9 and open-string fingerstyle arpeggios.",
              measures: [
                { chord: "Dm", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, F4/8@1:1, D3/8@4:0, A3/8@3:2, D4/8@2:3, F4/8@1:1" },
                { chord: "Dm", notes: "C3/8@5:3, A3/8@3:2, D4/8@2:3, F4/8@1:1, C3/8@5:3, A3/8@3:2, D4/8@2:3, F4/8@1:1" },
                { chord: "Dm", notes: "B2/8@5:2, A3/8@3:2, D4/8@2:3, E4/8@1:0, B2/8@5:2, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0, Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, E4/8@1:0, D3/8@4:0, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0, Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "B2/8@5:2, A3/8@3:2, D4/8@2:3, E4/8@1:0, B2/8@5:2, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0, Bb2/8@5:1, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "Dm", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, E4/8@1:0, D3/8@4:0, A3/8@3:2, D4/8@2:3, E4/8@1:0" },
                { chord: "A7", notes: "A2/8@5:0, G3/8@3:0, C#4/8@2:2, E4/8@1:0, A2/8@5:0, G3/8@3:0, C#4/8@2:2, E4/8@1:0" },
                { chord: "Dm", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, E4/8@1:0, F4/16@1:1, E4/16@1:0, D4/8@2:3, B3/8@3:0, A3/8@3:2" },
                { chord: "Dm", notes: "D3/8@4:0, C3/8@5:3, B2/8@5:2, A2/8@5:0, CHORD:Dm/h@all!Dm" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w10-intro",
              session: 10,
              title: "Piece: Session 10 Intro",
              page: "Bonus p. 96",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 72, goal: 88 },
              chord: "D2",
              chordsUsed: ["D2", "D", "D2/C#", "Bm7", "G2", "Em9", "Em9/A", "Dsus"],
              directions: "Bonus Book p. 96: Steve Krenz's Session 10 acoustic fingerstyle intro (D2 - D2/C# - Bm7 - G2 - Em9 - Em9/A - D).",
              measures: [
                { chord: "D2", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, E4/8@1:0!D, F#4/8@1:2, G4/16@1:3, F#4/16@1:2, D4/8@2:3, E4/8@1:0" },
                { chord: "D2/C#", notes: "C#3/8@5:4, A3/8@3:2, D4/8@2:3, E4/8@1:0, A3/8@3:2, D4/8@2:3, C#3/8@5:4, A3/8@4:0" },
                { chord: "Bm7", notes: "B2/8@5:2, A3/8@3:2, D4/8@2:3, E4/8@1:0, E4/8@1:0, F#4/16@1:2, E4/16@1:0, D4/8@2:3, B3/8@1:0" },
                { chord: "G2", notes: "G2/8@6:3, D3/8@4:0, G3/8@3:0, A3/8@3:2, E4/8@1:0, A3/8@3:2, G2/8@6:3, D3/8@4:0" },
                { chord: "Em9", notes: "E2/8@6:0, E3/8@4:2, F#3/8@4:4, B3/8@2:0, E4/8@1:0, G4/8@1:3, B3/8@2:0, G3/8@3:0" },
                { chord: "Em9/A", notes: "A2/8@5:0, F#3/8@4:4, B3/8@2:0, D4/8@2:3, A2/8@5:0, D4/8@2:3, E4/8@1:0, F#4/8@1:2!D" },
                { chord: "D", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2, A3/8@3:2, D4/8@2:3, F#4/8@1:2, F#4/8@1:2" },
                { chord: "Dsus", notes: "G4/8@1:3, D4/8@2:3, F#4/16@1:2, G4/16@1:3, E4/8@1:0!D2, D4/8@2:3, A3/8@3:2, D3/8@4:0, A3/8@3:2" },
                { chord: "Em9/A", notes: "A2/8@5:0, F#3/8@4:4, B3/8@2:0, D4/8@2:3, A2/8@5:0, B3/8@3:0, F#3/8@4:4, A2/8@5:0!D" },
                { chord: "D", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, E4/8@1:0, F#4/8@1:2, G4/16@1:3, F#4/16@1:2, CHORD:D2/8@all!D2, CHORD:D/8@all!D" },
                { chord: "D", notes: "CHORD:D/w@all!D" }
              ]
            })
          ]
        }
      ]
    }
  ];
}
