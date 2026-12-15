// PDF-Verified Curriculum Data: Bonus Workshop Book Sessions 16-20 (Book pp. 128-162)
// Transcribed directly from official Bonus Resources PDF pages.
// Note: Written fill-in-the-blank worksheet & Answer Key pages (pp. 143-145, 152-153, 163-187) are excluded from playable exercises.

export function getWorkshopSessions16to20(buildExerciseFromCurriculum) {
  return [
    // =========================================================================
    // WORKSHOP 16: BASIC & ADVANCED 16TH-NOTE STRUMMING (Book pp. 128-131)
    // =========================================================================
    {
      sessionNumber: 16,
      sessionTitle: "Workshop 16: 16th-Note Strumming Workouts",
      sessionSubtitle: "Bonus Basic & Advanced 16th-note syncopation patterns (Book pp. 130-131)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Basic & Advanced Strumming Workouts (Bonus pp. 130-131)",
          pdfPage: 130,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w16-p130-basic",
              session: 16,
              title: "Basic 16th-Note Strumming Ex. 1-6 (C Chord)",
              page: "Bonus p. 130",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 72, goal: 92 },
              chord: "C",
              chordsUsed: ["C"],
              directions: "Bonus Book p. 130 Ex. 1-6: Keep a loose wrist at 72+ BPM through quarters, eighths, sixteenths, and dotted-eighth ties on C.",
              measures: [
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C, CHORD:C/q@all[Down]!C" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/8@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/8.@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/8.@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C" },
                { chord: "C", notes: "CHORD:C/w@all[Down]!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w16-p131-adv",
              session: 16,
              title: "Advanced 16th-Note Strumming Ex. 1-4 (C-G-Am, A2-F#m11-D2, Cm7-Dm7-Ebmaj7, Bbmaj7-Cm11-Gm7)",
              page: "Bonus p. 131",
              timeSignature: [4, 4],
              bpm: { slow: 56, med: 72, goal: 92 },
              chord: "A2",
              chordsUsed: ["C", "G", "Am", "A2", "F#m11", "D2", "Cm7", "Dm7", "Ebmaj7", "Bbmaj7", "Cm11", "Gm7"],
              directions: "Bonus Book p. 131 Ex. 1-4: Combine open/barre chords and jazz-folk voicings across advanced 16th-note syncopations.",
              measures: [
                { chord: "C", notes: "CHORD:C/q@all[Down]!C, CHORD:C/8@all[Down]!C, CHORD:C/16@all[Down]!C, CHORD:C/16@all[Up]!C, CHORD:G/q@all[Down]!G, CHORD:G/8@all[Down]!G, CHORD:G/16@all[Down]!G, CHORD:G/16@all[Up]!G" },
                { chord: "Am", notes: "CHORD:Am/q@all[Down]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/16@all[Down]!Am, CHORD:Am/16@all[Up]~!Am, CHORD:Am/16@all[Tie]!Am, CHORD:Am/16@all[Up]!Am, CHORD:Am/8@all[Down]!Am, CHORD:Am/q@all[Down]!Am" },
                { chord: "A2", notes: "CHORD:A2/8.@all[Down]!A2, CHORD:A2/16@all[Up]!A2, CHORD:A2/8@all[Down]!A2, CHORD:A2/8@all[Up]!A2, CHORD:A2/q@all[Down]!A2, CHORD:A2/8@all[Down]!A2, CHORD:A2/16@all[Down]!A2, CHORD:A2/16@all[Up]!A2" },
                { chord: "F#m11", notes: "CHORD:F#m11/8.@all[Down]!F#m11, CHORD:F#m11/16@all[Up]!F#m11, CHORD:F#m11/8@all[Down]!F#m11, CHORD:F#m11/8@all[Up]!F#m11, CHORD:F#m11/q@all[Down]!F#m11, CHORD:F#m11/8@all[Down]!F#m11, CHORD:F#m11/16@all[Down]!F#m11, CHORD:F#m11/16@all[Up]!F#m11" },
                { chord: "D2", notes: "CHORD:D2/8.@all[Down]!D2, CHORD:D2/16@all[Up]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/8@all[Up]!D2, CHORD:D2/q@all[Down]!D2, CHORD:D2/8@all[Down]!D2, CHORD:D2/16@all[Down]!D2, CHORD:D2/16@all[Up]!D2" },
                { chord: "A2", notes: "CHORD:A2/w@all[Down]!A2" },
                { chord: "Cm7", notes: "CHORD:Cm7/8.@all[Down]!Cm7, CHORD:Cm7/16@all[Up]~!Cm7, CHORD:Cm7/8@all[Tie]!Cm7, CHORD:Dm7/8@all[Down]!Dm7, R/h" },
                { chord: "Ebmaj7", notes: "CHORD:Ebmaj7/8.@all[Down]!Ebmaj7, CHORD:Ebmaj7/16@all[Up]~!Ebmaj7, CHORD:Ebmaj7/8@all[Tie]!Ebmaj7, CHORD:Dm7/8@all[Down]!Dm7, R/h" },
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/16@all[Down]!Bbmaj7, CHORD:Bbmaj7/16@all[Up]!Bbmaj7, CHORD:Bbmaj7/16@all[Down]!Bbmaj7, CHORD:Bbmaj7/16@all[Up]!Bbmaj7, R/8, CHORD:Bbmaj7/8@all[Up]!Bbmaj7, CHORD:Bbmaj7/16@all[Down]!Bbmaj7, CHORD:Bbmaj7/16@all[Up]!Bbmaj7, R/8, CHORD:Bbmaj7/q@all[Down]!Bbmaj7" },
                { chord: "Cm11", notes: "CHORD:Cm11/q@all[Down]!Cm11, CHORD:Cm11/q@all[Down]!Cm11, CHORD:Gm7/q@all[Down]!Gm7, CHORD:Ebmaj7/q@all[Down]!Ebmaj7" },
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
              session: 17,
              title: "Three-Note-Per-String Scales in F (Forms 1 & 2)",
              page: "Bonus p. 134",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 110 },
              chord: "F",
              directions: "Bonus Book pp. 134-136: Play 3NPS Forms 1 and 2 in F Major ascending & descending.",
              measures: [
                // Form 1
                { chord: "F", notes: "F2/8@6:1:1, G2/8@6:3:2, A2/8@6:5:4, Bb2/8@5:1:1, C3/8@5:3:2, D3/8@5:5:4, E3/8@4:2:1, F3/8@4:3:2" },
                { chord: "F", notes: "G3/8@4:5:4, A3/8@3:2:1, Bb3/8@3:3:2, C4/8@3:5:4, D4/8@2:3:1, E4/8@2:5:3, F4/8@2:6:4, G4/8@1:3:1" },
                { chord: "F", notes: "A4/8@1:5:3, Bb4/q@1:6:4, Bb4/8@1:6:4, A4/8@1:5:3, G4/8@1:3:1, F4/8@2:6:4, E4/8@2:5:3" },
                { chord: "F", notes: "D4/8@2:3:1, C4/8@3:5:4, Bb3/8@3:3:2, A3/8@3:2:1, G3/8@4:5:4, F3/8@4:3:2, E3/8@4:2:1, D3/8@5:5:4" },
                // Form 2
                { chord: "F", notes: "G2/8@6:3:1, A2/8@6:5:2, Bb2/8@6:6:3, C3/8@5:3:1, D3/8@5:5:2, E3/8@5:7:4, F3/8@4:3:1, G3/8@4:5:2" },
                { chord: "F", notes: "A3/8@4:7:4, Bb3/8@3:3:1, C4/8@3:5:2, D4/8@3:7:4, E4/8@2:5:1, F4/8@2:6:2, G4/8@2:8:4, A4/8@1:5:1" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w17-3nps-d",
              session: 17,
              title: "Three-Note-Per-String Scales in D (Forms 3 & 4)",
              page: "Bonus p. 137",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 82, goal: 110 },
              chord: "D",
              directions: "Bonus Book pp. 137-139: Transposed 3NPS forms in D Major starting on 6th string F# (3rd Form, 2fr) and G (4th Form, 3fr).",
              measures: [
                { chord: "D", notes: "F#2/8@6:2:1, G2/8@6:3:2, A2/8@6:5:4, B2/8@5:2:1, C#3/8@5:4:3, D3/8@5:5:4, E3/8@4:2:1, F#3/8@4:4:2" },
                { chord: "D", notes: "G3/8@4:5:3, A3/8@3:2:1, B3/8@3:4:2, C#4/8@3:6:4, D4/8@2:3:1, E4/8@2:5:2, F#4/8@2:7:4, G4/8@1:3:1" },
                { chord: "D", notes: "G2/8@6:3:1, A2/8@6:5:2, B2/8@6:7:4, C#3/8@5:4:1, D3/8@5:5:2, E3/8@5:7:4, F#3/8@4:4:1, G3/8@4:5:2" },
                { chord: "D", notes: "A3/8@4:7:4, B3/8@3:4:1, C#4/8@3:6:2, D4/8@3:7:3, E4/8@2:5:1, F#4/8@2:7:2, G4/8@2:8:3, A4/8@1:5:1" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w17-3nps-bb-legato",
              session: 17,
              title: "Three-Note-Per-String in Bb (Hammer-Ons & Pull-Offs)",
              page: "Bonus p. 140",
              timeSignature: [4, 4],
              bpm: { slow: 60, med: 84, goal: 112 },
              chord: "Bb",
              directions: "Bonus Book pp. 140-142: Pick only the first note of each string and hammer-on ascending (5th Form), pull-off descending (6th Form).",
              measures: [
                { chord: "Bb", notes: "F2/8@6:1, G2/8@6:3, A2/8@6:5, Bb2/8@5:1, C3/8@5:3, D3/8@5:5, Eb3/8@4:1, F3/8@4:3" },
                { chord: "Bb", notes: "G3/8@4:5, A3/8@3:2, Bb3/8@3:3, C4/8@3:5, D4/8@2:3, Eb4/8@2:4, F4/8@2:6, G4/8@1:3" },
                { chord: "Bb", notes: "C5/8@1:8, Bb4/8@1:6, A4/8@1:5, G4/8@2:8, F4/8@2:6, Eb4/8@2:4, D4/8@3:7, C4/8@3:5" },
                { chord: "Bb", notes: "Bb3/8@3:3, A3/8@4:7, G3/8@4:5, F3/8@4:3, Eb3/8@5:6, D3/8@5:5, C3/8@5:3, Bb2/8@6:6" }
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
      sessionSubtitle: "Chord melody harmonization, color tones, ii-V substitutions & altered dominants (Book pp. 148-151)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Chord Melody & Jazz Harmony Upgrades (Bonus pp. 148-151)",
          pdfPage: 148,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w18-chord-melody",
              session: 18,
              title: "Chord Melody Exercises 1 & 2 (Dm7-G13-Cmaj7 & Gm7-Cm7-F9-Bb9-Eb)",
              page: "Bonus p. 148",
              timeSignature: [4, 4],
              bpm: { slow: 58, med: 76, goal: 96 },
              chord: "Dm7",
              chordsUsed: ["Dm7", "G13", "F/G", "Cmaj7", "C6", "Gm7", "Cm7", "F9", "Bb9", "Eb"],
              directions: "Bonus Book p. 148 Ex. 1-2: Harmonize simple jazz ii-V-I melodies with upper-structure chord voicings.",
              measures: [
                { chord: "Dm7", notes: "C5/q!Dm7, A4/q, G4/8, F4/8, E4/8!G13, E4/8~" },
                { chord: "F/G", notes: "~E4/q.!F/G, D4/8, G4/8!Cmaj7, A4/8, C5/8, G4/8!C6" },
                { chord: "Gm7", notes: "G4/8!Gm7, Bb4/8, C5/8, D5/8, Eb5/8, D5/8!Cm7, C5/8, Bb4/8" },
                { chord: "F9", notes: "A4/h!F9, G4/q.!Bb9, G4/8!Eb" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w18-color-tones",
              session: 18,
              title: "Adding Color Tones 1-4 (Bb, Eb, G & D Progressions)",
              page: "Bonus p. 149",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bbmaj7",
              chordsUsed: ["Bbmaj7", "Gm7", "Cm11", "F9", "Ebmaj9", "Fm9", "Gm11", "Abmaj13", "Gmaj7", "Em9", "Am9", "D9", "Dmaj9", "Em11", "F#m7", "Gmaj9"],
              directions: "Bonus Book p. 149 Ex. 1-4: Transform basic I-vi-ii-V progressions with maj7, maj9, m11, 9, and 13 color extensions.",
              measures: [
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/h@all!Bbmaj7, CHORD:Gm7/h@all!Gm7" },
                { chord: "Cm11", notes: "CHORD:Cm11/h@all!Cm11, CHORD:F9/h@all!F9" },
                { chord: "Ebmaj9", notes: "CHORD:Ebmaj9/h@all!Ebmaj9, CHORD:Fm9/h@all!Fm9" },
                { chord: "Gm11", notes: "CHORD:Gm11/h@all!Gm11, CHORD:Abmaj13/h@all!Abmaj13" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/h@all!Gmaj7, CHORD:Em9/h@all!Em9" },
                { chord: "Am9", notes: "CHORD:Am9/h@all!Am9, CHORD:D9/h@all!D9" },
                { chord: "Dmaj9", notes: "CHORD:Dmaj9/q@all!Dmaj9, CHORD:Dmaj9/q@all!Dmaj9, CHORD:Em11/q@all!Em11, CHORD:Em11/q@all!Em11" },
                { chord: "F#m7", notes: "CHORD:F#m7/q@all!F#m7, CHORD:F#m7/q@all!F#m7, CHORD:Gmaj9/q@all!Gmaj9, CHORD:Gmaj9/q@all!Gmaj9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w18-iiv-bonus",
              session: 18,
              title: "Adding ii-V & Dressing Dominant Chords (Bonus pp. 150-151)",
              page: "Bonus p. 150",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Bbmaj7",
              chordsUsed: ["Bbmaj7", "Fm7", "Bb7", "Ebmaj7", "Cm7", "F9", "Gmaj7", "F#ø", "B7", "Em7", "Am7", "D7", "Am9", "D9", "E9", "Bm9", "E13", "Amaj7", "C#ø7", "F#aug"],
              directions: "Bonus Book pp. 150-151: Insert secondary ii-V targets (Fm7-Bb7 -> Ebmaj7, F#ø-B7 -> Em7) and dress up dominants with E9, E13, and F#aug.",
              measures: [
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Bbmaj7/q@all!Bbmaj7, CHORD:Fm7/q@all!Fm7, CHORD:Bb7/q@all!Bb7" },
                { chord: "Ebmaj7", notes: "CHORD:Ebmaj7/q@all!Ebmaj7, CHORD:Ebmaj7/q@all!Ebmaj7, CHORD:Cm7/q@all!Cm7, CHORD:F9/q@all!F9" },
                { chord: "Bbmaj7", notes: "CHORD:Bbmaj7/w@all!Bbmaj7" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7, CHORD:F#ø/q@all!F#ø, CHORD:B7/q@all!B7" },
                { chord: "Em7", notes: "CHORD:Em7/q@all!Em7, CHORD:Em7/q@all!Em7, CHORD:Am7/q@all!Am7, CHORD:D7/q@all!D7" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/w@all!Gmaj7" },
                { chord: "Am9", notes: "CHORD:Am9/q@all!Am9, CHORD:Am9/q@all!Am9, CHORD:D9/q@all!D9, CHORD:D9/q@all!D9" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/q@all!Gmaj7, CHORD:Gmaj7/q@all!Gmaj7, CHORD:E9/q@all!E9, CHORD:E9/q@all!E9" },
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
              title: "Building a Solo Progression (CD #5 Track 8 Form)",
              page: "Bonus p. 157",
              timeSignature: [4, 4],
              bpm: { slow: 75, med: 98, goal: 120 },
              chord: "Cmaj7",
              chordsUsed: ["Cmaj7", "E7", "A7", "Dm", "Am", "D7", "Dm7", "G7", "F", "Fm"],
              directions: "Bonus Book pp. 156-157: Play Roots, 3rds, 5ths, 7ths, and lower/upper approach notes across every bar of the full 32-bar form.",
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
                { chord: "F", notes: "CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F, CHORD:F/q@all!F" },
                { chord: "Fm", notes: "CHORD:Fm/q@all!Fm, CHORD:Fm/q@all!Fm, CHORD:Fm/q@all!Fm, CHORD:Fm/q@all!Fm" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7, CHORD:Cmaj7/q@all!Cmaj7" },
                { chord: "A7", notes: "CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7, CHORD:A7/q@all!A7" },
                { chord: "Dm7", notes: "CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7, CHORD:Dm7/q@all!Dm7" },
                { chord: "G7", notes: "CHORD:G7/q@all!G7, CHORD:G7/q@all!G7, CHORD:G7/q@all!G7, CHORD:G7/q@all!G7" },
                { chord: "Cmaj7", notes: "CHORD:Cmaj7/w@all!Cmaj7" }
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
      sessionSubtitle: "Jazz, Latin Jazz, Fingerstyle, Acoustic & Tritone Augmented progressions (Book p. 161)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Chord Bonus Exercises 1-5 (Bonus p. 161)",
          pdfPage: 161,
          exercises: [
            buildExerciseFromCurriculum({
              id: "w20-jazz",
              session: 20,
              title: "Chord Bonus 1: Jazz (Gmaj7 - G#o7 - Am7 - Bbo7 - Bm7 - E7(b9) - C/D)",
              page: "Bonus p. 161",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 88, goal: 112 },
              chord: "Gmaj7",
              chordsUsed: ["Gmaj7", "G#o7", "Am7", "Bbo7", "Bm7", "E7(b9)", "C/D"],
              directions: "Bonus Book p. 161 Ex. 1 (Jazz): Diminished passing chords ascending through Gmaj7 -> G#o7 -> Am7 -> Bbo7 -> Bm7 -> E7(b9) -> Am7 -> C/D.",
              measures: [
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/h@all!Gmaj7, CHORD:G#o7/h@all!G#o7" },
                { chord: "Am7", notes: "CHORD:Am7/h@all!Am7, CHORD:Bbo7/h@all!Bbo7" },
                { chord: "Bm7", notes: "CHORD:Bm7/h@all!Bm7, CHORD:E7(b9)/h@all!E7(b9)" },
                { chord: "Am7", notes: "CHORD:Am7/h@all!Am7, CHORD:C/D/h@all!C/D" },
                { chord: "Gmaj7", notes: "CHORD:Gmaj7/w@all!Gmaj7" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w20-latin-jazz",
              session: 20,
              title: "Chord Bonus 2: Latin Jazz (Em9 - A13 - Dm9 - G13 - F#ø7 - Baug)",
              page: "Bonus p. 161",
              timeSignature: [4, 4],
              bpm: { slow: 70, med: 92, goal: 115 },
              chord: "Em9",
              chordsUsed: ["Em9", "A13", "Dm9", "G13", "F#ø7", "Baug"],
              directions: "Bonus Book p. 161 Ex. 2 (Latin Jazz): Sophisticated 9th/13th voice leading and minor turnaround to Em9.",
              measures: [
                { chord: "Em9", notes: "CHORD:Em9/q@all!Em9, CHORD:Em9/q@all!Em9, CHORD:Em9/q@all!Em9, CHORD:Em9/q@all!Em9" },
                { chord: "A13", notes: "CHORD:A13/q@all!A13, CHORD:A13/q@all!A13, CHORD:A13/q@all!A13, CHORD:A13/q@all!A13" },
                { chord: "Em9", notes: "CHORD:Em9/q@all!Em9, CHORD:Em9/q@all!Em9, CHORD:Em9/q@all!Em9, CHORD:Em9/q@all!Em9" },
                { chord: "A13", notes: "CHORD:A13/q@all!A13, CHORD:A13/q@all!A13, CHORD:A13/q@all!A13, CHORD:A13/q@all!A13" },
                { chord: "Dm9", notes: "CHORD:Dm9/q@all!Dm9, CHORD:Dm9/q@all!Dm9, CHORD:Dm9/q@all!Dm9, CHORD:Dm9/q@all!Dm9" },
                { chord: "G13", notes: "CHORD:G13/q@all!G13, CHORD:G13/q@all!G13, CHORD:G13/q@all!G13, CHORD:G13/q@all!G13" },
                { chord: "Dm9", notes: "CHORD:Dm9/q@all!Dm9, CHORD:Dm9/q@all!Dm9, CHORD:Dm9/q@all!Dm9, CHORD:Dm9/q@all!Dm9" },
                { chord: "F#ø7", notes: "CHORD:F#ø7/h@all!F#ø7, CHORD:Baug/h@all!Baug" },
                { chord: "Em9", notes: "CHORD:Em9/w@all!Em9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w20-fingerstyle",
              session: 20,
              title: "Chord Bonus 3: Fingerstyle (A2 - FΔ7 - G2 - F#m11 - C#m7 - G#m11 - C#7)",
              page: "Bonus p. 161",
              timeSignature: [4, 4],
              bpm: { slow: 65, med: 86, goal: 108 },
              chord: "A2",
              chordsUsed: ["A2", "FΔ7", "G2", "F#m11", "C#m7", "Bm11", "G#ø7", "G#m11", "C#7(#9)", "C#7(b9)", "F#m9"],
              directions: "Bonus Book p. 161 Ex. 3 (Fingerstyle): Expressive acoustic progression featuring altered C#7(#9)->C#7(b9) resolution.",
              measures: [
                { chord: "A2", notes: "CHORD:A2/q@all!A2, CHORD:A2/q@all!A2, CHORD:FΔ7/q@all!FΔ7, CHORD:G2/q@all!G2" },
                { chord: "F#m11", notes: "CHORD:F#m11/q@all!F#m11, CHORD:F#m11/q@all!F#m11, CHORD:F#m11/q@all!F#m11, CHORD:F#m11/q@all!F#m11" },
                { chord: "C#m7", notes: "CHORD:C#m7/q@all!C#m7, CHORD:C#m7/q@all!C#m7, CHORD:Bm11/q@all!Bm11, CHORD:Bm11/q@all!Bm11" },
                { chord: "G#ø7", notes: "CHORD:G#ø7/q@all!G#ø7, CHORD:G#m11/q@all!G#m11, CHORD:C#7(#9)/q@all!C#7(#9), CHORD:C#7(b9)/q@all!C#7(b9)" },
                { chord: "F#m9", notes: "CHORD:F#m9/w@all!F#m9" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "w20-acoustic-tritone",
              session: 20,
              title: "Chord Bonus 4 & 5: Aggressive Acoustic & Tritone Augmented",
              page: "Bonus p. 161",
              timeSignature: [4, 4],
              bpm: { slow: 68, med: 90, goal: 112 },
              chord: "E2",
              chordsUsed: ["E2", "E/G#", "Am9", "Bm11", "CΔ7", "D6/9", "E5", "Gm11", "C+/Gb", "Fmaj7", "Cm11", "F+/B", "BbΔ7", "A+/Eb", "Dm7", "D+/Ab", "FΔ7"],
              directions: "Bonus Book p. 161 Ex. 4-5: Drone-based open voicings (E2 - E/G# - Am9 - Bm11 - CΔ7 - D6/9 - E5) plus tritone-substituted augmented chords (C+/Gb, F+/B, A+/Eb, D+/Ab).",
              measures: [
                { chord: "E2", notes: "CHORD:E2/q@all!E2, R/q, CHORD:E/G#/q@all!E/G#, R/q" },
                { chord: "Am9", notes: "CHORD:Am9/q.@all!Am9, CHORD:Bm11/8@all~!Bm11, CHORD:Bm11/h@all!Bm11" },
                { chord: "CΔ7", notes: "CHORD:CΔ7/h@all!CΔ7, CHORD:D6/9/h@all!D6/9" },
                { chord: "E5", notes: "CHORD:E5/w@all!E5" },
                { chord: "Gm11", notes: "CHORD:Gm11/q@all!Gm11, CHORD:Gm11/q@all!Gm11, CHORD:C+/Gb/q@all!C+/Gb, CHORD:C+/Gb/q@all!C+/Gb" },
                { chord: "Fmaj7", notes: "CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7, CHORD:Fmaj7/q@all!Fmaj7" },
                { chord: "Cm11", notes: "CHORD:Cm11/q@all!Cm11, CHORD:Cm11/q@all!Cm11, CHORD:F+/B/q@all!F+/B, CHORD:F+/B/q@all!F+/B" },
                { chord: "BbΔ7", notes: "CHORD:BbΔ7/h@all!BbΔ7, CHORD:A+/Eb/h@all!A+/Eb" },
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
