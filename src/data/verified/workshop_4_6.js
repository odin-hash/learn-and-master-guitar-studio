export function getWorkshopSessions4to6(buildExerciseFromCurriculum) {
  const qStrum = (chord, strRange = "all", dir = "Down") =>
    `CHORD:${chord}/q@${strRange}[${dir}]`;
  const eStrum = (chord, strRange = "all", dir = "Down") =>
    `CHORD:${chord}/8@${strRange}[${dir}]`;
  const hDiamond = (chord, strRange = "all") =>
    `CHORD:${chord}/h@${strRange}[Down]`;

  const fourQuarters = (chord, strRange = "all") => ({
    chord,
    notes: [qStrum(chord, strRange), qStrum(chord, strRange), qStrum(chord, strRange), qStrum(chord, strRange)].join(", ")
  });

  const qAndFourEighths = (chord, strRange = "all") => ({
    chord,
    notes: `${qStrum(chord, strRange)}, ${qStrum(chord, strRange)}, ${eStrum(chord, strRange, "Down")}, ${eStrum(chord, strRange, "Up")}, ${eStrum(chord, strRange, "Down")}, ${eStrum(chord, strRange, "Up")}`
  });

  const qEighthsRest = (chord, strRange = "all") => ({
    chord,
    notes: `${qStrum(chord, strRange)}, ${eStrum(chord, strRange, "Down")}, ${eStrum(chord, strRange, "Up")}, R/q, R/q`
  });

  const pat1 = (chord, strRange = "all") => ({
    chord,
    notes: `CHORD:${chord}/q@${strRange}[Down], CHORD:${chord}/8@${strRange}[Down], CHORD:${chord}/8~@${strRange}[Up], ~CHORD:${chord}/8@${strRange}, CHORD:${chord}/8@${strRange}[Up], CHORD:${chord}/q@${strRange}[Down]`
  });

  const pat2 = (chord, strRange = "all") => ({
    chord,
    notes: `CHORD:${chord}/8@${strRange}[Down], CHORD:${chord}/8@${strRange}[Up], CHORD:${chord}/8@${strRange}[Down], CHORD:${chord}/8~@${strRange}[Up], ~CHORD:${chord}/8@${strRange}, CHORD:${chord}/8@${strRange}[Up], CHORD:${chord}/q@${strRange}[Down]`
  });

  const pat3 = (chord, strRange = "all") => ({
    chord,
    notes: `CHORD:${chord}/8@${strRange}[Down], CHORD:${chord}/8~@${strRange}[Up], ~CHORD:${chord}/8@${strRange}, CHORD:${chord}/8~@${strRange}[Up], ~CHORD:${chord}/8@${strRange}, CHORD:${chord}/8@${strRange}[Up], CHORD:${chord}/q@${strRange}[Down]`
  });

  return [
    {
      sessionNumber: 4,
      sessionTitle: "Workshop 4: Notes on the 5th & 6th Strings",
      sessionSubtitle: "5th String (p. 31-32), 6th String (p. 33-34), Sharps/Flats/Naturals (p. 35), Fur Elise (p. 36), The Entertainer (p. 37) & Am/E Chords (p. 38)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Fifth String & More Fifth String Exercises (Bonus Book p. 31-32)",
          pdfPage: 31,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w4-s5",
              title: "Fifth String Exercise 1 (7 Bars: A, B, C, p. 31)",
              description: "Bonus Book p. 31 #1: Half notes, quarter notes, and whole note on the 5th string (A open, B 2nd fret, C 3rd fret).",
              pdfPage: 31,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["5th String A, B, C", "Half & Quarter Notes"],
              measures: [
                "A2/h@5:0, B2/h@5:2",
                "A2/h@5:0, C3/h@5:3",
                "B2/h@5:2, C3/h@5:3",
                "C3/h@5:3, B2/h@5:2",
                "A2/q@5:0, B2/q@5:2, A2/q@5:0, C3/q@5:3",
                "A2/q@5:0, B2/q@5:2, A2/q@5:0, C3/q@5:3",
                "A2/w@5:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s5-ex2",
              title: "Fifth String Exercise 2: Eighth Pairs (4 Bars, p. 31)",
              description: "Bonus Book p. 31 #2: Quarter & eighth-note alternating patterns on A, B, and C.",
              pdfPage: 31,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["5th String Eighths", "Alternate Picking"],
              measures: [
                "C3/q@5:3, A2/q@5:0, C3/q@5:3, A2/q@5:0",
                "C3/8@5:3, A2/8@5:0, C3/8@5:3, B2/8@5:2, C3/8@5:3, A2/8@5:0, C3/8@5:3, B2/8@5:2",
                "A2/q@5:0, B2/8@5:2, C3/8@5:3, B2/q@5:2, C3/8@5:3, B2/8@5:2",
                "A2/8@5:0, B2/8@5:2, C3/8@5:3, B2/8@5:2, A2/h@5:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s5-ex3",
              title: "Fifth String Exercise 3: Strings 5-1 Scale Ascent & Descent (p. 31)",
              description: "Bonus Book p. 31 #3: Smooth scale climb from 5th-string A2 up to 1st-string G4 and back down to A2.",
              pdfPage: 31,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 86,
              concepts: ["Strings 1-5 Scale", "Eighths & Quarters"],
              measures: [
                "A2/8@5:0, B2/8@5:2, C3/8@5:3, D3/8@4:0, E3/8@4:2, F3/8@4:3, G3/8@3:0, A3/8@3:2",
                "B3/8@2:0, C4/8@2:1, D4/8@2:3, E4/8@1:0, F4/8@1:1, G4/8@1:3, G4/q@1:3",
                "G4/8@1:3, F4/8@1:1, E4/8@1:0, D4/8@2:3, C4/8@2:1, B3/8@2:0, A3/8@3:2, G3/8@3:0",
                "F3/q@4:3, E3/q@4:2, D3/q@4:0, C3/q@5:3",
                "B2/q@5:2, A2/q@5:0, A2/h@5:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s5-ex4",
              title: "Fifth String Exercise 4: Descending Sequence Strings 1-5 (p. 31)",
              description: "Bonus Book p. 31 #4: Descending stepwise groups from 1st-string G4 down to 5th-string A2.",
              pdfPage: 31,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 86,
              concepts: ["Descending Sequences", "String Crossing"],
              measures: [
                "G4/8@1:3, E4/8@1:0, F4/8@1:1, D4/8@2:3, E4/8@1:0, C4/8@2:1, D4/8@2:3, B3/8@2:0",
                "C4/8@2:1, A3/8@3:2, B3/8@2:0, G3/8@3:0, A3/8@3:2, F3/8@4:3, G3/8@3:0, E3/8@4:2",
                "F3/8@4:3, D3/8@4:0, E3/8@4:2, C3/8@5:3, D3/8@4:0, B2/8@5:2, C3/8@5:3, A2/8@5:0",
                "A2/8@5:0, B2/8@5:2, E3/8@4:2, B2/8@5:2, A2/h@5:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s5-more",
              title: "More Fifth String Exercise 1: Ties & Half Rests (p. 32)",
              description: "Bonus Book p. 32 #1: Watch closely for ties across Beat 3 and the Beat 1–2 half rest in Bar 4.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Ties", "Half & Eighth Notes", "Sight-Reading"],
              measures: [
                "A2/q@5:0, A2/8@5:0, A2/8~@5:0, ~A2/h@5:0",
                "B2/q@5:2, B2/8@5:2, B2/8~@5:2, ~B2/h@5:2",
                "B2/q.@5:2, C3/8@5:3, B2/h@5:2",
                "R/h, A2/8@5:0, B2/8@5:2, A2/q@5:0",
                "A2/8@5:0, A2/8@5:0, B2/8@5:2, B2/8@5:2, C3/8@5:3, C3/8@5:3, B2/8@5:2, B2/8@5:2",
                "A2/w@5:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s5-more6",
              title: "More Fifth String Exercise 6 (3/4 Dotted Quarter Drill, p. 32)",
              description: "Bonus Book p. 32 #6: Dotted quarter + eighth + quarter leaps across Strings 5, 4, 3, and 2.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["3/4 Meter", "Dotted Quarter + Eighth", "String Skips"],
              measures: [
                "A2/q.@5:0, E3/8@4:2, A3/q@3:2",
                "B2/q.@5:2, G3/8@3:0, B3/q@2:0",
                "C3/q.@5:3, A3/8@3:2, D4/q@2:3",
                "A2/q.@5:0, E3/8@4:2, A3/q@3:2"
              ]
            })
          ]
        },
        {
          topicTitle: "Sixth String & More Sixth String Exercises (Bonus Book p. 33-34)",
          pdfPage: 33,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w4-s6",
              title: "Sixth String Exercise 1 (6 Bars: E, F, G, p. 33)",
              description: "Bonus Book p. 33 #1: Half, quarter, eighth, and whole notes on Low E (0), F (1), and G (3).",
              pdfPage: 33,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["6th String E, F, G", "Rhythmic Subdivision"],
              measures: [
                "E2/h@6:0, F2/h@6:1",
                "G2/h@6:3, F2/h@6:1",
                "E2/q@6:0, F2/q@6:1, G2/q@6:3, F2/q@6:1",
                "E2/q@6:0, E2/8@6:0, E2/8@6:0, E2/h@6:0",
                "F2/q@6:1, F2/8@6:1, F2/8@6:1, F2/h@6:1",
                "G2/q@6:3, G2/8@6:3, G2/8@6:3, F2/q@6:1, F2/8@6:1, F2/8@6:1",
                "E2/w@6:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-ex2",
              title: "Sixth String Exercise 2: Syncopated Rests (4 Bars, p. 33)",
              description: "Bonus Book p. 33 #2: Eighth pairs, quarter rests, and eighth rests on Low E, F, and G.",
              pdfPage: 33,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 84,
              concepts: ["Eighth Rests", "6th String"],
              measures: [
                "F2/8@6:1, G2/8@6:3, F2/8@6:1, G2/8@6:3, E2/q@6:0, R/q",
                "E2/8@6:0, F2/8@6:1, G2/q@6:3, R/8, G2/8@6:3, R/8, G2/8@6:3",
                "R/q, G2/8@6:3, G2/8@6:3, R/8, G2/8@6:3, R/8, F2/8@6:1",
                "R/q, E2/8@6:0, E2/8@6:0, R/8, E2/8@6:0, E2/8@6:0, E2/8@6:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-ex3",
              title: "Sixth String Exercise 3: Full 6-String Scale Climb (5 Bars, p. 33)",
              description: "Bonus Book p. 33 #3: Quarter-note scale ascent across all 6 strings with two ending G2 hits.",
              pdfPage: 33,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 92,
              concepts: ["All 6 Strings", "First Position Fluency"],
              measures: [
                "E2/q@6:0, F2/q@6:1, G2/q@6:3, A2/q@5:0",
                "B2/q@5:2, C3/q@5:3, D3/q@4:0, E3/q@4:2",
                "F3/q@4:3, G3/q@3:0, A3/q@3:2, B3/q@2:0",
                "C4/q@2:1, D4/q@2:3, E4/q@1:0, F4/q@1:1",
                "G4/q@1:3, F4/q@1:1, D4/q@2:3, B3/q@2:0",
                "G3/q@3:0, R/q, G2/q@6:3, G2/q@6:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-ex4",
              title: "Sixth String Exercise 4: Dotted Quarter Syncopations Strings 4-6 (p. 33)",
              description: "Bonus Book p. 33 #4: Dotted-quarter + eighth groove across Bass Strings 4, 5, and 6.",
              pdfPage: 33,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 84,
              concepts: ["Dotted Quarter + Eighth", "Bass Strings"],
              measures: [
                "G2/q.@6:3, B2/8@5:2, D3/q.@4:0, B2/8@5:2",
                "E2/q.@6:0, C3/8@5:3, E3/q.@4:2, C3/8@5:3",
                "G2/q.@6:3, D3/8@4:0, G3/q.@3:0, D3/8@4:0",
                "G2/8@6:3, G2/8@6:3, R/8, G2/8@6:3, R/8, G2/8@6:3, R/q"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-more",
              title: "More Sixth String Exercise 2: 2-Octave Eighth Run (p. 34)",
              description: "Bonus Book p. 34 #2 & #3: Ascending and descending 6-string eighth-note run.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 88,
              concepts: ["2-Octave Ascending Scale", "Sight-Reading"],
              measures: [
                "C3/8@5:3, E2/8@6:0, F2/8@6:1, G2/8@6:3, A2/8@5:0, B2/8@5:2, C3/8@5:3, D3/8@4:0",
                "D3/8@4:0, E2/8@6:0, G2/8@6:3, A2/8@5:0, B2/8@5:2, C3/8@5:3, D3/8@4:0, E3/8@4:2",
                "A3/8@3:2, C3/8@5:3, D3/8@4:0, E3/8@4:2, F3/8@4:3, G3/8@3:0, A3/8@3:2, B3/8@2:0",
                "D4/8@2:3, G2/8@6:3, B2/8@5:2, D3/8@4:0, G3/8@3:0, B3/8@2:0, G3/q@3:0",
                "R/w"
              ]
            })
          ]
        },
        {
          topicTitle: "Sharps, Flats & Naturals Drills (Bonus Book p. 35)",
          pdfPage: 35,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w4-accidentals",
              title: "Sharps, Flats & Naturals #1: F Major Scale (Bb, p. 35)",
              description: "Bonus Book p. 35 #1: Two-octave F major scale with Bb (6th string 6th? No, Open Position: Bb2=5:1, Bb3=3:3).",
              pdfPage: 35,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 90,
              concepts: ["F Major Scale (Bb)", "Accidentals"],
              measures: [
                "F2/q@6:1, G2/q@6:3, A2/q@5:0, Bb2/q@5:1",
                "C3/q@5:3, D3/q@4:0, E3/q@4:2, F3/q@4:3",
                "G3/q@3:0, A3/q@3:2, Bb3/q@3:3, C4/q@2:1",
                "D4/q@2:3, E4/q@1:0, F4/q@1:1, G4/q@1:3",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0, D4/q@2:3",
                "C4/q@2:1, Bb3/q@3:3, A3/q@3:2, G3/q@3:0",
                "F3/q@4:3, E3/q@4:2, D3/q@4:0, C3/q@5:3",
                "Bb2/q@5:1, A2/q@5:0, G2/q@6:3, F2/q@6:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-acc-2",
              title: "Sharps, Flats & Naturals #2: G Major Scale (F#, p. 35)",
              description: "Bonus Book p. 35 #2: G major scale using F#2 (6:2), F#3 (4:4), and F#4 (1:2).",
              pdfPage: 35,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 90,
              concepts: ["G Major Scale (F#)", "Accidentals"],
              measures: [
                "F#2/q@6:2, G2/q@6:3, A2/q@5:0, B2/q@5:2",
                "C3/q@5:3, D3/q@4:0, E3/q@4:2, F#3/q@4:4",
                "G3/q@3:0, A3/q@3:2, B3/q@2:0, C4/q@2:1",
                "D4/q@2:3, E4/q@1:0, F#4/q@1:2, G4/q@1:3",
                "G4/q@1:3, F#4/q@1:2, E4/q@1:0, D4/q@2:3",
                "C4/q@2:1, B3/q@2:0, A3/q@3:2, G3/q@3:0",
                "F#3/q@4:4, E3/q@4:2, D3/q@4:0, C3/q@5:3",
                "B2/q@5:2, A2/q@5:0, G2/q@6:3, F#2/q@6:2"
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs: Fur Elise, The Entertainer & Am/E Chords (Bonus Book p. 36-38)",
          pdfPage: 36,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w4-song-fur-elise",
              title: "Song: Fur Elise (3/4 Time, p. 36)",
              description: "Bonus Book p. 36: Beethoven's classic arranged in 3/4 time with Am, E, C, G chords and 1st/2nd endings written out.",
              pdfPage: 36,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 72,
              goalBpm: 108,
              concepts: ["3/4 Eighth Runs", "Accidentals (D#, G#)", "Am & E Chords"],
              measures: [
                "R/h, E4/8@1:0, D#4/8@2:4",
                "E4/8@1:0, D#4/8@2:4, E4/8@1:0, B3/8@2:0, D4/8@2:3, C4/8@2:1",
                { chord: "Am", notes: "A3/q.@3:2, C3/8@5:3, E3/8@4:2, A3/8@3:2" },
                { chord: "E", notes: "B3/q@2:0, R/8, E3/8@4:2, G#3/8@3:1, B3/8@2:0" },
                { chord: "Am", notes: "C4/q@2:1, R/q, E4/8@1:0, D#4/8@2:4" },
                "E4/8@1:0, D#4/8@2:4, E4/8@1:0, B3/8@2:0, D4/8@2:3, C4/8@2:1",
                { chord: "Am", notes: "A3/q.@3:2, C3/8@5:3, E3/8@4:2, A3/8@3:2" },
                { chord: "E", notes: "B3/q@2:0, R/8, E3/8@4:2, C4/8@2:1, B3/8@2:0" },
                { chord: "Am", notes: "A3/q@3:2, R/8, B3/8@2:0, C4/8@2:1, D4/8@2:3" },
                { chord: "C", notes: "E4/q.@1:0, G3/8@3:0, F4/8@1:1, E4/8@1:0" },
                { chord: "G", notes: "D4/q.@2:3, F3/8@4:3, E4/8@1:0, D4/8@2:3" },
                { chord: "Am", notes: "C4/q.@2:1, E3/8@4:2, D4/8@2:3, C4/8@2:1" },
                { chord: "E", notes: "B3/h.~@2:0" },
                "~B3/h@2:0, E4/8@1:0, D#4/8@2:4",
                "E4/8@1:0, D#4/8@2:4, E4/8@1:0, B3/8@2:0, D4/8@2:3, C4/8@2:1",
                { chord: "Am", notes: "A3/q.@3:2, C3/8@5:3, E3/8@4:2, A3/8@3:2" },
                { chord: "E", notes: "B3/q@2:0, R/8, E3/8@4:2, G#3/8@3:1, B3/8@2:0" },
                { chord: "Am", notes: "C4/q@2:1, R/q, E4/8@1:0, D#4/8@2:4" },
                "E4/8@1:0, D#4/8@2:4, E4/8@1:0, B3/8@2:0, D4/8@2:3, C4/8@2:1",
                { chord: "Am", notes: "A3/q.@3:2, C3/8@5:3, E3/8@4:2, A3/8@3:2" },
                { chord: "E", notes: "B3/q@2:0, R/8, E3/8@4:2, C4/8@2:1, B3/8@2:0" },
                { chord: "Am", notes: "A3/q@3:2, R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-song-entertainer",
              title: "Song: The Entertainer (4/4 Ragtime, p. 37)",
              description: "Bonus Book p. 37: Scott Joplin's classic arranged in C (Beat 4 pickup D3/D#3) with C, C7, F, D7, G7, and Fm chords.",
              pdfPage: 37,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 108,
              concepts: ["Ragtime Syncopation", "Ties", "C, C7, F, Fm, D7, G7"],
              measures: [
                "R/h., D3/8@4:0, D#3/8@4:1",
                { chord: "C", notes: "E3/8@4:2, C4/q@2:1, E3/8@4:2, C4/q@2:1!C7, E3/8@4:2, C4/8~@2:1" },
                { chord: "F", notes: "~C4/q@2:1, R/q, R/8, C4/8@2:1, D4/8@2:3, D#4/8@2:4" },
                { chord: "C", notes: "E4/8@1:0, C4/8@2:1, D4/8@2:3, E4/8~@1:0, ~E4/8@1:0, B3/8@2:0!G7, D4/q@2:3" },
                { chord: "C", notes: "C4/q@2:1, R/h, D3/8@4:0, D#3/8@4:1" },
                { chord: "C", notes: "E3/8@4:2, C4/q@2:1, E3/8@4:2, C4/q@2:1!C7, E3/8@4:2, C4/8~@2:1" },
                { chord: "F", notes: "~C4/q@2:1, R/h, A3/8@3:2, G3/8@3:0" },
                { chord: "D7", notes: "F#3/8@4:4, A3/8@3:2, C4/8@2:1, E4/8~@1:0, ~E4/8@1:0, D4/8@2:3, C4/8@2:1, A3/8@3:2" },
                { chord: "G7", notes: "D4/q@2:3, R/h, D3/8@4:0, D#3/8@4:1" },
                { chord: "C", notes: "E3/8@4:2, C4/q@2:1, E3/8@4:2, C4/q@2:1!C7, E3/8@4:2, C4/8~@2:1" },
                { chord: "F", notes: "~C4/q@2:1, R/q, R/8, C4/8@2:1, D4/8@2:3, D#4/8@2:4" },
                { chord: "C", notes: "E4/8@1:0, C4/8@2:1, D4/8@2:3, E4/8~@1:0, ~E4/8@1:0, B3/8@2:0!G7, D4/q@2:3" },
                { chord: "C", notes: "C4/q@2:1, R/h, C4/8@2:1, D4/8@2:3" },
                { chord: "C", notes: "E4/8@1:0, C4/8@2:1, D4/8@2:3, E4/8~@1:0!C7, ~E4/8@1:0, C4/8@2:1, D4/8@2:3, E4/8~@1:0" },
                { chord: "F", notes: "~E4/8@1:0, C4/8@2:1, D4/8@2:3, E4/8~@1:0!Fm, ~E4/8@1:0, C4/8@2:1, D4/8@2:3, C4/8@2:1" },
                { chord: "C", notes: "E4/8@1:0, C4/8@2:1, B3/8@2:0!G7, D4/8@2:3, C4/h@2:1!C" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-ch-am-e",
              title: "Am & E Chord Exercise (Full, 4-Note, or 3-Note Voicings, p. 38)",
              description: "Bonus Book p. 38: 2 measures Am (5 strings), 2 measures E (6 strings). Switch Fretboard mode for Full, 4-Note, or 3-Note shapes.",
              pdfPage: 38,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Am & E Chords", "4-Note / 3-Note Shapes"],
              measures: [
                fourQuarters("Am", "5-1"),
                fourQuarters("Am", "5-1"),
                fourQuarters("E", "all"),
                fourQuarters("E", "all")
              ]
            })
          ]
        }
      ]
    },
    {
      sessionNumber: 5,
      sessionTitle: "Workshop 5: Basic Open Chords",
      sessionSubtitle: "Open Chord Drills (p. 41-44), He's a Jolly Good Fellow (p. 45) & Turkey in the Straw (p. 46)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "The C, G7, Am, E & Dm Chords (Bonus Book p. 41)",
          pdfPage: 41,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w5-grp1",
              title: "Group 1 Exercise 1: C & G7 (Q, Q, 8,8, 8,8 | Rest, p. 41)",
              description: "Bonus Book p. 41 #1: Strum C (5 strings) -> Whole rest -> G7 (6 strings) -> Whole rest.",
              pdfPage: 41,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["C & G7", "Quarter + Eighth Strums"],
              measures: [
                qAndFourEighths("C", "5-1"),
                "R/w",
                qAndFourEighths("G7", "all"),
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp1-2",
              title: "Group 1 Exercise 2: Am & E (Q, 8,8, Q, Rest, p. 41)",
              description: "Bonus Book p. 41 #2: 2 bars Am (Q, 8-8, Q, R/q) -> 2 bars E.",
              pdfPage: 41,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 64,
              goalBpm: 92,
              concepts: ["Am & E", "Beat 4 Rest"],
              measures: [
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/q@5-1[Down], R/q" },
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/q@5-1[Down], R/q" },
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:E/8@all[Down], CHORD:E/8@all[Up], CHORD:E/q@all[Down], R/q" },
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:E/8@all[Down], CHORD:E/8@all[Up], CHORD:E/q@all[Down], R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp1-3",
              title: "Group 1 Exercise 3: Dm & Am Half-Diamond Strums (p. 41)",
              description: "Bonus Book p. 41 #3: Two quarters + Beat 3 half-diamond strum (2 bars Dm, 2 bars Am).",
              pdfPage: 41,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 64,
              goalBpm: 92,
              concepts: ["Dm (4-String)", "Am (5-String)"],
              measures: [
                { chord: "Dm", notes: "CHORD:Dm/q@4-1[Down], CHORD:Dm/q@4-1[Down], CHORD:Dm/h@4-1[Down]" },
                { chord: "Dm", notes: "CHORD:Dm/q@4-1[Down], CHORD:Dm/q@4-1[Down], CHORD:Dm/h@4-1[Down]" },
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], CHORD:Am/q@5-1[Down], CHORD:Am/h@5-1[Down]" },
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], CHORD:Am/q@5-1[Down], CHORD:Am/h@5-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp1-4",
              title: "Group 1 Exercise 4: C - G7 - C - G7 Half Rest Switches (p. 41)",
              description: "Bonus Book p. 41 #4: Two quarter strums + half rest on Beats 3–4.",
              pdfPage: 41,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["C & G7", "Half Rest Prep"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], R/h" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], R/h" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], R/h" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp1-6",
              title: "Group 1 Exercise 6: C - Am - Dm - G7 (p. 41)",
              description: "Bonus Book p. 41 #6: Quarter, eighth pair, half rest through C, Am, Dm, G7.",
              pdfPage: 41,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["C - Am - Dm - G7"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], R/h" },
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], R/h" },
                { chord: "Dm", notes: "CHORD:Dm/q@4-1[Down], CHORD:Dm/8@4-1[Down], CHORD:Dm/8@4-1[Up], R/h" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/8@all[Down], CHORD:G7/8@all[Up], R/h" }
              ]
            })
          ]
        },
        {
          topicTitle: "The G, D7, Em, B7, D, C7, A, A7, E7 & All Open Chords (Bonus Book p. 42-44)",
          pdfPage: 42,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w5-grp2",
              title: "Group 2 Exercises 1 & 6: G, D7, Em & B7 (p. 42)",
              description: "Bonus Book p. 42 #1 & #6: G - D7 - Em - B7 rapid chord changes (two quarters, eighth pair, half rest).",
              pdfPage: 42,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["G, D7, Em, B7"],
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8@all[Up], R/h" },
                { chord: "D7", notes: "CHORD:D7/q@4-1[Down], CHORD:D7/8@4-1[Down], CHORD:D7/8@4-1[Up], R/h" },
                { chord: "Em", notes: "CHORD:Em/q@all[Down], CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], R/h" },
                { chord: "B7", notes: "CHORD:B7/q@5-1[Down], CHORD:B7/8@5-1[Down], CHORD:B7/8@5-1[Up], R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp3",
              title: "Group 3 Exercise 6: D - C7 - D - A7 (p. 43)",
              description: "Bonus Book p. 43 #6: D (4 strings), C7 (5 strings), D, A7 (5 strings).",
              pdfPage: 43,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["D, C7, A7 Open Chords"],
              measures: [
                { chord: "D", notes: "CHORD:D/q@4-1[Down], CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], R/h" },
                { chord: "C7", notes: "CHORD:C7/q@5-1[Down], CHORD:C7/8@5-1[Down], CHORD:C7/8@5-1[Up], R/h" },
                { chord: "D", notes: "CHORD:D/q@4-1[Down], CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], R/h" },
                { chord: "A7", notes: "CHORD:A7/q@5-1[Down], CHORD:A7/8@5-1[Down], CHORD:A7/8@5-1[Up], R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp4",
              title: "All Basic Open Chords #4 & #6: Cycle Progressions (p. 44)",
              description: "Bonus Book p. 44 #4 & #6: Rapid mid-bar open-chord switches (Em-Am | Dm-G | Em-Am | G7-C).",
              pdfPage: 44,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["All 14 Basic Open Chords", "Mid-Bar Switching"],
              measures: [
                { chord: "Em", notes: "CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], CHORD:Am/8@5-1[Down]!Am, CHORD:Am/8@5-1[Up], CHORD:Am/q@5-1[Down], R/q" },
                { chord: "Dm", notes: "CHORD:Dm/q@4-1[Down], CHORD:G/q@all[Down]!G, CHORD:G/q@all[Down], R/q" },
                { chord: "Em", notes: "CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], CHORD:Am/8@5-1[Down]!Am, CHORD:Am/8@5-1[Up], CHORD:Am/q@5-1[Down], R/q" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:C/q@5-1[Down]!C, CHORD:C/q@5-1[Down], R/q" }
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs: He's a Jolly Good Fellow & Turkey in the Straw (Bonus Book p. 45-46)",
          pdfPage: 45,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w5-song-jolly",
              title: "Song: He's a Jolly Good Fellow (3/4 Time, p. 45)",
              description: "Bonus Book p. 45: Classic 3/4 waltz melody in G (pickup Beat 3 D3) with G, C, and D7 chords.",
              pdfPage: 45,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 80,
              goalBpm: 112,
              concepts: ["3/4 Waltz", "G, C, D7 Chords"],
              measures: [
                "R/h, D3/q@4:0",
                { chord: "G", notes: "G3/h@3:0, G3/q@3:0" },
                "G3/q@3:0, F#3/q@4:4, G3/q@3:0",
                { chord: "C", notes: "A3/h.@3:2" },
                { chord: "G", notes: "G3/h@3:0, D3/q@4:0" },
                { chord: "D7", notes: "F#3/h@4:4, F#3/q@4:4" },
                "F#3/q@4:4, E3/q@4:2, F#3/q@4:4",
                { chord: "G", notes: "G3/h.@3:0" },
                "D3/h@4:0, D3/q@4:0",
                "G3/h@3:0, G3/q@3:0",
                "G3/q@3:0, F#3/q@4:4, G3/q@3:0",
                { chord: "C", notes: "A3/h.@3:2" },
                "C4/h@2:1, C4/q@2:1",
                { chord: "D7", notes: "B3/q@2:0, C4/q@2:1, B3/q@2:0" },
                "A3/h@3:2, D3/q@4:0",
                { chord: "G", notes: "G3/h.~@3:0" },
                "~G3/h.@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-song-turkey",
              title: "Song: Turkey in the Straw (Key of G, p. 46)",
              description: "Bonus Book p. 46: Traditional fiddle tune in G (all Fs are F#, Beat 4 eighth-pair pickup) with G, D, C, D7 chords.",
              pdfPage: 46,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 76,
              goalBpm: 112,
              concepts: ["Key of G (F#)", "Eighth-Note Fiddle Melody"],
              measures: [
                "R/h., B3/8@2:0, A3/8@3:2",
                { chord: "G", notes: "G3/8@3:0, F#3/8@4:4, G3/8@3:0, A3/8@3:2, G3/8@3:0, E3/8@4:2, D3/8@4:0, B2/8@5:2" },
                "D3/8@4:0, E3/8@4:2, D3/8@4:0, B2/8@5:2, D3/8@4:0, G3/8@3:0, A3/8@3:2, B3/8@2:0",
                { chord: "D", notes: "A3/q@3:2, A3/8@3:2, B3/8@2:0, A3/q@3:2, B3/8@2:0, A3/8@3:2" },
                { chord: "G", notes: "G3/8@3:0, F#3/8@4:4, G3/8@3:0, A3/8@3:2, G3/8@3:0, E3/8@4:2, D3/8@4:0, B2/8@5:2" },
                "D3/8@4:0, E3/8@4:2, G3/8@3:0, A3/8@3:2, B3/q@2:0, B3/8@2:0, C4/8@2:1",
                { chord: "D", notes: "D4/8@2:3, C4/8@2:1, B3/q@2:0!G, G3/q@3:0, R/q" },
                { chord: "G", notes: "B3/8@2:0, D4/q@2:3, B3/8@2:0, D4/h@2:3" },
                "B3/8@2:0, D4/q@2:3, B3/8@2:0, D4/h@2:3",
                { chord: "C", notes: "C4/8@2:1, E4/q@1:0, C4/8@2:1, E4/h@1:0" },
                "C4/8@2:1, E4/q@1:0, C4/8@2:1, E4/h@1:0",
                { chord: "G", notes: "G4/q@1:3, F#4/8@1:2, G4/8@1:3, D4/8@2:3, C4/8@2:1, B3/q@2:0" },
                { chord: "D7", notes: "A3/q@3:2, F#3/8@4:4, A3/8@3:2, B3/q@2:0!G, A3/8@3:2, G3/8@3:0" },
                { chord: "G", notes: "B3/8@2:0, D4/q@2:3, D4/8@2:3, B3/8@2:0, A3/q@3:2!D, F#3/8@4:4" },
                { chord: "G", notes: "G3/w@3:0" }
              ]
            })
          ]
        }
      ]
    },
    {
      sessionNumber: 6,
      sessionTitle: "Workshop 6: Minor Seventh & Suspended Chords",
      sessionSubtitle: "Open m7 Chords (p. 49), Open Sus Chords (p. 50) & Strumming Patterns #1–#3 Practice (p. 51–53)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Open Minor Seventh & Suspended Chords (Bonus Book p. 49-50)",
          pdfPage: 49,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w6-m7",
              title: "Open Minor 7th Exercise 1: C - Am7 - C - Am7 (p. 49)",
              description: "Bonus Book p. 49 #1: Q, 8-8, 8-8, R/q through C and Am7.",
              pdfPage: 49,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Am7", "Syncopated Quarter Rest"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], R/q" },
                { chord: "Am7", notes: "CHORD:Am7/q@5-1[Down], CHORD:Am7/8@5-1[Down], CHORD:Am7/8@5-1[Up], CHORD:Am7/8@5-1[Down], CHORD:Am7/8@5-1[Up], R/q" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], R/q" },
                { chord: "Am7", notes: "CHORD:Am7/q@5-1[Down], CHORD:Am7/8@5-1[Down], CHORD:Am7/8@5-1[Up], CHORD:Am7/8@5-1[Down], CHORD:Am7/8@5-1[Up], R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-m7-4",
              title: "Open Minor 7th Exercise 4: C - Am7 - Dm7 - G7 (p. 49)",
              description: "Bonus Book p. 49 #4: Down, Up, eighth-rest + Up, half-rest across C, Am7, Dm7, G7.",
              pdfPage: 49,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["C, Am7, Dm7, G7", "Eighth Rest Upbeat"],
              measures: [
                { chord: "C", notes: "CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], R/8, CHORD:C/8@5-1[Up], R/h" },
                { chord: "Am7", notes: "CHORD:Am7/8@5-1[Down], CHORD:Am7/8@5-1[Up], R/8, CHORD:Am7/8@5-1[Up], R/h" },
                { chord: "Dm7", notes: "CHORD:Dm7/8@4-1[Down], CHORD:Dm7/8@4-1[Up], R/8, CHORD:Dm7/8@4-1[Up], R/h" },
                { chord: "G7", notes: "CHORD:G7/8@all[Down], CHORD:G7/8@all[Up], R/8, CHORD:G7/8@all[Up], R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-sus",
              title: "Open Suspended Chords Exercise 1 & 4: D/Dsus & A/Asus/E/Esus (p. 50)",
              description: "Bonus Book p. 50 #4: Down, Down-Up, tie into Beat 3 across A, Asus, E, Esus.",
              pdfPage: 50,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["Asus, Dsus, Esus", "Tied Diamond Strum"],
              measures: [
                { chord: "A", notes: "CHORD:A/q@5-1[Down], CHORD:A/8@5-1[Down], CHORD:A/8~@5-1[Up], ~CHORD:A/h@5-1" },
                { chord: "Asus", notes: "CHORD:Asus/q@5-1[Down], CHORD:Asus/8@5-1[Down], CHORD:Asus/8~@5-1[Up], ~CHORD:Asus/h@5-1" },
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:E/8@all[Down], CHORD:E/8~@all[Up], ~CHORD:E/h@all" },
                { chord: "Esus", notes: "CHORD:Esus/q@all[Down], CHORD:Esus/8@all[Down], CHORD:Esus/8~@all[Up], ~CHORD:Esus/h@all" }
              ]
            })
          ]
        },
        {
          topicTitle: "Strumming Patterns #1, #2 & #3 Practice (Bonus Book p. 51-53)",
          pdfPage: 51,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w6-pat1",
              title: "Strumming Pattern #1 (#1–#5): C, D, A, Em Progressions (p. 51)",
              description: "Bonus Book p. 51 #1: Pattern #1 (D, D-U, tie U, D) across C - Dm - G7 - C.",
              pdfPage: 51,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 104,
              concepts: ["Strumming Pattern #1", "C, Dm, G7"],
              measures: [
                pat1("C", "5-1"),
                pat1("Dm", "4-1"),
                pat1("G7", "all"),
                pat1("C", "5-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat1-6",
              title: "Strumming Pattern #1 (#6): Am7 - Dsus - Dm7 - G7 - Em7 - Asus (p. 51)",
              description: "Bonus Book p. 51 #6: Pattern #1 through Am7, Dsus, Dm7, G7, Em7, Asus.",
              pdfPage: 51,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 104,
              concepts: ["Minor 7th & Sus Changes"],
              measures: [
                pat1("Am7", "5-1"),
                pat1("Dsus", "4-1"),
                pat1("Dm7", "4-1"),
                pat1("G7", "all"),
                pat1("Em7", "all"),
                pat1("Asus", "5-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat2",
              title: "Strumming Pattern #2 (#1 & #5): G - Am7 - Dsus - D & C - Em7 - Dm7 - G7 (p. 52)",
              description: "Bonus Book p. 52 #1: Pattern #2 (D-U, D-U, tie U, D) through G, Am7, Dsus, D.",
              pdfPage: 52,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 74,
              goalBpm: 104,
              concepts: ["Strumming Pattern #2", "G, Am7, Dsus, D"],
              measures: [
                pat2("G", "all"),
                pat2("Am7", "5-1"),
                pat2("Dsus", "4-1"),
                pat2("D", "4-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat3",
              title: "Strumming Pattern #3 (#1 & #6): C - Em - A7 - Dm - G7 - C (p. 53)",
              description: "Bonus Book p. 53 #1: Pattern #3 (D-U, tie U, tie U, D) ending on whole-diamond C.",
              pdfPage: 53,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 76,
              goalBpm: 108,
              concepts: ["Strumming Pattern #3", "Syncopated Ties"],
              measures: [
                pat3("C", "5-1"),
                pat3("Em", "all"),
                pat3("A7", "5-1"),
                pat3("Dm", "4-1"),
                pat3("G7", "all"),
                { chord: "C", notes: "CHORD:C/w@5-1[Down]" }
              ]
            })
          ]
        }
      ]
    }
  ];
}
