// PDF-Verified Curriculum Data: Bonus Workshop Book Sessions 11-15 (Book pp. 100-127)
// Transcribed directly from official Bonus Resources PDF pages.
// Note: Fill-in-the-blank worksheet-only pages (pp. 102-103, 115-116, 127) contain written theory drills.

export function getWorkshopSessions11to15(buildExerciseFromCurriculum) {
  return [
    // =========================================================================
    // WORKSHOP 11: CONNECTED PENTATONIC SCALES (Book pp. 100-107)
    // =========================================================================
    {
      sessionNumber: 11,
      sessionTitle: "Workshop 11: Connected Pentatonics",
      sessionSubtitle: "Connected 5-form neck workouts in C/Am & Fm/Ab (Book pp. 104-107)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Connected Pentatonic Neck Connectors (Bonus pp. 104-107)",
          pdfPage: 104,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w11-conn-cam",
              session: 11,
              title: "Connected Pentatonic Scales in C & Am",
              page: "Bonus p. 104",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Am",
              chordsUsed: ["Am", "C"],
              directions: "Bonus Book pp. 104-105: Flow seamlessly across the fretboard: 1st Form ascending -> 2nd descending -> 3rd ascending -> 4th descending -> 5th ascending.",
              measures: [
                // 1st Form Ascending
                { chord: "Am", notes: "A2/8@6:5, C3/8@6:8, D3/8@5:5, E3/8@5:7, G3/8@4:5, A3/8@4:7, C4/8@3:5, D4/8@3:7" },
                { chord: "Am", notes: "E4/8@2:5, G4/8@2:8, A4/8@1:5, C5/8@1:8, C5/h@1:8" },
                // 2nd Form Descending
                { chord: "C", notes: "D5/8@1:10, C5/8@1:8, A4/8@2:10, G4/8@2:8, E4/8@3:9, D4/8@3:7, C4/8@4:10, A3/8@4:7" },
                { chord: "C", notes: "G3/8@5:10, E3/8@5:7, D3/8@6:10, C3/8@6:8, C3/h@6:8" },
                // 3rd Form Ascending
                { chord: "Am", notes: "D3/8@6:10, E3/8@6:12, G3/8@5:10, A3/8@5:12, C4/8@4:10, D4/8@4:12, E4/8@3:9, G4/8@3:12" },
                { chord: "Am", notes: "A4/8@2:10, C5/8@2:13, D5/8@1:10, E5/8@1:12, E5/h@1:12" },
                // 4th Form Descending
                { chord: "C", notes: "G5/8@1:15, E5/8@1:12, D5/8@2:15, C5/8@2:13, A4/8@3:14, G4/8@3:12, E4/8@4:14, D4/8@4:12" },
                { chord: "C", notes: "C4/8@5:15, A3/8@5:12, G3/8@6:15, E3/8@6:12, E3/h@6:12" },
                // 5th Form Ascending
                { chord: "Am", notes: "G2/8@6:3, A2/8@6:5, C3/8@5:3, D3/8@5:5, E3/8@4:2, G3/8@4:5, A3/8@3:2, C4/8@3:5" },
                { chord: "Am", notes: "D4/8@2:3, E4/8@2:5, G4/8@1:3, A4/8@1:5, A4/h@1:5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w11-conn-fmab",
              session: 11,
              title: "Connected Pentatonic Scales in Fm & Ab",
              page: "Bonus p. 106",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Fm",
              chordsUsed: ["Fm", "Ab"],
              directions: "Bonus Book pp. 106-107: Key of F minor / Ab major (4 flats). Connect Forms 1 through 5 vertically up the neck.",
              measures: [
                // 1st Form Ascending
                { chord: "Fm", notes: "F2/8@6:1, Ab2/8@6:4, Bb2/8@5:1, C3/8@5:3, Eb3/8@4:1, F3/8@4:3, Ab3/8@3:1, Bb3/8@3:3" },
                { chord: "Fm", notes: "C4/8@2:1, Eb4/8@2:4, F4/8@1:1, Ab4/8@1:4, Ab4/h@1:4" },
                // 2nd Form Descending
                { chord: "Ab", notes: "Bb4/8@1:6, Ab4/8@1:4, F4/8@2:6, Eb4/8@2:4, C4/8@3:5, Bb3/8@3:3, Ab3/8@4:6, F3/8@4:3" },
                { chord: "Ab", notes: "Eb3/8@5:6, C3/8@5:3, Bb2/8@6:6, Ab2/8@6:4, Ab2/h@6:4" },
                // 3rd Form Ascending
                { chord: "Fm", notes: "Bb2/8@6:6, C3/8@6:8, Eb3/8@5:6, F3/8@5:8, Ab3/8@4:6, Bb3/8@4:8, C4/8@3:5, Eb4/8@3:8" },
                { chord: "Fm", notes: "F4/8@2:6, Ab4/8@2:9, Bb4/8@1:6, C5/8@1:8, C5/h@1:8" },
                // 4th Form Descending
                { chord: "Ab", notes: "Eb5/8@1:11, C5/8@1:8, Bb4/8@2:11, Ab4/8@2:9, F4/8@3:10, Eb4/8@3:8, C4/8@4:10, Bb3/8@4:8" },
                { chord: "Ab", notes: "Ab3/8@5:11, F3/8@5:8, Eb3/8@6:11, C3/8@6:8, C3/h@6:8" },
                // 5th Form Ascending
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
      sessionSubtitle: "Bonus Two Chord strumming and fingerstyle workouts (Book p. 110)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Two Chord Strumming & Fingerstyle (Bonus p. 110)",
          pdfPage: 110,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w12-p110-1-3",
              session: 12,
              title: "Two Chord Strumming Ex. 1-3 (D-D2-Dsus, G2-Em7-C2-D2, A2-D2-Esus-E)",
              page: "Bonus p. 110",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "D",
              chordsUsed: ["D", "D2", "Dsus", "G2", "Em7", "C2", "A2", "Esus", "E"],
              directions: "Bonus Book p. 110 Ex. 1-3: Blend Two and Sus embellishments smoothly into D, G, and A progressions.",
              measures: [
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/8@all[Down]!D, CHORD:D/8@all[Up]~!D, CHORD:D/h@all[Tie]!D" },
                { chord: "D2", notes: "CHORD:D2/q@all[Down]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/8@all[Up]~!D2, CHORD:D2/h@all[Tie]!D2" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@all[Down]!Dsus, CHORD:Dsus/8@all[Down]!Dsus, CHORD:Dsus/8@all[Up]~!Dsus, CHORD:Dsus/h@all[Tie]!Dsus" },
                { chord: "D2", notes: "CHORD:D2/q@all[Down]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/8@all[Up]~!D2, CHORD:D2/h@all[Tie]!D2" },
                { chord: "G2", notes: "CHORD:G2/8@all[Down]!G2, CHORD:G2/8@all[Up]!G2, R/q, CHORD:G2/8@all[Down]!G2, CHORD:G2/8@all[Up]!G2, R/q" },
                { chord: "Em7", notes: "CHORD:Em7/8@all[Down]!Em7, CHORD:Em7/8@all[Up]!Em7, R/q, CHORD:Em7/8@all[Down]!Em7, CHORD:Em7/8@all[Up]!Em7, R/q" },
                { chord: "C2", notes: "CHORD:C2/8@all[Down]!C2, CHORD:C2/8@all[Up]!C2, R/q, CHORD:C2/8@all[Down]!C2, CHORD:C2/8@all[Up]!C2, R/q" },
                { chord: "D2", notes: "CHORD:D2/8@all[Down]!D2, CHORD:D2/8@all[Up]!D2, R/q, CHORD:D2/8@all[Down]!D2, CHORD:D2/8@all[Up]!D2, R/q" },
                { chord: "G2", notes: "CHORD:G2/w@all[Down]!G2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w12-p110-4-6",
              session: 12,
              title: "Two Chord Fingerstyle Ex. 4 & 6 (F2-Bb2-C2 & G2-C2-F2)",
              page: "Bonus p. 110",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 105 },
              chord: "F2",
              chordsUsed: ["F2", "Bb2", "C2", "G2"],
              directions: "Bonus Book p. 110 Ex. 4 & 6: Play fingerstyle arpeggios through moveable F2 - Bb2 - C2 and G2 - C2 - F2.",
              measures: [
                { chord: "F2", notes: "F3/8@4:3, G3/8@3:0, C4/8@2:1, F4/8@1:1, C4/8@2:1, G3/8@3:0, F3/8@4:3, G3/8@3:0" },
                { chord: "F2", notes: "F3/8@4:3, G3/8@3:0, C4/8@2:1, F4/8@1:1, C4/8@2:1, G3/8@3:0, F3/8@4:3, G3/8@3:0" },
                { chord: "Bb2", notes: "Bb2/8@5:1, F3/8@4:3, C4/8@2:1, F4/8@1:1, C4/8@2:1, Bb2/8@5:1, F3/8@4:3, C4/8@2:1" },
                { chord: "C2", notes: "C3/8@5:3, D3/8@4:0, G3/8@3:0, D4/8@2:3, G3/8@3:0, D3/8@4:0, C3/8@5:3, D3/8@4:0" },
                { chord: "G2", notes: "G2/8@6:3, D3/8@4:0, G3/8@3:0, A3/8@3:2~, ~A3/h@3:2" },
                { chord: "C2", notes: "C3/8@5:3, G3/8@3:0, C4/8@2:1, D4/8@2:3~, ~D4/h@2:3" },
                { chord: "F2", notes: "F2/8@6:1, C3/8@5:3, F3/8@4:3, G3/8@3:0~, ~G3/h@3:0" },
                { chord: "G2", notes: "G2/8@6:3, D3/8@4:0, G3/8@3:0, A3/8@3:2~, ~A3/h@3:2" }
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
              id: "w13-blues-forms-a",
              session: 13,
              title: "Pentatonic Blues Forms 1-5 in A (With b5 Blue Note)",
              page: "Bonus p. 113",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Am",
              directions: "Bonus Book p. 113: Play all five moveable A Minor Pentatonic + b5 (Eb) Blues scale forms ascending.",
              measures: [
                // Form 1 (5th fr)
                { chord: "Am", notes: "A2/8@6:5, C3/8@6:8, D3/8@5:5, Eb3/8@5:6, E3/8@5:7, G3/8@4:5, A3/8@4:7, C4/8@3:5" },
                { chord: "Am", notes: "D4/8@3:7, Eb4/8@3:8, E4/8@2:5, G4/8@2:8, A4/8@1:5, C5/q.@1:8" },
                // Form 2 (7th fr)
                { chord: "Am", notes: "C3/8@6:8, D3/8@6:10, Eb3/8@6:11, E3/8@5:7, G3/8@5:10, A3/8@4:7, C4/8@4:10, D4/8@3:7" },
                { chord: "Am", notes: "Eb4/8@3:8, E4/8@3:9, G4/8@2:8, A4/8@2:10, C5/8@1:8, D5/8@1:10, Eb5/q@1:11" },
                // Form 3 (9th fr)
                { chord: "Am", notes: "D3/8@6:10, Eb3/8@6:11, E3/8@6:12, G3/8@5:10, A3/8@5:12, C4/8@4:10, D4/8@4:12, Eb4/8@4:13" },
                { chord: "Am", notes: "E4/8@3:9, G4/8@3:12, A4/8@2:10, C5/8@2:13, D5/8@1:10, Eb5/8@1:11, E5/q@1:12" },
                // Form 4 (12th fr)
                { chord: "Am", notes: "E3/8@6:12, G3/8@6:15, A3/8@5:12, C4/8@5:15, D4/8@4:12, Eb4/8@4:13, E4/8@4:14, G4/8@3:12" },
                { chord: "Am", notes: "A4/8@3:14, C5/8@2:13, D5/8@2:15, Eb5/8@2:16, E5/8@1:12, G5/q.@1:15" },
                // Form 5 (2nd fr)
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
      sessionSubtitle: "Bonus sliding riffs & C major diatonic 7th arpeggios (Book pp. 119-123)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Sliding Riffs (Bonus p. 119)",
          pdfPage: 119,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w14-sliding",
              session: 14,
              title: "Sliding Riffs 1-4 (Same Pitch, Fm7, Two-Note, 50's Riff)",
              page: "Bonus p. 119",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 108 },
              chord: "Fm7",
              directions: "Bonus Book p. 119 Ex. 1-4: Unison slide (E->A), sweeping Fm7 minor-7th arpeggio slide, two-note slide, and 50's rock turnaround.",
              measures: [
                // Ex 1
                { chord: "C", notes: "E4/16@2:5, A4/8.@2:10, E4/16@2:5, A4/8.@2:10, E4/16@2:5, A4/8.@2:10~, ~A4/q@2:10" },
                // Ex 2 (Fm7 Arpeggio)
                { chord: "Fm7", notes: "F2/8@6:1, Ab2/8@6:4, C3/8@5:3, Eb3/8@5:6, F3/8@5:8, Ab3/8@4:6, C4/8@3:5, Eb4/8@3:8" },
                { chord: "Fm7", notes: "F4/8@3:10, Ab4/8@2:9, C5/8@1:8, Eb5/8@1:11, F5/8@1:13~, ~F5/q.@1:13" },
                { chord: "Fm7", notes: "F5/8@1:13, Eb5/8@1:11, C5/8@1:8, Ab4/8@2:9, F4/8@3:10, Eb4/8@3:8, C4/8@3:5, Ab3/8@4:6" },
                { chord: "Fm7", notes: "F3/8@5:8, Eb3/8@5:6, C3/8@5:3, Ab2/8@6:4, F2/h@6:1" },
                // Ex 3 (Two Notes)
                { chord: "C", notes: "E4/8@2:5, F4/8@2:6, E4/8@2:5, A4/8@2:10~, ~A4/h@2:10" },
                { chord: "C", notes: "A4/8@2:10, F#4/8@2:7~, ~F#4/q@2:7, E4/8@2:5~, ~E4/q.@2:5" },
                // Ex 4 (50's Riff)
                { chord: "C", notes: "E4/8@2:5, E4/8@2:5, E4/8@2:5, E4/8@2:5, E4/8@2:5, G4/8@3:7, E4/8@3:5, E3/8@4:7" },
                { chord: "C", notes: "R/8, A2/8@5:5, Bb2/8@5:6, B2/8@5:7, C3/h@5:7" }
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
              title: "Arpeggios: Cmaj7 & Dm7 (7th Fret)",
              page: "Bonus p. 120",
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
              title: "Arpeggios: Em7 & Fmaj7 (7th Fret)",
              page: "Bonus p. 121",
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
              title: "Arpeggios: G7, Am7 & B half-dim7 (7th Fret)",
              page: "Bonus p. 122",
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
      sessionSubtitle: "Bonus heavy rock power-chord riffs & blues boogie patterns (Book p. 126)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Power Chord Exercises (Bonus p. 126)",
          pdfPage: 126,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w15-p126-all",
              session: 15,
              title: "Bonus Power Chord Workouts 1-4 (D5-C5-G5, Eb5-Bb5-Ab5, F5-Dm7-Eb5-Bb5)",
              page: "Bonus p. 126",
              timeSignature: [4, 4],
              bpm: { slow: 80, med: 108, goal: 136 },
              chord: "D5",
              chordsUsed: ["D5", "C5", "G5", "Eb5", "Bb5", "Ab5", "F5", "Dm7"],
              directions: "Bonus Book p. 126 Ex. 1-4: Heavy rock power chords including Ex. 1 turnaround, Ex. 2 classic boogie, Ex. 3 Eb5 syncopation, and Ex. 4 F5-Dm7-Eb5-Bb5.",
              measures: [
                { chord: "D5", notes: "CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5, CHORD:D5/8@all!D5" },
                { chord: "C5", notes: "CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5, CHORD:C5/8@all!C5" },
                { chord: "G5", notes: "CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5, CHORD:G5/8@all!G5" },
                { chord: "G5", notes: "R/8, G2/8@6:3, R/8, B2/8@5:2, R/8, C#3/8@5:4, R/q" },
                { chord: "Eb5", notes: "CHORD:Eb5/q@all!Eb5, CHORD:Bb5/8@all!Bb5, CHORD:Ab5/8@all!Ab5, CHORD:Ab5/q@all!Ab5, CHORD:Bb5/q@all!Bb5" },
                { chord: "F5", notes: "CHORD:F5/8@all!F5, CHORD:F5/8@all!F5, CHORD:F5/8@all!F5, CHORD:F5/8@all!F5, CHORD:F5/8@all!F5, CHORD:F5/8@all!F5, CHORD:F5/8@all!F5, CHORD:F5/8@all!F5" },
                { chord: "Dm7", notes: "CHORD:Dm7/8@all!Dm7, CHORD:Dm7/8@all!Dm7, CHORD:Dm7/8@all!Dm7, CHORD:Dm7/8@all!Dm7, CHORD:Dm7/8@all!Dm7, CHORD:Dm7/8@all!Dm7, CHORD:Dm7/8@all!Dm7, R/8" },
                { chord: "Eb5", notes: "CHORD:Eb5/8@all!Eb5, CHORD:Eb5/8@all!Eb5, CHORD:Eb5/8@all!Eb5, CHORD:Eb5/8@all!Eb5, CHORD:Eb5/8@all!Eb5, CHORD:Eb5/8@all!Eb5, CHORD:Eb5/8@all!Eb5, R/8" },
                { chord: "Bb5", notes: "CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, CHORD:Bb5/8@all!Bb5, R/8" },
                { chord: "F5", notes: "CHORD:F5/w@all!F5" }
              ]
            })
          ]
        }
      ]
    }
  ];
}
