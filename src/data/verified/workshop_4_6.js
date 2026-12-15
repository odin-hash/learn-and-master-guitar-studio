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

  // Bonus p. 41-43 #1: Quarter, Quarter, 8-8, 8-8
  const qAndFourEighths = (chord, strRange = "all") => ({
    chord,
    notes: `${qStrum(chord, strRange)}, ${qStrum(chord, strRange)}, ${eStrum(chord, strRange, "Down")}, ${eStrum(chord, strRange, "Up")}, ${eStrum(chord, strRange, "Down")}, ${eStrum(chord, strRange, "Up")}`
  });

  // Bonus p. 41-43 #2: Quarter, 8-8, Quarter, Quarter Rest
  const qEighthsQqRest = (chord, strRange = "all") => ({
    chord,
    notes: `${qStrum(chord, strRange)}, ${eStrum(chord, strRange, "Down")}, ${eStrum(chord, strRange, "Up")}, ${qStrum(chord, strRange)}, R/q`
  });

  // Bonus p. 41-43 #3: Quarter, Quarter, Half Diamond
  const twoQuartersHalf = (chord, strRange = "all") => ({
    chord,
    notes: `${qStrum(chord, strRange)}, ${qStrum(chord, strRange)}, ${hDiamond(chord, strRange)}`
  });

  // Bonus p. 41-43 #4 & #5: Quarter, Quarter, Half Rest
  const twoQuartersHalfRest = (chord, strRange = "all") => ({
    chord,
    notes: `${qStrum(chord, strRange)}, ${qStrum(chord, strRange)}, R/h`
  });

  // Bonus p. 41-43 #6: Quarter, 8-8, Half Rest
  const qEighthsHalfRest = (chord, strRange = "all") => ({
    chord,
    notes: `${qStrum(chord, strRange)}, ${eStrum(chord, strRange, "Down")}, ${eStrum(chord, strRange, "Up")}, R/h`
  });

  // Bonus p. 49 #1: Quarter, 8-8, 8-8, Quarter Rest
  const qFourEighthsRest = (chord, strRange = "all") => ({
    chord,
    notes: `${qStrum(chord, strRange)}, ${eStrum(chord, strRange, "Down")}, ${eStrum(chord, strRange, "Up")}, ${eStrum(chord, strRange, "Down")}, ${eStrum(chord, strRange, "Up")}, R/q`
  });

  // Bonus p. 49 #2: Quarter, 8-8, Half Diamond
  const qEighthsHalf = (chord, strRange = "all") => ({
    chord,
    notes: `${qStrum(chord, strRange)}, ${eStrum(chord, strRange, "Down")}, ${eStrum(chord, strRange, "Up")}, ${hDiamond(chord, strRange)}`
  });

  // Bonus p. 49 #3 & #4: 8-8, R/8, 8[Up], R/h
  const upbeatHalfRest = (chord, strRange = "all") => ({
    chord,
    notes: `${eStrum(chord, strRange, "Down")}, ${eStrum(chord, strRange, "Up")}, R/8, ${eStrum(chord, strRange, "Up")}, R/h`
  });

  // Strumming Pattern #1: Down, Down-Up, (tie) Up, Down
  const pat1 = (chord, strRange = "all") => ({
    chord,
    notes: `CHORD:${chord}/q@${strRange}[Down], CHORD:${chord}/8@${strRange}[Down], CHORD:${chord}/8~@${strRange}[Up], ~CHORD:${chord}/8@${strRange}, CHORD:${chord}/8@${strRange}[Up], CHORD:${chord}/q@${strRange}[Down]`
  });

  // Strumming Pattern #2: Down-Up, Down-Up, (tie) Up, Down
  const pat2 = (chord, strRange = "all") => ({
    chord,
    notes: `CHORD:${chord}/8@${strRange}[Down], CHORD:${chord}/8@${strRange}[Up], CHORD:${chord}/8@${strRange}[Down], CHORD:${chord}/8~@${strRange}[Up], ~CHORD:${chord}/8@${strRange}, CHORD:${chord}/8@${strRange}[Up], CHORD:${chord}/q@${strRange}[Down]`
  });

  // Strumming Pattern #3: Down-Up, (tie) Up, (tie) Up, Down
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
          topicTitle: "Fifth String Exercises (Bonus Book p. 31)",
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
              title: "Fifth String Exercise 3: Strings 5-1 Scale Ascent & Descent (8 Bars, p. 31)",
              description: "Bonus Book p. 31 #3: Quarter-note scale climb from 5th-string A2 up to 1st-string G4 (half note) and back down to A2.",
              pdfPage: 31,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 66,
              goalBpm: 96,
              concepts: ["Strings 1-5 Scale", "Quarter & Half Notes"],
              measures: [
                "A2/q@5:0, B2/q@5:2, C3/q@5:3, D3/q@4:0",
                "E3/q@4:2, F3/q@4:3, G3/q@3:0, A3/q@3:2",
                "B3/q@2:0, C4/q@2:1, D4/q@2:3, E4/q@1:0",
                "F4/q@1:1, G4/q@1:3, G4/h@1:3",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0, D4/q@2:3",
                "C4/q@2:1, B3/q@2:0, A3/q@3:2, G3/q@3:0",
                "F3/q@4:3, E3/q@4:2, D3/q@4:0, C3/q@5:3",
                "B2/q@5:2, A2/q@5:0, A2/h@5:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s5-ex4",
              title: "Fifth String Exercise 4: Descending Sequence Strings 1-5 (4 Bars, p. 31)",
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
                "F3/8@4:3, D3/8@4:0, E3/8@4:2, C3/8@5:3, D3/8@4:0, B2/8@5:2, A2/q@5:0",
                "A2/8@5:0, E3/8@4:2, A3/8@3:2, E3/8@4:2, A2/h@5:0"
              ]
            })
          ]
        },
        {
          topicTitle: "More Fifth String Exercises (Bonus Book p. 32)",
          pdfPage: 32,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w4-s5-more",
              title: "More Fifth String Exercise 1: Ties & Half Rests (p. 32)",
              description: "Bonus Book p. 32 #1: Watch closely for ties across Beat 3 and the Beat 1-2 half rest in Bar 4.",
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
              id: "bw-w4-s5-more-2",
              title: "More Fifth String Exercise 2: Syncopated Rests on 5th String (p. 32)",
              description: "Bonus Book p. 32 #2: Eighth pairs, quarter rests, and eighth-rest syncopations on A, B, and C.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Eighth Rests", "5th String Sight-Reading"],
              measures: [
                "C3/8@5:3, B2/8@5:2, C3/8@5:3, B2/8@5:2, R/q, A2/q@5:0",
                "C3/8@5:3, B2/8@5:2, C3/8@5:3, B2/8@5:2, R/8, A2/8@5:0, A2/q@5:0",
                "A2/8@5:0, C3/8@5:3, A2/8@5:0, C3/8@5:3, R/q, A2/q@5:0",
                "A2/8@5:0, C3/8@5:3, A2/8@5:0, C3/8@5:3, R/8, A2/8@5:0, A2/q@5:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s5-more-3",
              title: "More Fifth String Exercise 3: Arpeggio Climbs (p. 32)",
              description: "Bonus Book p. 32 #3: Cross-string Am, Bdim, and C arpeggios from the 5th string up to the 1st.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 86,
              concepts: ["Arpeggios", "String Skipping"],
              measures: [
                "A2/8@5:0, C3/8@5:3, E3/q@4:2, A3/8@3:2, C4/8@2:1, E4/q@1:0",
                "B2/8@5:2, D3/8@4:0, F3/q@4:3, B3/8@2:0, D4/8@2:3, F4/q@1:1",
                "B2/8@5:2, G3/8@3:0, B2/q@5:2, D3/8@4:0, B3/8@2:0, D3/q@4:0",
                "A2/8@5:0, E3/8@4:2, A3/8@3:2, E4/8@1:0, C4/8@2:1, E3/8@4:2, A2/q@5:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s5-more-4",
              title: "More Fifth String Exercise 4: Eighth Rest Call & Response (p. 32)",
              description: "Bonus Book p. 32 #4: Quarter note on Beat 1, quarter rest on Beat 2, then off-beat eighth syncopations.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Quarter & Eighth Rests", "Sight-Reading"],
              measures: [
                "A2/q@5:0, R/q, B2/8@5:2, C3/8@5:3, R/8, B2/8@5:2",
                "A2/q@5:0, R/q, B2/8@5:2, C3/8@5:3, R/8, D3/8@4:0",
                "G3/q@3:0, R/q, D4/8@2:3, G4/8@1:3, R/8, E4/8@1:0",
                "G3/q@3:0, R/q, D4/8@2:3, G4/8@1:3, R/8, G3/8@3:0",
                "A2/q@5:0, R/q, R/q, A2/q@5:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s5-more-5",
              title: "More Fifth String Exercise 5: 2/4 Octave Crossings (p. 32)",
              description: "Bonus Book p. 32 #5: Steady 2/4 eighth-note leaps across Strings 5 through 2.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "2/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["2/4 Time", "String Crossings"],
              measures: [
                "C3/8@5:3, E3/8@4:2, G3/8@3:0, C4/8@2:1",
                "B3/8@2:0, G3/8@3:0, D3/8@4:0, C3/8@5:3",
                "D3/8@4:0, F3/8@4:3, A3/8@3:2, D4/8@2:3",
                "A3/8@3:2, G3/8@3:0, F3/8@4:3, B2/8@5:2"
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
                "A2/q.@5:0, G3/8@3:0, B3/q@2:0",
                "C3/q.@5:3, B3/8@2:0, D4/q@2:3",
                "D3/q.@4:0, C4/8@2:1, E4/q@1:0",
                "A2/q.@5:0, G3/8@3:0, B3/q@2:0"
              ]
            })
          ]
        },
        {
          topicTitle: "Sixth String Exercises (Bonus Book p. 33)",
          pdfPage: 33,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w4-s6",
              title: "Sixth String Exercise 1 (7 Bars: E, F, G, p. 33)",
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
                "R/q, E2/8@6:0, E2/8@6:0, R/8, E2/8@6:0, R/8, E2/8@6:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-ex3",
              title: "Sixth String Exercise 3: All-6-String Octave Leaps (7 Bars, p. 33)",
              description: "Bonus Book p. 33 #3: Quarter-note octave leaps (E, F, G, A, B, C, D, E, F, G) across all 6 strings.",
              pdfPage: 33,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 92,
              concepts: ["Octave Leaps", "All 6 Strings"],
              measures: [
                "E2/q@6:0, E3/q@4:2, F2/q@6:1, F3/q@4:3",
                "G2/q@6:3, G3/q@3:0, A2/q@5:0, A3/q@3:2",
                "B2/q@5:2, B3/q@2:0, C3/q@5:3, C4/q@2:1",
                "D3/q@4:0, D4/q@2:3, E3/q@4:2, E4/q@1:0",
                "F3/q@4:3, F4/q@1:1, G3/q@3:0, G4/q@1:3",
                "F4/q@1:1, D4/q@2:3, B3/q@2:0, G3/q@3:0",
                "R/q, C3/q@5:3, R/q, C3/q@5:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-ex4",
              title: "Sixth String Exercise 4: Dotted Quarter Syncopations (p. 33)",
              description: "Bonus Book p. 33 #4: Dotted-quarter + eighth groove across Bass Strings 6, 5, 4, and 3.",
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
                "A2/q.@5:0, C3/8@5:3, E3/q.@4:2, C3/8@5:3",
                "B2/q.@5:2, D3/8@4:0, G3/q.@3:0, D3/8@4:0",
                "C3/8@5:3, C3/8@5:3, R/8, G2/8@6:3, R/8, C3/q@5:3, R/8"
              ]
            })
          ]
        },
        {
          topicTitle: "More Sixth String Exercises (Bonus Book p. 34)",
          pdfPage: 34,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-more-1",
              title: "More Sixth String Exercise 1: Bass Rhythm Build-Up (p. 34)",
              description: "Bonus Book p. 34 #1: Dotted quarter + eighth + eighth-pair bass groove ascending E2-F2-G2-C3.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Dotted Quarter + Eighth", "6th String Sight-Reading"],
              measures: [
                "E2/q.@6:0, F2/8@6:1, E2/8@6:0, E2/8@6:0, R/q",
                "F2/q.@6:1, G2/8@6:3, F2/8@6:1, F2/8@6:1, R/q",
                "G2/q.@6:3, A2/8@5:0, G2/8@6:3, G2/8@6:3, R/q",
                "A2/q.@5:0, G2/8@6:3, A2/8@5:0, A2/8@5:0, R/q"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-more",
              title: "More Sixth String Exercise 2: 2-Octave Eighth Run (p. 34)",
              description: "Bonus Book p. 34 #2: Climbing scalar runs starting from C3-E2, E3-G2, G3-C3, and C4-C3.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 88,
              concepts: ["6-String Scalar Climbs", "Sight-Reading"],
              measures: [
                "C3/8@5:3, E2/8@6:0, F2/8@6:1, G2/8@6:3, A2/8@5:0, B2/8@5:2, C3/8@5:3, D3/8@4:0",
                "E3/8@4:2, G2/8@6:3, A2/8@5:0, B2/8@5:2, C3/8@5:3, D3/8@4:0, E3/8@4:2, F3/8@4:3",
                "G3/8@3:0, C3/8@5:3, D3/8@4:0, E3/8@4:2, F3/8@4:3, G3/8@3:0, A3/8@3:2, B3/8@2:0",
                "C4/8@2:1, C3/8@5:3, G3/8@3:0, C4/8@2:1, E4/q@1:0, R/q"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-more-3",
              title: "More Sixth String Exercise 3: Descending Sequences Strings 1-6 (p. 34)",
              description: "Bonus Book p. 34 #3: Descending sequence of thirds from G4 down to Low E2.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 86,
              concepts: ["Descending Sequences", "Full Range"],
              measures: [
                "G4/8@1:3, E4/8@1:0, F4/8@1:1, D4/8@2:3, E4/8@1:0, C4/8@2:1, D4/8@2:3, B3/8@2:0",
                "C4/8@2:1, A3/8@3:2, E4/8@1:0, B3/8@2:0, C4/8@2:1, A3/8@3:2, B3/8@2:0, G3/8@3:0",
                "A3/8@3:2, F3/8@4:3, G3/8@3:0, E3/8@4:2, F3/8@4:3, D3/8@4:0, E3/8@4:2, C3/8@5:3",
                "D3/8@4:0, G2/8@6:3, C3/8@5:3, F2/8@6:1, B2/8@5:2, E2/8@6:0, C3/q@5:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-more-4",
              title: "More Sixth String Exercise 4: Wide String-Skip Octaves (p. 34)",
              description: "Bonus Book p. 34 #4: Alternating low bass notes and treble intervals up and back down.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 56,
              goalBpm: 84,
              concepts: ["Wide Intervals", "Alternate Picking"],
              measures: [
                "E2/8@6:0, G3/8@3:0, F2/8@6:1, A3/8@3:2, G2/8@6:3, B3/8@2:0, A2/8@5:0, C4/8@2:1",
                "B2/8@5:2, D4/8@2:3, C3/8@5:3, E4/8@1:0, D3/8@4:0, F4/8@1:1, E3/8@4:2, G4/8@1:3",
                "F3/8@4:3, F4/8@1:1, G3/8@3:0, G4/8@1:3, G4/8@1:3, G3/8@3:0, F4/8@1:1, F3/8@4:3",
                "E4/8@1:0, E3/8@4:2, D4/8@2:3, D3/8@4:0, C4/8@2:1, C3/8@5:3, B3/8@2:0, B2/8@5:2",
                "A3/8@3:2, A2/8@5:0, G3/8@3:0, G2/8@6:3, F3/8@4:3, F2/8@6:1, E3/8@4:2, E2/8@6:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-more-5",
              title: "More Sixth String Exercise 5: 2/4 Bass-to-High-E Jump (p. 34)",
              description: "Bonus Book p. 34 #5: Crisp 2/4 bass-string eighth climb jumping to Open 1st String E4.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "2/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["2/4 Meter", "Octave Jumps"],
              measures: [
                "E2/8@6:0, F2/8@6:1, G2/8@6:3, A2/8@5:0",
                "E4/q@1:0, E4/q@1:0",
                "E2/8@6:0, F2/8@6:1, G2/8@6:3, A2/8@5:0",
                "E4/q@1:0, E4/q@1:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-s6-more-6",
              title: "More Sixth String Exercise 6: 3/4 Waltz Sequence (p. 34)",
              description: "Bonus Book p. 34 #6: 3/4 descending eighth-pair motifs ending with G2-E2-C3.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 62,
              goalBpm: 92,
              concepts: ["3/4 Meter", "Descending Sequences"],
              measures: [
                "E4/8@1:0, D4/8@2:3, E4/8@1:0, D4/8@2:3, G3/q@3:0",
                "D4/8@2:3, C4/8@2:1, D4/8@2:3, C4/8@2:1, F3/q@4:3",
                "C4/8@2:1, B3/8@2:0, C4/8@2:1, B3/8@2:0, G2/8@6:3, E2/8@6:0",
                "C3/h@5:3, R/q"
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
              description: "Bonus Book p. 35 #1: Two-octave F major scale ascending to F4/h and descending back to F2/h.",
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
                "D4/q@2:3, E4/q@1:0, F4/h@1:1",
                "F4/q@1:1, E4/q@1:0, D4/q@2:3, C4/q@2:1",
                "Bb3/q@3:3, A3/q@3:2, G3/q@3:0, F3/q@4:3",
                "E3/q@4:2, D3/q@4:0, C3/q@5:3, Bb2/q@5:1",
                "A2/q@5:0, G2/q@6:3, F2/h@6:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-acc-2",
              title: "Sharps, Flats & Naturals #2: G Major Scale (F#, p. 35)",
              description: "Bonus Book p. 35 #2: Two-octave G major scale ascending to G4/h and descending back to G2/h.",
              pdfPage: 35,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 90,
              concepts: ["G Major Scale (F#)", "Accidentals"],
              measures: [
                "G2/q@6:3, A2/q@5:0, B2/q@5:2, C3/q@5:3",
                "D3/q@4:0, E3/q@4:2, F#3/q@4:4, G3/q@3:0",
                "A3/q@3:2, B3/q@2:0, C4/q@2:1, D4/q@2:3",
                "E4/q@1:0, F#4/q@1:2, G4/h@1:3",
                "G4/q@1:3, F#4/q@1:2, E4/q@1:0, D4/q@2:3",
                "C4/q@2:1, B3/q@2:0, A3/q@3:2, G3/q@3:0",
                "F#3/q@4:4, E3/q@4:2, D3/q@4:0, C3/q@5:3",
                "B2/q@5:2, A2/q@5:0, G2/h@6:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-acc-3",
              title: "Sharps, Flats & Naturals #3: Chromatic Blues Turns in C (p. 35)",
              description: "Bonus Book p. 35 #3: Flats & naturals chromatic turnarounds (D-Eb-E and G-Ab-A).",
              pdfPage: 35,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Flats & Naturals", "Chromatic Turns"],
              measures: [
                "C3/q@5:3, D3/8@4:0, Eb3/8@4:1, E3/q@4:2, G3/q@3:0",
                "C3/q@5:3, D3/8@4:0, Eb3/8@4:1, E3/q@4:2, G3/q@3:0",
                "F3/q@4:3, G3/8@3:0, Ab3/8@3:1, A3/q@3:2, D4/q@2:3",
                "F3/q@4:3, E3/q@4:2, C3/h@5:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-acc-4",
              title: "Sharps, Flats & Naturals #4: Chromatic Blues Turns in G (p. 35)",
              description: "Bonus Book p. 35 #4: Same chromatic blues figure up a fifth in G (A-Bb-B and D-Eb-E).",
              pdfPage: 35,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Flats & Naturals", "Chromatic Turns"],
              measures: [
                "G3/q@3:0, A3/8@3:2, Bb3/8@3:3, B3/q@2:0, D4/q@2:3",
                "G3/q@3:0, A3/8@3:2, Bb3/8@3:3, B3/q@2:0, D4/q@2:3",
                "C4/q@2:1, D4/8@2:3, Eb4/8@2:4, E4/q@1:0, G4/q@1:3",
                "C4/q@2:1, B3/q@2:0, G3/h@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-acc-5",
              title: "Sharps, Flats & Naturals #5: Chromatic Walking Bass & Syncopation (p. 35)",
              description: "Bonus Book p. 35 #5: Off-beat chromatic climbs using E-F-F#-G and A-Bb-B-C with upper intervals.",
              pdfPage: 35,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 84,
              concepts: ["Chromatic Passing Tones", "Eighth Rest Syncopation"],
              measures: [
                "R/8, E2/8@6:0, F2/8@6:1, F#2/8@6:2, G2/q@6:3, F3/8@4:3, G3/8@3:0",
                "R/8, A2/8@5:0, Bb2/8@5:1, B2/8@5:2, C3/q@5:3, Bb3/8@3:3, C4/8@2:1",
                "R/8, E2/8@6:0, F2/8@6:1, F#2/8@6:2, G2/q@6:3, F3/8@4:3, G3/8@3:0",
                "R/8, A2/8@5:0, Bb2/8@5:1, B2/8@5:2, C3/q@5:3, Bb3/8@3:3, C4/8@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w4-acc-6",
              keySignature: "G",
              title: "Sharps, Flats & Naturals #6: Key Signature = F# Study (p. 35)",
              description: "Bonus Book p. 35 #6: Reading a 1-sharp key signature where every F in the piece is played as F#.",
              pdfPage: 35,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 64,
              goalBpm: 96,
              concepts: ["Key Signature of G (F#)", "Octave Leaps"],
              measures: [
                "G3/h@3:0, G4/h@1:3",
                "F#4/q@1:2, D4/8@2:3, E4/8@1:0, F#4/q@1:2, G4/q@1:3",
                "G3/h@3:0, G4/h@1:3",
                "D4/w@2:3"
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
              description: "Bonus Book p. 36: Beethoven's classic arranged in 3/4 time with Am, E, C, G chords and written-out 1st & 2nd endings.",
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
                { chord: "Am", notes: "A3/q@3:2, R/q, E4/8@1:0, D#4/8@2:4" },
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
                { chord: "C", notes: "C4/q@2:1, R/q, R/q, D3/8@4:0, D#3/8@4:1" },
                "E3/8@4:2, C4/q@2:1, E3/8@4:2, C4/q@2:1!C7, E3/8@4:2, C4/8~@2:1",
                { chord: "F", notes: "~C4/q@2:1, R/q, R/q, A3/8@3:2, G3/8@3:0" },
                { chord: "D7", notes: "F#3/8@4:4, A3/8@3:2, C4/8@2:1, E4/8~@1:0, ~E4/8@1:0, D4/8@2:3, C4/8@2:1, A3/8@3:2" },
                { chord: "G7", notes: "D4/q@2:3, R/q, R/q, D3/8@4:0, D#3/8@4:1" },
                { chord: "C", notes: "E3/8@4:2, C4/q@2:1, E3/8@4:2, C4/q@2:1!C7, E3/8@4:2, C4/8~@2:1" },
                { chord: "F", notes: "~C4/q@2:1, R/q, R/8, C4/8@2:1, D4/8@2:3, D#4/8@2:4" },
                { chord: "C", notes: "E4/8@1:0, C4/8@2:1, D4/8@2:3, E4/8~@1:0, ~E4/8@1:0, B3/8@2:0!G7, D4/q@2:3" },
                { chord: "C", notes: "C4/q@2:1, R/q, R/q, C4/8@2:1, D4/8@2:3" },
                "E4/8@1:0, C4/8@2:1, D4/8@2:3, E4/8~@1:0!C7, ~E4/8@1:0, C4/8@2:1, D4/8@2:3, E4/8~@1:0",
                { chord: "F", notes: "~E4/8@1:0, C4/8@2:1, D4/8@2:3, E4/8~@1:0!Fm, ~E4/8@1:0, C4/8@2:1, D4/8@2:3, C4/8@2:1" },
                { chord: "C", notes: "E4/8@1:0, C4/8@2:1, D4/8@2:3, E4/8~@1:0, ~E4/8@1:0, B3/8@2:0!G7, D4/q@2:3" },
                { chord: "C", notes: "C4/h.@2:1, R/q" }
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
      sessionSubtitle: "Open Chord Drills #1–#6 (p. 41-44), He's a Jolly Good Fellow (p. 45) & Turkey in the Straw (p. 46)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "The C, G7, Am, E & Dm Chords (Bonus Book p. 41)",
          pdfPage: 41,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w5-grp1",
              title: "C, G7, Am, E & Dm #1: C - G7 (Q, Q, 8-8, 8-8 | Rest, p. 41)",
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
              title: "C, G7, Am, E & Dm #2: Am & E (Q, 8-8, Q, Rest, p. 41)",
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
                qEighthsQqRest("Am", "5-1"),
                qEighthsQqRest("Am", "5-1"),
                qEighthsQqRest("E", "all"),
                qEighthsQqRest("E", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp1-3",
              title: "C, G7, Am, E & Dm #3: Dm & Am Half-Diamond Strums (p. 41)",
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
                twoQuartersHalf("Dm", "4-1"),
                twoQuartersHalf("Dm", "4-1"),
                twoQuartersHalf("Am", "5-1"),
                twoQuartersHalf("Am", "5-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp1-4",
              title: "C, G7, Am, E & Dm #4: C - G7 - C - G7 Half Rest Switches (p. 41)",
              description: "Bonus Book p. 41 #4: Two quarter strums + half rest on Beats 3-4.",
              pdfPage: 41,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["C & G7", "Half Rest Prep"],
              measures: [
                twoQuartersHalfRest("C", "5-1"),
                twoQuartersHalfRest("G7", "all"),
                twoQuartersHalfRest("C", "5-1"),
                twoQuartersHalfRest("G7", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp1-5",
              title: "C, G7, Am, E & Dm #5: Am - E - Am - E Half Rest Switches (p. 41)",
              description: "Bonus Book p. 41 #5: Two quarter strums + half rest switching between Am and E.",
              pdfPage: 41,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["Am & E", "Half Rest Prep"],
              measures: [
                twoQuartersHalfRest("Am", "5-1"),
                twoQuartersHalfRest("E", "all"),
                twoQuartersHalfRest("Am", "5-1"),
                twoQuartersHalfRest("E", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp1-6",
              title: "C, G7, Am, E & Dm #6: C - Am - Dm - G7 (p. 41)",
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
                qEighthsHalfRest("C", "5-1"),
                qEighthsHalfRest("Am", "5-1"),
                qEighthsHalfRest("Dm", "4-1"),
                qEighthsHalfRest("G7", "all")
              ]
            })
          ]
        },
        {
          topicTitle: "The G, D7, Em & B7 Chords (Bonus Book p. 42)",
          pdfPage: 42,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w5-grp2-1",
              title: "G, D7, Em & B7 #1: G - D7 (Q, Q, 8-8, 8-8 | Rest, p. 42)",
              description: "Bonus Book p. 42 #1: Strum G (6 strings) -> Whole rest -> D7 (4 strings) -> Whole rest.",
              pdfPage: 42,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["G & D7", "Quarter + Eighth Strums"],
              measures: [
                qAndFourEighths("G", "all"),
                "R/w",
                qAndFourEighths("D7", "4-1"),
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp2-2",
              title: "G, D7, Em & B7 #2: B7 - Em (Q, Q, 8-8, 8-8 | Rest, p. 42)",
              description: "Bonus Book p. 42 #2: Strum B7 (5 strings) -> Whole rest -> Em (6 strings) -> Whole rest.",
              pdfPage: 42,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["B7 & Em", "Quarter + Eighth Strums"],
              measures: [
                qAndFourEighths("B7", "5-1"),
                "R/w",
                qAndFourEighths("Em", "all"),
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp2-3",
              title: "G, D7, Em & B7 #3: G - D7 - G - D7 Half Diamonds (p. 42)",
              description: "Bonus Book p. 42 #3: Two quarters + Beat 3 half-diamond strum switching G and D7.",
              pdfPage: 42,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 64,
              goalBpm: 92,
              concepts: ["G & D7", "Half Diamond Strum"],
              measures: [
                twoQuartersHalf("G", "all"),
                twoQuartersHalf("D7", "4-1"),
                twoQuartersHalf("G", "all"),
                twoQuartersHalf("D7", "4-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp2-4",
              title: "G, D7, Em & B7 #4: G - Em - C - D7 Half Rest Switches (p. 42)",
              description: "Bonus Book p. 42 #4: Two quarters + half rest through G, Em, C, D7.",
              pdfPage: 42,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["G - Em - C - D7", "Half Rest Prep"],
              measures: [
                twoQuartersHalfRest("G", "all"),
                twoQuartersHalfRest("Em", "all"),
                twoQuartersHalfRest("C", "5-1"),
                twoQuartersHalfRest("D7", "4-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp2-5",
              title: "G, D7, Em & B7 #5: B7 - Em - B7 - Em Half Rest Switches (p. 42)",
              description: "Bonus Book p. 42 #5: Two quarters + half rest alternating B7 and Em.",
              pdfPage: 42,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["B7 & Em", "Half Rest Prep"],
              measures: [
                twoQuartersHalfRest("B7", "5-1"),
                twoQuartersHalfRest("Em", "all"),
                twoQuartersHalfRest("B7", "5-1"),
                twoQuartersHalfRest("Em", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp2",
              title: "G, D7, Em & B7 #6: G - D7 - Em - B7 (p. 42)",
              description: "Bonus Book p. 42 #6: Quarter, eighth pair, half rest through G, D7, Em, B7.",
              pdfPage: 42,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["G, D7, Em, B7"],
              measures: [
                qEighthsHalfRest("G", "all"),
                qEighthsHalfRest("D7", "4-1"),
                qEighthsHalfRest("Em", "all"),
                qEighthsHalfRest("B7", "5-1")
              ]
            })
          ]
        },
        {
          topicTitle: "The D, C7, A, A7 & E7 Chords (Bonus Book p. 43)",
          pdfPage: 43,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w5-grp3-1",
              title: "D, C7, A, A7 & E7 #1: D - A7 (Q, Q, 8-8, 8-8 | Rest, p. 43)",
              description: "Bonus Book p. 43 #1: Strum D (4 strings) -> Whole rest -> A7 (5 strings) -> Whole rest.",
              pdfPage: 43,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["D & A7"],
              measures: [
                qAndFourEighths("D", "4-1"),
                "R/w",
                qAndFourEighths("A7", "5-1"),
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp3-2",
              title: "D, C7, A, A7 & E7 #2: A - E7 (Q, Q, 8-8, 8-8 | Rest, p. 43)",
              description: "Bonus Book p. 43 #2: Strum A (5 strings) -> Whole rest -> E7 (6 strings) -> Whole rest.",
              pdfPage: 43,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["A & E7"],
              measures: [
                qAndFourEighths("A", "5-1"),
                "R/w",
                qAndFourEighths("E7", "all"),
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp3-3",
              title: "D, C7, A, A7 & E7 #3: C7 & E7 Half Diamonds (p. 43)",
              description: "Bonus Book p. 43 #3: 2 bars C7 -> 2 bars E7 (Two quarters + half diamond).",
              pdfPage: 43,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 64,
              goalBpm: 92,
              concepts: ["C7 & E7"],
              measures: [
                twoQuartersHalf("C7", "5-1"),
                twoQuartersHalf("C7", "5-1"),
                twoQuartersHalf("E7", "all"),
                twoQuartersHalf("E7", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp3-4",
              title: "D, C7, A, A7 & E7 #4: D - A - D - A Half Rest Switches (p. 43)",
              description: "Bonus Book p. 43 #4: Two quarters + half rest alternating D and A.",
              pdfPage: 43,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["D & A", "Half Rest Prep"],
              measures: [
                twoQuartersHalfRest("D", "4-1"),
                twoQuartersHalfRest("A", "5-1"),
                twoQuartersHalfRest("D", "4-1"),
                twoQuartersHalfRest("A", "5-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp3-5",
              title: "D, C7, A, A7 & E7 #5: E7 - A7 - E7 - A7 Half Rest Switches (p. 43)",
              description: "Bonus Book p. 43 #5: Two quarters + half rest alternating E7 and A7.",
              pdfPage: 43,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["E7 & A7", "Half Rest Prep"],
              measures: [
                twoQuartersHalfRest("E7", "all"),
                twoQuartersHalfRest("A7", "5-1"),
                twoQuartersHalfRest("E7", "all"),
                twoQuartersHalfRest("A7", "5-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp3",
              title: "D, C7, A, A7 & E7 #6: D - C7 - D - A7 (p. 43)",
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
                qEighthsHalfRest("D", "4-1"),
                qEighthsHalfRest("C7", "5-1"),
                qEighthsHalfRest("D", "4-1"),
                qEighthsHalfRest("A7", "5-1")
              ]
            })
          ]
        },
        {
          topicTitle: "All Basic Open Chords (Bonus Book p. 44)",
          pdfPage: 44,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w5-grp4-1",
              title: "All Basic Open Chords #1: C - C7 - G - G7 Quick Rest Switches (p. 44)",
              description: "Bonus Book p. 44 #1: Quarter + quarter rest mid-bar switches through C/C7 and G/G7.",
              pdfPage: 44,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 64,
              goalBpm: 92,
              concepts: ["C, C7, G, G7"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], R/q, CHORD:C7/q@5-1[Down]!C7, R/q" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], R/q, CHORD:C7/q@5-1[Down]!C7, R/q" },
                { chord: "G", notes: "CHORD:G/q@all[Down], R/q, CHORD:G7/q@all[Down]!G7, R/q" },
                { chord: "G", notes: "CHORD:G/q@all[Down], R/q, CHORD:G7/q@all[Down]!G7, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp4-2",
              title: "All Basic Open Chords #2: A - A7 - E - E7 Quick Rest Switches (p. 44)",
              description: "Bonus Book p. 44 #2: Quarter + quarter rest mid-bar switches through A/A7 and E/E7.",
              pdfPage: 44,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 64,
              goalBpm: 92,
              concepts: ["A, A7, E, E7"],
              measures: [
                { chord: "A", notes: "CHORD:A/q@5-1[Down], R/q, CHORD:A7/q@5-1[Down]!A7, R/q" },
                { chord: "A", notes: "CHORD:A/q@5-1[Down], R/q, CHORD:A7/q@5-1[Down]!A7, R/q" },
                { chord: "E", notes: "CHORD:E/q@all[Down], R/q, CHORD:E7/q@all[Down]!E7, R/q" },
                { chord: "E", notes: "CHORD:E/q@all[Down], R/q, CHORD:E7/q@all[Down]!E7, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp4-3",
              title: "All Basic Open Chords #3: Dm - G7 - C - Am (p. 44)",
              description: "Bonus Book p. 44 #3: Quarter, quarter, half diamond mid-bar switches (Dm-G7 | Dm-G7 | C-Am | C-Am).",
              pdfPage: 44,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 66,
              goalBpm: 96,
              concepts: ["Dm, G7, C, Am"],
              measures: [
                { chord: "Dm", notes: "CHORD:Dm/q@4-1[Down], CHORD:G7/q@all[Down]!G7, CHORD:G7/h@all[Down]" },
                { chord: "Dm", notes: "CHORD:Dm/q@4-1[Down], CHORD:G7/q@all[Down]!G7, CHORD:G7/h@all[Down]" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:Am/q@5-1[Down]!Am, CHORD:Am/h@5-1[Down]" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:Am/q@5-1[Down]!Am, CHORD:Am/h@5-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp4",
              title: "All Basic Open Chords #4: Em-Am | Dm-G | Em-Am | G7-C (p. 44)",
              description: "Bonus Book p. 44 #4: Rapid mid-bar open-chord switches (Em-Am | Dm-G | Em-Am | G7-C).",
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
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp4-5",
              title: "All Basic Open Chords #5: E - A | B7 - A Turnaround (p. 44)",
              description: "Bonus Book p. 44 #5: Eighth pair + rest on Beat 2 switching E -> A and B7 -> A.",
              pdfPage: 44,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 66,
              goalBpm: 96,
              concepts: ["E, A, B7", "Quarter Rest Switching"],
              measures: [
                { chord: "E", notes: "CHORD:E/8@all[Down], CHORD:E/8@all[Up], R/q, CHORD:A/8@5-1[Down]!A, CHORD:A/8@5-1[Up], R/q" },
                { chord: "B7", notes: "CHORD:B7/8@5-1[Down], CHORD:B7/8@5-1[Up], R/q, CHORD:A/8@5-1[Down]!A, CHORD:A/8@5-1[Up], R/q" },
                { chord: "E", notes: "CHORD:E/8@all[Down], CHORD:E/8@all[Up], R/q, CHORD:A/8@5-1[Down]!A, CHORD:A/8@5-1[Up], R/q" },
                { chord: "B7", notes: "CHORD:B7/8@5-1[Down], CHORD:B7/8@5-1[Up], R/q, CHORD:A/8@5-1[Down]!A, CHORD:A/8@5-1[Up], R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-grp4-6",
              title: "All Basic Open Chords #6: I - V7 - I Through Keys (p. 44)",
              description: "Bonus Book p. 44 #6: Rapid I - V7 - I cadences in D, G, A, and E.",
              pdfPage: 44,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["I - V7 - I Cadences", "All Keys"],
              measures: [
                { chord: "D", notes: "CHORD:D/q@4-1[Down], CHORD:A7/q@5-1[Down]!A7, CHORD:D/h@4-1[Down]!D" },
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:D7/q@4-1[Down]!D7, CHORD:G/h@all[Down]!G" },
                { chord: "A", notes: "CHORD:A/q@5-1[Down], CHORD:E7/q@all[Down]!E7, CHORD:A/h@5-1[Down]!A" },
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:B7/q@5-1[Down]!B7, CHORD:E/h@all[Down]!E" }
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
              keySignature: "G",
              title: "Song: He's a Jolly Good Fellow (3/4 Time, p. 45)",
              description: "Bonus Book p. 45: Classic 3/4 waltz melody in G starting on B3 with G, C, and D7 chords.",
              pdfPage: 45,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 80,
              goalBpm: 112,
              concepts: ["3/4 Waltz", "G, C, D7 Chords"],
              measures: [
                { chord: "G", notes: "B3/h@2:0, B3/q@2:0" },
                "B3/q@2:0, A3/q@3:2, B3/q@2:0",
                { chord: "C", notes: "C4/h.@2:1" },
                { chord: "G", notes: "B3/h@2:0, G3/q@3:0" },
                { chord: "D7", notes: "A3/h@3:2, A3/q@3:2" },
                "A3/q@3:2, G3/q@3:0, A3/q@3:2",
                { chord: "G", notes: "B3/h.@2:0" },
                "G3/h@3:0, A3/q@3:2",
                "B3/h@2:0, B3/q@2:0",
                "B3/q@2:0, A3/q@3:2, B3/q@2:0",
                { chord: "C", notes: "C4/h.@2:1" },
                "E4/h@1:0, E4/q@1:0",
                { chord: "D7", notes: "D4/q@2:3, E4/q@1:0, D4/q@2:3" },
                "C4/h@2:1, A3/q@3:2",
                { chord: "G", notes: "G3/h.~@3:0" },
                "~G3/h.@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w5-song-turkey",
              keySignature: "G",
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
                { chord: "G", notes: "G3/8@3:0, F#3/8@4:4, G3/8@3:0, A3/8@3:2, G3/8@3:0, D3/8@4:0, B2/8@5:2, C3/8@5:3" },
                "D3/8@4:0, E3/8@4:2, D3/8@4:0, B2/8@5:2, D3/q@4:0, G3/8@3:0, A3/8@3:2",
                "B3/q@2:0, B3/q@2:0, B3/8@2:0, A3/8@3:2, G3/8@3:0, A3/8@3:2",
                { chord: "D", notes: "B3/q@2:0, A3/q@3:2, A3/q@3:2, B3/8@2:0, A3/8@3:2" },
                { chord: "G", notes: "G3/8@3:0, F#3/8@4:4, G3/8@3:0, A3/8@3:2, G3/8@3:0, D3/8@4:0, B2/8@5:2, C3/8@5:3" },
                "D3/q@4:0, D3/q@4:0, D3/q@4:0, G3/8@3:0, A3/8@3:2",
                "B3/q@2:0, D4/q@2:3, D4/8@2:3, B3/8@2:0, G3/8@3:0, A3/8@3:2",
                { chord: "D", notes: "A3/8@3:2, F#3/8@4:4, G3/q@3:0!G, G3/q@3:0, R/q" },
                { chord: "G", notes: "B3/8@2:0, D4/q@2:3, B3/8@2:0, D4/h@2:3" },
                "B3/8@2:0, D4/q@2:3, B3/8@2:0, D4/h@2:3",
                { chord: "C", notes: "C4/8@2:1, E4/q@1:0, C4/8@2:1, E4/h@1:0" },
                "C4/8@2:1, E4/q@1:0, C4/8@2:1, E4/h@1:0",
                { chord: "G", notes: "G4/8@1:3, G4/8@1:3, G4/q@1:3, D4/8@2:3, D4/8@2:3, D4/q@2:3" },
                "B3/q@2:0, B3/q@2:0, A3/q@3:2!D7, G3/8@3:0, A3/8@3:2",
                { chord: "G", notes: "B3/8@2:0, D4/q@2:3, E4/8@1:0, D4/8@2:3, B3/8@2:0, G3/8@3:0, A3/8@3:2" },
                { chord: "D", notes: "B3/8@2:0, G3/8@3:0, A3/8@3:2, F#3/8@4:4, G3/q@3:0!G, R/q" }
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
          topicTitle: "Open Minor Seventh Chords (Bonus Book p. 49)",
          pdfPage: 49,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w6-m7",
              title: "Open Minor Seventh #1: C - Am7 - C - Am7 (p. 49)",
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
                qFourEighthsRest("C", "5-1"),
                qFourEighthsRest("Am7", "5-1"),
                qFourEighthsRest("C", "5-1"),
                qFourEighthsRest("Am7", "5-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-m7-2",
              title: "Open Minor Seventh #2: Dm7 - G7 - Dm7 - G7 (p. 49)",
              description: "Bonus Book p. 49 #2: Quarter, 8-8, half diamond switching between Dm7 and G7.",
              pdfPage: 49,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Dm7 & G7", "Half Diamond Strum"],
              measures: [
                qEighthsHalf("Dm7", "4-1"),
                qEighthsHalf("G7", "all"),
                qEighthsHalf("Dm7", "4-1"),
                qEighthsHalf("G7", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-m7-3",
              title: "Open Minor Seventh #3: Em7 - D - Em7 - B7 (p. 49)",
              description: "Bonus Book p. 49 #3: Down, Up, eighth-rest + Up, half-rest through Em7, D, Em7, B7.",
              pdfPage: 49,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Em7, D, B7", "Eighth Rest Upbeat"],
              measures: [
                upbeatHalfRest("Em7", "all"),
                upbeatHalfRest("D", "4-1"),
                upbeatHalfRest("Em7", "all"),
                upbeatHalfRest("B7", "5-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-m7-4",
              title: "Open Minor Seventh #4: C - Am7 - Dm7 - G7 (p. 49)",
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
                upbeatHalfRest("C", "5-1"),
                upbeatHalfRest("Am7", "5-1"),
                upbeatHalfRest("Dm7", "4-1"),
                upbeatHalfRest("G7", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-m7-5",
              title: "Open Minor Seventh #5: G - Em7 - Am7 - D (p. 49)",
              description: "Bonus Book p. 49 #5: Quarter, eighth pair, half diamond through G, Em7, Am7, D.",
              pdfPage: 49,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 70,
              goalBpm: 98,
              concepts: ["G, Em7, Am7, D"],
              measures: [
                qEighthsHalf("G", "all"),
                qEighthsHalf("Em7", "all"),
                qEighthsHalf("Am7", "5-1"),
                qEighthsHalf("D", "4-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-m7-6",
              title: "Open Minor Seventh #6: Dm7 - A - Dm7 - Am7 (p. 49)",
              description: "Bonus Book p. 49 #6: Down-Up, Down-Up, half diamond across Dm7, A, Dm7, Am7.",
              pdfPage: 49,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 70,
              goalBpm: 98,
              concepts: ["Dm7, A, Am7"],
              measures: [
                { chord: "Dm7", notes: "CHORD:Dm7/8@4-1[Down], CHORD:Dm7/8@4-1[Up], CHORD:Dm7/8@4-1[Down], CHORD:Dm7/8@4-1[Up], CHORD:Dm7/h@4-1[Down]" },
                { chord: "A", notes: "CHORD:A/8@5-1[Down], CHORD:A/8@5-1[Up], CHORD:A/8@5-1[Down], CHORD:A/8@5-1[Up], CHORD:A/h@5-1[Down]" },
                { chord: "Dm7", notes: "CHORD:Dm7/8@4-1[Down], CHORD:Dm7/8@4-1[Up], CHORD:Dm7/8@4-1[Down], CHORD:Dm7/8@4-1[Up], CHORD:Dm7/h@4-1[Down]" },
                { chord: "Am7", notes: "CHORD:Am7/8@5-1[Down], CHORD:Am7/8@5-1[Up], CHORD:Am7/8@5-1[Down], CHORD:Am7/8@5-1[Up], CHORD:Am7/h@5-1[Down]" }
              ]
            })
          ]
        },
        {
          topicTitle: "Open Suspended Chords (Bonus Book p. 50)",
          pdfPage: 50,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w6-sus-1",
              title: "Open Suspended Chords #1: D - Dsus - D - Dsus (p. 50)",
              description: "Bonus Book p. 50 #1: Quarter, Down-Up, half diamond alternating D and Dsus.",
              pdfPage: 50,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["D & Dsus"],
              measures: [
                qEighthsHalf("D", "4-1"),
                qEighthsHalf("Dsus", "4-1"),
                qEighthsHalf("D", "4-1"),
                qEighthsHalf("Dsus", "4-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-sus-2",
              title: "Open Suspended Chords #2: D/Dsus & E/Esus (p. 50)",
              description: "Bonus Book p. 50 #2: Mid-bar D/Dsus switches with rests followed by E and Esus half-diamonds.",
              pdfPage: 50,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["D, Dsus, E, Esus"],
              measures: [
                { chord: "D", notes: "CHORD:D/q@4-1[Down], R/q, CHORD:Dsus/8@4-1[Down]!Dsus, CHORD:Dsus/8@4-1[Up], R/q" },
                { chord: "D", notes: "CHORD:D/q@4-1[Down], R/q, CHORD:Dsus/8@4-1[Down]!Dsus, CHORD:Dsus/8@4-1[Up], R/q" },
                qEighthsHalf("E", "all"),
                qEighthsHalf("Esus", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-sus-3",
              title: "Open Suspended Chords #3: A - Asus Alternating Rests (p. 50)",
              description: "Bonus Book p. 50 #3: Quarter, quarter rest, half diamond, then mid-bar A/Asus eighth-pair switches.",
              pdfPage: 50,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["A & Asus"],
              measures: [
                { chord: "A", notes: "CHORD:A/8@5-1[Down], CHORD:A/8@5-1[Up], R/q, CHORD:A/h@5-1[Down]" },
                { chord: "Asus", notes: "CHORD:Asus/8@5-1[Down], CHORD:Asus/8@5-1[Up], R/q, CHORD:Asus/h@5-1[Down]" },
                { chord: "A", notes: "CHORD:A/q@5-1[Down], R/q, CHORD:Asus/8@5-1[Down]!Asus, CHORD:Asus/8@5-1[Up], R/q" },
                { chord: "A", notes: "CHORD:A/q@5-1[Down], R/q, CHORD:Asus/8@5-1[Down]!Asus, CHORD:Asus/8@5-1[Up], R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-sus",
              title: "Open Suspended Chords #4: A - Asus - E - Esus (p. 50)",
              description: "Bonus Book p. 50 #4: Down, Down-Up, tie into Beat 3 across A, Asus, E, Esus.",
              pdfPage: 50,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["Asus & Esus", "Tied Diamond Strum"],
              measures: [
                { chord: "A", notes: "CHORD:A/q@5-1[Down], CHORD:A/8@5-1[Down], CHORD:A/8~@5-1[Up], ~CHORD:A/h@5-1" },
                { chord: "Asus", notes: "CHORD:Asus/q@5-1[Down], CHORD:Asus/8@5-1[Down], CHORD:Asus/8~@5-1[Up], ~CHORD:Asus/q@5-1, CHORD:Asus/q@5-1[Down]" },
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:E/8@all[Down], CHORD:E/8~@all[Up], ~CHORD:E/h@all" },
                { chord: "Esus", notes: "CHORD:Esus/q@all[Down], CHORD:Esus/8@all[Down], CHORD:Esus/8~@all[Up], ~CHORD:Esus/q@all, CHORD:Esus/q@all[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-sus-5",
              title: "Open Suspended Chords #5: Up-Strum Changes D/Dsus & E/Esus (p. 50)",
              description: "Bonus Book p. 50 #5: Changes chords on the up-strum (& of Beat 2) into Beat 3 half diamond.",
              pdfPage: 50,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 98,
              concepts: ["Upbeat Chord Changes", "Dsus & Esus"],
              measures: [
                { chord: "D", notes: "CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], R/8, CHORD:Dsus/8@4-1[Up]!Dsus, CHORD:Dsus/h@4-1[Down]" },
                { chord: "D", notes: "CHORD:D/q@4-1[Down], CHORD:D/q@4-1[Down], CHORD:Dsus/h@4-1[Down]!Dsus" },
                { chord: "E", notes: "CHORD:E/8@all[Down], CHORD:E/8@all[Up], R/8, CHORD:Esus/8@all[Up]!Esus, CHORD:Esus/h@all[Down]" },
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:E/q@all[Down], CHORD:Esus/h@all[Down]!Esus" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-sus-6",
              title: "Open Suspended Chords #6: D - Asus/A - A - Esus/E (p. 50)",
              description: "Bonus Book p. 50 #6: Resolving Asus -> A and Esus -> E mid-bar.",
              pdfPage: 50,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 70,
              goalBpm: 100,
              concepts: ["Sus-to-Major Resolutions"],
              measures: [
                { chord: "D", notes: "CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], CHORD:D/8@4-1[Down], CHORD:D/8~@4-1[Up], ~CHORD:D/h@4-1" },
                { chord: "Asus", notes: "CHORD:Asus/q@5-1[Down], CHORD:Asus/8@5-1[Down], CHORD:A/8~@5-1[Up]!A, ~CHORD:A/h@5-1" },
                { chord: "A", notes: "CHORD:A/8@5-1[Down], CHORD:A/8@5-1[Up], CHORD:A/8@5-1[Down], CHORD:A/8~@5-1[Up], ~CHORD:A/h@5-1" },
                { chord: "Esus", notes: "CHORD:Esus/q@all[Down], CHORD:Esus/8@all[Down], CHORD:E/8~@all[Up]!E, ~CHORD:E/h@all" }
              ]
            })
          ]
        },
        {
          topicTitle: "Strumming Pattern #1 Practice (Bonus Book p. 51)",
          pdfPage: 51,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w6-pat1",
              title: "Strumming Pattern #1 (#1): C - Dm - G7 - C (p. 51)",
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
              id: "bw-w6-pat1-2",
              title: "Strumming Pattern #1 (#2): D - G - Asus - A7 (p. 51)",
              description: "Bonus Book p. 51 #2: Pattern #1 across D - G - Asus - A7.",
              pdfPage: 51,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 104,
              concepts: ["Strumming Pattern #1", "D, G, Asus, A7"],
              measures: [
                pat1("D", "4-1"),
                pat1("G", "all"),
                pat1("Asus", "5-1"),
                pat1("A7", "5-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat1-3",
              title: "Strumming Pattern #1 (#3): A - D - E - D (p. 51)",
              description: "Bonus Book p. 51 #3: Pattern #1 across A - D - E - D.",
              pdfPage: 51,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 104,
              concepts: ["Strumming Pattern #1", "A, D, E"],
              measures: [
                pat1("A", "5-1"),
                pat1("D", "4-1"),
                pat1("E", "all"),
                pat1("D", "4-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat1-4",
              title: "Strumming Pattern #1 (#4): C - C7 - G - G7 (p. 51)",
              description: "Bonus Book p. 51 #4: Pattern #1 across C - C7 - G - G7.",
              pdfPage: 51,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 104,
              concepts: ["Strumming Pattern #1", "C, C7, G, G7"],
              measures: [
                pat1("C", "5-1"),
                pat1("C7", "5-1"),
                pat1("G", "all"),
                pat1("G7", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat1-5",
              title: "Strumming Pattern #1 (#5): Em - Am - B7 - Em (p. 51)",
              description: "Bonus Book p. 51 #5: Pattern #1 across Em - Am - B7 - Em.",
              pdfPage: 51,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 104,
              concepts: ["Strumming Pattern #1", "Em, Am, B7"],
              measures: [
                pat1("Em", "all"),
                pat1("Am", "5-1"),
                pat1("B7", "5-1"),
                pat1("Em", "all")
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
            })
          ]
        },
        {
          topicTitle: "Strumming Pattern #2 Practice (Bonus Book p. 52)",
          pdfPage: 52,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w6-pat2",
              title: "Strumming Pattern #2 (#1): G - Am7 - Dsus - D (p. 52)",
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
              id: "bw-w6-pat2-2",
              title: "Strumming Pattern #2 (#2): E - E7 - A7 - B7 (p. 52)",
              description: "Bonus Book p. 52 #2: Pattern #2 through E - E7 - A7 - B7.",
              pdfPage: 52,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 74,
              goalBpm: 104,
              concepts: ["Strumming Pattern #2", "E, E7, A7, B7"],
              measures: [
                pat2("E", "all"),
                pat2("E7", "all"),
                pat2("A7", "5-1"),
                pat2("B7", "5-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat2-3",
              title: "Strumming Pattern #2 (#3): D - A - Em - Asus (p. 52)",
              description: "Bonus Book p. 52 #3: Pattern #2 through D - A - Em - Asus.",
              pdfPage: 52,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 74,
              goalBpm: 104,
              concepts: ["Strumming Pattern #2", "D, A, Em, Asus"],
              measures: [
                pat2("D", "4-1"),
                pat2("A", "5-1"),
                pat2("Em", "all"),
                pat2("Asus", "5-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat2-4",
              title: "Strumming Pattern #2 (#4): Am - Dm - Esus - E (p. 52)",
              description: "Bonus Book p. 52 #4: Pattern #2 through Am - Dm - Esus - E.",
              pdfPage: 52,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 74,
              goalBpm: 104,
              concepts: ["Strumming Pattern #2", "Am, Dm, Esus, E"],
              measures: [
                pat2("Am", "5-1"),
                pat2("Dm", "4-1"),
                pat2("Esus", "all"),
                pat2("E", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat2-5",
              title: "Strumming Pattern #2 (#5): C - Em7 - Dm7 - G7 (p. 52)",
              description: "Bonus Book p. 52 #5: Pattern #2 through C - Em7 - Dm7 - G7.",
              pdfPage: 52,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 74,
              goalBpm: 104,
              concepts: ["Strumming Pattern #2", "C, Em7, Dm7, G7"],
              measures: [
                pat2("C", "5-1"),
                pat2("Em7", "all"),
                pat2("Dm7", "4-1"),
                pat2("G7", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat2-6",
              title: "Strumming Pattern #2 (#6): C7 - E7 - A7 - D7 - G7 - C7 (p. 52)",
              description: "Bonus Book p. 52 #6: Pattern #2 Dominant-7th cycle through C7, E7, A7, D7, G7, C7.",
              pdfPage: 52,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 74,
              goalBpm: 104,
              concepts: ["Dominant 7th Cycle"],
              measures: [
                pat2("C7", "5-1"),
                pat2("E7", "all"),
                pat2("A7", "5-1"),
                pat2("D7", "4-1"),
                pat2("G7", "all"),
                pat2("C7", "5-1")
              ]
            })
          ]
        },
        {
          topicTitle: "Strumming Pattern #3 Practice (Bonus Book p. 53)",
          pdfPage: 53,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w6-pat3",
              title: "Strumming Pattern #3 (#1): C - Em - A7 - Dm - G7 - C (p. 53)",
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
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat3-2",
              title: "Strumming Pattern #3 (#2): A - D - Am - Dm (p. 53)",
              description: "Bonus Book p. 53 #2: Pattern #3 through A - D - Am - Dm.",
              pdfPage: 53,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 76,
              goalBpm: 108,
              concepts: ["Strumming Pattern #3", "Major to Minor Color"],
              measures: [
                pat3("A", "5-1"),
                pat3("D", "4-1"),
                pat3("Am", "5-1"),
                pat3("Dm", "4-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat3-3",
              title: "Strumming Pattern #3 (#3): E - E7 - Em - Em7 - Esus (p. 53)",
              description: "Bonus Book p. 53 #3: Pattern #3 across the E chord family.",
              pdfPage: 53,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 76,
              goalBpm: 108,
              concepts: ["Strumming Pattern #3", "E Chord Family"],
              measures: [
                pat3("E", "all"),
                pat3("E7", "all"),
                pat3("Em", "all"),
                pat3("Em7", "all"),
                pat3("Esus", "all")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat3-4",
              title: "Strumming Pattern #3 (#4): D - D7 - Dm - Dm7 - Dsus (p. 53)",
              description: "Bonus Book p. 53 #4: Pattern #3 across the D chord family.",
              pdfPage: 53,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 76,
              goalBpm: 108,
              concepts: ["Strumming Pattern #3", "D Chord Family"],
              measures: [
                pat3("D", "4-1"),
                pat3("D7", "4-1"),
                pat3("Dm", "4-1"),
                pat3("Dm7", "4-1"),
                pat3("Dsus", "4-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat3-5",
              title: "Strumming Pattern #3 (#5): A - A7 - Am - Am7 - Asus (p. 53)",
              description: "Bonus Book p. 53 #5: Pattern #3 across the A chord family.",
              pdfPage: 53,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 76,
              goalBpm: 108,
              concepts: ["Strumming Pattern #3", "A Chord Family"],
              measures: [
                pat3("A", "5-1"),
                pat3("A7", "5-1"),
                pat3("Am", "5-1"),
                pat3("Am7", "5-1"),
                pat3("Asus", "5-1")
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w6-pat3-6",
              title: "Strumming Pattern #3 (#6): G - B7 - C7 - D7 - G (p. 53)",
              description: "Bonus Book p. 53 #6: Pattern #3 through G - B7 - C7 - D7 ending on whole-diamond G.",
              pdfPage: 53,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 76,
              goalBpm: 108,
              concepts: ["Strumming Pattern #3", "G - B7 - C7 - D7"],
              measures: [
                pat3("G", "all"),
                pat3("B7", "5-1"),
                pat3("C7", "5-1"),
                pat3("D7", "4-1"),
                { chord: "G", notes: "CHORD:G/w@all[Down]" }
              ]
            })
          ]
        }
      ]
    }
  ];
}
