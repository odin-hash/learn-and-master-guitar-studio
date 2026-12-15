// PDF-Verified Curriculum Data: Lesson Book Sessions 11-15 (Book pp. 63-84)
// Transcribed directly from official Lesson Book PDF pages.

export function getLessonSessions11to15(buildExerciseFromCurriculum) {
  return [
    // =========================================================================
    // SESSION 11: PENTATONIC SCALES (Book pp. 63-66)
    // =========================================================================
    {
      sessionNumber: 11,
      sessionTitle: "Session 11: Pentatonic Scales",
      sessionSubtitle: "Five moveable pentatonic forms, patterns (sets of 4, 3, 3 pairs) & soloing tracks",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Pentatonic Scale Patterns",
          pdfPage: 64,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l11-pat1-asc",
              session: 11,
              title: "Pattern #1: Sets of 4 (Ascending)",
              page: "p. 64",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 110 },
              chord: "Am",
              directions: "Pentatonic Form #1 at 5th fret (A minor / C major pentatonic). Alternate pick smoothly through overlapping 4-note groups ascending.",
              measures: [
                { notes: "A2/8@6:5, C3/8@6:8, D3/8@5:5, E3/8@5:7, C3/8@6:8, D3/8@5:5, E3/8@5:7, G3/8@4:5" },
                { notes: "D3/8@5:5, E3/8@5:7, G3/8@4:5, A3/8@4:7, E3/8@5:7, G3/8@4:5, A3/8@4:7, C4/8@3:5" },
                { notes: "G3/8@4:5, A3/8@4:7, C4/8@3:5, D4/8@3:7, A3/8@4:7, C4/8@3:5, D4/8@3:7, E4/8@2:5" },
                { notes: "C4/8@3:5, D4/8@3:7, E4/8@2:5, G4/8@2:8, D4/8@3:7, E4/8@2:5, G4/8@2:8, A4/8@1:5" },
                { notes: "E4/8@2:5, G4/8@2:8, A4/q@1:5, C5/h@1:8" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l11-pat1-desc",
              session: 11,
              title: "Pattern #1: Sets of 4 (Descending)",
              page: "p. 64",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 110 },
              chord: "Am",
              directions: "Descend through Pentatonic Form #1 in overlapping 4-note groups.",
              measures: [
                { notes: "C5/8@1:8, A4/8@1:5, G4/8@2:8, E4/8@2:5, A4/8@1:5, G4/8@2:8, E4/8@2:5, D4/8@3:7" },
                { notes: "G4/8@2:8, E4/8@2:5, D4/8@3:7, C4/8@3:5, E4/8@2:5, D4/8@3:7, C4/8@3:5, A3/8@4:7" },
                { notes: "D4/8@3:7, C4/8@3:5, A3/8@4:7, G3/8@4:5, C4/8@3:5, A3/8@4:7, G3/8@4:5, E3/8@5:7" },
                { notes: "A3/8@4:7, G3/8@4:5, E3/8@5:7, D3/8@5:5, G3/8@4:5, E3/8@5:7, D3/8@5:5, C3/8@6:8" },
                { notes: "E3/8@5:7, D3/8@5:5, C3/q@6:8, A2/h@6:5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l11-pat2",
              session: 11,
              title: "Pattern #2: Sets of 3 (Triplets)",
              page: "p. 65",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 76, goal: 100 },
              chord: "Am",
              directions: "Play consecutive 3-note triplet sequences ascending and descending through A minor pentatonic Form #1.",
              measures: [
                { notes: "A2/8t@6:5, C3/8t@6:8, D3/8t@5:5, C3/8t@6:8, D3/8t@5:5, E3/8t@5:7, D3/8t@5:5, E3/8t@5:7, G3/8t@4:5, E3/8t@5:7, G3/8t@4:5, A3/8t@4:7" },
                { notes: "G3/8t@4:5, A3/8t@4:7, C4/8t@3:5, A3/8t@4:7, C4/8t@3:5, D4/8t@3:7, C4/8t@3:5, D4/8t@3:7, E4/8t@2:5, D4/8t@3:7, E4/8t@2:5, G4/8t@2:8" },
                { notes: "E4/8t@2:5, G4/8t@2:8, A4/8t@1:5, G4/8t@2:8, A4/8t@1:5, C5/8t@1:8, A4/8t@1:5, G4/8t@2:8, E4/8t@2:5, G4/8t@2:8, E4/8t@2:5, D4/8t@3:7" },
                { notes: "E4/8t@2:5, D4/8t@3:7, C4/8t@3:5, D4/8t@3:7, C4/8t@3:5, A3/8t@4:7, C4/8t@3:5, A3/8t@4:7, G3/8t@4:5, A3/8t@4:7, G3/8t@4:5, E3/8t@5:7" },
                { notes: "G3/8t@4:5, E3/8t@5:7, D3/8t@5:5, E3/8t@5:7, D3/8t@5:5, C3/8t@6:8, D3/8t@5:5, C3/8t@6:8, A2/8t@6:5, A2/q@6:5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l11-pat3-asc",
              session: 11,
              title: "Pattern #3: 3 Pairs (Ascending)",
              page: "p. 65",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 115 },
              chord: "Am",
              directions: "Play 3 ascending note pairs (6 notes), then repeat from the next scale degree.",
              measures: [
                { notes: "A2/8@6:5, C3/8@6:8, D3/8@5:5, E3/8@5:7, G3/8@4:5, A3/8@4:7, C3/8@6:8, D3/8@5:5" },
                { notes: "E3/8@5:7, G3/8@4:5, A3/8@4:7, C4/8@3:5, D3/8@5:5, E3/8@5:7, G3/8@4:5, A3/8@4:7" },
                { notes: "C4/8@3:5, D4/8@3:7, E3/8@5:7, G3/8@4:5, A3/8@4:7, C4/8@3:5, D4/8@3:7, E4/8@2:5" },
                { notes: "G3/8@4:5, A3/8@4:7, C4/8@3:5, D4/8@3:7, E4/8@2:5, G4/8@2:8, A4/8@1:5, C5/8@1:8" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l11-pat3-desc",
              session: 11,
              title: "Pattern #3: 3 Pairs (Descending)",
              page: "p. 65",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 115 },
              chord: "Am",
              directions: "Descend in overlapping 3-pair (6-note) runs.",
              measures: [
                { notes: "C5/8@1:8, A4/8@1:5, G4/8@2:8, E4/8@2:5, D4/8@3:7, C4/8@3:5, A4/8@1:5, G4/8@2:8" },
                { notes: "E4/8@2:5, D4/8@3:7, C4/8@3:5, A3/8@4:7, G4/8@2:8, E4/8@2:5, D4/8@3:7, C4/8@3:5" },
                { notes: "A3/8@4:7, G3/8@4:5, E4/8@2:5, D4/8@3:7, C4/8@3:5, A3/8@4:7, G3/8@4:5, E3/8@5:7" },
                { notes: "D4/8@3:7, C4/8@3:5, A3/8@4:7, G3/8@4:5, E3/8@5:7, D3/8@5:5, C3/8@6:8, A2/8@6:5" }
              ]
            })
          ]
        },
        {
          topicTitle: "Pentatonic Jam Tracks (Session 11)",
          pdfPage: 66,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l11-jam-am",
              session: 11,
              title: "Jam Track: A Minor Pentatonic Blues",
              page: "p. 66",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 85, goal: 105 },
              chord: "A7",
              chordsUsed: ["A7", "D7", "E7"],
              directions: "Slow Blues (CD #3 Track 17): Practice the 12-bar chord progression and solo using the A minor pentatonic scale.",
              measures: [
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "E7", notes: "CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "E7", notes: "CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7" },
                { chord: "A7", notes: "CHORD:A7/w@all!A7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l11-jam-gmaj",
              keySignature: "G",
              session: 11,
              title: "Jam Track: G Major Pentatonic",
              page: "p. 66",
              timeSignature: [4, 4],
              bpm: { slow: 70, med: 92, goal: 115 },
              chord: "G",
              chordsUsed: ["G", "Em7", "C", "Am7", "Dsus", "D7"],
              directions: "Medium Groove (CD #3 Track 18): Play 4 bars of G, 4 bars of Em7, 4 bars of C, then Am7 - Dsus - D7 - G.",
              measures: [
                { chord: "G", notes: "CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G" },
                { chord: "G", notes: "CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G" },
                { chord: "G", notes: "CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G" },
                { chord: "G", notes: "CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G" },
                { chord: "Em7", notes: "CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7" },
                { chord: "Em7", notes: "CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7" },
                { chord: "Em7", notes: "CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7" },
                { chord: "Em7", notes: "CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7" },
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "Am7", notes: "CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7" },
                { chord: "Am7", notes: "CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@all!Dsus, CHORD:Dsus/q@all!Dsus, CHORD:Dsus/q@all!Dsus, CHORD:Dsus/q@all!Dsus" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "G", notes: "CHORD:G/w@all!G" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l11-jam-world",
              session: 11,
              title: "Jam Track: Around the Pentatonic World",
              page: "p. 66",
              timeSignature: [4, 4],
              bpm: { slow: 75, med: 98, goal: 120 },
              chord: "Cm",
              chordsUsed: ["Cm", "Fm", "G7", "Dm", "Gm", "A7", "Em", "Am", "B7", "Bbm", "C7", "Ebm", "F7", "Bm", "F#7"],
              directions: "Medium Latin (CD #3 Track 19): Modulates through minor pentatonic keys in two-bar i-iv-V7 vamps (Cm, Dm, Em, Fm, Gm, Am, Bbm, Bm).",
              measures: [
                { chord: "Cm", notes: "CHORD:Cm/q@all!Cm, CHORD:Cm/q@all!Cm, CHORD:Cm/q@all!Cm, CHORD:Cm/q@all!Cm" },
                { chord: "Fm", notes: "CHORD:Fm/h@all!Fm, CHORD:G7/h@all!G7" },
                { chord: "Dm", notes: "CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm" },
                { chord: "Gm", notes: "CHORD:Gm/h@all!Gm, CHORD:A7/h@all!A7" },
                { chord: "Em", notes: "CHORD:Em/q@all!Em, CHORD:Em/q@all!Em, CHORD:Em/q@all!Em, CHORD:Em/q@all!Em" },
                { chord: "Am", notes: "CHORD:Am/h@all!Am, CHORD:B7/h@all!B7" },
                { chord: "Fm", notes: "CHORD:Fm/q@all!Fm, CHORD:Fm/q@all!Fm, CHORD:Fm/q@all!Fm, CHORD:Fm/q@all!Fm" },
                { chord: "Bbm", notes: "CHORD:Bbm/h@all!Bbm, CHORD:C7/h@all!C7" },
                { chord: "Gm", notes: "CHORD:Gm/q@all!Gm, CHORD:Gm/q@all!Gm, CHORD:Gm/q@all!Gm, CHORD:Gm/q@all!Gm" },
                { chord: "Cm", notes: "CHORD:Cm/h@all!Cm, CHORD:D7/h@all!D7" },
                { chord: "Am", notes: "CHORD:Am/q@all!Am, CHORD:Am/q@all!Am, CHORD:Am/q@all!Am, CHORD:Am/q@all!Am" },
                { chord: "Dm", notes: "CHORD:Dm/h@all!Dm, CHORD:E7/h@all!E7" },
                { chord: "Bbm", notes: "CHORD:Bbm/q@all!Bbm, CHORD:Bbm/q@all!Bbm, CHORD:Bbm/q@all!Bbm, CHORD:Bbm/q@all!Bbm" },
                { chord: "Ebm", notes: "CHORD:Ebm/h@all!Ebm, CHORD:F7/h@all!F7" },
                { chord: "Bm", notes: "CHORD:Bm/q@all!Bm, CHORD:Bm/q@all!Bm, CHORD:Bm/q@all!Bm, CHORD:Bm/q@all!Bm" },
                { chord: "Em", notes: "CHORD:Em/h@all!Em, CHORD:F#7/h@all!F#7" },
                { chord: "Bm", notes: "CHORD:Bm/w@all!Bm" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 12: ADVANCED CHORDS (Book pp. 67-70)
    // =========================================================================
    {
      sessionNumber: 12,
      sessionTitle: "Session 12: Advanced Chords",
      sessionSubtitle: "Two chords (C2), Major 7ths, Minor 11ths, chord substitutions & songs",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Two, Major 7th & Minor 11th Exercises",
          pdfPage: 68,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l12-two-1",
              session: 12,
              title: "Two Chord Exercise 1 (C2 - Am7 - D2 - G2 - C)",
              page: "p. 68",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "C2",
              chordsUsed: ["C2", "Am7", "D2", "G2", "C"],
              directions: "Use Two chords (sus2 colorings) to enrich the I - vi - II - V - I progression.",
              measures: [
                { chord: "C2", notes: "CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2" },
                { chord: "Am7", notes: "CHORD:Am7/q@all[Down]!Am7, CHORD:Am7/q@all[Down]!Am7, CHORD:Am7/q@all[Down]!Am7, CHORD:Am7/q@all[Down]!Am7" },
                { chord: "D2", notes: "CHORD:D2/q@all[Down]!D2, CHORD:D2/q@all[Down]!D2, CHORD:D2/q@all[Down]!D2, CHORD:D2/q@all[Down]!D2" },
                { chord: "G2", notes: "CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2" },
                { chord: "C", notes: "CHORD:C/w@all[Down]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l12-two-2",
              session: 12,
              title: "Two Chord Exercise 2 (E2 - A2)",
              page: "p. 68",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "E2",
              chordsUsed: ["E2", "A2"],
              directions: "Practice open-voicing Two chords E2 and A2.",
              measures: [
                { chord: "E2", notes: "CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2" },
                { chord: "A2", notes: "CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2" },
                { chord: "E2", notes: "CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2" },
                { chord: "A2", notes: "CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2" },
                { chord: "E2", notes: "CHORD:E2/w@all[Down]!E2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l12-two-3",
              session: 12,
              title: "Two Chord Exercise 3 (F2 - Gm7 - Bb2 - Csus - C7 - F2)",
              page: "p. 68",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "F2",
              chordsUsed: ["F2", "Gm7", "Bb2", "Csus", "C7"],
              directions: "Moveable 3rd-fret Two shapes (F2, Bb2) combined with Gm7 and Csus - C7.",
              measures: [
                { chord: "F2", notes: "CHORD:F2/q@all[Down]!F2, CHORD:F2/q@all[Down]!F2, CHORD:F2/q@all[Down]!F2, CHORD:F2/q@all[Down]!F2" },
                { chord: "Gm7", notes: "CHORD:Gm7/q@all[Down]!Gm7, CHORD:Gm7/q@all[Down]!Gm7, CHORD:Gm7/q@all[Down]!Gm7, CHORD:Gm7/q@all[Down]!Gm7" },
                { chord: "Bb2", notes: "CHORD:Bb2/q@all[Down]!Bb2, CHORD:Bb2/q@all[Down]!Bb2, CHORD:Bb2/q@all[Down]!Bb2, CHORD:Bb2/q@all[Down]!Bb2" },
                { chord: "Csus", notes: "CHORD:Csus/q@all[Down]!Csus, CHORD:Csus/q@all[Down]!Csus, CHORD:Csus/q@all[Down]!Csus, CHORD:Csus/q@all[Down]!Csus" },
                { chord: "C7", notes: "CHORD:C7/q@all[Down]!C7, CHORD:C7/q@all[Down]!C7, CHORD:C7/q@all[Down]!C7, CHORD:C7/q@all[Down]!C7" },
                { chord: "F2", notes: "CHORD:F2/w@all[Down]!F2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l12-maj7-1",
              session: 12,
              title: "Major 7th Exercise 1 (Cmaj7 - Dm7 - Fmaj7 - Am7 - Gsus)",
              page: "p. 68",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Cmaj7",
              chordsUsed: ["Cmaj7", "Dm7", "Fmaj7", "Am7", "Gsus"],
              directions: "Strumming pattern: Down, Down-Up [tie] Up, Down-Up across lush Major 7th and minor 7th voicings.",
              measures: [
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all[Down]!Cmaj7, CHORD:Cmaj7/8@all[Down]!Cmaj7, CHORD:Cmaj7/8@all[Up]~!Cmaj7, CHORD:Cmaj7/8@all[Tie]!Cmaj7, CHORD:Cmaj7/8@all[Up]!Cmaj7, CHORD:Cmaj7/8@all[Down]!Cmaj7, CHORD:Cmaj7/8@all[Up]!Cmaj7" },
                { chord: "Dm7", notes: "CHORD:Dm7/q@all[Down]!Dm7, CHORD:Dm7/8@all[Down]!Dm7, CHORD:Dm7/8@all[Up]~!Dm7, CHORD:Dm7/8@all[Tie]!Dm7, CHORD:Dm7/8@all[Up]!Dm7, CHORD:Dm7/8@all[Down]!Dm7, CHORD:Dm7/8@all[Up]!Dm7" },
                { chord: "Fmaj7", notes: "CHORD:Fmaj7/q@all[Down]!Fmaj7, CHORD:Fmaj7/8@all[Down]!Fmaj7, CHORD:Fmaj7/8@all[Up]~!Fmaj7, CHORD:Fmaj7/8@all[Tie]!Fmaj7, CHORD:Fmaj7/8@all[Up]!Fmaj7, CHORD:Fmaj7/8@all[Down]!Fmaj7, CHORD:Fmaj7/8@all[Up]!Fmaj7" },
                { chord: "Am7", notes: "CHORD:Am7/q@all[Down]!Am7, CHORD:Am7/8@all[Down]!Am7, CHORD:Am7/8@all[Up]~!Am7, CHORD:Am7/8@all[Tie]!Am7, CHORD:Am7/8@all[Up]!Am7, CHORD:Am7/8@all[Down]!Am7, CHORD:Am7/8@all[Up]!Am7" },
                { chord: "Gsus", notes: "CHORD:Gsus/q@all[Down]!Gsus, CHORD:Gsus/8@all[Down]!Gsus, CHORD:Gsus/8@all[Up]~!Gsus, CHORD:Gsus/8@all[Tie]!Gsus, CHORD:Gsus/8@all[Up]!Gsus, CHORD:Gsus/8@all[Down]!Gsus, CHORD:Gsus/8@all[Up]!Gsus" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/w@all[Down]!Cmaj7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l12-maj7-2",
              session: 12,
              title: "Major 7th Exercise 2 (Dmaj7 - Em7 - Asus - Gmaj7)",
              page: "p. 68",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Dmaj7",
              chordsUsed: ["Dmaj7", "Em7", "Asus", "Gmaj7"],
              directions: "Practice the open-key of D Major 7th chord flow (Quarter, Eighth, Eighth rest, Half rest groove or steady slashes).",
              measures: [
                { chord: "Dmaj7", notes: "CHORD:Dmaj7/q@all[Down]!Dmaj7, CHORD:Dmaj7/8@all[Down]!Dmaj7, R/8, R/h" },
                { chord: "Em7", notes: "CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/q@all[Down]!Em7" },
                { chord: "Asus", notes: "CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/q@all[Down]!Asus" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/q@all[Down]!Gmaj7, CHORD:Gmaj7/q@all[Down]!Gmaj7, CHORD:Gmaj7/q@all[Down]!Gmaj7, CHORD:Gmaj7/q@all[Down]!Gmaj7" },
                { chord: "Asus", notes: "CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/q@all[Down]!Asus" },
                { chord: "Dmaj7", notes: "CHORD:Dmaj7/q@all[Down]!Dmaj7, CHORD:Dmaj7/q@all[Down]!Dmaj7, CHORD:Dmaj7/q@all[Down]!Dmaj7, CHORD:Dmaj7/q@all[Down]!Dmaj7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l12-m11-1",
              session: 12,
              title: "Minor 11th Exercise 1 (E2 - F#m11 - A2 - Bm11 - E7 - Amaj7)",
              page: "p. 68",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "E2",
              chordsUsed: ["E2", "F#m11", "A2", "Bm11", "E7", "Amaj7"],
              directions: "Practice open-string Two and Minor 11th forms up the neck.",
              measures: [
                { chord: "E2", notes: "CHORD:E2/q@all[Down]!E2, CHORD:E2/8@all[Down]!E2, CHORD:E2/8@all[Up]~!E2, CHORD:E2/h@all[Tie]!E2" },
                { chord: "F#m11", notes: "CHORD:F#m11/q@all[Down]!F#m11, CHORD:F#m11/8@all[Down]!F#m11, CHORD:F#m11/8@all[Up]~!F#m11, CHORD:F#m11/h@all[Tie]!F#m11" },
                { chord: "A2", notes: "CHORD:A2/q@all[Down]!A2, CHORD:A2/8@all[Down]!A2, CHORD:A2/8@all[Up]~!A2, CHORD:A2/h@all[Tie]!A2" },
                { chord: "Bm11", notes: "CHORD:Bm11/q@all[Down]!Bm11, CHORD:Bm11/8@all[Down]!Bm11, CHORD:Bm11/8@all[Up]~!Bm11, CHORD:Bm11/h@all[Tie]!Bm11" },
                { chord: "E7", notes: "CHORD:E7/q@all[Down]!E7, CHORD:E7/8@all[Down]!E7, CHORD:E7/8@all[Up]~!E7, CHORD:E7/h@all[Tie]!E7" },
                { chord: "Amaj7", notes: "CHORD:Amaj7/w@all[Down]!Amaj7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l12-m11-2",
              session: 12,
              title: "Minor 11th Exercise 2 (Gm11 - D7 - Gm11 - Dsus)",
              page: "p. 68",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Gm11",
              chordsUsed: ["Gm11", "D7", "Dsus"],
              directions: "Tight punchy rhythm (Quarter, Eighth rest, Eighth, Eighth, Eighth rest) with Gm11.",
              measures: [
                { chord: "Gm11", notes: "CHORD:Gm11/q@all[Down]!Gm11, CHORD:Gm11/8@all[Down]!Gm11, R/8, CHORD:Gm11/8@all[Up]!Gm11, CHORD:Gm11/8@all[Down]!Gm11, R/q" },
                { chord: "D7", notes: "CHORD:D7/q@all[Down]!D7, CHORD:D7/8@all[Down]!D7, R/8, CHORD:D7/8@all[Up]!D7, CHORD:D7/8@all[Down]!D7, R/q" },
                { chord: "Gm11", notes: "CHORD:Gm11/q@all[Down]!Gm11, CHORD:Gm11/8@all[Down]!Gm11, R/8, CHORD:Gm11/8@all[Up]!Gm11, CHORD:Gm11/8@all[Down]!Gm11, R/q" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@all[Down]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, R/8, CHORD:Dsus/8@all[Up]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, R/q" },
                { chord: "Gm11", notes: "CHORD:Gm11/w@all[Down]!Gm11" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l12-sub-1",
              session: 12,
              title: "Chord Substitution Example 1 (C2 - Am11 - Dm11 - G2 - C2)",
              page: "p. 69",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "C2",
              chordsUsed: ["C2", "Am11", "Dm11", "G2"],
              directions: "Substitute Major chords with Two chords and Minor chords with Minor 11th chords (C->C2, Am->Am11, Dm->Dm11, G->G2).",
              measures: [
                { chord: "C2", notes: "CHORD:C2/q@all[Down]!C2, CHORD:C2/8@all[Down]!C2, CHORD:C2/8@all[Up]~!C2, CHORD:C2/8@all[Tie]!C2, CHORD:C2/8@all[Up]!C2, CHORD:C2/8@all[Down]!C2, CHORD:C2/8@all[Up]!C2" },
                { chord: "Am11", notes: "CHORD:Am11/q@all[Down]!Am11, CHORD:Am11/8@all[Down]!Am11, CHORD:Am11/8@all[Up]~!Am11, CHORD:Am11/8@all[Tie]!Am11, CHORD:Am11/8@all[Up]!Am11, CHORD:Am11/8@all[Down]!Am11, CHORD:Am11/8@all[Up]!Am11" },
                { chord: "Dm11", notes: "CHORD:Dm11/q@all[Down]!Dm11, CHORD:Dm11/8@all[Down]!Dm11, CHORD:Dm11/8@all[Up]~!Dm11, CHORD:Dm11/8@all[Tie]!Dm11, CHORD:Dm11/8@all[Up]!Dm11, CHORD:Dm11/8@all[Down]!Dm11, CHORD:Dm11/8@all[Up]!Dm11" },
                { chord: "G2", notes: "CHORD:G2/q@all[Down]!G2, CHORD:G2/8@all[Down]!G2, CHORD:G2/8@all[Up]~!G2, CHORD:G2/8@all[Tie]!G2, CHORD:G2/8@all[Up]!G2, CHORD:G2/8@all[Down]!G2, CHORD:G2/8@all[Up]!G2" },
                { chord: "C2", notes: "CHORD:C2/w@all[Down]!C2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l12-sub-2",
              session: 12,
              title: "Chord Substitution Example 2 (A2 - E2 - F#m11 - D2 - A2)",
              page: "p. 69",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "A2",
              chordsUsed: ["A2", "E2", "F#m11", "D2"],
              directions: "Substituted Progression in A: A2 - E2 - F#m11 - D2 - A2.",
              measures: [
                { chord: "A2", notes: "CHORD:A2/q@all[Down]!A2, CHORD:A2/8@all[Down]!A2, CHORD:A2/8@all[Up]~!A2, CHORD:A2/8@all[Tie]!A2, CHORD:A2/8@all[Up]!A2, CHORD:A2/8@all[Down]!A2, CHORD:A2/8@all[Up]!A2" },
                { chord: "E2", notes: "CHORD:E2/q@all[Down]!E2, CHORD:E2/8@all[Down]!E2, CHORD:E2/8@all[Up]~!E2, CHORD:E2/8@all[Tie]!E2, CHORD:E2/8@all[Up]!E2, CHORD:E2/8@all[Down]!E2, CHORD:E2/8@all[Up]!E2" },
                { chord: "F#m11", notes: "CHORD:F#m11/q@all[Down]!F#m11, CHORD:F#m11/8@all[Down]!F#m11, CHORD:F#m11/8@all[Up]~!F#m11, CHORD:F#m11/8@all[Tie]!F#m11, CHORD:F#m11/8@all[Up]!F#m11, CHORD:F#m11/8@all[Down]!F#m11, CHORD:F#m11/8@all[Up]!F#m11" },
                { chord: "D2", notes: "CHORD:D2/q@all[Down]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/8@all[Up]~!D2, CHORD:D2/8@all[Tie]!D2, CHORD:D2/8@all[Up]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/8@all[Up]!D2" },
                { chord: "A2", notes: "CHORD:A2/w@all[Down]!A2" }
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs (Session 12)",
          pdfPage: 70,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l12-rockin",
              keySignature: "D",
              session: 12,
              title: "Song: Rockin'",
              page: "p. 70",
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 105, goal: 128 },
              chord: "D",
              chordsUsed: ["D", "A", "Bm7", "G", "C2", "G2", "Asus"],
              directions: "Medium Rock (CD #3 Track 20): Tight quarter/eighth rock hits on D - A - Bm7 - G - A, followed by driving C2 - G2 - Asus chorus.",
              measures: [
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, R/q, CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A, R/q" },
                { chord: "Bm7", notes: "CHORD:Bm7/8@all[Down]!Bm7, CHORD:Bm7/8@all[Up]!Bm7, R/q, CHORD:G/q@all[Down]!G, CHORD:A/q@all[Down]!A" },
                { chord: "D", notes: "CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]!D, R/q, CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A, R/q" },
                { chord: "Bm7", notes: "CHORD:Bm7/8@all[Down]!Bm7, CHORD:Bm7/8@all[Up]!Bm7, R/q, CHORD:G/q@all[Down]!G, CHORD:A/q@all[Down]!A" },
                { chord: "C2", notes: "CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2" },
                { chord: "C2", notes: "CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2" },
                { chord: "G2", notes: "CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2" },
                { chord: "G2", notes: "CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2" },
                { chord: "C2", notes: "CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2" },
                { chord: "C2", notes: "CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2" },
                { chord: "Asus", notes: "CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/q@all[Down]!Asus" },
                { chord: "A", notes: "CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A, CHORD:A/8@all[Down]!A, CHORD:A/8@all[Up]!A, CHORD:A/q@all[Down]!A, R/q" },
                { chord: "D", notes: "CHORD:D/w@all[Down]!D" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l12-suspended",
              session: 12,
              title: "Song: Suspended Smooth",
              page: "p. 70",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 76, goal: 92 },
              chord: "Dsus",
              chordsUsed: ["Dsus", "D", "Asus", "A", "G2", "Bm", "Bbmaj7", "C2", "D2", "Em7", "A2"],
              directions: "Slow ballad groove (CD #3 Track 21): Resolve Dsus->D and Asus->A before lifting into the Bbmaj7 - C2 - D2 bridge.",
              measures: [
                { chord: "Dsus", notes: "CHORD:Dsus/q@all[Down]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:D/8@all[Up]~!D, CHORD:D/h@all[Tie]!D" },
                { chord: "Asus", notes: "CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/8@all[Down]!Asus, CHORD:A/8@all[Up]~!A, CHORD:A/h@all[Tie]!A" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@all[Down]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:D/8@all[Up]~!D, CHORD:D/h@all[Tie]!D" },
                { chord: "G2", notes: "CHORD:G2/w@all[Down]!G2" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@all[Down]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:D/8@all[Up]~!D, CHORD:D/h@all[Tie]!D" },
                { chord: "Asus", notes: "CHORD:Asus/q@all[Down]!Asus, CHORD:Asus/8@all[Down]!Asus, CHORD:A/8@all[Up]~!A, CHORD:A/h@all[Tie]!A" },
                { chord: "Bm", notes: "CHORD:Bm/q@all[Down]!Bm, CHORD:Bm/q@all[Down]!Bm, CHORD:A/q@all[Down]!A, CHORD:A/q@all[Down]!A" },
                { chord: "G2", notes: "CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2, CHORD:G2/q@all[Down]!G2" },
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/q@all[Down]!Bbmaj7, CHORD:Bbmaj7/q@all[Down]!Bbmaj7, CHORD:Bbmaj7/q@all[Down]!Bbmaj7, CHORD:Bbmaj7/q@all[Down]!Bbmaj7" },
                { chord: "C2", notes: "CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2" },
                { chord: "D2", notes: "CHORD:D2/q@all[Down]!D2, CHORD:D2/q@all[Down]!D2, CHORD:D2/q@all[Down]!D2, CHORD:D2/q@all[Down]!D2" },
                { chord: "C2", notes: "CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2" },
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/q@all[Down]!Bbmaj7, CHORD:Bbmaj7/q@all[Down]!Bbmaj7, CHORD:Bbmaj7/q@all[Down]!Bbmaj7, CHORD:Bbmaj7/q@all[Down]!Bbmaj7" },
                { chord: "C2", notes: "CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2, CHORD:C2/q@all[Down]!C2" },
                { chord: "Em7", notes: "CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/q@all[Down]!Em7, CHORD:Em7/q@all[Down]!Em7" },
                { chord: "A2", notes: "CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2" },
                { chord: "D2", notes: "CHORD:D2/w@all[Down]!D2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l12-acoustic-groove",
              session: 12,
              title: "Song: Acoustic Groove",
              page: "p. 70",
              timeSignature: [4, 4],
              bpm: { slow: 68, med: 90, goal: 112 },
              chord: "E2",
              chordsUsed: ["E2", "F#m11", "A2", "Bsus", "B", "Bm11", "Esus", "Amaj7", "Dmaj7"],
              directions: "Medium Acoustic (CD #3 Track 22): Key of E acoustic feel using E2, F#m11, A2, Bsus, and B.",
              measures: [
                { chord: "E2", notes: "CHORD:E2/q.@all[Down]!E2, CHORD:E2/8@all[Up]~!E2, CHORD:E2/h@all[Tie]!E2" },
                { chord: "F#m11", notes: "CHORD:F#m11/q.@all[Down]!F#m11, CHORD:F#m11/8@all[Up]~!F#m11, CHORD:F#m11/h@all[Tie]!F#m11" },
                { chord: "A2", notes: "CHORD:A2/q.@all[Down]!A2, CHORD:A2/8@all[Up]~!A2, CHORD:A2/h@all[Tie]!A2" },
                { chord: "Bsus", notes: "CHORD:Bsus/q.@all[Down]!Bsus, CHORD:B/8@all[Up]~!B, CHORD:B/h@all[Tie]!B" },
                { chord: "Bm11", notes: "CHORD:Bm11/q.@all[Down]!Bm11, CHORD:Bm11/8@all[Up]~!Bm11, CHORD:Bm11/h@all[Tie]!Bm11" },
                { chord: "Esus", notes: "CHORD:Esus/q.@all[Down]!Esus, CHORD:Esus/8@all[Up]~!Esus, CHORD:Esus/h@all[Tie]!Esus" },
                { chord: "Amaj7", notes: "CHORD:Amaj7/q@all[Down]!Amaj7, CHORD:Amaj7/q@all[Down]!Amaj7, CHORD:Amaj7/q@all[Down]!Amaj7, CHORD:Amaj7/q@all[Down]!Amaj7" },
                { chord: "Dmaj7", notes: "CHORD:Dmaj7/q@all[Down]!Dmaj7, CHORD:Dmaj7/q@all[Down]!Dmaj7, CHORD:Dmaj7/q@all[Down]!Dmaj7, CHORD:Dmaj7/q@all[Down]!Dmaj7" },
                { chord: "Bm11", notes: "CHORD:Bm11/q.@all[Down]!Bm11, CHORD:Bm11/8@all[Up]~!Bm11, CHORD:Bm11/h@all[Tie]!Bm11" },
                { chord: "Esus", notes: "CHORD:Esus/q.@all[Down]!Esus, CHORD:Esus/8@all[Up]~!Esus, CHORD:Esus/h@all[Tie]!Esus" },
                { chord: "F#m11", notes: "CHORD:F#m11/q.@all[Down]!F#m11, CHORD:F#m11/8@all[Up]~!F#m11, CHORD:F#m11/h@all[Tie]!F#m11" },
                { chord: "Bsus", notes: "CHORD:Bsus/q.@all[Down]!Bsus, CHORD:B/8@all[Up]~!B, CHORD:B/h@all[Tie]!B" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 13: PLAYING THE BLUES (Book pp. 71-75)
    // =========================================================================
    {
      sessionNumber: 13,
      sessionTitle: "Session 13: Playing the Blues",
      sessionSubtitle: "Blues scale with b5 blue note, 12-bar blues progression, triads & songs",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "12-Bar Blues Progression & Songs",
          pdfPage: 73,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l13-c-blues",
              session: 13,
              title: "12-Bar Blues Progression in C",
              page: "p. 73",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "C",
              chordsUsed: ["C", "F", "G"],
              directions: "Practice the fundamental 12-bar I - IV - V blues form in C (4 bars C, 2 F, 2 C, 1 G, 1 F, 2 C).",
              measures: [
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "F", notes: "CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F" },
                { chord: "F", notes: "CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F" },
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "G", notes: "CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G" },
                { chord: "F", notes: "CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F" },
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" },
                { chord: "C", notes: "CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C, CHORD:C/q@all!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l13-jammin-blues",
              session: 13,
              title: "Song: Jammin' the Blues",
              page: "p. 75",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "C7",
              chordsUsed: ["C7", "F7", "G7"],
              directions: "Swing Jazz (CD #4 Tracks 2-3): Play the C minor pentatonic + blue-note bass melody across C7 - F7 - G7.",
              measures: [
                { chord: "C7", notes: "R/h, G3/q, Bb3/q" },
                { chord: "C7", notes: "C4/8, Bb3/8, G3/q, G3/8, Bb2/8~, ~Bb2/q" },
                { chord: "C7", notes: "R/w" },
                { chord: "F7", notes: "R/h, G3/q, Bb3/q" },
                { chord: "F7", notes: "C4/8, Bb3/8, G3/q, G3/8, Bb2/8~, ~Bb2/q" },
                { chord: "C7", notes: "R/w" },
                { chord: "G7", notes: "R/q, D4/8, F4/8~, ~F4/q, G3/q" },
                { chord: "F7", notes: "C4/8, Bb3/8, C4/8, Bb3/8, G3/8, Bb2/8~, ~Bb2/q" },
                { chord: "C7", notes: "R/w" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l13-johnnys-blues",
              keySignature: "E",
              session: 13,
              title: "Song: Johnny's E Blues",
              page: "p. 75",
              timeSignature: [4, 4],
              bpm: { slow: 72, med: 96, goal: 122 },
              chord: "E7",
              chordsUsed: ["E7", "A7", "B7"],
              directions: "Key of E (CD #4 Tracks 4-5): Driving blues-rock shuffle bassline with natural b7 (D, G).",
              measures: [
                { chord: "E7", notes: "R/h., E2/q@6:0" },
                { chord: "E7", notes: "B2/8@5:2, E2/8@6:0, B2/8@5:2, D3/8@5:5, E2/8@6:0, B2/8@5:2, B2/8@5:2, E2/8@6:0" },
                { chord: "E7", notes: "B2/8@5:2, E2/8@6:0, B2/8@5:2, D3/8@5:5, E2/8@6:0, B2/8@5:2, B2/8@5:2, E2/8@6:0" },
                { chord: "E7", notes: "B2/8@5:2, E2/8@6:0, B2/8@5:2, D3/8@5:5, E2/8@6:0, B2/8@5:2, B2/8@5:2, E2/8@6:0" },
                { chord: "E7", notes: "B2/8@5:2, E2/8@6:0, B2/8@5:2, D3/8@5:5, E2/8@6:0, B2/8@5:2, B2/8@5:2, E2/8@6:0" },
                { chord: "A7", notes: "E3/8@4:2, A2/8@5:0, E3/8@4:2, G3/8@4:5, A2/8@5:0, E3/8@4:2, E3/8@4:2, A2/8@5:0" },
                { chord: "A7", notes: "E3/8@4:2, A2/8@5:0, E3/8@4:2, G3/8@4:5, A2/8@5:0, E3/8@4:2, E3/8@4:2, A2/8@5:0" },
                { chord: "E7", notes: "B2/8@5:2, E2/8@6:0, B2/8@5:2, D3/8@5:5, E2/8@6:0, B2/8@5:2, B2/8@5:2, E2/8@6:0" },
                { chord: "B7", notes: "F#3/8@4:4, B2/8@5:2, F#3/8@4:4, A3/8@4:7, F#3/8@4:4, B2/8@5:2, F#3/8@4:4, A3/8@4:7" },
                { chord: "A7", notes: "E3/8@4:2, A2/8@5:0, E3/8@4:2, G3/8@4:5, A2/8@5:0, E3/8@4:2, E3/8@4:2, A2/8@5:0" },
                { chord: "E7", notes: "B2/8@5:2, E2/8@6:0, D3/8@5:5, C#3/8@5:4, B2/8@5:2, E2/8@6:0, B2/8@5:2, E2/8@6:0" },
                { chord: "B7", notes: "B2/8@5:2, A#2/8@5:1, B2/h.@5:2" },
                { chord: "E7", notes: "CHORD:E7/w@all!E7" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 14: GIVING YOUR PLAYING SOME STYLE (Book pp. 76-79)
    // =========================================================================
    {
      sessionNumber: 14,
      sessionTitle: "Session 14: Giving Your Playing Some Style",
      sessionSubtitle: "Slides, bends, hammer-ons, pull-offs, tapping, harmonics & jam tracks",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Lead Techniques (Slides, Bends, Legato & Harmonics)",
          pdfPage: 76,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l14-slide-1",
              session: 14,
              title: "Sliding to Notes Ex. 1",
              page: "p. 76",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 105 },
              chord: "Am",
              directions: "Practice sliding smoothly into target notes (both legato and re-picked slides).",
              measures: [
                { notes: "C4/8@3:5, D4/8@3:7, E4/8@2:5, G4/8@2:8~, ~G4/h@2:8" },
                { notes: "C4/8@3:5, D4/8@3:7, E4/8@2:5, G4/8@2:8~, ~G4/h@2:8" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l14-slide-2",
              session: 14,
              title: "Sliding to Notes Ex. 2",
              page: "p. 76",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 105 },
              chord: "C",
              directions: "Approach E3 (7th fret 5th string) by sliding from C3 (3rd fret) up the neck.",
              measures: [
                { notes: "R/8, C3/8@5:3, E3/8@5:7, G3/8@4:5, A3/8@4:7, C4/8@3:5, R/q" },
                { notes: "R/8, C3/8@5:3, E3/8@5:7, G3/8@4:5, A3/8@4:7, C4/8@3:5, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l14-slide-riff-c",
              session: 14,
              title: "Sliding Riff in C (5th String)",
              page: "p. 76",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 84, goal: 112 },
              chord: "C",
              directions: "Slide diagonally through the C major pentatonic scale ascending and descending along the neck.",
              measures: [
                { notes: "R/8, C3/8@5:3, E3/8@5:7, G3/8@4:5, A3/8@4:7, C4/8@3:5, E4/8@3:9, G4/8@2:8" },
                { notes: "A4/8@2:10, C5/8@1:8~, ~C5/q@1:8, R/q., C5/8@1:8" },
                { notes: "A4/8@2:10, G4/8@2:8, D4/8@3:7, C4/8@3:5, A3/8@4:7, G3/8@4:5, D3/8@5:5, C3/8~@5:3" },
                { notes: "~C3/w@5:3" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l14-slide-riff-f",
              keySignature: "F",
              session: 14,
              title: "Sliding Riff in F (6th String)",
              page: "p. 76",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 84, goal: 112 },
              chord: "F",
              directions: "Slide diagonally across the F major pentatonic scale starting on the 6th string 1st fret.",
              measures: [
                { notes: "F2/8@6:1, A2/8@6:5, C3/8@5:3, D3/8@5:5, F3/8@4:3, A3/8@4:7, C4/8@3:5, D4/8@3:7" },
                { notes: "F4/8@2:6, A4/8@2:10, C5/8@1:8~, ~C5/q@1:8, R/q, C5/8@1:8" },
                { notes: "G4/8@2:8, F4/8@2:6, D4/8@3:7, C4/8@3:5, G3/8@4:5, F3/8@4:3, D3/8@5:5, C3/8@5:3" },
                { notes: "G2/8@6:3, F2/8~@6:1, ~F2/h.@6:1" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l14-bends",
              session: 14,
              title: "Major Scale Bending Exercise",
              page: "p. 77",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 74, goal: 96 },
              chord: "C",
              directions: "Practice whole-step bends in pitch using your 3rd finger reinforced by your 1st and 2nd fingers.",
              measures: [
                { notes: "C4/8@3:5, D4/8@3:7, E4/8@3:9, F4/8@2:6, G4/8@2:8, A4/8@2:10, B4/8@1:7, C5/8@1:8" },
                { notes: "D5/8@1:10, E5/8@1:12, D5/8@1:10, C5/8@1:8, F4/8@2:6, D4/8@3:7, Eb4/8@3:8, C4/8@3:5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l14-hammer-pull-tap",
              session: 14,
              title: "Hammer-ons, Pull-offs & Tapping",
              page: "p. 77",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 110 },
              chord: "Am",
              directions: "Legato technique bars: Hammer-ons (5->6, 5->7, 5->8), Pull-offs (6->5, 7->5, 6->5), and two-hand tapping (5->8->5->10->5).",
              measures: [
                { notes: "E4/h@2:5, F4/h@2:6" },
                { notes: "E4/h@2:5, F#4/h@2:7" },
                { notes: "E4/h@2:5, G4/h@2:8" },
                { notes: "F4/h@2:6, E4/h@2:5" },
                { notes: "F#4/h@2:7, E4/h@2:5" },
                { notes: "F4/h@2:6, E4/h@2:5" },
                { notes: "E4/8@2:5, G4/8@2:8, E4/8@2:5, A4/8@2:10, E4/8@2:5, G4/8@2:8, E4/8@2:5, A4/8@2:10" },
                { notes: "E4/8@2:5, G4/8@2:8, E4/8@2:5, A4/8@2:10, E4/8@2:5, G4/8@2:8, E4/8@2:5, A4/8@2:10" }
              ]
            })
          ]
        },
        {
          topicTitle: "Style Jam Tracks (Session 14)",
          pdfPage: 78,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l14-bending-blues",
              keySignature: "A",
              session: 14,
              title: "Jam Track: Bending the Blues",
              page: "p. 78",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 78, goal: 96 },
              chord: "A7",
              chordsUsed: ["A7", "D7", "Bm7", "E7"],
              directions: "Slow Blues (CD #4 Track 6): Solo using the A minor pentatonic scale and focus on expressive, in-tune bends.",
              measures: [
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "Bm7", notes: "CHORD:Bm7/q@all!Bm7, CHORD:Bm7/q@all!Bm7, CHORD:Bm7/q@all!Bm7, CHORD:Bm7/q@all!Bm7" },
                { chord: "E7", notes: "CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "E7", notes: "CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7" },
                { chord: "A7", notes: "CHORD:A7/w@all!A7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l14-jazz-octaves",
              keySignature: "Bb",
              session: 14,
              title: "Song: Jazz Octaves",
              page: "p. 79",
              timeSignature: [4, 4],
              bpm: { slow: 70, med: 95, goal: 120 },
              chord: "Bbmaj7",
              chordsUsed: ["Bbmaj7", "Cm7", "F7", "G7", "C7", "Bb7", "Ebmaj7", "Dm7"],
              directions: "Swing Feel (CD #4 Track 7): Play the melody in jazz octaves (muting the skipped string) over ii-V-I changes in Bb.",
              measures: [
                { chord: "Bbmaj7", notes: "R/h, G4/8, Bb4/8, R/q" },
                { chord: "Bbmaj7", notes: "D5/q., C5/8~, ~C5/h" },
                { chord: "Cm7", notes: "R/h, G4/8, Bb4/8, R/q" },
                { chord: "F7", notes: "C5/q., Bb4/8~, ~Bb4/h" },
                { chord: "Bbmaj7", notes: "R/h, G4/8, Bb4/8, R/q" },
                { chord: "G7", notes: "D5/q., C5/8~, ~C5/h" },
                { chord: "C7", notes: "R/h, G4/8, Bb4/8, R/q" },
                { chord: "F7", notes: "D5/q!F7, C5/h.!Bb7" },
                { chord: "Ebmaj7", notes: "R/h, Bb4/8, Eb5/8, R/q" },
                { chord: "Ebmaj7", notes: "C5/q., Bb4/8~, ~Bb4/h" },
                { chord: "Dm7", notes: "R/h, A4/8, C5/8, R/q" },
                { chord: "G7", notes: "D5/q., C5/8~, ~C5/h" },
                { chord: "Cm7", notes: "R/h, G4/8, Bb4/8, R/q" },
                { chord: "F7", notes: "C5/q., Bb4/8~, ~Bb4/h" },
                { chord: "Bbmaj7", notes: "Bb4/w" },
                { chord: "Cm7", notes: "C5/q.!Cm7, D5/8!F7, R/h" },
                { chord: "Bbmaj7", notes: "Bb4/w" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l14-funky-mute",
              session: 14,
              title: "Song: The Funky Mute",
              page: "p. 79",
              timeSignature: [4, 4],
              bpm: { slow: 68, med: 90, goal: 112 },
              chord: "Am7",
              chordsUsed: ["Am7", "Bbm7", "Bm7"],
              directions: "Medium Funk (CD #4 Track 8): Palm mute tightly at the 5th position, then transpose the groove up in half-steps (Am7 -> Bbm7 -> Bm7).",
              measures: [
                { chord: "Am7", notes: "A3/8@4:7, G3/8@4:5, R/q, A3/8@4:7, G3/q.@4:5" },
                { chord: "Am7", notes: "R/q, A3/8@4:7, G3/8@4:5, R/q, R/q" },
                { chord: "Am7", notes: "A3/8@4:7, G3/8@4:5, R/q, A3/8@4:7, G3/q.@4:5" },
                { chord: "Am7", notes: "R/q, A3/8@4:7, G3/8@4:5, E3/16@5:7, D3/16@5:5, C3/q." },
                { chord: "Bbm7", notes: "Bb3/8@4:8, Ab3/8@4:6, R/q, Bb3/8@4:8, Ab3/q.@4:6" },
                { chord: "Bbm7", notes: "R/q, Bb3/8@4:8, Ab3/8@4:6, R/q, R/q" },
                { chord: "Bbm7", notes: "Bb3/8@4:8, Ab3/8@4:6, R/q, Bb3/8@4:8, Ab3/q.@4:6" },
                { chord: "Bbm7", notes: "R/q, Bb3/8@4:8, Ab3/8@4:6, F3/16@5:8, Eb3/16@5:6, Db3/q." },
                { chord: "Bm7", notes: "B3/8@4:9, A3/8@4:7, R/q, B3/8@4:9, A3/q.@4:7" },
                { chord: "Bm7", notes: "R/q, B3/8@4:9, A3/8@4:7, R/q, R/q" },
                { chord: "Bm7", notes: "B3/8@4:9, A3/8@4:7, R/q, B3/8@4:9, A3/q.@4:7" },
                { chord: "Bm7", notes: "R/q, B3/8@4:9, A3/8@4:7, F#3/16@5:9, E3/16@5:7, D3/q." },
                { chord: "Bm7", notes: "CHORD:Bm7/w@all!Bm7" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 15: ELECTRIC GUITARS - THE HEART OF ROCK & ROLL (Book pp. 80-84)
    // =========================================================================
    {
      sessionNumber: 15,
      sessionTitle: "Session 15: Electric Guitars & Rock",
      sessionSubtitle: "Power chords, country chicken pickin', sliding 4ths & rock repertoire",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Power Chord & Electric Style Exercises",
          pdfPage: 80,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l15-pwr-1",
              session: 15,
              title: "Power Chord Exercise 1 (C5 - Bb5 - F5)",
              page: "p. 80",
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 108, goal: 136 },
              chord: "C5",
              chordsUsed: ["C5", "Bb5", "F5"],
              directions: "Practice driving 8th-note power chords (root + 5th) across C5, Bb5, and F5 with crisp eighth-rest stops.",
              measures: [
                { chord: "C5", notes: "CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, CHORD:C5/q@all[Down]!C5, R/q" },
                { chord: "Bb5", notes: "CHORD:Bb5/8@all[Down]!Bb5, CHORD:Bb5/8@all[Down]!Bb5, CHORD:Bb5/8@all[Down]!Bb5, CHORD:Bb5/8@all[Down]!Bb5, CHORD:Bb5/q@all[Down]!Bb5, R/q" },
                { chord: "F5", notes: "CHORD:F5/8@all[Down]!F5, CHORD:F5/8@all[Down]!F5, CHORD:F5/8@all[Down]!F5, CHORD:F5/8@all[Down]!F5, CHORD:F5/q@all[Down]!F5, R/8, CHORD:F5/8@all[Down]~!F5" },
                { chord: "F5", notes: "CHORD:F5/q@all[Tie]!F5, CHORD:F5/8@all[Down]!F5, CHORD:F5/8@all[Down]!F5, CHORD:F5/q@all[Down]!F5, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l15-pwr-2",
              session: 15,
              title: "Power Chord Exercise 2 (G5 - C5 - D5)",
              page: "p. 80",
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 108, goal: 136 },
              chord: "G5",
              chordsUsed: ["G5", "C5", "D5"],
              directions: "Classic rock power-chord riff using G5, C5, and D5.",
              measures: [
                { chord: "G5", notes: "CHORD:G5/8@all[Down]!G5, CHORD:G5/8@all[Down]!G5, CHORD:G5/q@all[Down]!G5, R/8, CHORD:C5/8@all[Down]!C5, CHORD:C5/q@all[Down]!C5" },
                { chord: "D5", notes: "CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, CHORD:D5/q@all[Down]!D5, R/8, CHORD:C5/8@all[Down]!C5, CHORD:C5/q@all[Down]!C5" },
                { chord: "G5", notes: "CHORD:G5/w@all[Down]!G5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l15-pwr-3",
              session: 15,
              title: "Power Chord Exercise 3 (E5 - D5 - A5)",
              page: "p. 81",
              timeSignature: [4, 4],
              bpm: { slow: 90, med: 120, goal: 148 },
              chord: "E5",
              chordsUsed: ["E5", "D5", "A5"],
              directions: "In a quick 4: accented anticipations on the &'s of 4 into D5 and A5.",
              measures: [
                { chord: "E5", notes: "CHORD:E5/q@all[Down]!E5, R/q, R/q, CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Up]~!D5" },
                { chord: "D5", notes: "CHORD:D5/q@all[Tie]!D5, R/q, CHORD:A5/8@all[Down]!A5, CHORD:A5/8@all[Up]~!A5, CHORD:A5/q@all[Tie]!A5" },
                { chord: "A5", notes: "CHORD:A5/q@all[Down]!A5, R/h." },
                { chord: "E5", notes: "R/h., CHORD:E5/8@all[Down]!E5, CHORD:E5/8@all[Up]!E5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l15-pwr-4",
              session: 15,
              title: "Power Chord Exercise 4 (F5 - G5 Riff)",
              page: "p. 81",
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 108, goal: 132 },
              chord: "F5",
              chordsUsed: ["F5", "G5"],
              directions: "Quick 6th-string power chord shuttle between F5 (1st fret) and G5 (3rd fret).",
              measures: [
                { chord: "F5", notes: "CHORD:F5/q@all[Down]!F5, CHORD:G5/8@all[Down]!G5, CHORD:G5/8@all[Up]!G5, CHORD:F5/8@all[Down]!F5, CHORD:G5/8@all[Up]!G5, R/8, CHORD:F5/8@all[Down]!F5" },
                { chord: "G5", notes: "CHORD:G5/8@all[Down]!G5, CHORD:G5/8@all[Up]!G5, CHORD:F5/8@all[Down]!F5, CHORD:G5/8@all[Up]!G5, R/8, CHORD:F5/8@all[Down]!F5, R/q" },
                { chord: "G5", notes: "CHORD:G5/8@all[Down]!G5, CHORD:G5/8@all[Up]!G5, CHORD:F5/8@all[Down]!F5, CHORD:G5/8@all[Up]!G5, R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l15-chicken-pickin",
              keySignature: "A",
              session: 15,
              title: "Country Chicken Pickin' (In A)",
              page: "p. 81",
              timeSignature: [4, 4],
              bpm: { slow: 70, med: 95, goal: 120 },
              chord: "A",
              directions: "Key of A (p. 81): Pluck double-stops crisply while alternating open A bass notes and chromatic hammer-ons.",
              measures: [
                { chord: "A", notes: "R/h, A2/8@5:0, C3/8@5:3, C#3/q@5:4" },
                { chord: "A", notes: "A2/q@5:0, A3/q@3:2, A2/q@5:0, E4/8@2:5, C#4/8@3:6" },
                { chord: "A", notes: "C4/q@3:5, B3/q@3:4, C3/8@5:3, C#3/8@5:4, A3/q@3:2" },
                { chord: "A", notes: "A2/q@5:0, A3/q@3:2, A2/q@5:0, E4/8@2:5, C#4/8@3:6" },
                { chord: "A", notes: "C4/q@3:5, B3/q@3:4, C3/8@5:3, C#3/8@5:4, A3/q@3:2" },
                { chord: "A", notes: "A3/q@3:2, G#3/q@3:1, C3/8@5:3, C#3/8@5:4, G3/q@3:0" },
                { chord: "A", notes: "F3/8t@4:3, E3/8t@4:2, D3/8t@4:0, C3/8t@5:3, A2/8t@5:0, A2/8t@5:0, CHORD:A/h@all!A" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l15-country-bends",
              keySignature: "G",
              session: 15,
              title: "Country Bends Example (In G, p. 82)",
              page: "p. 82",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "G",
              directions: "Lesson Book p. 82: Classic pedal-steel whole-step pre-bends and oblique double-stop bends in G (8va).",
              measures: [
                { chord: "G", notes: "B4/8@2:12, D5/8@1:10, B4/8@2:12, A4/8@2:10, G4/8@2:8, E4/8@3:9, D4/q@4:12" },
                { chord: "G", notes: "D5/8@2:15, D5/8@2:15, D5/8@2:15, D5/8@2:15, C5/8@2:13, B4/q.@2:12" },
                { chord: "G", notes: "R/8, B5/8@1:19, F5/q@2:18, F#5/q@2:19, F5/q@2:18" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l15-country-arp",
              keySignature: "A",
              session: 15,
              title: "Country Arpeggio Example (In A, p. 82)",
              page: "p. 82",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "A",
              directions: "Lesson Book p. 82: Cascading open-string country blues arpeggio descending in A.",
              measures: [
                { chord: "A", notes: "A4/8@1:5, G4/8@2:8, E4/8@1:0, Eb4/8@2:4, D4/8@3:7, C4/8@3:5, C#4/8@3:6, B3/8@3:4" },
                { chord: "A", notes: "F#3/8@4:4, D4/8@3:7, G3/8@3:0, E3/8@4:2, B2/8@5:2, A2/8@5:0, C#3/8@5:4, CHORD:A/8@all!A" },
                { chord: "A", notes: "E3/8@4:2, G3/8@3:0, D3/8@4:0, Bb2/8@5:1, A2/8@5:0, C3/8@5:3, C#3/8@5:4, A2/8@5:0" },
                { chord: "A", notes: "CHORD:A/w@all!A" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l15-sliding-4ths",
              keySignature: "A",
              session: 15,
              title: "Sliding Fourths Example (In A)",
              page: "p. 83",
              timeSignature: [4, 4],
              bpm: { slow: 70, med: 92, goal: 115 },
              chord: "A",
              directions: "Slide diatonic 4th dyads on the 2nd & 3rd strings in the key of A (5th fret to 7th fret and back).",
              measures: [
                { chord: "A", notes: "E4/q@2:5, F#4/q@2:7, E4/h@2:5" },
                { chord: "A", notes: "E4/q@2:5, F#4/q@2:7, E4/h@2:5" }
              ]
            })
          ]
        },
        {
          topicTitle: "Rock Repertoire (Session 15)",
          pdfPage: 84,
          exercises: [
            buildExerciseFromCurriculum({
              id: "l15-pwr-rock",
              keySignature: "G",
              session: 15,
              title: "Song: Power Chord Rock",
              page: "p. 84",
              timeSignature: [4, 4],
              bpm: { slow: 95, med: 122, goal: 148 },
              chord: "G5",
              chordsUsed: ["G5", "D5", "Em", "C5"],
              directions: "Up Tempo Rock (CD #4 Track 9): Classic boogie rock 5th-to-6th riff across G5 - D5 - Em - C5 - G5.",
              measures: [
                { chord: "G5", notes: "CHORD:G5/8@all[Down]!G5, CHORD:G5/8@all[Down]!G5, E3/8@5:7!G5, R/8, CHORD:G5/8@all[Down]!G5, CHORD:G5/8@all[Down]!G5, E3/8@5:7!G5, R/8" },
                { chord: "D5", notes: "CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, B3/8@4:9!D5, R/8, CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, B3/8@4:9!D5, CHORD:D5/8@all[Down]~!D5" },
                { chord: "Em", notes: "CHORD:Em/8@all[Tie]!Em, CHORD:Em/8@all[Down]!Em, E4/q@1:0!Em, D4/8@2:3!Em, B3/8@2:0!Em, R/8, CHORD:C5/8@all[Down]~!C5" },
                { chord: "C5", notes: "CHORD:C5/8@all[Tie]!C5, CHORD:C5/8@all[Down]!C5, A3/8@4:7!C5, R/8, CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, A3/8@4:7!C5, CHORD:G5/8@all[Down]!G5" },
                { chord: "G5", notes: "CHORD:G5/8@all[Down]!G5, CHORD:G5/8@all[Down]!G5, E3/8@5:7!G5, R/8, CHORD:G5/8@all[Down]!G5, CHORD:G5/8@all[Down]!G5, E3/8@5:7!G5, R/8" },
                { chord: "D5", notes: "CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, B3/8@4:9!D5, R/8, CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, B3/8@4:9!D5, CHORD:D5/8@all[Down]~!D5" },
                { chord: "Em", notes: "CHORD:Em/8@all[Tie]!Em, CHORD:Em/8@all[Down]!Em, E4/q@1:0!Em, D4/8@2:3!Em, B3/8@2:0!Em, R/8, CHORD:C5/8@all[Down]~!C5" },
                { chord: "C5", notes: "CHORD:C5/8@all[Tie]!C5, CHORD:C5/q@all[Down]!C5, R/8, G3/8@5:10, F#3/8@5:9, D3/8@5:5, G2/8@6:3" },
                { chord: "C5", notes: "CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, R/8, CHORD:D5/8@all[Down]~!D5" },
                { chord: "D5", notes: "CHORD:D5/8@all[Tie]!D5, CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, R/8, CHORD:C5/8@all[Down]~!C5" },
                { chord: "C5", notes: "CHORD:C5/8@all[Tie]!C5, CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, CHORD:C5/8@all[Down]!C5, R/q" },
                { chord: "D5", notes: "R/8, CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, CHORD:D5/8@all[Down]!D5, R/q." }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "l15-pwr-riffs",
              session: 15,
              title: "Song: Power Riffs",
              page: "p. 84",
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 105, goal: 130 },
              chord: "E5",
              chordsUsed: ["E5", "D5", "C5", "G5", "F5"],
              directions: "Medium Heavy Rock (CD #4 Track 10): Punchy power-chord riff (E5-D5-E5, E5-D5-C5-D5) with G5 - F5 - C5 chorus. Solo in E minor pentatonic.",
              measures: [
                { chord: "E5", notes: "CHORD:E5/q@all[Down]!E5, CHORD:D5/q@all[Down]!D5, CHORD:E5/q@all[Down]!E5, R/8, CHORD:E5/8@all[Down]!E5" },
                { chord: "D5", notes: "CHORD:D5/q@all[Down]!D5, CHORD:C5/q@all[Down]!C5, CHORD:C5/q@all[Down]!C5, R/q" },
                { chord: "D5", notes: "CHORD:D5/q@all[Down]!D5, CHORD:D5/q@all[Down]!D5, CHORD:D5/q@all[Down]!D5, CHORD:D5/q@all[Down]!D5" },
                { chord: "E5", notes: "CHORD:E5/q@all[Down]!E5, CHORD:D5/q@all[Down]!D5, CHORD:E5/q@all[Down]!E5, R/8, CHORD:E5/8@all[Down]!E5" },
                { chord: "D5", notes: "CHORD:D5/q@all[Down]!D5, CHORD:C5/h@all[Down]~!C5, CHORD:C5/q@all[Tie]!C5" },
                { chord: "D5", notes: "CHORD:D5/h@all[Down]!D5, CHORD:D5/h@all[Down]!D5" },
                { chord: "G5", notes: "CHORD:G5/q@all[Down]!G5, CHORD:G5/q@all[Down]!G5, CHORD:G5/q@all[Down]!G5, R/q" },
                { chord: "F5", notes: "CHORD:F5/q@all[Down]!F5, CHORD:F5/q@all[Down]!F5, CHORD:F5/q@all[Down]!F5, R/q" },
                { chord: "C5", notes: "CHORD:C5/q@all[Down]!C5, CHORD:C5/q@all[Down]!C5, CHORD:C5/q@all[Down]!C5, R/8, CHORD:C5/8@all[Down]!C5" },
                { chord: "C5", notes: "CHORD:C5/q@all[Down]!C5, CHORD:C5/q@all[Down]!C5, CHORD:C5/q@all[Down]!C5, R/q" }
              ]
            })
          ]
        }
      ]
    }
  ];
}
