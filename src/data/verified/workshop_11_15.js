// PDF-Verified Curriculum Data: Bonus Workshop Book Sessions 11-15 (Book pp. 100-127)
// Transcribed 1:1 directly from official Bonus Resources PDF pages.
// Note: Theory worksheet-only pages (pp. 102-103, 115-116, 127) contain written drills.

export function getWorkshopSessions11to15(buildExerciseFromCurriculum) {
  return [
    // =========================================================================
    // WORKSHOP 11: CONNECTED PENTATONIC SCALES (Book pp. 100-107)
    // =========================================================================
    {
      sessionNumber: 11,
      sessionTitle: "Workshop 11: Connected Pentatonics",
      sessionSubtitle: "Connected 5-form neck workouts in C/Am (pp. 104-105) & Fm/Ab (pp. 106-107)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Connected Pentatonic Neck Connectors (Bonus pp. 104-107)",
          pdfPage: 104,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w11-conn-cam",
              session: 11,
              title: "Connected Pentatonic Scales in C & Am (pp. 104-105)",
              page: "Bonus p. 104",
              pdfPage: 104,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Am",
              chordsUsed: ["Am", "C"],
              directions: "Bonus Book pp. 104-105: Connect all 5 forms up the neck: 1st Ascending -> 2nd Descending -> 3rd Ascending -> 4th Descending -> 5th Ascending.",
              measures: [
                { chord: "Am", notes: "A2/8@6:5, C3/8@6:8, D3/8@5:5, E3/8@5:7, G3/8@4:5, A3/8@4:7, C4/8@3:5, D4/8@3:7" },
                { chord: "Am", notes: "E4/8@2:5, G4/8@2:8, A4/8@1:5, C5/8@1:8, C5/h@1:8" },
                { chord: "C", notes: "D5/8@1:10, C5/8@1:8, A4/8@2:10, G4/8@2:8, E4/8@3:9, D4/8@3:7, C4/8@4:10, A3/8@4:7" },
                { chord: "C", notes: "G3/8@5:10, E3/8@5:7, D3/8@6:10, C3/8@6:8, C3/h@6:8" },
                { chord: "Am", notes: "D3/8@6:10, E3/8@6:12, G3/8@5:10, A3/8@5:12, C4/8@4:10, D4/8@4:12, E4/8@3:9, G4/8@3:12" },
                { chord: "Am", notes: "A4/8@2:10, C5/8@2:13, D5/8@1:10, E5/8@1:12, E5/h@1:12" },
                { chord: "C", notes: "G5/8@1:15, E5/8@1:12, D5/8@2:15, C5/8@2:13, A4/8@3:14, G4/8@3:12, E4/8@4:14, D4/8@4:12" },
                { chord: "C", notes: "C4/8@5:15, A3/8@5:12, G3/8@6:15, E3/8@6:12, E3/h@6:12" },
                { chord: "Am", notes: "G2/8@6:3, A2/8@6:5, C3/8@5:3, D3/8@5:5, E3/8@4:2, G3/8@4:5, A3/8@3:2, C4/8@3:5" },
                { chord: "Am", notes: "D4/8@2:3, E4/8@2:5, G4/8@1:3, A4/8@1:5, A4/h@1:5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w11-conn-fmab",
              keySignature: "Fm",
              session: 11,
              title: "Connected Pentatonic Scales in Fm & Ab (pp. 106-107)",
              page: "Bonus p. 106",
              pdfPage: 106,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Fm",
              chordsUsed: ["Fm", "Ab"],
              directions: "Bonus Book pp. 106-107: Key of F minor / Ab major (4 flats). Connect Forms 1 through 5 vertically up the neck.",
              measures: [
                { chord: "Fm", notes: "F2/8@6:1, Ab2/8@6:4, Bb2/8@5:1, C3/8@5:3, Eb3/8@4:1, F3/8@4:3, Ab3/8@3:1, Bb3/8@3:3" },
                { chord: "Fm", notes: "C4/8@2:1, Eb4/8@2:4, F4/8@1:1, Ab4/8@1:4, Ab4/h@1:4" },
                { chord: "Ab", notes: "Bb4/8@1:6, Ab4/8@1:4, F4/8@2:6, Eb4/8@2:4, C4/8@3:5, Bb3/8@3:3, Ab3/8@4:6, F3/8@4:3" },
                { chord: "Ab", notes: "Eb3/8@5:6, C3/8@5:3, Bb2/8@6:6, Ab2/8@6:4, Ab2/h@6:4" },
                { chord: "Fm", notes: "Bb2/8@6:6, C3/8@6:8, Eb3/8@5:6, F3/8@5:8, Ab3/8@4:6, Bb3/8@4:8, C4/8@3:5, Eb4/8@3:8" },
                { chord: "Fm", notes: "F4/8@2:6, Ab4/8@2:9, Bb4/8@1:6, C5/8@1:8, C5/h@1:8" },
                { chord: "Ab", notes: "Eb5/8@1:11, C5/8@1:8, Bb4/8@2:11, Ab4/8@2:9, F4/8@3:10, Eb4/8@3:8, C4/8@4:10, Bb3/8@4:8" },
                { chord: "Ab", notes: "Ab3/8@5:11, F3/8@5:8, Eb3/8@6:11, C3/8@6:8, C3/h@6:8" },
                { chord: "Fm", notes: "Eb3/8@6:11, F3/8@6:13, Ab3/8@5:11, Bb3/8@5:13, C4/8@4:10, Eb4/8@4:13, F4/8@3:10, Ab4/8@3:13" },
                { chord: "Fm", notes: "Bb4/8@2:11, C5/8@2:13, Eb5/8@1:11, F5/8@1:13, F5/h@1:13" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // WORKSHOP 12: TWO CHORD BONUS EXERCISES (Book pp. 108-110)
    // =========================================================================
    {
      sessionNumber: 12,
      sessionTitle: "Workshop 12: Advanced Two Chords",
      sessionSubtitle: "Two Chord strumming and fingerstyle workouts (Book p. 110 #1-#6)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Two Chord Exercises (Bonus p. 110)",
          pdfPage: 110,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w12-p110-1",
              keySignature: "D",
              session: 12,
              title: "Two Chord Exercise #1: D - D2 - Dsus - D2 - D (p. 110)",
              page: "Bonus p. 110",
              pdfPage: 110,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "D",
              chordsUsed: ["D", "D2", "Dsus"],
              directions: "Bonus Book p. 110 #1: Quarter, Down-Up [tie] Up, Down across D - D2 - Dsus - D2 resolving to D.",
              measures: [
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/8@all[Down]!D, CHORD:D/8~@all[Up]!D, ~CHORD:D/8@all[Tie]!D, CHORD:D/8@all[Up]!D, CHORD:D/q@all[Down]!D" },
                { chord: "D2", notes: "CHORD:D2/q@all[Down]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/8~@all[Up]!D2, ~CHORD:D2/8@all[Tie]!D2, CHORD:D2/8@all[Up]!D2, CHORD:D2/q@all[Down]!D2" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@all[Down]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:Dsus/8~@all[Up]!Dsus, ~CHORD:Dsus/8@all[Tie]!Dsus, CHORD:Dsus/8@all[Up]!Dsus, CHORD:Dsus/q@all[Down]!Dsus" },
                { chord: "D2", notes: "CHORD:D2/q@all[Down]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/8~@all[Up]!D2, ~CHORD:D2/8@all[Tie]!D2, CHORD:D2/8@all[Up]!D2, CHORD:D2/q@all[Down]!D2" },
                { chord: "D", notes: "CHORD:D/w@all[Down]!D" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w12-p110-2",
              session: 12,
              title: "Two Chord Exercise #2: G2 - Em7 - C2 - D2 - G2 (p. 110)",
              page: "Bonus p. 110",
              pdfPage: 110,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "G2",
              chordsUsed: ["G2", "Em7", "C2", "D2"],
              directions: "Bonus Book p. 110 #2: Punchy Down-Up, Down-Up, rest, rest rhythm across G2 - Em7 - C2 - D2 - G2.",
              measures: [
                { chord: "G2", notes: "CHORD:G2/8@all[Down]!G2, CHORD:G2/8@all[Up]!G2, CHORD:G2/8@all[Down]!G2, CHORD:G2/8@all[Up]!G2, R/q, R/q" },
                { chord: "Em7", notes: "CHORD:Em7/8@all[Down]!Em7, CHORD:Em7/8@all[Up]!Em7, CHORD:Em7/8@all[Down]!Em7, CHORD:Em7/8@all[Up]!Em7, R/q, R/q" },
                { chord: "C2", notes: "CHORD:C2/8@all[Down]!C2, CHORD:C2/8@all[Up]!C2, CHORD:C2/8@all[Down]!C2, CHORD:C2/8@all[Up]!C2, R/q, R/q" },
                { chord: "D2", notes: "CHORD:D2/8@all[Down]!D2, CHORD:D2/8@all[Up]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/8@all[Up]!D2, R/q, R/q" },
                { chord: "G2", notes: "CHORD:G2/w@all[Down]!G2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w12-p110-3",
              session: 12,
              title: "Two Chord Exercise #3: A2 - D2 - Esus - E - A2 (p. 110)",
              page: "Bonus p. 110",
              pdfPage: 110,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "A2",
              chordsUsed: ["A2", "D2", "Esus", "E"],
              directions: "Bonus Book p. 110 #3: Keep the syncopated tie momentum through the split Esus / E bar into A2.",
              measures: [
                { chord: "A2", notes: "CHORD:A2/q@all[Down]!A2, CHORD:A2/8@all[Down]!A2, CHORD:A2/8~@all[Up]!A2, ~CHORD:A2/8@all[Tie]!A2, CHORD:A2/8@all[Up]!A2, CHORD:A2/q@all[Down]!A2" },
                { chord: "D2", notes: "CHORD:D2/q@all[Down]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/8~@all[Up]!D2, ~CHORD:D2/8@all[Tie]!D2, CHORD:D2/8@all[Up]!D2, CHORD:D2/q@all[Down]!D2" },
                { chord: "Esus", notes: "CHORD:Esus/q@all[Down]!Esus, CHORD:Esus/8@all[Down]!Esus, CHORD:Esus/8~@all[Up]!Esus, ~CHORD:E/8@all[Tie]!E, CHORD:E/8@all[Up]!E, CHORD:E/q@all[Down]!E" },
                { chord: "A2", notes: "CHORD:A2/q@all[Down]!A2, CHORD:A2/8@all[Down]!A2, CHORD:A2/8~@all[Up]!A2, ~CHORD:A2/8@all[Tie]!A2, CHORD:A2/8@all[Up]!A2, CHORD:A2/q@all[Down]!A2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w12-p110-4",
              keySignature: "F",
              session: 12,
              title: "Two Chord Exercise #4 (Fingerstyle): F2 - Bb2 - C2 - F2 (p. 110)",
              page: "Bonus p. 110",
              pdfPage: 110,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 105 },
              chord: "F2",
              chordsUsed: ["F2", "Bb2", "C2"],
              directions: "Bonus Book p. 110 #4: Play fingerstyle across moveable F2 (3fr), Bb2 (1fr), and C2 (3fr).",
              measures: [
                { chord: "F2", notes: "F3/8@4:3, F4/8@2:6, C4/8@3:5, G4/8@1:3, F3/8@4:3, F4/8@2:6, C4/8@3:5, G4/8@1:3" },
                { chord: "F2", notes: "F3/8@4:3, F4/8@2:6, C4/8@3:5, G4/8@1:3, F3/8@4:3, F4/8@2:6, C4/q@3:5" },
                { chord: "Bb2", notes: "Bb2/8@5:1, C4/8@2:1, Bb3/8@3:3, F4/8@1:1, Bb2/8@5:1, C4/8@2:1, Bb3/q@3:3" },
                { chord: "C2", notes: "C3/8@5:3, D4/8@2:3, C4/8@3:5, G4/8@1:3, C3/8@5:3, D4/8@2:3, C4/q@3:5" },
                { chord: "F2", notes: "CHORD:F2/w@all!F2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w12-p110-5",
              session: 12,
              title: "Two Chord Exercise #5 (Fingerstyle): E2 - A2 - B2 - E2 (p. 110)",
              page: "Bonus p. 110",
              pdfPage: 110,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 105 },
              chord: "E2",
              chordsUsed: ["E2", "A2", "B2"],
              directions: "Bonus Book p. 110 #5: Apply your fingerstyle arpeggio pattern across E2 (2 bars), A2, B2, resolving to E2.",
              measures: [
                { chord: "E2", notes: "CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2" },
                { chord: "E2", notes: "CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2, CHORD:E2/q@all[Down]!E2" },
                { chord: "A2", notes: "CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2, CHORD:A2/q@all[Down]!A2" },
                { chord: "B2", notes: "CHORD:B2/q@all[Down]!B2, CHORD:B2/q@all[Down]!B2, CHORD:B2/q@all[Down]!B2, CHORD:B2/q@all[Down]!B2" },
                { chord: "E2", notes: "CHORD:E2/w@all[Down]!E2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w12-p110-6",
              session: 12,
              title: "Two Chord Exercise #6 (Fingerstyle): G2 - C2 - F2 - G2 (p. 110)",
              page: "Bonus p. 110",
              pdfPage: 110,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 105 },
              chord: "G2",
              chordsUsed: ["G2", "C2", "F2"],
              directions: "Bonus Book p. 110 #6: Sweeping 4-note arpeggios ending on tied half notes across G2 (2fr) - C2 (3fr) - F2 - G2.",
              measures: [
                { chord: "G2", notes: "G2/8@6:3, D3/8@4:0, G3/8@3:0, A3/8~@3:2, ~A3/h@3:2" },
                { chord: "C2", notes: "C3/8@5:3, G3/8@3:0, C4/8@2:1, D4/8~@2:3, ~D4/h@2:3" },
                { chord: "F2", notes: "F2/8@6:1, C3/8@5:3, F3/8@4:3, G3/8~@3:0, ~G3/h@3:0" },
                { chord: "G2", notes: "G2/8@6:3, D3/8@4:0, G3/8@3:0, A3/8~@3:2, ~A3/h@3:2" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // WORKSHOP 13: PENTATONIC BLUES FORMS IN A (Book pp. 111-116)
    // =========================================================================
    {
      sessionNumber: 13,
      sessionTitle: "Workshop 13: Pentatonic Blues Forms",
      sessionSubtitle: "All 5 A minor pentatonic forms with the b5 blue note (Book p. 113)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Pentatonic Blues Forms 1-5 in A (Bonus p. 113)",
          pdfPage: 113,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w13-blues-form1",
              session: 13,
              title: "A Minor Blues Form 1 (5th Fret, p. 113)",
              page: "Bonus p. 113",
              pdfPage: 113,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Am",
              directions: "Bonus Book p. 113 (1st Form): A Minor Pentatonic + b5 (Eb) ascending at the 5th fret.",
              measures: [
                { chord: "Am", notes: "A2/8@6:5, C3/8@6:8, D3/8@5:5, Eb3/8@5:6, E3/8@5:7, G3/8@4:5, A3/8@4:7, C4/8@3:5" },
                { chord: "Am", notes: "D4/8@3:7, Eb4/8@3:8, E4/8@2:5, G4/8@2:8, A4/8@1:5, C5/q.@1:8" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w13-blues-form2",
              session: 13,
              title: "A Minor Blues Form 2 (7th Fret, p. 113)",
              page: "Bonus p. 113",
              pdfPage: 113,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Am",
              directions: "Bonus Book p. 113 (2nd Form): A Minor Pentatonic + b5 (Eb) ascending at the 7th fret.",
              measures: [
                { chord: "Am", notes: "C3/8@6:8, D3/8@6:10, Eb3/8@6:11, E3/8@5:7, G3/8@5:10, A3/8@4:7, C4/8@4:10, D4/8@3:7" },
                { chord: "Am", notes: "Eb4/8@3:8, E4/8@3:9, G4/8@2:8, A4/8@2:10, C5/8@1:8, D5/8@1:10, Eb5/q@1:11" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w13-blues-form3",
              session: 13,
              title: "A Minor Blues Form 3 (9th Fret, p. 113)",
              page: "Bonus p. 113",
              pdfPage: 113,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Am",
              directions: "Bonus Book p. 113 (3rd Form): A Minor Pentatonic + b5 (Eb) ascending at the 9th fret.",
              measures: [
                { chord: "Am", notes: "D3/8@6:10, Eb3/8@6:11, E3/8@6:12, G3/8@5:10, A3/8@5:12, C4/8@4:10, D4/8@4:12, Eb4/8@4:13" },
                { chord: "Am", notes: "E4/8@3:9, G4/8@3:12, A4/8@2:10, C5/8@2:13, D5/8@1:10, Eb5/8@1:11, E5/q@1:12" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w13-blues-form4",
              session: 13,
              title: "A Minor Blues Form 4 (12th Fret, p. 113)",
              page: "Bonus p. 113",
              pdfPage: 113,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Am",
              directions: "Bonus Book p. 113 (4th Form): A Minor Pentatonic + b5 (Eb) ascending at the 12th fret.",
              measures: [
                { chord: "Am", notes: "E3/8@6:12, G3/8@6:15, A3/8@5:12, C4/8@5:15, D4/8@4:12, Eb4/8@4:13, E4/8@4:14, G4/8@3:12" },
                { chord: "Am", notes: "A4/8@3:14, C5/8@2:13, D5/8@2:15, Eb5/8@2:16, E5/8@1:12, G5/q.@1:15" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w13-blues-form5",
              session: 13,
              title: "A Minor Blues Form 5 (2nd Fret, p. 113)",
              page: "Bonus p. 113",
              pdfPage: 113,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Am",
              directions: "Bonus Book p. 113 (5th Form): A Minor Pentatonic + b5 (Eb) ascending at the 2nd fret.",
              measures: [
                { chord: "Am", notes: "G2/8@6:3, A2/8@6:5, C3/8@5:3, D3/8@5:5, Eb3/8@5:6, E3/8@4:2, G3/8@4:5, A3/8@3:2" },
                { chord: "Am", notes: "C4/8@3:5, D4/8@2:3, Eb4/8@2:4, E4/8@2:5, G4/8@1:3, A4/q.@1:5" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // WORKSHOP 14: SLIDING & SEVENTH CHORD ARPEGGIOS (Book pp. 117-123)
    // =========================================================================
    {
      sessionNumber: 14,
      sessionTitle: "Workshop 14: Sliding & 7th Arpeggios",
      sessionSubtitle: "Sliding Exercises #1-#4 (p. 119) & C Major Diatonic 7th Arpeggios (pp. 120-123)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Sliding Exercises #1-#4 (Bonus p. 119)",
          pdfPage: 119,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w14-slide-1",
              session: 14,
              title: "Sliding Exercise #1: Between Two Notes of the Same Pitch (p. 119)",
              page: "Bonus p. 119",
              pdfPage: 119,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Am",
              directions: "Bonus Book p. 119 #1: Slide into unison pitch targets (A4: 1:5->2:10, then E4: 2:5->3:9).",
              measures: [
                { notes: "A4/16@1:5, A4/8.@2:10, R/8, A4/16@1:5, A4/8.@2:10, R/8, A4/16@1:5, A4/8.~@2:10" },
                { notes: "~A4/w@2:10" },
                { notes: "E4/8@2:5, E4/8@3:9, R/8, E4/8@2:5, E4/8@3:9, R/8, E4/8@2:5, E4/8~@3:9" },
                { notes: "~E4/w@3:9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w14-slide-2",
              session: 14,
              title: "Sliding Exercise #2: Sliding Minor 7th Arpeggio in Fm7 (p. 119)",
              page: "Bonus p. 119",
              pdfPage: 119,
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 76, goal: 100 },
              chord: "Fm7",
              directions: "Bonus Book p. 119 #2: Two-octave sweeping Fm7 arpeggio using smooth fretboard position slides.",
              measures: [
                { chord: "Fm7", notes: "F2/8@6:1, Ab2/8@6:4, C3/8@5:3, Eb3/8@5:6, F3/8@5:8, Ab3/8@4:6, C4/8@3:5, Eb4/8@3:8" },
                { chord: "Fm7", notes: "F4/8@3:10, Ab4/8@2:9, C5/8@1:8, Eb5/8@1:11, F5/8@1:13~, ~F5/q.@1:13" },
                { chord: "Fm7", notes: "F5/8@1:13, Eb5/8@1:11, C5/8@1:8, Ab4/8@2:9, F4/8@3:10, Eb4/8@3:8, C4/8@3:5, Ab3/8@4:6" },
                { chord: "Fm7", notes: "F3/8@5:8, Eb3/8@5:6, C3/8@5:3, Ab2/8@6:4, F2/h@6:1" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w14-slide-3",
              session: 14,
              title: "Sliding Exercise #3: Sliding with Two Notes (p. 119)",
              page: "Bonus p. 119",
              pdfPage: 119,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "C",
              directions: "Bonus Book p. 119 #3: Parallel two-note double-stop slides up to fret 8/9 and descending back to fret 5.",
              measures: [
                { notes: "E4/8@2:5, F4/8@2:6, E4/8@2:5, G4/8~@2:8, ~G4/h@2:8" },
                { notes: "G4/8@2:8, F4/8~@2:6, ~F4/q@2:6, E4/8~@2:5, ~E4/q.@2:5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w14-slide-4",
              session: 14,
              title: "Sliding Exercise #4: Sliding 50's Riff (p. 119)",
              page: "Bonus p. 119",
              pdfPage: 119,
              timeSignature: [4, 4],
              bpm: { slow: 68, med: 92, goal: 118 },
              chord: "Am",
              directions: "Bonus Book p. 119 #4: Classic Chuck Berry style 50's rock double-stop riff and chromatic bass turnaround.",
              measures: [
                { notes: "E4/8@2:5, E4/8@2:5, E4/8@2:5, E4/8@2:5, E4/8@2:5, D4/8@3:7, E4/8@2:5, A3/8@4:7" },
                { notes: "E4/8@2:5, E4/8@2:5, E4/8@2:5, E4/8@2:5, E4/8@2:5, D4/8@3:7, E4/8@2:5, A3/8@4:7" },
                { notes: "E4/8@2:5, D4/8@3:7, E4/8@2:5, A3/8@4:7, E4/8@2:5, D4/8@3:7, E4/8@2:5, A3/8@4:7" },
                { notes: "R/8, A2/8@6:5, Bb2/8@6:6, B2/8~@6:7, ~B2/h@6:7" }
              ]
            })
          ]
        },
        {
          topicTitle: "7th Chord Arpeggios in C (Bonus pp. 120-123)",
          pdfPage: 120,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w14-arp-cmaj7-dm7",
              session: 14,
              title: "Arpeggios: Cmaj7 & Dm7 (7th Fret, p. 120)",
              page: "Bonus p. 120",
              pdfPage: 120,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Cmaj7",
              chordsUsed: ["Cmaj7", "Dm7"],
              directions: "Bonus Book p. 120: Ascending hammer-ons and descending pull-offs for Cmaj7 and Dm7 arpeggios at the 7th position.",
              measures: [
                { chord: "Cmaj7", notes: "B2/8@6:7, C3/8@6:8, E3/8@5:7, G3/8@5:10, B3/8@4:9, C4/8@4:10, E4/8@3:9, G4/8@2:8" },
                { chord: "Cmaj7", notes: "B4/8@1:7, C5/8@1:8, C5/8@1:8, B4/8@1:7, G4/8@2:8, E4/8@3:9, C4/8@4:10, B3/8@4:9" },
                { chord: "Dm7", notes: "C3/8@6:8, D3/8@6:10, F3/8@5:8, A3/8@4:7, C4/8@4:10, D4/8@3:7, F4/8@3:10, A4/8@2:10" },
                { chord: "Dm7", notes: "C5/8@1:8, D5/8@1:10, D5/8@1:10, C5/8@1:8, A4/8@2:10, F4/8@3:10, D4/8@3:7, C4/8@4:10" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w14-arp-em7-fmaj7",
              session: 14,
              title: "Arpeggios: Em7 & Fmaj7 (7th Fret, p. 121)",
              page: "Bonus p. 121",
              pdfPage: 121,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Em7",
              chordsUsed: ["Em7", "Fmaj7"],
              directions: "Bonus Book p. 121: Em7 and Fmaj7 sweeping arpeggio workouts.",
              measures: [
                { chord: "Em7", notes: "B2/8@6:7, D3/8@6:10, E3/8@5:7, G3/8@5:10, B3/8@4:9, D4/8@3:7, E4/8@3:9, G4/8@2:8" },
                { chord: "Em7", notes: "B4/8@1:7, D5/8@1:10, D5/8@1:10, B4/8@1:7, G4/8@2:8, E4/8@3:9, D4/8@3:7, B3/8@4:9" },
                { chord: "Fmaj7", notes: "C3/8@6:8, E3/8@5:7, F3/8@5:8, A3/8@4:7, C4/8@4:10, E4/8@3:9, F4/8@3:10, A4/8@2:10" },
                { chord: "Fmaj7", notes: "C5/8@1:8, E5/8@1:12, E5/8@1:12, C5/8@1:8, A4/8@2:10, F4/8@3:10, E4/8@3:9, C4/8@4:10" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w14-arp-g7-am7-bm7b5",
              session: 14,
              title: "Arpeggios: G7, Am7 & B half-dim7 (7th Fret, pp. 122-123)",
              page: "Bonus p. 122",
              pdfPage: 122,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "G7",
              chordsUsed: ["G7", "Am7", "Bm7b5"],
              directions: "Bonus Book pp. 122-123: Complete the diatonic 7th chords of C major (G7, Am7, B half-dim7).",
              measures: [
                { chord: "G7", notes: "B2/8@6:7, D3/8@6:10, F3/8@5:8, G3/8@5:10, B3/8@4:9, D4/8@3:7, F4/8@3:10, G4/8@2:8" },
                { chord: "G7", notes: "B4/8@1:7, D5/8@1:10, D5/8@1:10, B4/8@1:7, G4/8@2:8, F4/8@3:10, D4/8@3:7, B3/8@4:9" },
                { chord: "Am7", notes: "C3/8@6:8, E3/8@5:7, G3/8@5:10, A3/8@4:7, C4/8@4:10, E4/8@3:9, G4/8@2:8, A4/8@2:10" },
                { chord: "Am7", notes: "C5/8@1:8, E5/8@1:12, E5/8@1:12, C5/8@1:8, A4/8@2:10, G4/8@2:8, E4/8@3:9, C4/8@4:10" },
                { chord: "Bm7b5", notes: "B2/8@6:7, D3/8@6:10, F3/8@5:8, A3/8@4:7, B3/8@4:9, D4/8@3:7, F4/8@3:10, A4/8@2:10" },
                { chord: "Bm7b5", notes: "B4/8@1:7, D5/8@1:10, D5/8@1:10, B4/8@1:7, A4/8@2:10, F4/8@3:10, D4/8@3:7, B3/8@4:9" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // WORKSHOP 15: POWER CHORD WORKOUTS (Book pp. 124-127)
    // =========================================================================
    {
      sessionNumber: 15,
      sessionTitle: "Workshop 15: Power Chord Workouts",
      sessionSubtitle: "Power Chord Exercises #1-#4 (Book p. 126)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Power Chord Exercises #1-#4 (Bonus p. 126)",
          pdfPage: 126,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w15-p126-1",
              keySignature: "G",
              session: 15,
              title: "Power Chord Exercise #1: D5 - C5 - G5 with Bass Turnaround (p. 126)",
              page: "Bonus p. 126",
              pdfPage: 126,
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 108, goal: 136 },
              chord: "D5",
              chordsUsed: ["D5", "C5", "G5"],
              directions: "Bonus Book p. 126 #1: Driving steady eighth-note power chords into the upbeat bass turnaround (G - B - C#).",
              measures: [
                { chord: "D5", notes: "CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5" },
                { chord: "C5", notes: "CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5" },
                { chord: "G5", notes: "CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5" },
                { notes: "R/8, G2/8@6:3, R/8, B2/8@5:2, R/8, C#3/8@5:4, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w15-p126-2",
              session: 15,
              title: "Power Chord Exercise #2: Classic Blues Boogie C5 - G5 (p. 126)",
              page: "Bonus p. 126",
              pdfPage: 126,
              timeSignature: [4, 4],
              bpm: { slow: 76, med: 102, goal: 128 },
              chord: "C5",
              chordsUsed: ["C5", "G5"],
              directions: "Bonus Book p. 126 #2: Classic rock boogie over C5 (5th string root) and G5 (6th string root).",
              measures: [
                { chord: "C5", notes: "C4/8@3:5, C4/8@3:5, Bb3/8@3:3, C4/8~@3:5, ~C4/h@3:5" },
                { chord: "C5", notes: "C4/8@3:5, C4/8@3:5, Bb3/8@3:3, C4/8~@3:5, ~C4/h@3:5" },
                { chord: "G5", notes: "G3/8@4:5, G3/8@4:5, F3/8@4:3, G3/8~@4:5, ~G3/h@4:5" },
                { chord: "G5", notes: "G3/8@4:5, G3/8@4:5, F3/8@4:3, G3/8~@4:5, ~G3/h@4:5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w15-p126-3",
              keySignature: "Eb",
              session: 15,
              title: "Power Chord Exercise #3: Eb5 - Bb5 - Ab5 - Bb5 (p. 126)",
              page: "Bonus p. 126",
              pdfPage: 126,
              timeSignature: [4, 4],
              bpm: { slow: 76, med: 102, goal: 128 },
              chord: "Eb5",
              chordsUsed: ["Eb5", "Bb5", "Ab5"],
              directions: "Bonus Book p. 126 #3: Eighth-note rock power chord riff in Eb (repeat bars 1-2, finish on whole-diamond Eb5).",
              measures: [
                { chord: "Eb5", notes: "CHORD:Eb5/8@all!Eb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Ab5/8@all!Ab5, CHORD:Ab5/8@all!Ab5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5" },
                { chord: "Eb5", notes: "CHORD:Eb5/8@all!Eb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Ab5/8@all!Ab5, CHORD:Ab5/8@all!Ab5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5" },
                { chord: "Eb5", notes: "CHORD:Eb5/w@all!Eb5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w15-p126-4",
              keySignature: "F",
              session: 15,
              title: "Power Chord Exercise #4: F5 - Dm7 - Eb5 - Bb5 - F5 (p. 126)",
              page: "Bonus p. 126",
              pdfPage: 126,
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 108, goal: 136 },
              chord: "F5",
              chordsUsed: ["F5", "Dm7", "Eb5", "Bb5"],
              directions: "Bonus Book p. 126 #4: Driving 6-eighth bursts with anticipate-on-&-of-4 chord pushes across barlines.",
              measures: [
                { chord: "F5", notes: "CHORD:F5/8@all!F5, CHORD:F5/8@all!F5, CHORD:F5/8@all!F5, CHORD:F5/8@all!F5, CHORD:F5/8@all!F5, CHORD:F5/8@all!F5, R/8, CHORD:Dm7/8~@all!Dm7" },
                { chord: "Dm7", notes: "~CHORD:Dm7/8@all!Dm7, CHORD:Dm7/8@all!Dm7, CHORD:Dm7/8@all!Dm7, CHORD:Dm7/8@all!Dm7, CHORD:Dm7/8@all!Dm7, CHORD:Dm7/8@all!Dm7, R/8, CHORD:Eb5/8~@all!Eb5" },
                { chord: "Eb5", notes: "~CHORD:Eb5/8@all!Eb5, CHORD:Eb5/8@all!Eb5, CHORD:Eb5/8@all!Eb5, CHORD:Eb5/8@all!Eb5, CHORD:Eb5/8@all!Eb5, CHORD:Eb5/8@all!Eb5, R/8, CHORD:Bb5/8~@all!Bb5" },
                { chord: "Bb5", notes: "~CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, R/8, CHORD:F5/8~@all!F5" },
                { chord: "F5", notes: "~CHORD:F5/w@all!F5" }
              ]
            })
          ]
        }
      ]
    }
  ];
}
