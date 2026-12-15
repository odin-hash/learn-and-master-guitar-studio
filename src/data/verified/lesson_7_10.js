// PDF-Verified Curriculum Data: Lesson Book Sessions 7-10 (Book pp. 43-62)
// Transcribed directly from official Lesson Book PDF pages.

export function getLessonSessions7to10(buildExerciseFromCurriculum) {
  return [
    // =========================================================================
    // SESSION 7: BARRE CHORDS ON THE 6TH STRING (Book pp. 43-47)
    // =========================================================================
    {
      sessionNumber: 7,
      sessionTitle: "Session 7: Barre Chords on the 6th String",
      sessionSubtitle: "Moveable 6th-string barre forms (F, Fm, F7, Fm7, Fsus) & repertoire",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Sixth String Barre Chord Exercises",
          pdfPage: 44,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l7-1",
              session: 7,
              title: "Sixth String Barre Exercise 1",
              page: "p. 44",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 80, goal: 100 },
              chord: "F",
              chordsUsed: ["F", "G", "A", "Bb"],
              directions: "Practice the 6th-string major barre shape (F, G, A, Bb). Let every string ring clearly.",
              measures: [
                { chord: "F", notes: "CHORD:F/w@all[Down]!F" },
                { chord: "G", notes: "CHORD:G/w@all[Down]!G" },
                { chord: "A", notes: "CHORD:A/w@all[Down]!A" },
                { chord: "Bb", notes: "CHORD:Bb/w@all[Down]!Bb" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l7-2",
              session: 7,
              title: "Sixth String Barre Exercise 2",
              page: "p. 44",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 80, goal: 100 },
              chord: "G",
              chordsUsed: ["G", "Am", "Bm", "C"],
              directions: "Move smoothly between 6th-string major and minor barre chords in half notes.",
              measures: [
                { chord: "G", notes: "CHORD:G/h@all[Down]!G, CHORD:G/h@all[Down]!G" },
                { chord: "Am", notes: "CHORD:Am/h@all[Down]!Am, CHORD:Am/h@all[Down]!Am" },
                { chord: "Bm", notes: "CHORD:Bm/h@all[Down]!Bm, CHORD:Bm/h@all[Down]!Bm" },
                { chord: "C", notes: "CHORD:C/h@all[Down]!C, CHORD:C/h@all[Down]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l7-3",
              session: 7,
              title: "Sixth String Barre Exercise 3",
              page: "p. 44",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 105 },
              chord: "A",
              chordsUsed: ["A", "F#m7", "Bm", "Am", "Gsus", "G"],
              directions: "Mix major, minor, minor 7th, and suspended 6th-string barre shapes.",
              measures: [
                { chord: "A", notes: "CHORD:A/q@all[Down]!A, CHORD:A/q@all[Down]!A, CHORD:A/h@all[Down]!A" },
                { chord: "F#m7", notes: "CHORD:F#m7/q@all[Down]!F#m7, CHORD:F#m7/q@all[Down]!F#m7, CHORD:F#m7/h@all[Down]!F#m7" },
                { chord: "Bm", notes: "CHORD:Bm/q@all[Down]!Bm, CHORD:Bm/q@all[Down]!Bm, CHORD:Bm/h@all[Down]!Bm" },
                { chord: "Am", notes: "CHORD:Am/q@all[Down]!Am, CHORD:Am/q@all[Down]!Am, CHORD:Am/h@all[Down]!Am" },
                { chord: "Gsus", notes: "CHORD:Gsus/h@all[Down]!Gsus, CHORD:G/h@all[Down]!G" },
                { chord: "A", notes: "CHORD:A/w@all[Down]!A" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l7-4",
              session: 7,
              title: "Sixth String Barre Exercise 4",
              page: "p. 44",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 105 },
              chord: "Bb",
              chordsUsed: ["Bb", "Cm", "F7", "Gm", "Fsus"],
              directions: "Repeat the same rhythm (Quarter, Eighth, Eighth, Half) throughout bars 1-7.",
              measures: [
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/h@all[Down]!Bb" },
                { chord: "Cm", notes: "CHORD:Cm/q@all[Down]!Cm, CHORD:Cm/8@all[Down]!Cm, CHORD:Cm/8@all[Up]!Cm, CHORD:Cm/h@all[Down]!Cm" },
                { chord: "F7", notes: "CHORD:F7/q@all[Down]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/h@all[Down]!F7" },
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/h@all[Down]!Bb" },
                { chord: "Gm", notes: "CHORD:Gm/q@all[Down]!Gm, CHORD:Gm/8@all[Down]!Gm, CHORD:Gm/8@all[Up]!Gm, CHORD:Gm/h@all[Down]!Gm" },
                { chord: "Cm", notes: "CHORD:Cm/q@all[Down]!Cm, CHORD:Cm/8@all[Down]!Cm, CHORD:Cm/8@all[Up]!Cm, CHORD:Cm/h@all[Down]!Cm" },
                { chord: "Fsus", notes: "CHORD:Fsus/q@all[Down]!Fsus, CHORD:Fsus/8@all[Down]!Fsus, CHORD:Fsus/8@all[Up]!Fsus, CHORD:F7/h@all[Down]!F7" },
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/h@all[Down]!Bb" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l7-5",
              session: 7,
              title: "Sixth String Barre Exercise 5",
              page: "p. 44",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 110 },
              chord: "F",
              chordsUsed: ["F", "Bb", "Gm7", "Csus", "C7"],
              directions: "Practice the Quarter - Half - Quarter syncopated chord rhythm across F, Bb, Gm7, Csus, and C7.",
              measures: [
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/h@all[Down]!F, CHORD:F/q@all[Up]!F" },
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/h@all[Down]!Bb, CHORD:Bb/q@all[Up]!Bb" },
                { chord: "Gm7", notes: "CHORD:Gm7/q@all[Down]!Gm7, CHORD:Gm7/h@all[Down]!Gm7, CHORD:Gm7/q@all[Up]!Gm7" },
                { chord: "Csus", notes: "CHORD:Csus/q@all[Down]!Csus, CHORD:Csus/h@all[Down]!Csus, CHORD:Csus/q@all[Up]!Csus" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/h@all[Down]!C7, CHORD:C7/q@all[Up]!C7" },
                { chord: "F", notes: "CHORD:F/w@all[Down]!F" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l7-6",
              session: 7,
              title: "Sixth String Barre Exercise 6",
              page: "p. 44",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 110 },
              chord: "G",
              chordsUsed: ["G", "Bm", "C", "Am", "F", "F#"],
              directions: "Follow the Half - Eighth - Eighth - Quarter pattern across every chord change.",
              measures: [
                { chord: "G", notes: "CHORD:G/h@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "Bm", notes: "CHORD:Bm/h@all[Down]!Bm, CHORD:Bm/8@all[Down]!Bm, CHORD:Bm/8@all[Up]!Bm, CHORD:Bm/q@all[Down]!Bm" },
                { chord: "C", notes: "CHORD:C/h@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "Bm", notes: "CHORD:Bm/h@all[Down]!Bm, CHORD:Bm/8@all[Down]!Bm, CHORD:Bm/8@all[Up]!Bm, CHORD:Bm/q@all[Down]!Bm" },
                { chord: "Am", notes: "CHORD:Am/h@all[Down]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/8@all[Up]!Am, CHORD:Am/q@all[Down]!Am" },
                { chord: "F", notes: "CHORD:F/h@all[Down]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F" },
                { chord: "F#", notes: "CHORD:F#/h@all[Down]!F#, CHORD:F#/8@all[Down]!F#, CHORD:F#/8@all[Up]!F#, CHORD:F#/q@all[Down]!F#" },
                { chord: "G", notes: "CHORD:G/w@all[Down]!G" }
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs (Session 7)",
          pdfPage: 47,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l7-hotr",
              session: 7,
              title: "Song: Home on the Range",
              page: "p. 47",
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 90, goal: 112 },
              chord: "C",
              chordsUsed: ["C", "F", "G7", "G", "Am", "D7", "Fm"],
              directions: "Practice using a mixture of open and barre chords and then practice using all barre chords. Strumming pattern: Down, Down-Up-Down.",
              measures: [
                { chord: "C", notes: "R/h, G3/q" },
                { chord: "C", notes: "G3/q, C4/q, D4/q" },
                { chord: "C", notes: "E4/h, C4/8, B3/8" },
                { chord: "F", notes: "A3/q, F4/q, F4/q" },
                { chord: "F", notes: "F4/h, E4/8, F4/8" },
                { chord: "C", notes: "G4/h, C4/8, C4/8" },
                { chord: "C", notes: "C4/q, B3/q, C4/q" },
                { chord: "G7", notes: "D4/h.~" },
                { chord: "G7", notes: "~D4/h, G3/q" },
                { chord: "C", notes: "G3/q, C4/q, D4/q" },
                { chord: "C", notes: "E4/h, C4/8, B3/8" },
                { chord: "F", notes: "A3/q, F4/q, F4/q" },
                { chord: "F", notes: "E4/h, E4/8, E4/8" },
                { chord: "C", notes: "D4/q., C4/8, B3/q" },
                { chord: "G7", notes: "A3/q, B3/q, D4/q" },
                { chord: "C", notes: "C4/h.~" },
                { chord: "C", notes: "~C4/h." },
                { chord: "G", notes: "G4/h." },
                { chord: "G7", notes: "F4/q, E4/q., D4/8" },
                { chord: "C", notes: "E4/h.~" },
                { chord: "C", notes: "~E4/h, G3/8, G3/8" },
                { chord: "Am", notes: "C4/h, C4/8, C4/8" },
                { chord: "D7", notes: "C4/q, B3/q, C4/q" },
                { chord: "G", notes: "D4/h.~" },
                { chord: "G7", notes: "~D4/h, G3/q" },
                { chord: "C", notes: "G3/q, C4/q, D4/q" },
                { chord: "C", notes: "E4/h, C4/8, B3/8" },
                { chord: "F", notes: "A3/q, F4/q, F4/q" },
                { chord: "Fm", notes: "E4/h, E4/8, E4/8" },
                { chord: "C", notes: "D4/q., C4/8, B3/q" },
                { chord: "G7", notes: "A3/q, B3/q, D4/q" },
                { chord: "C", notes: "C4/h.~" },
                { chord: "C", notes: "~C4/h." }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l7-yellow-rose",
              session: 7,
              title: "Song: Yellow Rose of Texas",
              page: "p. 47",
              timeSignature: [4, 4],
              bpm: { slow: 75, med: 100, goal: 125 },
              chord: "C",
              chordsUsed: ["C", "F", "G", "G7", "C7"],
              directions: "Strumming Pattern: Down, Down-Up, Down, Down-Up. Watch the F/C split measures.",
              measures: [
                { chord: "C", notes: "R/h., E3/8, D3/8" },
                { chord: "C", notes: "C3/q, E3/q, E3/q., E3/8" },
                { chord: "F", notes: "F3/q!F, E3/h!C, D3/q" },
                { chord: "C", notes: "C3/q!C, E3/q, C4/q!G, D4/q" },
                { chord: "C", notes: "E4/h., G3/q" },
                { chord: "G", notes: "G3/q, D4/q, D4/q, D4/q" },
                { chord: "G", notes: "C4/q, B3/h, A3/q" },
                { chord: "G7", notes: "G3/q, A3/q, B3/q, C4/q" },
                { chord: "G7", notes: "B3/h., G3/q" },
                { chord: "C", notes: "C3/q, E3/q, E3/q., E3/8" },
                { chord: "F", notes: "F3/q!F, E3/h!C, D3/q" },
                { chord: "C", notes: "C3/q, E3/q, C4/q, D4/q" },
                { chord: "C7", notes: "E4/h., G3/q" },
                { chord: "F", notes: "A3/q, C4/q, D4/q., E4/8" },
                { chord: "C", notes: "E4/q, D4/q, C4/q, A3/q" },
                { chord: "G", notes: "B3/q, G3/q, D4/q., B3/8" },
                { chord: "C", notes: "C4/h., R/q" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 8: BARRE CHORDS ON THE 5TH STRING (Book pp. 48-51)
    // =========================================================================
    {
      sessionNumber: 8,
      sessionTitle: "Session 8: Barre Chords on the 5th String",
      sessionSubtitle: "Moveable 5th-string barre forms (B, Bm, B7, Bm7, Bsus) & Jamaica Farewell",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Fifth String Barre Chord Exercises",
          pdfPage: 48,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l8-1",
              session: 8,
              title: "Fifth String Barre Exercise 1",
              page: "p. 48",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 80, goal: 100 },
              chord: "Bm",
              chordsUsed: ["Bm", "Cm", "Dm", "Em"],
              directions: "Practice the 5th-string minor barre shape moving up the neck (Bm, Cm, Dm, Em).",
              measures: [
                { chord: "Bm", notes: "CHORD:Bm/w@all[Down]!Bm" },
                { chord: "Cm", notes: "CHORD:Cm/w@all[Down]!Cm" },
                { chord: "Dm", notes: "CHORD:Dm/w@all[Down]!Dm" },
                { chord: "Em", notes: "CHORD:Em/w@all[Down]!Em" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l8-2",
              session: 8,
              title: "Fifth String Barre Exercise 2",
              page: "p. 48",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 80, goal: 100 },
              chord: "Bm",
              chordsUsed: ["Bm", "C", "D"],
              directions: "Alternate between minor and major 5th-string barre chords in half notes.",
              measures: [
                { chord: "Bm", notes: "CHORD:Bm/h@all[Down]!Bm, CHORD:Bm/h@all[Down]!Bm" },
                { chord: "C", notes: "CHORD:C/h@all[Down]!C, CHORD:C/h@all[Down]!C" },
                { chord: "Bm", notes: "CHORD:Bm/h@all[Down]!Bm, CHORD:Bm/h@all[Down]!Bm" },
                { chord: "D", notes: "CHORD:D/h@all[Down]!D, CHORD:D/h@all[Down]!D" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l8-3",
              session: 8,
              title: "Fifth String Barre Exercise 3",
              page: "p. 48",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 105 },
              chord: "D",
              chordsUsed: ["D", "Bm7", "Em7", "C"],
              directions: "Quarter - Quarter - Half rhythm switching between major, minor, and minor 7th 5th-string barre shapes.",
              measures: [
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/q@all[Down]!D, CHORD:D/h@all[Down]!D" },
                { chord: "Bm7", notes: "CHORD:Bm7/q@all[Down]!Bm7, CHORD:Bm7/q@all[Down]!Bm7, CHORD:Bm7/h@all[Down]!Bm7" },
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/q@all[Down]!D, CHORD:D/h@all[Down]!D" },
                { chord: "Em7", notes: "CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/h@all[Down]!Em7" },
                { chord: "C", notes: "CHORD:C/h@all[Down]!C, CHORD:C/h@all[Down]!C" },
                { chord: "D", notes: "CHORD:D/w@all[Down]!D" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l8-4",
              session: 8,
              title: "Fifth String Barre Exercise 4",
              page: "p. 49",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 110 },
              chord: "F7",
              chordsUsed: ["F7", "Bb7", "C7", "Csus"],
              directions: "Repeat the Quarter - Eighth - Eighth - Half rhythm through dominant 7th and suspended shapes.",
              measures: [
                { chord: "F7", notes: "CHORD:F7/q@all[Down]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/h@all[Down]!F7" },
                { chord: "Bb7", notes: "CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/8@all[Down]!Bb7, CHORD:Bb7/8@all[Up]!Bb7, CHORD:Bb7/h@all[Down]!Bb7" },
                { chord: "F7", notes: "CHORD:F7/q@all[Down]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/h@all[Down]!F7" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/h@all[Down]!C7" },
                { chord: "Csus", notes: "CHORD:Csus/q@all[Down]!Csus, CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/h@all[Down]!Csus" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/h@all[Down]!C7" },
                { chord: "F7", notes: "CHORD:F7/w@all[Down]!F7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l8-5",
              session: 8,
              title: "Fifth String Barre Exercise 5",
              page: "p. 49",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 110 },
              chord: "Eb",
              chordsUsed: ["Eb", "Cm7", "Fm7", "Bbsus", "Bb7"],
              directions: "Practice the Quarter - Half - Quarter progression in Eb using 5th and 6th string barre chords.",
              measures: [
                { chord: "Eb", notes: "CHORD:Eb/q@all[Down]!Eb, CHORD:Eb/h@all[Down]!Eb, CHORD:Eb/q@all[Up]!Eb" },
                { chord: "Cm7", notes: "CHORD:Cm7/q@all[Down]!Cm7, CHORD:Cm7/h@all[Down]!Cm7, CHORD:Cm7/q@all[Up]!Cm7" },
                { chord: "Fm7", notes: "CHORD:Fm7/q@all[Down]!Fm7, CHORD:Fm7/h@all[Down]!Fm7, CHORD:Fm7/q@all[Up]!Fm7" },
                { chord: "Bbsus", notes: "CHORD:Bbsus/q@all[Down]!Bbsus, CHORD:Bbsus/h@all[Down]!Bbsus, CHORD:Bbsus/q@all[Up]!Bbsus" },
                { chord: "Bb7", notes: "CHORD:Bb7/q@all[Down]!Bb7, CHORD:Bb7/h@all[Down]!Bb7, CHORD:Bb7/q@all[Up]!Bb7" },
                { chord: "Eb", notes: "CHORD:Eb/w@all[Down]!Eb" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l8-6",
              session: 8,
              title: "Fifth String Barre Exercise 6",
              page: "p. 49",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 110 },
              chord: "G",
              chordsUsed: ["G", "F", "Eb", "D", "Dsus"],
              directions: "Tight syncopated hits: 1 & (rest) & (rest on 3-4). Mute cleanly on rests.",
              measures: [
                { chord: "G", notes: "CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, R/8, CHORD:G/8@all[Up]!G, R/h" },
                { chord: "F", notes: "CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, R/8, CHORD:F/8@all[Up]!F, R/h" },
                { chord: "Eb", notes: "CHORD:Eb/8@all[Down]!Eb, CHORD:Eb/8@all[Up]!Eb, R/8, CHORD:Eb/8@all[Up]!Eb, R/h" },
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, R/8, CHORD:D/8@all[Up]!D, R/h" },
                { chord: "Dsus", notes: "CHORD:Dsus/8@all[Down]!Dsus, CHORD:Dsus/8@all[Up]!Dsus, R/8, CHORD:Dsus/8@all[Up]!Dsus, R/h" },
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, R/8, CHORD:D/8@all[Up]!D, R/h" },
                { chord: "G", notes: "CHORD:G/w@all[Down]!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l8-7",
              session: 8,
              title: "Fifth String Barre Exercise 7",
              page: "p. 49",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 110 },
              chord: "Bb",
              chordsUsed: ["Bb", "Cm", "Dm", "Eb", "F7", "Cm7", "Fsus"],
              directions: "Practice the 1 & 2 (rest) & (rest) syncopated groove climbing up from Bb to Eb.",
              measures: [
                { chord: "Bb", notes: "CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb, R/8, CHORD:Bb/8@all[Up]!Bb, R/q" },
                { chord: "Cm", notes: "CHORD:Cm/8@all[Down]!Cm, CHORD:Cm/8@all[Up]!Cm, CHORD:Cm/q@all[Down]!Cm, R/8, CHORD:Cm/8@all[Up]!Cm, R/q" },
                { chord: "Dm", notes: "CHORD:Dm/8@all[Down]!Dm, CHORD:Dm/8@all[Up]!Dm, CHORD:Dm/q@all[Down]!Dm, R/8, CHORD:Dm/8@all[Up]!Dm, R/q" },
                { chord: "Eb", notes: "CHORD:Eb/8@all[Down]!Eb, CHORD:Eb/8@all[Up]!Eb, CHORD:Eb/q@all[Down]!Eb, R/8, CHORD:Eb/8@all[Up]!Eb, R/q" },
                { chord: "F7", notes: "CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/q@all[Down]!F7, R/8, CHORD:F7/8@all[Up]!F7, R/q" },
                { chord: "Cm7", notes: "CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/q@all[Down]!Cm7, R/8, CHORD:Cm7/8@all[Up]!Cm7, R/q" },
                { chord: "Fsus", notes: "CHORD:Fsus/8@all[Down]!Fsus, CHORD:Fsus/8@all[Up]!Fsus, CHORD:Fsus/q@all[Down]!Fsus, R/8, CHORD:Fsus/8@all[Up]!Fsus, R/q" },
                { chord: "Bb", notes: "CHORD:Bb/w@all[Down]!Bb" }
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire: Jamaica Farewell",
          pdfPage: 51,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l8-jamaica-f",
              keySignature: "F",
              session: 8,
              title: "Song: Jamaica Farewell (in F)",
              page: "p. 51",
              timeSignature: [4, 4],
              bpm: { slow: 72, med: 95, goal: 118 },
              chord: "F",
              chordsUsed: ["F", "Bb", "C7", "C"],
              directions: "Play melody and island strumming accompaniment (Down, Down-Up [tie] Up, Down) in the key of F (Bb accidental).",
              measures: [
                { chord: "F", notes: "C4/q, C4/8, C4/8~, ~C4/q, C4/8, C4/8" },
                { chord: "Bb", notes: "D4/q, E4/8, F4/8~, ~F4/q, E4/8, D4/8" },
                { chord: "C7", notes: "C4/q, C4/q, A3/8, A3/8, A3/8, A3/8" },
                { chord: "F", notes: "F3/8, A3/q, C4/8~, ~C4/q, R/q" },
                { chord: "F", notes: "R/q, C4/8, C4/8, C4/q, C4/8, C4/8" },
                { chord: "Bb", notes: "D4/8, E4/q, F4/8~, ~F4/8, F4/8, E4/8, D4/8" },
                { chord: "C7", notes: "C4/q, C4/8, Bb3/8~, ~Bb3/8, Bb3/8, Bb3/q" },
                { chord: "F", notes: "A3/q, G3/8, F3/8~, ~F3/8, A3/8, C4/q" },
                { chord: "F", notes: "F3/q, F3/8, A3/8~, ~A3/q, A3/q" },
                { chord: "Bb", notes: "G3/q, A3/8, Bb3/8~, ~Bb3/h" },
                { chord: "C7", notes: "E3/q, G3/8, A3/8~, ~A3/q, G3/q" },
                { chord: "F", notes: "F3/8, F3/8, G3/8, A3/8~, ~A3/q, C4/q" },
                { chord: "F", notes: "F3/q, F3/8, A3/8~, ~A3/8, A3/8, A3/8, A3/8" },
                { chord: "Bb", notes: "G3/8, G3/8, A3/8, Bb3/8~, ~Bb3/8, Bb3/8, Bb3/8, Bb3/8" },
                { chord: "F", notes: "A3/8!F, A3/8, A3/8, A3/8, G3/q!C, A3/q" },
                { chord: "F", notes: "G3/q, F3/8, F3/8~, ~F3/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l8-jamaica-g",
              keySignature: "G",
              session: 8,
              title: "Song: Jamaica Farewell (in G)",
              page: "p. 51",
              timeSignature: [4, 4],
              bpm: { slow: 72, med: 95, goal: 118 },
              chord: "G",
              chordsUsed: ["G", "C", "D7", "D"],
              directions: "Same melody transposed to the key of G (F# accidental) using G, C, D7, and D.",
              measures: [
                { chord: "G", notes: "D4/q, D4/8, D4/8~, ~D4/q, D4/8, D4/8" },
                { chord: "C", notes: "E4/q, F#4/8, G4/8~, ~G4/q, F#4/8, E4/8" },
                { chord: "D7", notes: "D4/q, D4/q, B3/8, B3/8, B3/8, B3/8" },
                { chord: "G", notes: "G3/8, B3/q, D4/8~, ~D4/q, R/q" },
                { chord: "G", notes: "R/q, D4/8, D4/8, D4/q, D4/8, D4/8" },
                { chord: "C", notes: "E4/8, F#4/q, G4/8~, ~G4/8, G4/8, F#4/8, E4/8" },
                { chord: "D7", notes: "D4/q, D4/8, C4/8~, ~C4/8, C4/8, C4/q" },
                { chord: "G", notes: "B3/q, A3/8, G3/8~, ~G3/8, B3/8, D4/q" },
                { chord: "G", notes: "G3/q, G3/8, B3/8~, ~B3/q, B3/q" },
                { chord: "C", notes: "A3/q, B3/8, C4/8~, ~C4/h" },
                { chord: "D7", notes: "F#3/q, A3/8, B3/8~, ~B3/q, A3/q" },
                { chord: "G", notes: "G3/8, G3/8, A3/8, B3/8~, ~B3/q, D4/q" },
                { chord: "G", notes: "G3/q, G3/8, B3/8~, ~B3/8, B3/8, B3/8, B3/8" },
                { chord: "C", notes: "A3/8, A3/8, B3/8, C4/8~, ~C4/8, C4/8, C4/8, C4/8" },
                { chord: "G", notes: "B3/8!G, B3/8, B3/8, B3/8, A3/q!D, B3/q" },
                { chord: "G", notes: "A3/q, G3/8, G3/8~, ~G3/h" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 9: THE SECRET TO GREAT STRUMMING (Book pp. 52-56)
    // =========================================================================
    {
      sessionNumber: 9,
      sessionTitle: "Session 9: The Secret to Great Strumming",
      sessionSubtitle: "Eighth-note strumming motor, ties across beats, La Bamba, Wabash Cannonball & Blues in E",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Strumming with Eighth Notes",
          pdfPage: 52,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l9-s1",
              session: 9,
              title: "Strumming with Eighth Notes Ex. 1",
              page: "p. 52",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 110 },
              chord: "C",
              chordsUsed: ["C"],
              directions: "Keep your wrist moving continuously in eighth notes: two bars of all down quarter strums, then two bars of constant Down-Up eighth strums.",
              measures: [
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C" },
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l9-s2",
              session: 9,
              title: "Strumming with Eighth Notes Ex. 2",
              page: "p. 52",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 110 },
              chord: "C",
              chordsUsed: ["C", "G"],
              directions: "Down, Down, Down-Up, Down-Up (1, 2, 3 &, 4 &). Switch cleanly between C and G.",
              measures: [
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C" },
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l9-s3",
              session: 9,
              title: "Strumming with Eighth Notes Ex. 3",
              page: "p. 52",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 110 },
              chord: "F",
              chordsUsed: ["F", "Bb", "Gm7", "Csus"],
              directions: "Down, Down-Up, Down, Down-Up across F, Bb, Gm7, and Csus.",
              measures: [
                { chord: "F", notes: "CHORD:F/q@all[Down]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F, CHORD:F/q@all[Down]!F, CHORD:F/8@all[Down]!F, CHORD:F/8@all[Up]!F" },
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb" },
                { chord: "Gm7", notes: "CHORD:Gm7/q@all[Down]!Gm7, CHORD:Gm7/8@all[Down]!Gm7, CHORD:Gm7/8@all[Up]!Gm7, CHORD:Gm7/q@all[Down]!Gm7, CHORD:Gm7/8@all[Down]!Gm7, CHORD:Gm7/8@all[Up]!Gm7" },
                { chord: "Csus", notes: "CHORD:Csus/q@all[Down]!Csus, CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8@all[Up]!Csus, CHORD:Csus/q@all[Down]!Csus, CHORD:Csus/8@all[Down]!Csus, CHORD:Csus/8@all[Up]!Csus" },
                { chord: "F", notes: "CHORD:F/w@all[Down]!F" }
              ]
            })
          ]
        },
        {
          topicTitle: "Strumming with Eighth Notes & Ties",
          pdfPage: 52,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l9-t1",
              session: 9,
              title: "Strumming with Ties Ex. 1",
              page: "p. 52",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "G",
              chordsUsed: ["G", "C"],
              directions: "The fundamental pop/folk groove: Down, Down-Up, (miss 3), Up, Down (1, 2 &, [3], &, 4). Keep your arm swinging on beat 3.",
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/8@all[Up]~!G, CHORD:G/8@all[Tie]!G, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]!G" },
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]~!C, CHORD:C/8@all[Tie]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]~!C, CHORD:C/8@all[Tie]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]~!C, CHORD:C/8@all[Tie]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" },
                { chord: "G", notes: "CHORD:G/w@all[Down]!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l9-t2",
              session: 9,
              title: "Strumming with Ties Ex. 2",
              page: "p. 52",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "C7",
              chordsUsed: ["C7", "Am7", "Dm7", "G7"],
              directions: "Down-Up, Down-Up, (miss 3), Up, Down across C7, Am7, Dm7, and G7.",
              measures: [
                { chord: "C7", notes: "CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/8@all[Down]!C7, CHORD:C7/8@all[Up]~!C7, CHORD:C7/8@all[Tie]!C7, CHORD:C7/8@all[Up]!C7, CHORD:C7/q@all[Down]!C7" },
                { chord: "Am7", notes: "CHORD:Am7/8@all[Down]!Am7, CHORD:Am7/8@all[Up]!Am7, CHORD:Am7/8@all[Down]!Am7, CHORD:Am7/8@all[Up]~!Am7, CHORD:Am7/8@all[Tie]!Am7, CHORD:Am7/8@all[Up]!Am7, CHORD:Am7/q@all[Down]!Am7" },
                { chord: "Dm7", notes: "CHORD:Dm7/8@all[Down]!Dm7, CHORD:Dm7/8@all[Up]!Dm7, CHORD:Dm7/8@all[Down]!Dm7, CHORD:Dm7/8@all[Up]~!Dm7, CHORD:Dm7/8@all[Tie]!Dm7, CHORD:Dm7/8@all[Up]!Dm7, CHORD:Dm7/q@all[Down]!Dm7" },
                { chord: "G7", notes: "CHORD:G7/8@all[Down]!G7, CHORD:G7/8@all[Up]!G7, CHORD:G7/8@all[Down]!G7, CHORD:G7/8@all[Up]~!G7, CHORD:G7/8@all[Tie]!G7, CHORD:G7/8@all[Up]!G7, CHORD:G7/q@all[Down]!G7" },
                { chord: "C7", notes: "CHORD:C7/w@all[Down]!C7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l9-t3",
              session: 9,
              title: "Strumming with Ties Ex. 3",
              page: "p. 53",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Ab",
              chordsUsed: ["Ab", "Fm7", "Bbm7", "Ebsus"],
              directions: "Syncopated up-beat ties across beats 2 and 3: Down-Up, (miss) Up, (miss) Up, Down.",
              measures: [
                { chord: "Ab", notes: "CHORD:Ab/8@all[Down]!Ab, CHORD:Ab/8@all[Up]~!Ab, CHORD:Ab/8@all[Tie]!Ab, CHORD:Ab/8@all[Up]~!Ab, CHORD:Ab/8@all[Tie]!Ab, CHORD:Ab/8@all[Up]!Ab, CHORD:Ab/q@all[Down]!Ab" },
                { chord: "Fm7", notes: "CHORD:Fm7/8@all[Down]!Fm7, CHORD:Fm7/8@all[Up]~!Fm7, CHORD:Fm7/8@all[Tie]!Fm7, CHORD:Fm7/8@all[Up]~!Fm7, CHORD:Fm7/8@all[Tie]!Fm7, CHORD:Fm7/8@all[Up]!Fm7, CHORD:Fm7/q@all[Down]!Fm7" },
                { chord: "Bbm7", notes: "CHORD:Bbm7/8@all[Down]!Bbm7, CHORD:Bbm7/8@all[Up]~!Bbm7, CHORD:Bbm7/8@all[Tie]!Bbm7, CHORD:Bbm7/8@all[Up]~!Bbm7, CHORD:Bbm7/8@all[Tie]!Bbm7, CHORD:Bbm7/8@all[Up]!Bbm7, CHORD:Bbm7/q@all[Down]!Bbm7" },
                { chord: "Ebsus", notes: "CHORD:Ebsus/8@all[Down]!Ebsus, CHORD:Ebsus/8@all[Up]~!Ebsus, CHORD:Ebsus/8@all[Tie]!Ebsus, CHORD:Ebsus/8@all[Up]~!Ebsus, CHORD:Ebsus/8@all[Tie]!Ebsus, CHORD:Ebsus/8@all[Up]!Ebsus, CHORD:Ebsus/q@all[Down]!Ebsus" },
                { chord: "Ab", notes: "CHORD:Ab/w@all[Down]!Ab" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l9-t4",
              session: 9,
              title: "Strumming with Ties Ex. 4",
              page: "p. 53",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bb",
              chordsUsed: ["Bb", "Gm7", "Cm7", "F7"],
              directions: "Down, Down-Up, (miss 3), Up, Down-Up across Bb, Gm7, Cm7, and F7.",
              measures: [
                { chord: "Bb", notes: "CHORD:Bb/q@all[Down]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]~!Bb, CHORD:Bb/8@all[Tie]!Bb, CHORD:Bb/8@all[Up]!Bb, CHORD:Bb/8@all[Down]!Bb, CHORD:Bb/8@all[Up]!Bb" },
                { chord: "Gm7", notes: "CHORD:Gm7/q@all[Down]!Gm7, CHORD:Gm7/8@all[Down]!Gm7, CHORD:Gm7/8@all[Up]~!Gm7, CHORD:Gm7/8@all[Tie]!Gm7, CHORD:Gm7/8@all[Up]!Gm7, CHORD:Gm7/8@all[Down]!Gm7, CHORD:Gm7/8@all[Up]!Gm7" },
                { chord: "Cm7", notes: "CHORD:Cm7/q@all[Down]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]~!Cm7, CHORD:Cm7/8@all[Tie]!Cm7, CHORD:Cm7/8@all[Up]!Cm7, CHORD:Cm7/8@all[Down]!Cm7, CHORD:Cm7/8@all[Up]!Cm7" },
                { chord: "F7", notes: "CHORD:F7/q@all[Down]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]~!F7, CHORD:F7/8@all[Tie]!F7, CHORD:F7/8@all[Up]!F7, CHORD:F7/8@all[Down]!F7, CHORD:F7/8@all[Up]!F7" },
                { chord: "Bb", notes: "CHORD:Bb/w@all[Down]!Bb" }
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs (Session 9)",
          pdfPage: 55,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l9-labamba",
              session: 9,
              title: "Song: La Bamba",
              page: "p. 55",
              timeSignature: [4, 4],
              bpm: { slow: 76, med: 100, goal: 126 },
              chord: "A",
              chordsUsed: ["A", "D", "E"],
              directions: "Practice both melody notes and the two-measure A - D - E syncopated strumming pattern.",
              measures: [
                { chord: "A", notes: "R/8, D4/8, D4/8, D4/8, D4/8, D4/q, C#4/8" },
                { chord: "A", notes: "R/8!A, A3/q., R/h!D" },
                { chord: "E", notes: "R/8, D4/8, D4/8, D4/8, D4/q, D4/8, C#4/8" },
                { chord: "A", notes: "R/8!A, A3/q, A3/8, A3/q!D, A3/8, B3/8" },
                { chord: "E", notes: "R/8, B3/8, B3/8, B3/8, D4/8, C#4/8, B3/8, D4/8" },
                { chord: "A", notes: "R/8!A, A3/q., R/h!D" },
                { chord: "E", notes: "R/w" },
                { chord: "A", notes: "C#4/h!A, A3/q.!D, B3/8" },
                { chord: "E", notes: "R/8, B3/q., R/h" },
                { chord: "A", notes: "C#4/h!A, A3/q.!D, B3/8" },
                { chord: "E", notes: "R/8, B3/q., R/h" },
                { chord: "A", notes: "C#4/h!A, A3/q.!D, B3/8" },
                { chord: "E", notes: "D4/q, B3/8, C#4/8, B3/8, G#3/8, A3/8, B3/8" },
                { chord: "A", notes: "R/8, A3/8, R/q, R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l9-wabash",
              keySignature: "G",
              session: 9,
              title: "Song: The Wabash Cannonball",
              page: "p. 56",
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 105, goal: 132 },
              chord: "G",
              chordsUsed: ["G", "G7", "C", "D7"],
              directions: "Key of G (F# in signature). Strumming pattern: Down, Down-Up [tie] Up. Practice both melody and chord strumming.",
              measures: [
                { chord: "G", notes: "D3/q, D3/q, G3/q, A3/q" },
                { chord: "G", notes: "B3/q, D4/h, D4/q" },
                { chord: "G7", notes: "B3/q, B3/q, A3/q, G3/q" },
                { chord: "C", notes: "C3/w" },
                { chord: "D7", notes: "D3/q, D3/q, F#3/q, A3/q" },
                { chord: "D7", notes: "B3/q, A3/h, G3/8, G3/8" },
                { chord: "D7", notes: "F#3/q, F#3/q, F#3/q, D3/q" },
                { chord: "G", notes: "G3/h., D3/8, D3/8" },
                { chord: "G", notes: "D3/q, D3/q, G3/q, A3/q" },
                { chord: "G", notes: "B3/q, D4/h, D4/8, D4/8" },
                { chord: "G7", notes: "B3/q, B3/q, A3/q, G3/q" },
                { chord: "C", notes: "C3/w" },
                { chord: "D7", notes: "D3/q, D3/q, F#3/q, A3/q" },
                { chord: "D7", notes: "B3/q, A3/h, G3/8, G3/8" },
                { chord: "D7", notes: "D3/q, D3/q, F#3/q, G3/q" },
                { chord: "G", notes: "G3/w" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l9-blues-e",
              keySignature: "E",
              session: 9,
              title: "Song: Blues in E",
              page: "p. 56",
              timeSignature: [4, 4],
              bpm: { slow: 70, med: 96, goal: 120 },
              chord: "E7",
              chordsUsed: ["E7", "A7", "B7", "E"],
              directions: "Play the 12-bar walking bassline melody in E (E7 - A7 - B7) or accompany with the blues strumming pattern.",
              measures: [
                { chord: "E7", notes: "E2/8@6:0, E2/8@6:0, G#2/8@6:4, G#2/8@6:4, B2/8@5:2, B2/8@5:2, C#3/8@5:4, C#3/8@5:4" },
                { chord: "E7", notes: "D3/8@5:5, D3/8@5:5, C#3/8@5:4, C#3/8@5:4, B2/8@5:2, B2/8@5:2, G#2/8@6:4, G#2/8@6:4" },
                { chord: "E7", notes: "E2/8@6:0, E2/8@6:0, G#2/8@6:4, G#2/8@6:4, B2/8@5:2, B2/8@5:2, C#3/8@5:4, C#3/8@5:4" },
                { chord: "E7", notes: "D3/8@5:5, C#3/8@5:4, B2/8@5:2, A2/8@5:0~, ~A2/h@5:0" },
                { chord: "A7", notes: "A2/8@5:0, A2/8@5:0, C#3/8@5:4, C#3/8@5:4, E3/8@4:2, E3/8@4:2, F#3/8@4:4, F#3/8@4:4" },
                { chord: "A7", notes: "G3/8@4:5, G3/8@4:5, F#3/8@4:4, F#3/8@4:4, E3/8@4:2, E3/8@4:2, C#3/8@5:4, C#3/8@5:4" },
                { chord: "E7", notes: "E2/8@6:0, E2/8@6:0, G#2/8@6:4, G#2/8@6:4, B2/8@5:2, B2/8@5:2, C#3/8@5:4, C#3/8@5:4" },
                { chord: "E7", notes: "D3/8@5:5, C#3/8@5:4, B2/8@5:2, A2/8@5:0~, ~A2/h@5:0" },
                { chord: "B7", notes: "B2/8@5:2, B2/8@5:2, D#3/8@4:1, D#3/8@4:1, F#3/8@4:4, F#3/8@4:4, G#3/8@4:6, F#3/8@4:4" },
                { chord: "A7", notes: "A2/8@5:0, A2/8@5:0, C#3/8@5:4, C#3/8@5:4, E3/8@4:2, E3/8@4:2, F#3/8@4:4, E3/8@4:2" },
                { chord: "E7", notes: "E2/8@6:0, E2/8@6:0, G#2/8@6:4, G#2/8@6:4, B2/8@5:2, B2/8@5:2, A#2/8@5:1, A#2/8@5:1" },
                { chord: "B7", notes: "B2/8@5:2, A2/8@5:0, A#2/8@5:1, B2/8@5:2~, ~B2/h@5:2", repeatEnd: true },
                { chord: "E", notes: "CHORD:E/w@all[Down]!E" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 10: FINGERSTYLE GUITAR (Book pp. 57-62)
    // =========================================================================
    {
      sessionNumber: 10,
      sessionTitle: "Session 10: Fingerstyle Guitar",
      sessionSubtitle: "Finger patterns 1-3, Merle Travis, Giuliani studies, House of the Rising Sun & Canon in D",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Fingerstyle Pattern 1 (T-1-2-3)",
          pdfPage: 57,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l10-p1-1",
              session: 10,
              title: "Finger Pattern 1 Ex. 1 (Open Strings)",
              page: "p. 57",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 90, goal: 115 },
              chord: "Em",
              directions: "Right hand: Thumb (6th string) - 1st (3rd string) - 2nd (2nd string) - 3rd (1st string).",
              measures: [
                { notes: "E2/q@6:0, G3/q@3:0, B3/q@2:0, E4/q@1:0" },
                { notes: "E2/q@6:0, G3/q@3:0, B3/q@2:0, E4/q@1:0" },
                { notes: "E2/q@6:0, G3/q@3:0, B3/q@2:0, E4/q@1:0" },
                { notes: "E2/q@6:0, G3/q@3:0, B3/q@2:0, E4/q@1:0" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l10-p1-2",
              session: 10,
              title: "Finger Pattern 1 Ex. 2 (G - C - D)",
              page: "p. 57",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 90, goal: 115 },
              chord: "G",
              chordsUsed: ["G", "C", "D"],
              directions: "Use T-1-2-3 arpeggio across G, C, and D.",
              measures: [
                { chord: "G", notes: "G2/q@6:3, G3/q@3:0, B3/q@2:0, G4/q@1:3", repeatEnd: true },
                { chord: "C", notes: "C3/q@5:3, G3/q@3:0, C4/q@2:1, E4/q@1:0", repeatStart: true, repeatEnd: true },
                { chord: "D", notes: "D3/q@4:0, A3/q@3:2, D4/q@2:3, F#4/q@1:2", repeatStart: true, repeatEnd: true }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l10-p1-3",
              session: 10,
              title: "Finger Pattern 1 Ex. 3 (Eighth Notes G - C)",
              page: "p. 58",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "G",
              chordsUsed: ["G", "C"],
              directions: "Play Finger Pattern 1 in steady eighth notes on G and C.",
              measures: [
                { chord: "G", notes: "G2/8@6:3, G3/8@3:0, B3/8@2:0, G4/8@1:3, G2/8@6:3, G3/8@3:0, B3/8@2:0, G4/8@1:3" },
                { chord: "G", notes: "G2/8@6:3, G3/8@3:0, B3/8@2:0, G4/8@1:3, G2/8@6:3, G3/8@3:0, B3/8@2:0, G4/8@1:3" },
                { chord: "C", notes: "C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/8@1:0, C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/8@1:0" },
                { chord: "C", notes: "C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/8@1:0, C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/8@1:0" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l10-p1-4",
              keySignature: "D",
              session: 10,
              title: "Finger Pattern 1 Ex. 4 (D - G - D - A)",
              page: "p. 58",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "D",
              chordsUsed: ["D", "G", "A"],
              directions: "Key of D (F#, C#). Keep the right-hand fingers anchored over strings 1-3 while the thumb changes bass strings.",
              measures: [
                { chord: "D", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2, D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2" },
                { chord: "G", notes: "G2/8@6:3, G3/8@3:0, B3/8@2:0, G4/8@1:3, G2/8@6:3, G3/8@3:0, B3/8@2:0, G4/8@1:3" },
                { chord: "D", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2, D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2" },
                { chord: "A", notes: "A2/8@5:0, A3/8@3:2, C#4/8@2:2, E4/8@1:0, A2/8@5:0, A3/8@3:2, C#4/8@2:2, E4/8@1:0" }
              ]
            })
          ]
        },
        {
          topicTitle: "Fingerstyle Patterns 2 & 3",
          pdfPage: 58,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l10-p2-1",
              session: 10,
              title: "Finger Pattern 2 Ex. 1 (T-3-2-1 on G - C)",
              page: "p. 58",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "G",
              chordsUsed: ["G", "C"],
              directions: "Pattern 2: Thumb - 3rd - 2nd - 1st (descending treble arpeggio).",
              measures: [
                { chord: "G", notes: "G2/8@6:3, G4/8@1:3, B3/8@2:0, G3/8@3:0, G2/8@6:3, G4/8@1:3, B3/8@2:0, G3/8@3:0" },
                { chord: "G", notes: "G2/8@6:3, G4/8@1:3, B3/8@2:0, G3/8@3:0, G2/8@6:3, G4/8@1:3, B3/8@2:0, G3/8@3:0" },
                { chord: "C", notes: "C3/8@5:3, E4/8@1:0, C4/8@2:1, G3/8@3:0, C3/8@5:3, E4/8@1:0, C4/8@2:1, G3/8@3:0" },
                { chord: "C", notes: "C3/8@5:3, E4/8@1:0, C4/8@2:1, G3/8@3:0, C3/8@5:3, E4/8@1:0, C4/8@2:1, G3/8@3:0" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l10-p2-2",
              keySignature: "D",
              session: 10,
              title: "Finger Pattern 2 Ex. 2 (T-3-2-1 on D - G - D - A)",
              page: "p. 58",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "D",
              chordsUsed: ["D", "G", "A"],
              directions: "Pattern 2 (T-3-2-1) across D, G, D, and A.",
              measures: [
                { chord: "D", notes: "D3/8@4:0, F#4/8@1:2, D4/8@2:3, A3/8@3:2, D3/8@4:0, F#4/8@1:2, D4/8@2:3, A3/8@3:2" },
                { chord: "G", notes: "G2/8@6:3, G4/8@1:3, B3/8@2:0, G3/8@3:0, G2/8@6:3, G4/8@1:3, B3/8@2:0, G3/8@3:0" },
                { chord: "D", notes: "D3/8@4:0, F#4/8@1:2, D4/8@2:3, A3/8@3:2, D3/8@4:0, F#4/8@1:2, D4/8@2:3, A3/8@3:2" },
                { chord: "A", notes: "A2/8@5:0, E4/8@1:0, C#4/8@2:2, A3/8@3:2, A2/8@5:0, E4/8@1:0, C#4/8@2:2, A3/8@3:2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l10-p3-1",
              session: 10,
              title: "Finger Pattern 3 Ex. 1 (T-2-1-3 on G - C)",
              page: "p. 59",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "G",
              chordsUsed: ["G", "C"],
              directions: "Pattern 3: Thumb - 2nd - 1st - 3rd.",
              measures: [
                { chord: "G", notes: "G2/8@6:3, B3/8@2:0, G3/8@3:0, G4/8@1:3, G2/8@6:3, B3/8@2:0, G3/8@3:0, G4/8@1:3" },
                { chord: "G", notes: "G2/8@6:3, B3/8@2:0, G3/8@3:0, G4/8@1:3, G2/8@6:3, B3/8@2:0, G3/8@3:0, G4/8@1:3" },
                { chord: "C", notes: "C3/8@5:3, C4/8@2:1, G3/8@3:0, E4/8@1:0, C3/8@5:3, C4/8@2:1, G3/8@3:0, E4/8@1:0" },
                { chord: "C", notes: "C3/8@5:3, C4/8@2:1, G3/8@3:0, E4/8@1:0, C3/8@5:3, C4/8@2:1, G3/8@3:0, E4/8@1:0" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l10-p3-2",
              keySignature: "D",
              session: 10,
              title: "Finger Pattern 3 Ex. 2 (T-2-1-3 Chord Study)",
              page: "p. 59",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 105 },
              chord: "D",
              chordsUsed: ["D", "A", "G", "Em", "Asus"],
              directions: "Pattern 3 across D - A - G - Em - D - Asus - A - D.",
              measures: [
                { chord: "D", notes: "D3/8@4:0, D4/8@2:3, A3/8@3:2, F#4/8@1:2, A2/8@5:0!A, C#4/8@2:2, A3/8@3:2, E4/8@1:0" },
                { chord: "G", notes: "G2/8@6:3, B3/8@2:0, G3/8@3:0, G4/8@1:3, E2/8@6:0!Em, B3/8@2:0, G3/8@3:0, E4/8@1:0" },
                { chord: "D", notes: "D3/8@4:0, D4/8@2:3, A3/8@3:2, F#4/8@1:2, A2/8@5:0!Asus, D4/8@2:3, A3/8@3:2, E4/8@1:0" },
                { chord: "A", notes: "A2/8@5:0, C#4/8@2:2, A3/8@3:2, E4/8@1:0, CHORD:D/h@4:0+3:2+2:3+1:2[Down]!D" }
              ]
            })
          ]
        },
        {
          topicTitle: "Merle Travis & Giuliani Studies",
          pdfPage: 59,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l10-travis-1",
              session: 10,
              title: "Merle Travis Alternating Bass Ex. 1",
              page: "p. 59",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "C",
              chordsUsed: ["C", "F", "G7"],
              directions: "Thumb only: develop steady alternating bass independence before adding upper chord tones.",
              measures: [
                { notes: "R/q, C3/q@5:3, A2/q@5:0, B2/q@5:2" },
                { chord: "C", notes: "C3/q@5:3, E3/q@4:2, G2/q@6:3, E3/q@4:2" },
                { chord: "C", notes: "C3/q@5:3, E3/q@4:2, G2/q@6:3, E3/q@4:2" },
                { chord: "F", notes: "F2/q@6:1, F3/q@4:3, C3/q@5:3, F3/q@4:3" },
                { chord: "F", notes: "F2/q@6:1, F3/q@4:3, C3/q@5:3, F3/q@4:3" },
                { chord: "G7", notes: "G2/q@6:3, G3/q@4:5, D3/q@5:5, G3/q@4:5" },
                { chord: "G7", notes: "G2/q@6:3, G3/q@4:5, D3/q@5:5, G3/q@4:5" },
                { chord: "C", notes: "C3/q@5:3, E3/q@4:2, G2/q@6:3, E3/q@4:2" },
                { chord: "C", notes: "C3/w@5:3" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l10-travis-2",
              session: 10,
              title: "Merle Travis Full Texture Ex. 2",
              page: "p. 60",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "C",
              chordsUsed: ["C", "F", "G7"],
              directions: "Hold upper chord voicing with fingers while the thumb drives the alternating bass pattern.",
              measures: [
                { chord: "C", notes: "C3/q@5:3, E3/q@4:2, G2/q@6:3, E3/q@4:2" },
                { chord: "C", notes: "C3/q@5:3, E3/q@4:2, G2/q@6:3, E3/q@4:2" },
                { chord: "F", notes: "F2/q@6:1, F3/q@4:3, C3/q@5:3, F3/q@4:3" },
                { chord: "F", notes: "F2/q@6:1, F3/q@4:3, C3/q@5:3, F3/q@4:3" },
                { chord: "G7", notes: "G2/q@6:3, F3/q@4:3, D3/q@5:5, F3/q@4:3" },
                { chord: "G7", notes: "G2/q@6:3, F3/q@4:3, D3/q@5:5, F3/q@4:3" },
                { chord: "C", notes: "C3/q@5:3, E3/q@4:2, G2/q@6:3, E3/q@4:2" },
                { chord: "C", notes: "CHORD:C/w@all!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l10-giuliani-1",
              session: 10,
              title: "Giuliani Study No. 1 (Pinch & Bass)",
              page: "p. 60",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 108 },
              chord: "C",
              chordsUsed: ["C", "G7"],
              directions: "Mauro Giuliani right-hand study: bass thumb alternating with treble 1st & 2nd string double-stops.",
              measures: [
                { chord: "C", notes: "C3/q@5:3, E3/q@4:2, G3/q@3:0, G2/q@6:3" },
                { chord: "C", notes: "C3/8@5:3, C4/8@2:1, E3/8@4:2, E4/8@1:0, G3/8@3:0, C4/8@2:1, G2/8@6:3, E4/8@1:0" },
                { chord: "G7", notes: "B2/8@5:2, D4/8@2:3, D3/8@4:0, F4/8@1:1, G3/8@3:0, D4/8@2:3, B2/8@5:2, F4/8@1:1" },
                { chord: "C", notes: "CHORD:C/w@all!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l10-giuliani-2",
              session: 10,
              title: "Giuliani Study No. 2 (Eighth-Note Arpeggio)",
              page: "p. 60",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "C",
              chordsUsed: ["C", "G7"],
              directions: "Alternating bass with flowing 1st and 2nd string eighth notes (T - 1 - 2 - T - 1 - 2).",
              measures: [
                { chord: "C", notes: "C3/8@5:3, C4/8@2:1, E4/8@1:0, E3/8@4:2, C4/8@2:1, E4/8@1:0, G3/8@3:0, C4/8@2:1" },
                { chord: "C", notes: "C3/8@5:3, C4/8@2:1, E4/8@1:0, E3/8@4:2, C4/8@2:1, E4/8@1:0, G2/8@6:3, C4/8@2:1" },
                { chord: "G7", notes: "B2/8@5:2, D4/8@2:3, F4/8@1:1, D3/8@4:0, D4/8@2:3, F4/8@1:1, G3/8@3:0, D4/8@2:3" },
                { chord: "G7", notes: "G2/8@6:3, D4/8@2:3, F4/8@1:1, G3/8@3:0, D4/8@2:3, F4/8@1:1, B2/8@5:2, D4/8@2:3" },
                { chord: "C", notes: "CHORD:C/w@all!C" }
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire: House of the Rising Sun & Canon in D",
          pdfPage: 61,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l10-rising-sun-melody",
              session: 10,
              title: "Song: House of the Rising Sun (Melody)",
              page: "p. 61",
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 85, goal: 105 },
              chord: "Am",
              chordsUsed: ["Am", "C", "D", "F", "E"],
              directions: "Melody line in 3/4 time (Jam Along CD #3 Tracks 11-13).",
              measures: [
                { chord: "Am", notes: "R/h, A3/q" },
                { chord: "Am", notes: "A3/h, B3/q" },
                { chord: "C", notes: "C4/h, D4/q" },
                { chord: "D", notes: "D4/8, A3/8~, ~A3/h" },
                { chord: "F", notes: "A3/h, A4/q" },
                { chord: "Am", notes: "A4/h, A4/q" },
                { chord: "C", notes: "G4/h, E4/8, D4/8" },
                { chord: "E", notes: "E4/h.~" },
                { chord: "E", notes: "~E4/h, A4/q" },
                { chord: "Am", notes: "A4/h, A4/q" },
                { chord: "C", notes: "G4/8, E4/q., D4/q" },
                { chord: "D", notes: "D4/8, A3/q., A3/q" },
                { chord: "F", notes: "C4/h, A3/q" },
                { chord: "Am", notes: "A3/h, A3/q" },
                { chord: "E", notes: "G#3/8, E3/q., C4/8, B3/8" },
                { chord: "Am", notes: "A3/h.~" },
                { chord: "Am", notes: "~A3/h." }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l10-rising-sun-accomp",
              session: 10,
              title: "Song: House of the Rising Sun (Fingerstyle Accompaniment)",
              page: "p. 61",
              timeSignature: [3, 4],
              bpm: { slow: 65, med: 85, goal: 105 },
              chord: "Am",
              chordsUsed: ["Am", "C", "D", "F", "E"],
              directions: "Classic 6-eighth-note fingerstyle arpeggio (Bass - 3rd - 2nd - 1st - 2nd - 3rd) under the melody.",
              measures: [
                { chord: "Am", notes: "A2/8@5:0, E3/8@4:2, C4/8@2:1, E4/8@1:0, C4/8@2:1, E3/8@4:2" },
                { chord: "C", notes: "C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/8@1:0, C4/8@2:1, G3/8@3:0" },
                { chord: "D", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2, D4/8@2:3, A3/8@3:2" },
                { chord: "F", notes: "F2/8@6:1, A3/8@3:2, C4/8@2:1, F4/8@1:1, C4/8@2:1, A3/8@3:2" },
                { chord: "Am", notes: "A2/8@5:0, E3/8@4:2, C4/8@2:1, E4/8@1:0, C4/8@2:1, E3/8@4:2" },
                { chord: "C", notes: "C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/8@1:0, C4/8@2:1, G3/8@3:0" },
                { chord: "E", notes: "E2/8@6:0, G#3/8@3:1, B3/8@2:0, E4/8@1:0, B3/8@2:0, G#3/8@3:1" },
                { chord: "E", notes: "E2/8@6:0, G#3/8@3:1, B3/8@2:0, E4/8@1:0, B3/8@2:0, G#3/8@3:1" },
                { chord: "Am", notes: "A2/8@5:0, E3/8@4:2, C4/8@2:1, E4/8@1:0, C4/8@2:1, E3/8@4:2" },
                { chord: "C", notes: "C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/8@1:0, C4/8@2:1, G3/8@3:0" },
                { chord: "D", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2, D4/8@2:3, A3/8@3:2" },
                { chord: "F", notes: "F2/8@6:1, A3/8@3:2, C4/8@2:1, F4/8@1:1, C4/8@2:1, A3/8@3:2" },
                { chord: "Am", notes: "A2/8@5:0, E3/8@4:2, C4/8@2:1, E4/8@1:0, C4/8@2:1, E3/8@4:2" },
                { chord: "E", notes: "E2/8@6:0, G#3/8@3:1, B3/8@2:0, E4/8@1:0, B3/8@2:0, G#3/8@3:1" },
                { chord: "Am", notes: "A2/8@5:0, E3/8@4:2, C4/8@2:1, E4/8@1:0, C4/8@2:1, E3/8@4:2" },
                { chord: "Am", notes: "CHORD:Am/h.@all!Am" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l10-canon",
              keySignature: "D",
              session: 10,
              title: "Song: Canon in D (Pachelbel)",
              page: "p. 62",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 72, goal: 92 },
              chord: "D",
              chordsUsed: ["D", "A", "Bm", "F#m", "G", "D/F#"],
              directions: "Practice one section at a time (8th-note arpeggios, descending line, 16th-note runs, and closing eighth-note harmonies).",
              measures: [
                { chord: "D", notes: "D3/8@4:0, A3/8@3:2, D4/8@2:3, F#4/8@1:2, A2/8@5:0!A, E3/8@4:2, A3/8@3:2, C#4/8@2:2" },
                { chord: "Bm", notes: "B2/8@5:2, F#3/8@4:4, B3/8@3:4, D4/8@2:3, F#2/8@6:2!F#m, F#3/8@4:4, A3/8@3:2, C#4/8@2:2" },
                { chord: "G", notes: "G2/8@6:3, D3/8@4:0, G3/8@3:0, B3/8@2:0, F#2/8@6:2!D/F#, D3/8@4:0, A3/8@3:2, D4/8@2:3" },
                { chord: "G", notes: "G2/8@6:3, D3/8@4:0, G3/8@3:0, B3/8@2:0, A2/8@5:0!A, E3/8@4:2, A3/8@3:2, C#4/8@2:2" },
                { chord: "D", notes: "F#4/8@1:2, A3/8@3:2, D4/8@2:3, A3/8@3:2, E4/8@1:0!A, A3/8@3:2, C#4/8@2:2, A3/8@3:2" },
                { chord: "Bm", notes: "D4/8@2:3, F#3/8@4:4, B3/8@3:4, F#3/8@4:4, C#4/8@2:2!F#m, F#3/8@4:4, A3/8@3:2, F#3/8@4:4" },
                { chord: "G", notes: "B3/8@2:0, D3/8@4:0, G3/8@3:0, D3/8@4:0, D4/8@2:3!D/F#, D3/8@4:0, A3/8@3:2, D3/8@4:0" },
                { chord: "G", notes: "B3/8@2:0, D3/8@4:0, G3/8@3:0, D3/8@4:0, C#4/8@2:2!A, E3/8@4:2, A3/8@3:2, E3/8@4:2" },
                { chord: "D", notes: "A4/8@1:5, F#4/16@1:2, G4/16@1:3, A4/8@1:5, F#4/16@1:2, G4/16@1:3, A4/16@1:5, A3/16@3:2!A, B3/16@3:4, C#4/16@2:2, D4/16@2:3, E4/16@2:5, F#4/16@1:2, G4/16@1:3" },
                { chord: "Bm", notes: "F#4/8@1:2, D4/16@2:3, E4/16@2:5, F#4/8@1:2, F#3/16@4:4, G3/16@4:5, A3/16@3:2!F#m, B3/16@3:4, A3/16@3:2, G3/16@4:5, A3/16@3:2, D4/16@2:3, C#4/16@2:2, D4/16@2:3" },
                { chord: "G", notes: "B3/8@2:0, D4/16@2:3, C#4/16@2:2, B3/8@2:0, A3/16@3:2, G3/16@3:0, A3/16@3:2!D/F#, G3/16@3:0, F#3/16@4:4, G3/16@3:0, A3/16@3:2, B3/16@2:0, C#4/16@2:2, D4/16@2:3" },
                { chord: "G", notes: "B3/8@2:0, D4/16@2:3, C#4/16@2:2, D4/8@2:3, C#4/16@2:2, D4/16@2:3, C#4/16@2:2, B3/16@2:0!A, E4/16@1:0, D4/16@2:3, E4/16@1:0, F#4/16@1:2, G4/16@1:3, A4/16@1:5" },
                { chord: "D", notes: "A4/q@1:5, D4/8@2:3, A3/8@3:2, A4/8@1:5!A, B4/8@1:7, A4/8@1:5, G4/8@1:3" },
                { chord: "Bm", notes: "F#4/q@1:2, B3/8@3:4, F#3/8@4:4, F#4/8@1:2!F#m, G4/8@1:3, F#4/8@1:2, E4/8@1:0" },
                { chord: "G", notes: "D4/8@2:3, G3/8@3:0, D3/8@4:0, G3/8@3:0, D4/8@2:3!D/F#, D3/8@4:0, A3/8@3:2, D3/8@4:0" },
                { chord: "G", notes: "D4/8@2:3, C4/8@2:1, B3/8@2:0, A3/8@3:2, C#4/8@2:2!A, E3/8@4:2, A3/8@3:2, A3/8@3:2" },
                { chord: "D", notes: "CHORD:D/w@4:0+3:2+2:3+1:2!D" }
              ]
            })
          ]
        }
      ]
    }
  ];
}
