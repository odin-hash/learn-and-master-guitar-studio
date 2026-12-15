// PDF-Verified Curriculum Data: Bonus Workshop Book Sessions 16-20 (Book pp. 128-162)
// Transcribed 1:1 directly from official Bonus Resources PDF pages.
// Note: Theory worksheet & Answer Key pages (pp. 143-145, 152-153, 163-187) are excluded from playable exercises.

export function getWorkshopSessions16to20(buildExerciseFromCurriculum) {
  return [
    // =========================================================================
    // WORKSHOP 16: BASIC & ADVANCED 16TH-NOTE STRUMMING (Book pp. 128-131)
    // =========================================================================
    {
      sessionNumber: 16,
      sessionTitle: "Workshop 16: 16th-Note Strumming Workouts",
      sessionSubtitle: "Basic Strumming #1-#6 (p. 130) & Advanced Strumming #1-#4 (p. 131)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Basic Strumming Exercises #1-#6 (Bonus p. 130)",
          pdfPage: 130,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w16-p130-1",
              session: 16,
              title: "Basic 16th Strumming #1: Quarter -> 8th -> 16th Subdivision Ladder (p. 130)",
              page: "Bonus p. 130",
              pdfPage: 130,
              timeSignature: [4, 4],
              bpm: { slow: 54, med: 72, goal: 92 },
              chord: "C",
              chordsUsed: ["C"],
              directions: "Bonus Book p. 130 #1: Keep your strumming arm moving steadily through quarters, 8ths, 16ths, and a whole diamond.",
              measures: [
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/w@all[Down]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w16-p130-2",
              session: 16,
              title: "Basic 16th Strumming #2: Mixed Quarter/8th & 16th/8th Alternation (p. 130)",
              page: "Bonus p. 130",
              pdfPage: 130,
              timeSignature: [4, 4],
              bpm: { slow: 54, med: 72, goal: 92 },
              chord: "C",
              chordsUsed: ["C"],
              directions: "Bonus Book p. 130 #2: Alternate Quarter-Eighths in bar 1 with Four-16ths-Two-Eighths in bar 2.",
              measures: [
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/w@all[Down]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w16-p130-3",
              session: 16,
              title: "Basic 16th Strumming #3: Quarter-16ths & 16ths-8ths-Quarter (p. 130)",
              page: "Bonus p. 130",
              pdfPage: 130,
              timeSignature: [4, 4],
              bpm: { slow: 54, med: 72, goal: 92 },
              chord: "C",
              chordsUsed: ["C"],
              directions: "Bonus Book p. 130 #3: Smoothly accelerate between quarters, 8ths, and 16th bursts.",
              measures: [
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/q@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/q@all[Down]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w16-p130-4",
              session: 16,
              title: "Basic 16th Strumming #4: Eighth+Two-16ths & Two-16ths+Eighth (p. 130)",
              page: "Bonus p. 130",
              pdfPage: 130,
              timeSignature: [4, 4],
              bpm: { slow: 52, med: 72, goal: 92 },
              chord: "C",
              chordsUsed: ["C"],
              directions: "Bonus Book p. 130 #4: Master the classic gallops: Down-Down-Up (8+16+16) in bar 1 and Down-Up-Down (16+16+8) in bar 2.",
              measures: [
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/q@all[Down]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w16-p130-5",
              session: 16,
              title: "Basic 16th Strumming #5: Dotted-Eighth + 16th Combinations (p. 130)",
              page: "Bonus p. 130",
              pdfPage: 130,
              timeSignature: [4, 4],
              bpm: { slow: 52, med: 72, goal: 92 },
              chord: "C",
              chordsUsed: ["C"],
              directions: "Bonus Book p. 130 #5: Lock the Down-Up dotted-eighth-sixteenth (1 + a) feel into your right hand.",
              measures: [
                { chord: "C", notes: "CHORD:C/8.@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8.@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/8.@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8.@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8.@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/w@all[Down]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w16-p130-6",
              session: 16,
              title: "Basic 16th Strumming #6: Syncopated 16th-Rest Groove (p. 130)",
              page: "Bonus p. 130",
              pdfPage: 130,
              timeSignature: [4, 4],
              bpm: { slow: 50, med: 68, goal: 88 },
              chord: "C",
              chordsUsed: ["C"],
              directions: "Bonus Book p. 130 #6: Mix 8+16, dotted 8+16, and upbeat 16th pairs following an 8th rest.",
              measures: [
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8.@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, R/8, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8.@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, R/q" }
              ]
            })
          ]
        },
        {
          topicTitle: "Advanced Strumming Exercises #1-#4 (Bonus p. 131)",
          pdfPage: 131,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w16-p131-1",
              session: 16,
              title: "Advanced 16th Strumming #1: C - G - Am (p. 131)",
              page: "Bonus p. 131",
              pdfPage: 131,
              timeSignature: [4, 4],
              bpm: { slow: 54, med: 72, goal: 92 },
              chord: "C",
              chordsUsed: ["C", "G", "Am"],
              directions: "Bonus Book p. 131 #1: Transition smoothly from C -> G in bar 1 into the tied Am groove in bar 2.",
              measures: [
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G" },
                { chord: "Am", notes: "CHORD:Am/q@all[Down]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/16@all[Down]!Am, CHORD:Am/16~@all[Up]!Am, ~CHORD:Am/16@all[Tie]!Am, CHORD:Am/16@all[Up]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/q@all[Down]!Am" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w16-p131-2",
              session: 16,
              title: "Advanced 16th Strumming #2: A2 - F#m11 - D2 - A2 (p. 131)",
              page: "Bonus p. 131",
              pdfPage: 131,
              timeSignature: [4, 4],
              bpm: { slow: 54, med: 72, goal: 92 },
              chord: "A2",
              chordsUsed: ["A2", "F#m11", "D2"],
              directions: "Bonus Book p. 131 #2: Syncopated 16th tie across beat 2 and 3 over shimmering A2 - F#m11 - D2 - A2.",
              measures: [
                { chord: "A2", notes: "CHORD:A2/8.@all[Down]!A2, CHORD:A2/16~@all[Up]!A2, ~CHORD:A2/8@all[Tie]!A2, CHORD:A2/8~@all[Down]!A2, ~CHORD:A2/q@all[Tie]!A2, CHORD:A2/8@all[Down]!A2, CHORD:A2/16@all[Down]!A2, CHORD:A2/16@all[Up]!A2" },
                { chord: "A2", notes: "CHORD:A2/8.@all[Down]!A2, CHORD:A2/16~@all[Up]!A2, ~CHORD:A2/8@all[Tie]!A2, CHORD:A2/8~@all[Down]!A2, ~CHORD:A2/q@all[Tie]!A2, CHORD:A2/8@all[Down]!A2, CHORD:A2/16@all[Down]!A2, CHORD:A2/16@all[Up]!A2" },
                { chord: "F#m11", notes: "CHORD:F#m11/8.@all[Down]!F#m11, CHORD:F#m11/16~@all[Up]!F#m11, ~CHORD:F#m11/8@all[Tie]!F#m11, CHORD:F#m11/8~@all[Down]!F#m11, ~CHORD:F#m11/q@all[Tie]!F#m11, CHORD:F#m11/8@all[Down]!F#m11, CHORD:F#m11/16@all[Down]!F#m11, CHORD:F#m11/16@all[Up]!F#m11" },
                { chord: "D2", notes: "CHORD:D2/8.@all[Down]!D2, CHORD:D2/16~@all[Up]!D2, ~CHORD:D2/8@all[Tie]!D2, CHORD:D2/8~@all[Down]!D2, ~CHORD:D2/q@all[Tie]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/16@all[Down]!D2, CHORD:D2/16@all[Up]!D2" },
                { chord: "A2", notes: "CHORD:A2/w@all[Down]!A2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w16-p131-3",
              session: 16,
              title: "Advanced 16th Strumming #3: Cm7 - Dm7 & Ebmaj7 - Dm7 (p. 131)",
              page: "Bonus p. 131",
              pdfPage: 131,
              timeSignature: [4, 4],
              bpm: { slow: 54, med: 72, goal: 92 },
              chord: "Cm7",
              chordsUsed: ["Cm7", "Dm7", "Ebmaj7"],
              directions: "Bonus Book p. 131 #3: Tight 16th-note anticipation hits into a clean half-rest mute.",
              measures: [
                { chord: "Cm7", notes: "CHORD:Cm7/8.@all[Down]!Cm7, CHORD:Cm7/16~@all[Up]!Cm7, ~CHORD:Cm7/8@all[Tie]!Cm7, CHORD:Dm7/8@all[Down]!Dm7, R/h" },
                { chord: "Ebmaj7", notes: "CHORD:Ebmaj7/8.@all[Down]!Ebmaj7, CHORD:Ebmaj7/16~@all[Up]!Ebmaj7, ~CHORD:Ebmaj7/8@all[Tie]!Ebmaj7, CHORD:Dm7/8@all[Down]!Dm7, R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w16-p131-4",
              session: 16,
              title: "Advanced 16th Strumming #4: Bbmaj7 - Cm11 - Gm7 - Ebmaj7 (p. 131)",
              page: "Bonus p. 131",
              pdfPage: 131,
              timeSignature: [4, 4],
              bpm: { slow: 54, med: 72, goal: 92 },
              chord: "Bbmaj7",
              chordsUsed: ["Bbmaj7", "Cm11", "Gm7", "Ebmaj7"],
              directions: "Bonus Book p. 131 #4: Funk-R&B 16th bursts with rests across two bars per chord (Bbmaj7, Cm11, Gm7, Ebmaj7).",
              measures: [
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/16@all[Down]!Bbmaj7, CHORD:Bbmaj7/16@all[Up]!Bbmaj7, CHORD:Bbmaj7/16@all[Down]!Bbmaj7, CHORD:Bbmaj7/16@all[Up]!Bbmaj7, R/8, CHORD:Bbmaj7/16@all[Down]!Bbmaj7, CHORD:Bbmaj7/16@all[Up]!Bbmaj7, CHORD:Bbmaj7/16@all[Down]!Bbmaj7, CHORD:Bbmaj7/16@all[Up]!Bbmaj7, R/8, R/q" },
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/16@all[Down]!Bbmaj7, CHORD:Bbmaj7/16@all[Up]!Bbmaj7, CHORD:Bbmaj7/16@all[Down]!Bbmaj7, CHORD:Bbmaj7/16@all[Up]!Bbmaj7, R/8, CHORD:Bbmaj7/16@all[Down]!Bbmaj7, CHORD:Bbmaj7/16@all[Up]!Bbmaj7, CHORD:Bbmaj7/16@all[Down]!Bbmaj7, CHORD:Bbmaj7/16@all[Up]!Bbmaj7, R/8, R/q" },
                { chord: "Cm11", notes: "CHORD:Cm11/16@all[Down]!Cm11, CHORD:Cm11/16@all[Up]!Cm11, CHORD:Cm11/16@all[Down]!Cm11, CHORD:Cm11/16@all[Up]!Cm11, R/8, CHORD:Cm11/16@all[Down]!Cm11, CHORD:Cm11/16@all[Up]!Cm11, CHORD:Cm11/16@all[Down]!Cm11, CHORD:Cm11/16@all[Up]!Cm11, R/8, R/q" },
                { chord: "Cm11", notes: "CHORD:Cm11/16@all[Down]!Cm11, CHORD:Cm11/16@all[Up]!Cm11, CHORD:Cm11/16@all[Down]!Cm11, CHORD:Cm11/16@all[Up]!Cm11, R/8, CHORD:Cm11/16@all[Down]!Cm11, CHORD:Cm11/16@all[Up]!Cm11, CHORD:Cm11/16@all[Down]!Cm11, CHORD:Cm11/16@all[Up]!Cm11, R/8, R/q" },
                { chord: "Gm7", notes: "CHORD:Gm7/16@all[Down]!Gm7, CHORD:Gm7/16@all[Up]!Gm7, CHORD:Gm7/16@all[Down]!Gm7, CHORD:Gm7/16@all[Up]!Gm7, R/8, CHORD:Gm7/16@all[Down]!Gm7, CHORD:Gm7/16@all[Up]!Gm7, CHORD:Gm7/16@all[Down]!Gm7, CHORD:Gm7/16@all[Up]!Gm7, R/8, R/q" },
                { chord: "Gm7", notes: "CHORD:Gm7/16@all[Down]!Gm7, CHORD:Gm7/16@all[Up]!Gm7, CHORD:Gm7/16@all[Down]!Gm7, CHORD:Gm7/16@all[Up]!Gm7, R/8, CHORD:Gm7/16@all[Down]!Gm7, CHORD:Gm7/16@all[Up]!Gm7, CHORD:Gm7/16@all[Down]!Gm7, CHORD:Gm7/16@all[Up]!Gm7, R/8, R/q" },
                { chord: "Ebmaj7", notes: "CHORD:Ebmaj7/16@all[Down]!Ebmaj7, CHORD:Ebmaj7/16@all[Up]!Ebmaj7, CHORD:Ebmaj7/16@all[Down]!Ebmaj7, CHORD:Ebmaj7/16@all[Up]!Ebmaj7, R/8, CHORD:Ebmaj7/16@all[Down]!Ebmaj7, CHORD:Ebmaj7/16@all[Up]!Ebmaj7, CHORD:Ebmaj7/16@all[Down]!Ebmaj7, CHORD:Ebmaj7/16@all[Up]!Ebmaj7, R/8, R/q" },
                { chord: "Ebmaj7", notes: "CHORD:Ebmaj7/16@all[Down]!Ebmaj7, CHORD:Ebmaj7/16@all[Up]!Ebmaj7, CHORD:Ebmaj7/16@all[Down]!Ebmaj7, CHORD:Ebmaj7/16@all[Up]!Ebmaj7, R/8, CHORD:Ebmaj7/16@all[Down]!Ebmaj7, CHORD:Ebmaj7/16@all[Up]!Ebmaj7, CHORD:Ebmaj7/16@all[Down]!Ebmaj7, CHORD:Ebmaj7/16@all[Up]!Ebmaj7, R/8, R/q" },
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/w@all[Down]!Bbmaj7" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // WORKSHOP 17: THREE-NOTE-PER-STRING SCALES IN F, D & Bb (Book pp. 132-145)
    // =========================================================================
    {
      sessionNumber: 17,
      sessionTitle: "Workshop 17: 3NPS Scales (F, D & Bb)",
      sessionSubtitle: "Three-note-per-string forms with fingerings, hammer-ons & pull-offs (Book pp. 134-142)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Three Note on a String Scales (F, D & Bb)",
          pdfPage: 134,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w17-3nps-f",
              keySignature: "F",
              session: 17,
              title: "Three-Note-Per-String Scales in F (Forms 1 & 2, p. 134)",
              page: "Bonus p. 134",
              pdfPage: 134,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 110 },
              chord: "F",
              directions: "Bonus Book pp. 134-136: Play 3NPS Forms 1 & 2 in F Major as crisp eighth-note triplets with exact fingerings.",
              measures: [
                { chord: "F", notes: "F2/8t@6:1:1, G2/8t@6:3:2, A2/8t@6:5:4, Bb2/8t@5:1:1, C3/8t@5:3:2, D3/8t@5:5:4, E3/8t@4:2:1, F3/8t@4:3:2, G3/8t@4:5:4, A3/8t@3:2:1, Bb3/8t@3:3:2, C4/8t@3:5:4" },
                { chord: "F", notes: "D4/8t@2:3:1, E4/8t@2:5:3, F4/8t@2:6:4, G4/8t@1:3:1, A4/8t@1:5:3, Bb4/8t@1:6:4, R/h" },
                { chord: "F", notes: "G2/8t@6:3:1, A2/8t@6:5:2, Bb2/8t@6:6:3, C3/8t@5:3:1, D3/8t@5:5:2, E3/8t@5:7:4, F3/8t@4:3:1, G3/8t@4:5:2, A3/8t@4:7:4, Bb3/8t@3:3:1, C4/8t@3:5:2, D4/8t@3:7:4" },
                { chord: "F", notes: "E4/8t@2:5:1, F4/8t@2:6:2, G4/8t@2:8:4, A4/8t@1:5:1, Bb4/8t@1:6:2, C5/8t@1:8:4, R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w17-3nps-d",
              keySignature: "D",
              session: 17,
              title: "Three-Note-Per-String Scales in D (Forms 3 & 4, p. 137)",
              page: "Bonus p. 137",
              pdfPage: 137,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 110 },
              chord: "D",
              directions: "Bonus Book pp. 137-139: 3NPS Forms 3 (2fr) & 4 (3fr) transposed to D Major in triplets.",
              measures: [
                { chord: "D", notes: "F#2/8t@6:2:1, G2/8t@6:3:2, A2/8t@6:5:4, B2/8t@5:2:1, C#3/8t@5:4:3, D3/8t@5:5:4, E3/8t@4:2:1, F#3/8t@4:4:2, G3/8t@4:5:3, A3/8t@3:2:1, B3/8t@3:4:2, C#4/8t@3:6:4" },
                { chord: "D", notes: "D4/8t@2:3:1, E4/8t@2:5:2, F#4/8t@2:7:4, G4/8t@1:3:1, A4/8t@1:5:2, B4/8t@1:7:4, R/h" },
                { chord: "D", notes: "G2/8t@6:3:1, A2/8t@6:5:2, B2/8t@6:7:4, C#3/8t@5:4:1, D3/8t@5:5:2, E3/8t@5:7:4, F#3/8t@4:4:1, G3/8t@4:5:2, A3/8t@4:7:4, B3/8t@3:4:1, C#4/8t@3:6:2, D4/8t@3:7:3" },
                { chord: "D", notes: "E4/8t@2:5:1, F#4/8t@2:7:2, G4/8t@2:8:3, A4/8t@1:5:1, B4/8t@1:7:2, C#5/8t@1:9:4, R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w17-3nps-bb-legato",
              keySignature: "Bb",
              session: 17,
              title: "Three-Note-Per-String in Bb (Hammer-Ons & Pull-Offs, p. 140)",
              page: "Bonus p. 140",
              pdfPage: 140,
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 84, goal: 112 },
              chord: "Bb",
              directions: "Bonus Book pp. 140-142: Hammer-on each triplet ascending (5th Form) and pull-off descending (6th Form).",
              measures: [
                { chord: "Bb", notes: "F2/8t@6:1:1, G2/8t@6:3:2, A2/8t@6:5:4, Bb2/8t@5:1:1, C3/8t@5:3:2, D3/8t@5:5:4, Eb3/8t@4:1:1, F3/8t@4:3:2, G3/8t@4:5:4, A3/8t@3:2:1, Bb3/8t@3:3:2, C4/8t@3:5:4" },
                { chord: "Bb", notes: "D4/8t@2:3:1, Eb4/8t@2:4:2, F4/8t@2:6:4, G4/8t@1:3:1, A4/8t@1:5:3, Bb4/8t@1:6:4, R/h" },
                { chord: "Bb", notes: "C5/8t@1:8:4, Bb4/8t@1:6:2, A4/8t@1:5:1, G4/8t@2:8:4, F4/8t@2:6:2, Eb4/8t@2:4:1, D4/8t@3:7:4, C4/8t@3:5:2, Bb3/8t@3:3:1, A3/8t@4:7:4, G3/8t@4:5:2, F3/8t@4:3:1" },
                { chord: "Bb", notes: "Eb3/8t@5:6:4, D3/8t@5:5:3, C3/8t@5:3:1, Bb2/8t@6:6:4, A2/8t@6:5:3, G2/8t@6:3:1, R/h" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // WORKSHOP 18: JAZZ CHORD MELODY, COLOR TONES & ii-V (Book pp. 146-153)
    // =========================================================================
    {
      sessionNumber: 18,
      sessionTitle: "Workshop 18: Jazz Chord Melody & ii-V",
      sessionSubtitle: "Chord Melody (p. 148), Adding Color Tones (p. 149), ii-V (p. 150) & Dominants (p. 151)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Chord Melody Exercises #1 & #2 (Bonus p. 148)",
          pdfPage: 148,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w18-chord-melody-1",
              session: 18,
              title: "Chord Melody #1: Dm7 - G13 - F/G - Cmaj7 - C6 (p. 148)",
              page: "Bonus p. 148",
              pdfPage: 148,
              timeSignature: [4, 4],
              bpm: { slow: 58, med: 76, goal: 96 },
              chord: "Dm7",
              chordsUsed: ["Dm7", "G13", "F/G", "Cmaj7", "C6"],
              directions: "Bonus Book p. 148 #1: Harmonize the ii-V-I jazz melody using 5th-fret and 3rd-fret chord melody voicings.",
              measures: [
                { chord: "Dm7", notes: "C5/q@1:8!Dm7, A4/q@1:5!Dm7, G4/8@2:8, F4/8@2:6, E4/8@2:5!G13, E4/8~@2:5" },
                { chord: "F/G", notes: "~E4/q.@2:5!F/G, D4/8@2:3, G4/8@1:3!Cmaj7, A4/8@1:5, C5/8@1:8, G4/8@1:3!C6" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w18-chord-melody-2",
              keySignature: "Cm",
              session: 18,
              title: "Chord Melody #2: Gm7 - Cm7 - F9 - Bb9 - Eb (p. 148)",
              page: "Bonus p. 148",
              pdfPage: 148,
              timeSignature: [4, 4],
              bpm: { slow: 58, med: 76, goal: 96 },
              chord: "Gm7",
              chordsUsed: ["Gm7", "Cm7", "F9", "Bb9", "Eb"],
              directions: "Bonus Book p. 148 #2: Swing the 8th-fret Gm7 -> Cm7 -> F9 -> Bb9 -> Eb chord melody phrase.",
              measures: [
                { chord: "Gm7", notes: "Bb4/8@2:11!Gm7, C5/8@1:8, Db5/8@1:9, C5/8~@1:8!Cm7, ~C5/q@1:8, Bb4/q@2:11" },
                { chord: "F9", notes: "A4/h@1:5!F9, G4/q.@2:8!Bb9, G4/8@2:8!Eb" }
              ]
            })
          ]
        },
        {
          topicTitle: "Adding Color Tones #1-#4 (Bonus p. 149)",
          pdfPage: 149,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w18-color-1",
              keySignature: "Bb",
              session: 18,
              title: "Adding Color Tones #1: Bb-Gm-Cm-F -> Bbmaj7-Gm7-Cm11-F9 (p. 149)",
              page: "Bonus p. 149",
              pdfPage: 149,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bb",
              chordsUsed: ["Bb", "Gm", "Cm", "F", "Bbmaj7", "Gm7", "Cm11", "F9"],
              directions: "Bonus Book p. 149 #1: Play Original (Bb - Gm - Cm - F), then upgrade to Color Tones (Bbmaj7 - Gm7 - Cm11 - F9).",
              measures: [
                { chord: "Bb", notes: "CHORD:Bb/h@all!Bb, CHORD:Gm/h@all!Gm" },
                { chord: "Cm", notes: "CHORD:Cm/h@all!Cm, CHORD:F/h@all!F" },
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/h@all!Bbmaj7, CHORD:Gm7/h@all!Gm7" },
                { chord: "Cm11", notes: "CHORD:Cm11/h@all!Cm11, CHORD:F9/h@all!F9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w18-color-2",
              keySignature: "Eb",
              session: 18,
              title: "Adding Color Tones #2: Eb-Fm-Gm-Ab -> Ebmaj9-Fm9-Gm11-Abmaj13 (p. 149)",
              page: "Bonus p. 149",
              pdfPage: 149,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Eb",
              chordsUsed: ["Eb", "Fm", "Gm", "Ab", "Ebmaj9", "Fm9", "Gm11", "Abmaj13"],
              directions: "Bonus Book p. 149 #2: Ascending Eb progression dressed with maj9, m9, m11, and maj13 extensions.",
              measures: [
                { chord: "Eb", notes: "CHORD:Eb/q@all[Down]!Eb, CHORD:Eb/q@all[Down]!Eb, CHORD:Fm/q@all[Down]!Fm, CHORD:Fm/q@all[Down]!Fm" },
                { chord: "Gm", notes: "CHORD:Gm/q@all[Down]!Gm, CHORD:Gm/q@all[Down]!Gm, CHORD:Ab/q@all[Down]!Ab, CHORD:Ab/q@all[Down]!Ab" },
                { chord: "Ebmaj9", notes: "CHORD:Ebmaj9/q@all[Down]!Ebmaj9, CHORD:Ebmaj9/q@all[Down]!Ebmaj9, CHORD:Fm9/q@all[Down]!Fm9, CHORD:Fm9/q@all[Down]!Fm9" },
                { chord: "Gm11", notes: "CHORD:Gm11/q@all[Down]!Gm11, CHORD:Gm11/q@all[Down]!Gm11, CHORD:Abmaj13/q@all[Down]!Abmaj13, CHORD:Abmaj13/q@all[Down]!Abmaj13" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w18-color-3",
              keySignature: "G",
              session: 18,
              title: "Adding Color Tones #3: G-Em-Am-D -> Gmaj7-Em9-Am9-D9 (p. 149)",
              page: "Bonus p. 149",
              pdfPage: 149,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "G",
              chordsUsed: ["G", "Em", "Am", "D", "Gmaj7", "Em9", "Am9", "D9"],
              directions: "Bonus Book p. 149 #3: Classic 50s I-vi-ii-V in G upgraded with Gmaj7 - Em9 - Am9 - D9.",
              measures: [
                { chord: "G", notes: "CHORD:G/h@all!G, CHORD:Em/h@all!Em" },
                { chord: "Am", notes: "CHORD:Am/h@all!Am, CHORD:D/h@all!D" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/h@all!Gmaj7, CHORD:Em9/h@all!Em9" },
                { chord: "Am9", notes: "CHORD:Am9/h@all!Am9, CHORD:D9/h@all!D9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w18-color-4",
              session: 18,
              title: "Adding Color Tones #4: D-Em-F#m-G -> Dmaj9-Em11-F#m7-Gmaj9 (p. 149)",
              page: "Bonus p. 149",
              pdfPage: 149,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "D",
              chordsUsed: ["D", "Em", "F#m", "G", "Dmaj9", "Em11", "F#m7", "Gmaj9"],
              directions: "Bonus Book p. 149 #4: Keep the common top A melody note ringing across Dmaj9 - Em11 - F#m7 - Gmaj9.",
              measures: [
                { chord: "D", notes: "CHORD:D/q@all[Down]!D, CHORD:D/q@all[Down]!D, CHORD:Em/q@all[Down]!Em, CHORD:Em/q@all[Down]!Em" },
                { chord: "F#m", notes: "CHORD:F#m/q@all[Down]!F#m, CHORD:F#m/q@all[Down]!F#m, CHORD:G/q@all[Down]!G, CHORD:G/q@all[Down]!G" },
                { chord: "Dmaj9", notes: "CHORD:Dmaj9/q@all[Down]!Dmaj9, CHORD:Dmaj9/q@all[Down]!Dmaj9, CHORD:Em11/q@all[Down]!Em11, CHORD:Em11/q@all[Down]!Em11" },
                { chord: "F#m7", notes: "CHORD:F#m7/q@all[Down]!F#m7, CHORD:F#m7/q@all[Down]!F#m7, CHORD:Gmaj9/q@all[Down]!Gmaj9, CHORD:Gmaj9/q@all[Down]!Gmaj9" }
              ]
            })
          ]
        },
        {
          topicTitle: "Adding ii-V & Dressing Dominants (Bonus pp. 150-151)",
          pdfPage: 150,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w18-iiv-1",
              keySignature: "Bb",
              session: 18,
              title: "Adding ii-V #1: Bbmaj7 -> (Fm7-Bb7) -> Ebmaj7 -> (Cm7-F9) (p. 150)",
              page: "Bonus p. 150",
              pdfPage: 150,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bbmaj7",
              chordsUsed: ["Bbmaj7", "Fm7", "Bb7", "Ebmaj7", "Cm7", "F9"],
              directions: "Bonus Book p. 150 #1: Play Original (Bbmaj7 / Ebmaj7) then insert ii-V approach pairs (Fm7-Bb7 and Cm7-F9).",
              measures: [
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Bbmaj7/q@all!Bbmaj7" },
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Bbmaj7/q@all!Bbmaj7" },
                { chord: "Ebmaj7", notes: "CHORD:Ebmaj7/q@all!Ebmaj7, CHORD:Ebmaj7/q@all!Ebmaj7, CHORD:Ebmaj7/q@all!Ebmaj7, CHORD:Ebmaj7/q@all!Ebmaj7" },
                { chord: "Ebmaj7", notes: "CHORD:Ebmaj7/q@all!Ebmaj7, CHORD:Ebmaj7/q@all!Ebmaj7, CHORD:Ebmaj7/q@all!Ebmaj7, CHORD:Ebmaj7/q@all!Ebmaj7" },
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Fm7/q@all!Fm7, CHORD:Bb7/q@all!Bb7" },
                { chord: "Ebmaj7", notes: "CHORD:Ebmaj7/q@all!Ebmaj7, CHORD:Ebmaj7/q@all!Ebmaj7, CHORD:Cm7/q@all!Cm7, CHORD:F9/q@all!F9" },
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/w@all!Bbmaj7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w18-iiv-2",
              keySignature: "G",
              session: 18,
              title: "Adding ii-V #2: Gmaj7 -> (F#ø-B7) -> Em7 -> (Am7-D7) (p. 150)",
              page: "Bonus p. 150",
              pdfPage: 150,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "G",
              chordsUsed: ["G", "Em", "Gmaj7", "F#ø", "B7", "Em7", "Am7", "D7"],
              directions: "Bonus Book p. 150 #2: Use ii half-diminished -> V (F#ø - B7) when resolving to minor target Em7.",
              measures: [
                { chord: "G", notes: "CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G" },
                { chord: "G", notes: "CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G, CHORD:G/q@all!G" },
                { chord: "Em", notes: "CHORD:Em/q@all!Em, CHORD:Em/q@all!Em, CHORD:Em/q@all!Em, CHORD:Em/q@all!Em" },
                { chord: "Em", notes: "CHORD:Em/q@all!Em, CHORD:Em/q@all!Em, CHORD:Em/q@all!Em, CHORD:Em/q@all!Em" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7, CHORD:F#ø/q@all!F#ø, CHORD:B7/q@all!B7" },
                { chord: "Em7", notes: "CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7, CHORD:Am7/q@all!Am7, CHORD:D7/q@all!D7" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/w@all!Gmaj7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w18-dom-1",
              session: 18,
              title: "Dressing the Dominant #1: Am7 - D7 - Gmaj7 -> Am9 - D9 - E9 (p. 151)",
              page: "Bonus p. 151",
              pdfPage: 151,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Am7",
              chordsUsed: ["Am7", "D7", "Gmaj7", "Am9", "D9", "E9"],
              directions: "Bonus Book p. 151 #1: Upgrade Am7-D7-Gmaj7 with 9th voicings and E9 secondary dominant turnaround.",
              measures: [
                { chord: "Am7", notes: "CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7" },
                { chord: "Am9", notes: "CHORD:Am9/q@all!Am9, CHORD:Am9/q@all!Am9, CHORD:D9/q@all!D9, CHORD:D9/q@all!D9" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7, CHORD:E9/q@all!E9, CHORD:E9/q@all!E9" },
                { chord: "Am9", notes: "CHORD:Am9/w@all!Am9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w18-dom-2",
              session: 18,
              title: "Dressing the Dominant #2: Bm7 - E - A -> Bm9 - E13 - Amaj7 - C#ø7 - F#aug (p. 151)",
              page: "Bonus p. 151",
              pdfPage: 151,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bm7",
              chordsUsed: ["Bm7", "E", "A", "Bm9", "E13", "Amaj7", "C#ø7", "F#aug"],
              directions: "Bonus Book p. 151 #2: Transform Bm7 - E - A with Bm9 - E13 - Amaj7 and altered C#ø7 - F#aug turnaround.",
              measures: [
                { chord: "Bm7", notes: "CHORD:Bm7/q@all!Bm7, CHORD:Bm7/q@all!Bm7, CHORD:Bm7/q@all!Bm7, CHORD:Bm7/q@all!Bm7" },
                { chord: "E", notes: "CHORD:E/q@all!E, CHORD:E/q@all!E, CHORD:E/q@all!E, CHORD:E/q@all!E" },
                { chord: "A", notes: "CHORD:A/q@all!A, CHORD:A/q@all!A, CHORD:A/q@all!A, CHORD:A/q@all!A" },
                { chord: "A", notes: "CHORD:A/q@all!A, CHORD:A/q@all!A, CHORD:A/q@all!A, CHORD:A/q@all!A" },
                { chord: "Bm9", notes: "CHORD:Bm9/q@all!Bm9, CHORD:Bm9/q@all!Bm9, CHORD:E13/q@all!E13, CHORD:E13/q@all!E13" },
                { chord: "Amaj7", notes: "CHORD:Amaj7/q@all!Amaj7, CHORD:Amaj7/q@all!Amaj7, CHORD:C#ø7/q@all!C#ø7, CHORD:F#aug/q@all!F#aug" },
                { chord: "Bm9", notes: "CHORD:Bm9/w@all!Bm9" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // WORKSHOP 19: BUILDING A SOLO FROM THE GROUND UP (Book pp. 154-158)
    // =========================================================================
    {
      sessionNumber: 19,
      sessionTitle: "Workshop 19: Building a Solo",
      sessionSubtitle: "Guided chord-tone & approach-note soloing form over Swingin track (Book pp. 156-157)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Building a Solo Track (Bonus pp. 156-157)",
          pdfPage: 157,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w19-build-solo",
              session: 19,
              title: "Building a Solo 32-Bar Form (CD #5 Track #8, p. 157)",
              page: "Bonus p. 157",
              pdfPage: 157,
              timeSignature: [4, 4],
              bpm: { slow: 75, med: 98, goal: 120 },
              chord: "Cmaj7",
              chordsUsed: ["Cmaj7", "E7", "A7", "Dm", "Am", "D7", "Dm7", "G7", "F", "Fm"],
              directions: "Bonus Book pp. 156-157: Full 32-bar A-A-B-A chorus. Target Roots, 3rds, 5ths, 7ths, and chromatic approaches over every chord.",
              measures: [
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7" },
                { chord: "E7", notes: "CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7" },
                { chord: "E7", notes: "CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "Dm", notes: "CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm" },
                { chord: "Dm", notes: "CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm" },
                { chord: "E7", notes: "CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7" },
                { chord: "E7", notes: "CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7" },
                { chord: "Am", notes: "CHORD:Am/q@all!Am, CHORD:Am/q@all!Am, CHORD:Am/q@all!Am, CHORD:Am/q@all!Am" },
                { chord: "Am", notes: "CHORD:Am/q@all!Am, CHORD:Am/q@all!Am, CHORD:Am/q@all!Am, CHORD:Am/q@all!Am" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "D7", notes: "CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7, CHORD:D7/q@all!D7" },
                { chord: "Dm7", notes: "CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7" },
                { chord: "G7", notes: "CHORD:G7/q@all!G7, CHORD:G7/q@all!G7, CHORD:G7/q@all!G7, CHORD:G7/q@all!G7" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7" },
                { chord: "E7", notes: "CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7" },
                { chord: "E7", notes: "CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7, CHORD:E7/q@all!E7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "Dm", notes: "CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm" },
                { chord: "Dm", notes: "CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm, CHORD:Dm/q@all!Dm" },
                { chord: "F", notes: "CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F" },
                { chord: "Fm", notes: "CHORD:Fm/q@all!Fm, CHORD:Fm/q@all!Fm, CHORD:Fm/q@all!Fm, CHORD:Fm/q@all!Fm" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "Dm7", notes: "CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7" },
                { chord: "G7", notes: "CHORD:G7/q@all!G7, CHORD:G7/q@all!G7, CHORD:G7/q@all!G7, CHORD:G7/q@all!G7" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // WORKSHOP 20: CHORD BONUS EXERCISES (Book pp. 159-162)
    // =========================================================================
    {
      sessionNumber: 20,
      sessionTitle: "Workshop 20: Master Chord Studies",
      sessionSubtitle: "Jazz, Latin Jazz, Fingerstyle, Aggressive Acoustic & Tritone Augmented (Book p. 161)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Chord Bonus Exercises #1-#5 (Bonus p. 161)",
          pdfPage: 161,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w20-jazz",
              session: 20,
              title: "Chord Bonus #1: Jazz (Gmaj7 - G#o7 - Am7 - Bbo7 - Bm7 - E7(b9) - C/D, p. 161)",
              page: "Bonus p. 161",
              pdfPage: 161,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Gmaj7",
              chordsUsed: ["Gmaj7", "G#o7", "Am7", "Bbo7", "Bm7", "E7(b9)", "C/D"],
              directions: "Bonus Book p. 161 #1 (Jazz): Diminished passing chords ascending through Gmaj7 -> G#o7 -> Am7 -> Bbo7 -> Bm7 -> E7(b9) -> Am7 -> C/D.",
              measures: [
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7, CHORD:G#o7/q@all!G#o7, CHORD:G#o7/q@all!G#o7" },
                { chord: "Am7", notes: "CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7, CHORD:Bbo7/q@all!Bbo7, CHORD:Bbo7/q@all!Bbo7" },
                { chord: "Bm7", notes: "CHORD:Bm7/q@all!Bm7, CHORD:Bm7/q@all!Bm7, CHORD:E7(b9)/q@all!E7(b9), CHORD:E7(b9)/q@all!E7(b9)" },
                { chord: "Am7", notes: "CHORD:Am7/q@all!Am7, CHORD:Am7/q@all!Am7, CHORD:C/D/q@all!C/D, CHORD:C/D/q@all!C/D" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/w@all!Gmaj7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w20-latin-jazz",
              session: 20,
              title: "Chord Bonus #2: Latin Jazz (Em9 - A13 - Dm9 - G13 - F#ø7 - Baug, p. 161)",
              page: "Bonus p. 161",
              pdfPage: 161,
              timeSignature: [4, 4],
              bpm: { slow: 70, med: 92, goal: 115 },
              chord: "Em9",
              chordsUsed: ["Em9", "A13", "Dm9", "G13", "F#ø7", "Baug"],
              directions: "Bonus Book p. 161 #2 (Latin Jazz): 9th and 13th chord voicings ending with half-diminished to augmented turnaround.",
              measures: [
                { chord: "Em9", notes: "CHORD:Em9/q@all!Em9, CHORD:Em9/q@all!Em9, CHORD:A13/q@all!A13, CHORD:A13/q@all!A13" },
                { chord: "Em9", notes: "CHORD:Em9/q@all!Em9, CHORD:Em9/q@all!Em9, CHORD:A13/q@all!A13, CHORD:A13/q@all!A13" },
                { chord: "Dm9", notes: "CHORD:Dm9/q@all!Dm9, CHORD:Dm9/q@all!Dm9, CHORD:G13/q@all!G13, CHORD:G13/q@all!G13" },
                { chord: "Dm9", notes: "CHORD:Dm9/q@all!Dm9, CHORD:Dm9/q@all!Dm9, CHORD:F#ø7/q@all!F#ø7, CHORD:Baug/q@all!Baug" },
                { chord: "Em9", notes: "CHORD:Em9/w@all!Em9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w20-fingerstyle",
              session: 20,
              title: "Chord Bonus #3: Fingerstyle (A2 - FΔ7 - G2 - F#m11 - C#m7 - G#m11 - C#7, p. 161)",
              page: "Bonus p. 161",
              pdfPage: 161,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 86, goal: 108 },
              chord: "A2",
              chordsUsed: ["A2", "FΔ7", "G2", "F#m11", "C#m7", "Bm11", "G#ø7", "G#m11", "C#7(#9)", "C#7(b9)", "F#m9"],
              directions: "Bonus Book p. 161 #3 (Fingerstyle): Expressive 7-bar acoustic progression with altered C#7(#9)->C#7(b9) resolution.",
              measures: [
                { chord: "A2", notes: "CHORD:A2/q@all!A2, CHORD:A2/q@all!A2, CHORD:A2/q@all!A2, CHORD:A2/q@all!A2" },
                { chord: "FΔ7", notes: "CHORD:FΔ7/q@all!FΔ7, CHORD:FΔ7/q@all!FΔ7, CHORD:G2/q@all!G2, CHORD:G2/q@all!G2" },
                { chord: "F#m11", notes: "CHORD:F#m11/q@all!F#m11, CHORD:F#m11/q@all!F#m11, CHORD:F#m11/q@all!F#m11, CHORD:F#m11/q@all!F#m11" },
                { chord: "C#m7", notes: "CHORD:C#m7/q@all!C#m7, CHORD:C#m7/q@all!C#m7, CHORD:C#m7/q@all!C#m7, CHORD:C#m7/q@all!C#m7" },
                { chord: "Bm11", notes: "CHORD:Bm11/q@all!Bm11, CHORD:Bm11/q@all!Bm11, CHORD:Bm11/q@all!Bm11, CHORD:Bm11/q@all!Bm11" },
                { chord: "G#ø7", notes: "CHORD:G#ø7/q@all!G#ø7, CHORD:G#m11/q@all!G#m11, CHORD:C#7(#9)/q@all!C#7(#9), CHORD:C#7(b9)/q@all!C#7(b9)" },
                { chord: "F#m9", notes: "CHORD:F#m9/w@all!F#m9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w20-acoustic",
              keySignature: "E",
              session: 20,
              title: "Chord Bonus #4: Aggressive Acoustic (E2 - E/G# - Am9 - Bm11 - CΔ7 - D6/9 - E5, p. 161)",
              page: "Bonus p. 161",
              pdfPage: 161,
              timeSignature: [4, 4],
              bpm: { slow: 68, med: 90, goal: 112 },
              chord: "E2",
              chordsUsed: ["E2", "E/G#", "Am9", "Bm11", "CΔ7", "D6/9", "E5"],
              directions: "Bonus Book p. 161 #4 (Aggressive Acoustic): Drone open-string chords climbing E2 - E/G# - Am9 - Bm11 into CΔ7 - D6/9 - E5.",
              measures: [
                { chord: "E2", notes: "CHORD:E2/8@all[Down]!E2, CHORD:E2/8@all[Up]!E2, R/q, CHORD:E/G#/8@all[Down]!E/G#, CHORD:E/G#/8@all[Up]!E/G#, R/q" },
                { chord: "Am9", notes: "CHORD:Am9/8.@all[Down]!Am9, CHORD:Am9/16~@all[Up]!Am9, ~CHORD:Am9/8@all[Tie]!Am9, CHORD:Bm11/8~@all[Down]!Bm11, ~CHORD:Bm11/h@all[Tie]!Bm11" },
                { chord: "CΔ7", notes: "CHORD:CΔ7/8@all[Down]!CΔ7, CHORD:CΔ7/8@all[Up]!CΔ7, CHORD:CΔ7/q@all[Down]!CΔ7, CHORD:D6/9/q@all[Down]!D6/9, CHORD:D6/9/8@all[Down]!D6/9, CHORD:D6/9/8~@all[Up]!D6/9" },
                { chord: "E5", notes: "~CHORD:E5/w@all!E5" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w20-tritone",
              keySignature: "F",
              session: 20,
              title: "Chord Bonus #5: Tritone Augmented (Gm11 - C+/Gb - Fmaj7 - Cm11 - F+/B, p. 161)",
              page: "Bonus p. 161",
              pdfPage: 161,
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 110 },
              chord: "Gm11",
              chordsUsed: ["Gm11", "C+/Gb", "Fmaj7", "Cm11", "F+/B", "BbΔ7", "A+/Eb", "Dm7", "D+/Ab", "FΔ7"],
              directions: "Bonus Book p. 161 #5 (Tritone Augmented): Jazzy tritone-substituted augmented dominants over bass chromaticisms.",
              measures: [
                { chord: "Gm11", notes: "CHORD:Gm11/q@all!Gm11, CHORD:Gm11/q@all!Gm11, CHORD:C+/Gb/q@all!C+/Gb, CHORD:C+/Gb/q@all!C+/Gb" },
                { chord: "Fmaj7", notes: "CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7" },
                { chord: "Cm11", notes: "CHORD:Cm11/q@all!Cm11, CHORD:Cm11/q@all!Cm11, CHORD:F+/B/q@all!F+/B, CHORD:F+/B/q@all!F+/B" },
                { chord: "BbΔ7", notes: "CHORD:BbΔ7/q@all!BbΔ7, CHORD:BbΔ7/q@all!BbΔ7, CHORD:A+/Eb/q@all!A+/Eb, CHORD:A+/Eb/q@all!A+/Eb" },
                { chord: "Dm7", notes: "CHORD:Dm7/h@all!Dm7, CHORD:D+/Ab/h@all!D+/Ab" },
                { chord: "Gm11", notes: "CHORD:Gm11/h@all!Gm11, CHORD:C+/Gb/h@all!C+/Gb" },
                { chord: "FΔ7", notes: "CHORD:FΔ7/w@all!FΔ7" }
              ]
            })
          ]
        }
      ]
    }
  ];
}
