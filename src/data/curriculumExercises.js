import { getLessonSessions7to10 } from "./verified/lesson_7_10.js";
import { getLessonSessions11to15 } from "./verified/lesson_11_15.js";
import { getLessonSessions16to20 } from "./verified/lesson_16_20.js";
import { getWorkshopSessions4to6 } from "./verified/workshop_4_6.js";
import { getWorkshopSessions7to10 } from "./verified/workshop_7_10.js";
import { getWorkshopSessions11to15 } from "./verified/workshop_11_15.js";
import { getWorkshopSessions16to20 } from "./verified/workshop_16_20.js";

/**
 * Authentic Learn & Master Guitar PDF Curriculum Schema & VexFlow Measure Parser
 * -----------------------------------------------------------------------------
 * Every exercise in Session 1 and Session 2 is transcribed note-for-note from the
 * official Learn & Master Guitar Lesson Book PDF pages (pp. 2–15).
 * No notes are invented or guessed.
 *
 * Shorthand Measure Syntax for `parseMeasureNotation(measureStr, opts)`:
 *   "<Pitch>/<Dur>[.<dot>]@<String>:<Fret>[!<Chord>][[<Pick>]]"
 * Examples:
 *   "E4/q@1:0[Down], F4/q@1:1[Up], G4/h@1:3[Down]"
 *   "R/q, R/h"                     -> Quarter rest, half rest
 *   "F#4/q@1:2[Down]"              -> F#4 on string 1, fret 2
 *   "CHORD:C/w@5-1[Down]"          -> Whole-note chord strum (C major)
 *   "CHORD:G7/q@all[Up]"           -> Quarter-note chord strum slash (G7)
 *   "D4/q@2:3!G7"                  -> Single note with inline chord symbol G7
 *
 * Pitch Convention:
 *   Concert guitar octave is stored directly in `pitch` (e.g. Open 1st = E4,
 *   Open 2nd = B3, Open 3rd = G3, Open 4th = D3, Open 5th = A2, Open 6th = E2).
 *   Because classical/guitar treble clef sounds one octave lower than written
 *   (treble 8vb), `transposeOctave = 1` automatically maps E4 -> VexFlow "e/5"
 *   for authentic printed staff placement alongside accurate Web Audio pitch.
 */

const CHORD_POSITIONS = {
  "C": [
    { str: 5, fret: 3, finger: 3 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "CADD9": [
    { str: 5, fret: 3, finger: 2 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "CMAJ7": [
    { str: 5, fret: 3, finger: 3 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "C7": [
    { str: 5, fret: 3, finger: 3 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 3, finger: 4 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "G": [
    { str: 6, fret: 3, finger: 2 },
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 3, finger: 3 }
  ],
  "G6": [
    { str: 6, fret: 3, finger: 2 },
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "G7": [
    { str: 6, fret: 3, finger: 3 },
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "D": [
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 2, finger: 2 }
  ],
  "DM": [
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "DM7": [
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "D7": [
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 2, finger: 3 }
  ],
  "D6": [
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 2, finger: 2 }
  ],
  "DSUS": [
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 3, finger: 4 }
  ],
  "DSUS4": [
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 3, finger: 4 }
  ],
  "A": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 2, finger: 3 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "AM": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 2, finger: 3 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "AM7": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "A7": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 2, finger: 3 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "ASUS": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "ASUS4": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "E": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 2, finger: 3 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "EM": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 2, finger: 3 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "EM7": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "E7": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "ESUS": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 2, finger: 3 },
    { str: 3, fret: 2, finger: 4 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "ESUS4": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 2, finger: 3 },
    { str: 3, fret: 2, finger: 4 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "F": [
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "FMAJ7": [
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "B7": [
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 1, finger: 1 },
    { str: 3, fret: 2, finger: 3 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 2, finger: 4 }
  ],
  "BM7": [
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 4, finger: 3 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 3, finger: 2 },
    { str: 1, fret: 2, finger: 1 }
  ],
  "D/F#": [
    { str: 6, fret: 2, finger: 1 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 3, finger: 4 },
    { str: 1, fret: 2, finger: 3 }
  ],
  "C/G": [
    { str: 6, fret: 3, finger: 3 },
    { str: 5, fret: 3, finger: 4 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "G/B": [
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 3, finger: 4 }
  ],
  "DM/F": [
    { str: 6, fret: 1, finger: 1 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 3, finger: 4 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "F7": [
    { str: 6, fret: 1, finger: 1 },
    { str: 5, fret: 3, finger: 3 },
    { str: 4, fret: 1, finger: 1 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "F#": [
    { str: 6, fret: 2, finger: 1 },
    { str: 5, fret: 4, finger: 3 },
    { str: 4, fret: 4, finger: 4 },
    { str: 3, fret: 3, finger: 2 },
    { str: 2, fret: 2, finger: 1 },
    { str: 1, fret: 2, finger: 1 }
  ],
  "F#M": [
    { str: 6, fret: 2, finger: 1 },
    { str: 5, fret: 4, finger: 3 },
    { str: 4, fret: 4, finger: 4 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 2, finger: 1 },
    { str: 1, fret: 2, finger: 1 }
  ],
  "F#7": [
    { str: 6, fret: 2, finger: 1 },
    { str: 5, fret: 4, finger: 3 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 3, finger: 2 },
    { str: 2, fret: 2, finger: 1 },
    { str: 1, fret: 2, finger: 1 }
  ],
  "F#M7": [
    { str: 6, fret: 2, finger: 1 },
    { str: 5, fret: 4, finger: 3 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 2, finger: 1 },
    { str: 1, fret: 2, finger: 1 }
  ],
  "F#SUS": [
    { str: 6, fret: 2, finger: 1 },
    { str: 5, fret: 4, finger: 3 },
    { str: 4, fret: 4, finger: 4 },
    { str: 3, fret: 4, finger: 4 },
    { str: 2, fret: 2, finger: 1 },
    { str: 1, fret: 2, finger: 1 }
  ],
  "F#M11": [
    { str: 6, fret: 2, finger: 1 },
    { str: 5, fret: 4, finger: 3 },
    { str: 4, fret: 4, finger: 4 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "F#M9": [
    { str: 6, fret: 2, finger: 1 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 2, finger: 1 },
    { str: 1, fret: 4, finger: 4 }
  ],
  "F#AUG": [
    { str: 4, fret: 4, finger: 4 },
    { str: 3, fret: 3, finger: 3 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 2, finger: 1 }
  ],
  "F#M7B5": [
    { str: 5, fret: 9, finger: 1 },
    { str: 4, fret: 10, finger: 3 },
    { str: 3, fret: 9, finger: 2 },
    { str: 2, fret: 10, finger: 4 }
  ],
  "FM": [
    { str: 6, fret: 1, finger: 1 },
    { str: 5, fret: 3, finger: 3 },
    { str: 4, fret: 3, finger: 4 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "FM7": [
    { str: 6, fret: 1, finger: 1 },
    { str: 5, fret: 3, finger: 3 },
    { str: 4, fret: 1, finger: 1 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "FM9": [
    { str: 5, fret: 8, finger: 2 },
    { str: 4, fret: 6, finger: 1 },
    { str: 3, fret: 8, finger: 3 },
    { str: 2, fret: 8, finger: 4 },
    { str: 1, fret: 8, finger: 4 }
  ],
  "FSUS": [
    { str: 6, fret: 1, finger: 1 },
    { str: 5, fret: 3, finger: 3 },
    { str: 4, fret: 3, finger: 4 },
    { str: 3, fret: 3, finger: 4 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "F2": [
    { str: 4, fret: 3, finger: 1 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 3, finger: 4 }
  ],
  "F5": [
    { str: 6, fret: 1, finger: 1 },
    { str: 5, fret: 3, finger: 3 },
    { str: 4, fret: 3, finger: 4 }
  ],
  "F9": [
    { str: 5, fret: 8, finger: 2 },
    { str: 4, fret: 7, finger: 1 },
    { str: 3, fret: 8, finger: 3 },
    { str: 2, fret: 8, finger: 4 },
    { str: 1, fret: 8, finger: 4 }
  ],
  "F13": [
    { str: 6, fret: 1, finger: 1 },
    { str: 4, fret: 1, finger: 2 },
    { str: 3, fret: 2, finger: 3 },
    { str: 2, fret: 3, finger: 4 }
  ],
  "F6/9": [
    { str: 6, fret: 1, finger: 1 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "F/G": [
    { str: 6, fret: 3, finger: 3 },
    { str: 4, fret: 3, finger: 2 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 1, finger: 1 }
  ],
  "FAUG/B": [
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 2, finger: 1 }
  ],
  "GM": [
    { str: 6, fret: 3, finger: 1 },
    { str: 5, fret: 5, finger: 3 },
    { str: 4, fret: 5, finger: 4 },
    { str: 3, fret: 3, finger: 1 },
    { str: 2, fret: 3, finger: 1 },
    { str: 1, fret: 3, finger: 1 }
  ],
  "GM7": [
    { str: 6, fret: 3, finger: 1 },
    { str: 5, fret: 5, finger: 3 },
    { str: 4, fret: 3, finger: 1 },
    { str: 3, fret: 3, finger: 1 },
    { str: 2, fret: 3, finger: 1 },
    { str: 1, fret: 3, finger: 1 }
  ],
  "GM9": [
    { str: 6, fret: 3, finger: 2 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 3, finger: 4 }
  ],
  "GM11": [
    { str: 6, fret: 3, finger: 2 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 3, finger: 3 },
    { str: 2, fret: 1, finger: 1 }
  ],
  "GSUS": [
    { str: 6, fret: 3, finger: 1 },
    { str: 5, fret: 5, finger: 3 },
    { str: 4, fret: 5, finger: 4 },
    { str: 3, fret: 5, finger: 4 },
    { str: 2, fret: 3, finger: 1 },
    { str: 1, fret: 3, finger: 1 }
  ],
  "G2": [
    { str: 6, fret: 3, finger: 2 },
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 3, finger: 4 }
  ],
  "G5": [
    { str: 6, fret: 3, finger: 1 },
    { str: 5, fret: 5, finger: 3 },
    { str: 4, fret: 5, finger: 4 }
  ],
  "G9": [
    { str: 6, fret: 3, finger: 2 },
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "G13": [
    { str: 6, fret: 3, finger: 1 },
    { str: 4, fret: 3, finger: 2 },
    { str: 3, fret: 4, finger: 3 },
    { str: 2, fret: 5, finger: 4 }
  ],
  "GMAJ7": [
    { str: 6, fret: 3, finger: 2 },
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 2, finger: 1 }
  ],
  "GMAJ9": [
    { str: 6, fret: 3, finger: 2 },
    { str: 4, fret: 4, finger: 3 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 3, finger: 4 }
  ],
  "GAUG7": [
    { str: 6, fret: 3, finger: 1 },
    { str: 4, fret: 3, finger: 2 },
    { str: 3, fret: 4, finger: 3 },
    { str: 2, fret: 4, finger: 4 }
  ],
  "G#M": [
    { str: 6, fret: 4, finger: 1 },
    { str: 5, fret: 6, finger: 3 },
    { str: 4, fret: 6, finger: 4 },
    { str: 3, fret: 4, finger: 1 },
    { str: 2, fret: 4, finger: 1 },
    { str: 1, fret: 4, finger: 1 }
  ],
  "G#M11": [
    { str: 6, fret: 4, finger: 1 },
    { str: 5, fret: 6, finger: 3 },
    { str: 4, fret: 6, finger: 4 },
    { str: 3, fret: 4, finger: 1 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "G#DIM7": [
    { str: 6, fret: 4, finger: 2 },
    { str: 4, fret: 3, finger: 1 },
    { str: 3, fret: 4, finger: 3 },
    { str: 2, fret: 3, finger: 1 }
  ],
  "G#M7B5": [
    { str: 6, fret: 4, finger: 2 },
    { str: 4, fret: 4, finger: 3 },
    { str: 3, fret: 4, finger: 4 },
    { str: 2, fret: 3, finger: 1 }
  ],
  "AB": [
    { str: 6, fret: 4, finger: 1 },
    { str: 5, fret: 6, finger: 3 },
    { str: 4, fret: 6, finger: 4 },
    { str: 3, fret: 5, finger: 2 },
    { str: 2, fret: 4, finger: 1 },
    { str: 1, fret: 4, finger: 1 }
  ],
  "AB7": [
    { str: 6, fret: 4, finger: 1 },
    { str: 5, fret: 6, finger: 3 },
    { str: 4, fret: 4, finger: 1 },
    { str: 3, fret: 5, finger: 2 },
    { str: 2, fret: 4, finger: 1 },
    { str: 1, fret: 4, finger: 1 }
  ],
  "ABSUS": [
    { str: 6, fret: 4, finger: 1 },
    { str: 5, fret: 6, finger: 3 },
    { str: 4, fret: 6, finger: 4 },
    { str: 3, fret: 6, finger: 4 },
    { str: 2, fret: 4, finger: 1 },
    { str: 1, fret: 4, finger: 1 }
  ],
  "AB5": [
    { str: 6, fret: 4, finger: 1 },
    { str: 5, fret: 6, finger: 3 },
    { str: 4, fret: 6, finger: 4 }
  ],
  "ABMAJ7": [
    { str: 6, fret: 4, finger: 1 },
    { str: 4, fret: 5, finger: 3 },
    { str: 3, fret: 5, finger: 4 },
    { str: 2, fret: 4, finger: 2 }
  ],
  "ABMAJ13": [
    { str: 6, fret: 4, finger: 1 },
    { str: 4, fret: 5, finger: 2 },
    { str: 3, fret: 5, finger: 3 },
    { str: 2, fret: 6, finger: 4 }
  ],
  "AB13": [
    { str: 6, fret: 4, finger: 1 },
    { str: 4, fret: 4, finger: 2 },
    { str: 3, fret: 5, finger: 3 },
    { str: 2, fret: 6, finger: 4 }
  ],
  "AB/BB": [
    { str: 5, fret: 1, finger: 1 },
    { str: 4, fret: 1, finger: 1 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 4, finger: 4 }
  ],
  "A2": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "A5": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 2, finger: 2 }
  ],
  "A13": [
    { str: 6, fret: 5, finger: 1 },
    { str: 4, fret: 5, finger: 2 },
    { str: 3, fret: 6, finger: 3 },
    { str: 2, fret: 7, finger: 4 }
  ],
  "AMAJ7": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 2, finger: 3 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "AM9": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 5, finger: 3 },
    { str: 3, fret: 5, finger: 4 },
    { str: 2, fret: 5, finger: 4 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "AM11": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 5, finger: 2 },
    { str: 3, fret: 5, finger: 3 },
    { str: 2, fret: 3, finger: 1 },
    { str: 1, fret: 3, finger: 1 }
  ],
  "AAUG/EB": [
    { str: 5, fret: 6, finger: 3 },
    { str: 4, fret: 7, finger: 4 },
    { str: 3, fret: 6, finger: 1 },
    { str: 2, fret: 6, finger: 2 }
  ],
  "BB": [
    { str: 5, fret: 1, finger: 1 },
    { str: 4, fret: 3, finger: 2 },
    { str: 3, fret: 3, finger: 3 },
    { str: 2, fret: 3, finger: 4 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "BB2": [
    { str: 5, fret: 1, finger: 1 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 3, finger: 4 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "BB5": [
    { str: 5, fret: 1, finger: 1 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 3, finger: 4 }
  ],
  "BB7": [
    { str: 5, fret: 1, finger: 1 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 3, finger: 4 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "BB9": [
    { str: 5, fret: 1, finger: 2 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 1, finger: 3 },
    { str: 2, fret: 1, finger: 4 },
    { str: 1, fret: 1, finger: 4 }
  ],
  "BBSUS": [
    { str: 5, fret: 1, finger: 1 },
    { str: 4, fret: 3, finger: 2 },
    { str: 3, fret: 3, finger: 3 },
    { str: 2, fret: 4, finger: 4 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "BBM": [
    { str: 5, fret: 1, finger: 1 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 3, finger: 4 },
    { str: 2, fret: 2, finger: 2 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "BBM6": [
    { str: 6, fret: 6, finger: 2 },
    { str: 4, fret: 5, finger: 1 },
    { str: 3, fret: 6, finger: 3 },
    { str: 2, fret: 6, finger: 4 }
  ],
  "BBM7": [
    { str: 5, fret: 1, finger: 1 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 2, finger: 2 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "BBMAJ7": [
    { str: 5, fret: 1, finger: 1 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 3, finger: 4 },
    { str: 1, fret: 1, finger: 1 }
  ],
  "BBMAJ13": [
    { str: 6, fret: 6, finger: 1 },
    { str: 4, fret: 7, finger: 2 },
    { str: 3, fret: 7, finger: 3 },
    { str: 2, fret: 8, finger: 4 }
  ],
  "BBDIM7": [
    { str: 6, fret: 6, finger: 2 },
    { str: 4, fret: 5, finger: 1 },
    { str: 3, fret: 6, finger: 3 },
    { str: 2, fret: 5, finger: 1 }
  ],
  "B": [
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 4, finger: 2 },
    { str: 3, fret: 4, finger: 3 },
    { str: 2, fret: 4, finger: 4 },
    { str: 1, fret: 2, finger: 1 }
  ],
  "B2": [
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 4, finger: 3 },
    { str: 3, fret: 4, finger: 4 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "BAUG": [
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 5, finger: 4 },
    { str: 3, fret: 4, finger: 2 },
    { str: 2, fret: 4, finger: 3 }
  ],
  "BM": [
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 4, finger: 3 },
    { str: 3, fret: 4, finger: 4 },
    { str: 2, fret: 3, finger: 2 },
    { str: 1, fret: 2, finger: 1 }
  ],
  "BM9": [
    { str: 6, fret: 7, finger: 1 },
    { str: 4, fret: 7, finger: 2 },
    { str: 3, fret: 6, finger: 1 },
    { str: 2, fret: 7, finger: 3 },
    { str: 1, fret: 9, finger: 4 }
  ],
  "BM11": [
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "BM7B5": [
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 2, finger: 2 },
    { str: 2, fret: 3, finger: 4 }
  ],
  "BDIM": [
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 3, finger: 2 },
    { str: 3, fret: 4, finger: 4 },
    { str: 2, fret: 3, finger: 3 }
  ],
  "BSUS": [
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 4, finger: 3 },
    { str: 3, fret: 4, finger: 4 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "C2": [
    { str: 5, fret: 3, finger: 2 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "C5": [
    { str: 5, fret: 3, finger: 1 },
    { str: 4, fret: 5, finger: 3 },
    { str: 3, fret: 5, finger: 4 }
  ],
  "C6": [
    { str: 5, fret: 3, finger: 3 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 2, finger: 3 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "C9": [
    { str: 5, fret: 3, finger: 2 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 3, finger: 3 },
    { str: 2, fret: 3, finger: 4 },
    { str: 1, fret: 3, finger: 4 }
  ],
  "C13": [
    { str: 5, fret: 3, finger: 1 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 3, finger: 2 },
    { str: 2, fret: 5, finger: 4 },
    { str: 1, fret: 5, finger: 4 }
  ],
  "CAUG": [
    { str: 5, fret: 3, finger: 4 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 1, finger: 1 }
  ],
  "CAUG/GB": [
    { str: 6, fret: 2, finger: 1 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 1, finger: 1 }
  ],
  "CM": [
    { str: 5, fret: 3, finger: 1 },
    { str: 4, fret: 5, finger: 3 },
    { str: 3, fret: 5, finger: 4 },
    { str: 2, fret: 4, finger: 2 },
    { str: 1, fret: 3, finger: 1 }
  ],
  "CM7": [
    { str: 5, fret: 3, finger: 1 },
    { str: 4, fret: 5, finger: 3 },
    { str: 3, fret: 3, finger: 1 },
    { str: 2, fret: 4, finger: 2 },
    { str: 1, fret: 3, finger: 1 }
  ],
  "CM9": [
    { str: 5, fret: 3, finger: 2 },
    { str: 4, fret: 1, finger: 1 },
    { str: 3, fret: 3, finger: 3 },
    { str: 2, fret: 3, finger: 4 },
    { str: 1, fret: 3, finger: 4 }
  ],
  "CM11": [
    { str: 5, fret: 3, finger: 1 },
    { str: 4, fret: 3, finger: 2 },
    { str: 3, fret: 3, finger: 3 },
    { str: 2, fret: 1, finger: 1 }
  ],
  "CMAJ9": [
    { str: 5, fret: 3, finger: 2 },
    { str: 4, fret: 2, finger: 1 },
    { str: 3, fret: 4, finger: 4 },
    { str: 2, fret: 3, finger: 3 }
  ],
  "CSUS": [
    { str: 5, fret: 3, finger: 1 },
    { str: 4, fret: 5, finger: 2 },
    { str: 3, fret: 5, finger: 3 },
    { str: 2, fret: 6, finger: 4 },
    { str: 1, fret: 3, finger: 1 }
  ],
  "C/D": [
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 5, finger: 2 },
    { str: 2, fret: 5, finger: 3 },
    { str: 1, fret: 3, finger: 1 }
  ],
  "C#": [
    { str: 5, fret: 4, finger: 1 },
    { str: 4, fret: 6, finger: 2 },
    { str: 3, fret: 6, finger: 3 },
    { str: 2, fret: 6, finger: 4 },
    { str: 1, fret: 4, finger: 1 }
  ],
  "DB": [
    { str: 5, fret: 4, finger: 1 },
    { str: 4, fret: 6, finger: 2 },
    { str: 3, fret: 6, finger: 3 },
    { str: 2, fret: 6, finger: 4 },
    { str: 1, fret: 4, finger: 1 }
  ],
  "C#7": [
    { str: 5, fret: 4, finger: 1 },
    { str: 4, fret: 6, finger: 3 },
    { str: 3, fret: 4, finger: 1 },
    { str: 2, fret: 6, finger: 4 },
    { str: 1, fret: 4, finger: 1 }
  ],
  "C#7#9": [
    { str: 5, fret: 4, finger: 2 },
    { str: 4, fret: 3, finger: 1 },
    { str: 3, fret: 4, finger: 3 },
    { str: 2, fret: 5, finger: 4 }
  ],
  "C#7B9": [
    { str: 5, fret: 4, finger: 2 },
    { str: 4, fret: 3, finger: 1 },
    { str: 3, fret: 4, finger: 3 },
    { str: 2, fret: 3, finger: 1 }
  ],
  "C#M": [
    { str: 5, fret: 4, finger: 1 },
    { str: 4, fret: 6, finger: 3 },
    { str: 3, fret: 6, finger: 4 },
    { str: 2, fret: 5, finger: 2 },
    { str: 1, fret: 4, finger: 1 }
  ],
  "C#M7": [
    { str: 5, fret: 4, finger: 1 },
    { str: 4, fret: 6, finger: 3 },
    { str: 3, fret: 4, finger: 1 },
    { str: 2, fret: 5, finger: 2 },
    { str: 1, fret: 4, finger: 1 }
  ],
  "C#M7B5": [
    { str: 5, fret: 4, finger: 1 },
    { str: 4, fret: 5, finger: 3 },
    { str: 3, fret: 4, finger: 1 },
    { str: 2, fret: 5, finger: 4 }
  ],
  "DB13": [
    { str: 6, fret: 9, finger: 1 },
    { str: 4, fret: 9, finger: 2 },
    { str: 3, fret: 10, finger: 3 },
    { str: 2, fret: 11, finger: 4 }
  ],
  "DB/EB": [
    { str: 5, fret: 6, finger: 1 },
    { str: 4, fret: 6, finger: 1 },
    { str: 3, fret: 6, finger: 1 },
    { str: 2, fret: 6, finger: 1 },
    { str: 1, fret: 9, finger: 4 }
  ],
  "D2": [
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 3, finger: 3 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "D5": [
    { str: 5, fret: 5, finger: 1 },
    { str: 4, fret: 7, finger: 3 },
    { str: 3, fret: 7, finger: 4 }
  ],
  "D9": [
    { str: 5, fret: 5, finger: 2 },
    { str: 4, fret: 4, finger: 1 },
    { str: 3, fret: 5, finger: 3 },
    { str: 2, fret: 5, finger: 4 },
    { str: 1, fret: 5, finger: 4 }
  ],
  "D6/9": [
    { str: 5, fret: 5, finger: 2 },
    { str: 4, fret: 4, finger: 1 },
    { str: 3, fret: 4, finger: 1 },
    { str: 2, fret: 5, finger: 3 },
    { str: 1, fret: 5, finger: 4 }
  ],
  "D7#9": [
    { str: 5, fret: 5, finger: 2 },
    { str: 4, fret: 4, finger: 1 },
    { str: 3, fret: 5, finger: 3 },
    { str: 2, fret: 6, finger: 4 }
  ],
  "DMAJ7": [
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 2, finger: 1 },
    { str: 1, fret: 2, finger: 1 }
  ],
  "DMAJ9": [
    { str: 5, fret: 5, finger: 2 },
    { str: 4, fret: 4, finger: 1 },
    { str: 3, fret: 6, finger: 4 },
    { str: 2, fret: 5, finger: 3 }
  ],
  "DM9": [
    { str: 5, fret: 5, finger: 2 },
    { str: 4, fret: 3, finger: 1 },
    { str: 3, fret: 5, finger: 3 },
    { str: 2, fret: 5, finger: 4 },
    { str: 1, fret: 5, finger: 4 }
  ],
  "DM11": [
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 1, finger: 1 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "D2/C#": [
    { str: 5, fret: 4, finger: 3 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 2, finger: 1 },
    { str: 2, fret: 3, finger: 2 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "DAUG/AB": [
    { str: 6, fret: 4, finger: 1 },
    { str: 4, fret: 4, finger: 2 },
    { str: 3, fret: 3, finger: 1 },
    { str: 2, fret: 3, finger: 1 }
  ],
  "EB": [
    { str: 5, fret: 6, finger: 1 },
    { str: 4, fret: 8, finger: 2 },
    { str: 3, fret: 8, finger: 3 },
    { str: 2, fret: 8, finger: 4 },
    { str: 1, fret: 6, finger: 1 }
  ],
  "EB5": [
    { str: 5, fret: 6, finger: 1 },
    { str: 4, fret: 8, finger: 3 },
    { str: 3, fret: 8, finger: 4 }
  ],
  "EB7": [
    { str: 5, fret: 6, finger: 1 },
    { str: 4, fret: 8, finger: 3 },
    { str: 3, fret: 6, finger: 1 },
    { str: 2, fret: 8, finger: 4 },
    { str: 1, fret: 6, finger: 1 }
  ],
  "EBM": [
    { str: 5, fret: 6, finger: 1 },
    { str: 4, fret: 8, finger: 3 },
    { str: 3, fret: 8, finger: 4 },
    { str: 2, fret: 7, finger: 2 },
    { str: 1, fret: 6, finger: 1 }
  ],
  "EBMAJ7": [
    { str: 5, fret: 6, finger: 1 },
    { str: 4, fret: 8, finger: 3 },
    { str: 3, fret: 7, finger: 2 },
    { str: 2, fret: 8, finger: 4 },
    { str: 1, fret: 6, finger: 1 }
  ],
  "EBMAJ9": [
    { str: 5, fret: 6, finger: 2 },
    { str: 4, fret: 5, finger: 1 },
    { str: 3, fret: 7, finger: 4 },
    { str: 2, fret: 6, finger: 3 }
  ],
  "EBSUS": [
    { str: 5, fret: 6, finger: 1 },
    { str: 4, fret: 8, finger: 2 },
    { str: 3, fret: 8, finger: 3 },
    { str: 2, fret: 9, finger: 4 },
    { str: 1, fret: 6, finger: 1 }
  ],
  "EB/G": [
    { str: 6, fret: 3, finger: 2 },
    { str: 4, fret: 5, finger: 4 },
    { str: 3, fret: 3, finger: 1 },
    { str: 2, fret: 4, finger: 3 }
  ],
  "E2": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 4, finger: 3 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "E5": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 2, finger: 3 }
  ],
  "E9": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 3, finger: 4 },
    { str: 1, fret: 2, finger: 3 }
  ],
  "E13": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 0, finger: 0 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 2, finger: 3 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "E7B9": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 2 },
    { str: 4, fret: 3, finger: 3 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 3, finger: 4 }
  ],
  "EM9": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 4, finger: 4 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "EM11": [
    { str: 6, fret: 0, finger: 0 },
    { str: 5, fret: 7, finger: 1 },
    { str: 4, fret: 7, finger: 2 },
    { str: 3, fret: 7, finger: 3 },
    { str: 2, fret: 7, finger: 4 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "EM7B5": [
    { str: 5, fret: 7, finger: 1 },
    { str: 4, fret: 8, finger: 3 },
    { str: 3, fret: 7, finger: 2 },
    { str: 2, fret: 8, finger: 4 }
  ],
  "EM9/A": [
    { str: 5, fret: 0, finger: 0 },
    { str: 4, fret: 4, finger: 3 },
    { str: 3, fret: 0, finger: 0 },
    { str: 2, fret: 3, finger: 1 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "E/G#": [
    { str: 6, fret: 4, finger: 3 },
    { str: 5, fret: 2, finger: 1 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 1, finger: 1 },
    { str: 2, fret: 0, finger: 0 },
    { str: 1, fret: 0, finger: 0 }
  ],
  "GB13": [
    { str: 6, fret: 2, finger: 1 },
    { str: 4, fret: 2, finger: 2 },
    { str: 3, fret: 3, finger: 3 },
    { str: 2, fret: 4, finger: 4 }
  ]
};

const OPEN_POSITION_GUITAR_MAP = {
  "E2": { string: 6, fret: 0, finger: 0 },
  "F2": { string: 6, fret: 1, finger: 1 },
  "F#2": { string: 6, fret: 2, finger: 2 },
  "Gb2": { string: 6, fret: 2, finger: 2 },
  "G2": { string: 6, fret: 3, finger: 3 },
  "G#2": { string: 6, fret: 4, finger: 4 },
  "Ab2": { string: 6, fret: 4, finger: 4 },
  "A2": { string: 5, fret: 0, finger: 0 },
  "A#2": { string: 5, fret: 1, finger: 1 },
  "Bb2": { string: 5, fret: 1, finger: 1 },
  "B2": { string: 5, fret: 2, finger: 2 },
  "C3": { string: 5, fret: 3, finger: 3 },
  "C#3": { string: 5, fret: 4, finger: 4 },
  "Db3": { string: 5, fret: 4, finger: 4 },
  "D3": { string: 4, fret: 0, finger: 0 },
  "D#3": { string: 4, fret: 1, finger: 1 },
  "Eb3": { string: 4, fret: 1, finger: 1 },
  "E3": { string: 4, fret: 2, finger: 2 },
  "F3": { string: 4, fret: 3, finger: 3 },
  "F#3": { string: 4, fret: 4, finger: 4 },
  "Gb3": { string: 4, fret: 4, finger: 4 },
  "G3": { string: 3, fret: 0, finger: 0 },
  "G#3": { string: 3, fret: 1, finger: 1 },
  "Ab3": { string: 3, fret: 1, finger: 1 },
  "A3": { string: 3, fret: 2, finger: 2 },
  "A#3": { string: 3, fret: 3, finger: 3 },
  "Bb3": { string: 3, fret: 3, finger: 3 },
  "B3": { string: 2, fret: 0, finger: 0 },
  "C4": { string: 2, fret: 1, finger: 1 },
  "C#4": { string: 2, fret: 2, finger: 2 },
  "Db4": { string: 2, fret: 2, finger: 2 },
  "D4": { string: 2, fret: 3, finger: 3 },
  "D#4": { string: 2, fret: 4, finger: 4 },
  "Eb4": { string: 2, fret: 4, finger: 4 },
  "E4": { string: 1, fret: 0, finger: 0 },
  "F4": { string: 1, fret: 1, finger: 1 },
  "F#4": { string: 1, fret: 2, finger: 2 },
  "Gb4": { string: 1, fret: 2, finger: 2 },
  "G4": { string: 1, fret: 3, finger: 3 },
  "G#4": { string: 1, fret: 4, finger: 4 },
  "Ab4": { string: 1, fret: 4, finger: 4 },
  "A4": { string: 1, fret: 5, finger: 1 },
  "A#4": { string: 1, fret: 6, finger: 2 },
  "Bb4": { string: 1, fret: 6, finger: 2 },
  "B4": { string: 1, fret: 7, finger: 3 },
  "C5": { string: 1, fret: 8, finger: 4 },
  "C#5": { string: 1, fret: 9, finger: 1 },
  "Db5": { string: 1, fret: 9, finger: 1 },
  "D5": { string: 1, fret: 10, finger: 2 },
  "D#5": { string: 1, fret: 11, finger: 3 },
  "Eb5": { string: 1, fret: 11, finger: 3 },
  "E5": { string: 1, fret: 12, finger: 4 },
  "F5": { string: 1, fret: 13, finger: 1 },
  "F#5": { string: 1, fret: 14, finger: 2 },
  "Gb5": { string: 1, fret: 14, finger: 2 },
  "G5": { string: 1, fret: 15, finger: 3 },
  "G#5": { string: 1, fret: 16, finger: 4 },
  "Ab5": { string: 1, fret: 16, finger: 4 },
  "A5": { string: 1, fret: 17, finger: 3 },
  "A#5": { string: 1, fret: 18, finger: 4 },
  "Bb5": { string: 1, fret: 18, finger: 4 }
};

const DUR_TO_BEATS = {
  w: 4,
  "w.": 6,
  h: 2,
  "h.": 3,
  hd: 3,
  q: 1,
  "q.": 1.5,
  qd: 1.5,
  "8": 0.5,
  "8.": 0.75,
  "8d": 0.75,
  "8t": 1 / 3,
  "qt": 2 / 3,
  "16": 0.25,
  "16t": 1 / 6,
  "16.": 0.375
};

const DUR_TO_SYMBOL = {
  w: "1/1",
  "w.": "3/2",
  h: "1/2",
  "h.": "3/4",
  hd: "3/4",
  q: "1/4",
  "q.": "3/8",
  qd: "3/8",
  "8": "1/8",
  "8.": "3/16",
  "8d": "3/16",
  "8t": "1/12",
  "qt": "1/6",
  "16": "1/16",
  "16t": "1/24",
  "16.": "3/32"
};

function pitchToVexKey(concertPitch, transposeOctave = 1) {
  const m = String(concertPitch || "E4").trim().match(/^([A-Ga-g])(#|b|n)?(\d+)$/);
  if (!m) return { vexKey: "e/5", accidental: null, displayName: "E" };
  const letter = m[1].toUpperCase();
  const acc = m[2] || null;
  const oct = parseInt(m[3], 10) + transposeOctave;
  const accSuffix = acc ? acc : "";
  let displayName = `${letter}${acc && acc !== "n" ? acc : ""}`;
  if (letter === "E" && !acc && parseInt(m[3], 10) >= 4) displayName = "High E";
  if (letter === "E" && !acc && parseInt(m[3], 10) <= 2) displayName = "Low E";
  return {
    vexKey: `${letter.toLowerCase()}${accSuffix}/${oct}`,
    accidental: acc,
    displayName,
    concertPitch: `${letter}${accSuffix}${m[3]}`
  };
}

function inferFingerFromFret(fret) {
  if (fret === null || fret === undefined) return null;
  if (fret === 0) return 0;
  if (fret >= 1 && fret <= 4) return fret;
  return null;
}

export function normalizeChordLookupKey(chordName) {
  let c = String(chordName || "").trim().toUpperCase();
  if (!c) return "";
  c = c.replace(/\s+BARRE$/, "").replace(/\s+MAJOR$/, "");
  c = c.replace(/[∆Δ\^]/g, "MAJ");
  c = c.replace(/^([A-G][#B]?)-(?=\d|\/|$)/, "$1M");
  c = c.replace(/^([A-G][#B]?)\+(\d*)(\/[A-G][#B]?)?$/, (_, root, ext, bass) => `${root}AUG${ext || ""}${bass || ""}`);
  c = c.replace(/^([A-G][#B]?)[°O](7?)(\/[A-G][#B]?)?$/, (_, root, sev, bass) => `${root}DIM${sev || ""}${bass || ""}`);
  c = c.replace(/^([A-G][#B]?)Ø(7?)(\/[A-G][#B]?)?$/, (_, root, sev, bass) => `${root}M7B5${bass || ""}`);
  c = c.replace(/[(),]/g, "");
  return c;
}

/**
 * Clean parser for transcribing exact PDF measures into normalized VexFlow + WebAudio events.
 * Supports concise measure notation strings ("E4/q@1:0[Down], F4/q@1:1[Up], G4/h@1:3[Down]")
 * or structured note event objects.
 */
export function parseMeasureNotation(input, options = {}) {
  const {
    transposeOctave = 1,
    defaultChord = null,
    measureNumber = 1
  } = options;

  const tokens = Array.isArray(input)
    ? input
    : String(input || "")
        .split(",")
        .map(s => s.trim())
        .filter(Boolean);

  const events = [];
  let beatCursor = 1;

  tokens.forEach((tok) => {
    if (typeof tok === "object" && tok !== null && !Array.isArray(tok)) {
      events.push(tok);
      beatCursor += tok.durationBeats || 1;
      return;
    }

    // Parse optional leading/trailing/inline "~" tie markers (e.g. "~D3/q@4:0", "D3/q~@4:0[Up]", "D3/q@4:0~")
    let work = tok;
    let tieToNext = false;
    let tieFromPrev = false;
    if (work.startsWith("~")) {
      tieFromPrev = true;
      work = work.slice(1).trim();
    }
    if (work.endsWith("~")) {
      tieToNext = true;
      work = work.slice(0, -1).trim();
    }
    let pick = "Down";
    const pickMatch = work.match(/\[([^\]]+)\]/);
    if (pickMatch) {
      pick = pickMatch[1].trim();
      work = work.replace(pickMatch[0], "").trim();
    }
    if (work.endsWith("~")) {
      tieToNext = true;
      work = work.slice(0, -1).trim();
    }

    // Parse optional inline chord symbol "!G7", "!C-7", "!G+7", "!D/F#", "!C7(b9)"
    let inlineChord = null;
    const chordMatch = work.match(/!([^\s,@~[\]]+)/);
    if (chordMatch) {
      inlineChord = chordMatch[1].trim();
      work = work.replace(chordMatch[0], "").trim();
    }

    // Parse optional explicit multi-string chord "@6:0+3:0+2:0+1:0" or single "@1:0" / "@6:5:1" / "@5-1" / "@all"
    let stringVal = null;
    let fretVal = null;
    let fingerOverride = null;
    let explicitPositions = null;
    const multiLocMatch = work.match(/@([0-9]+:[0-9]+(?:\+[0-9]+:[0-9]+)+)/);
    if (multiLocMatch) {
      explicitPositions = multiLocMatch[1].split("+").map(pair => {
        const [s, f] = pair.split(":").map(n => parseInt(n, 10));
        return { str: s, fret: f };
      });
      work = work.replace(multiLocMatch[0], "").trim();
    } else {
      const locMatch = work.match(/@([0-9]+-[0-9]+|all|[0-9]+)(?::([0-9]+))?(?::([0-9]+))?/i);
      if (locMatch) {
        const sRaw = locMatch[1].toLowerCase();
        stringVal = /^\d+$/.test(sRaw) ? parseInt(sRaw, 10) : sRaw;
        fretVal = locMatch[2] !== undefined ? parseInt(locMatch[2], 10) : null;
        fingerOverride = locMatch[3] !== undefined ? parseInt(locMatch[3], 10) : null;
        work = work.replace(locMatch[0], "").trim();
      }
    }

    if (work.endsWith("~")) {
      tieToNext = true;
      work = work.slice(0, -1).trim();
    }

    // Parse head/duration e.g. "E4/q", "R/h", "CHORD:Ab/Bb/w", "D4/h.", "D3/q~"
    const lastSlash = work.lastIndexOf("/");
    const head = (lastSlash >= 0 ? work.slice(0, lastSlash) : work || "E4").trim();
    let durRaw = (lastSlash >= 0 ? work.slice(lastSlash + 1) : "q").trim().toLowerCase();
    if (durRaw.includes("~")) {
      tieToNext = true;
      durRaw = durRaw.replace(/~/g, "").trim();
    }
    const isDotted = durRaw.endsWith(".");
    let vexDuration = durRaw.replace(".", "");
    if (vexDuration === "e" || vexDuration === "er") vexDuration = "8";
    let tuplet = null;
    if (vexDuration === "8t") {
      tuplet = 3;
      vexDuration = "8";
    } else if (vexDuration === "qt") {
      tuplet = 3;
      vexDuration = "q";
    } else if (vexDuration === "16t") {
      tuplet = 3;
      vexDuration = "16";
    }
    const durKey = isDotted ? `${vexDuration}.` : (tuplet === 3 ? `${vexDuration}t` : vexDuration);
    const durationBeats = DUR_TO_BEATS[durKey] || DUR_TO_BEATS[vexDuration] || 1;
    const symbol = DUR_TO_SYMBOL[durKey] || DUR_TO_SYMBOL[vexDuration] || "1/4";

    if (/^R(EST)?$/i.test(head)) {
      const restKey = vexDuration === "w" ? "d/5" : "b/4";
      events.push({
        beat: beatCursor,
        isRest: true,
        type: "rest",
        note: "REST",
        concertPitch: null,
        vexKey: restKey,
        accidental: null,
        duration: vexDuration,
        isDotted,
        tuplet,
        vexDuration: `${vexDuration}r`,
        durationBeats,
        symbol: "REST",
        string: null,
        fret: null,
        finger: null,
        pick: "-",
        positions: [],
        chordChange: inlineChord,
        tip: `Rest (${durationBeats} ${durationBeats === 1 ? "Beat" : "Beats"})`
      });
      beatCursor += durationBeats;
      return;
    }

    if (/^CHORD:/i.test(head)) {
      const chordLabel = inlineChord || head.replace(/^CHORD:/i, "").trim() || defaultChord || "C";
      const keyNorm = normalizeChordLookupKey(chordLabel);
      const positions = explicitPositions || CHORD_POSITIONS[keyNorm] || CHORD_POSITIONS[chordLabel.toUpperCase()] || CHORD_POSITIONS["C"];
      let vexKey = "b/4";
      let vexKeys = null;
      let vexAccidentals = null;
      if (explicitPositions && explicitPositions.length > 0) {
        const openMidiMap = { 1: 64, 2: 59, 3: 55, 4: 50, 5: 45, 6: 40 };
        const sharpN = ["c", "c#", "d", "d#", "e", "f", "f#", "g", "g#", "a", "a#", "b"];
        const flatN = ["c", "db", "d", "eb", "e", "f", "gb", "g", "ab", "a", "bb", "b"];
        const blackSet = new Set([1, 3, 6, 8, 10]);
        const preferFlatChord = /^[A-G]b|^(F|Dm|Gm|Cm|Fm|Bbm|Ebm|Abm)(?:[^#]|$)/i.test(chordLabel.trim());
        const notesSorted = explicitPositions
          .map(p => {
            const midi = (openMidiMap[p.str] || 64) + p.fret;
            const oct = Math.floor(midi / 12) - 1 + transposeOctave;
            const pc = ((midi % 12) + 12) % 12;
            const isBlack = blackSet.has(pc);
            const acc = isBlack ? (preferFlatChord ? "b" : "#") : null;
            const rawName = (isBlack && preferFlatChord ? flatN : sharpN)[pc];
            return { midi, vexKey: `${rawName[0]}${acc || ""}/${oct}`, accidental: acc };
          })
          .sort((a, b) => a.midi - b.midi);
        vexKeys = notesSorted.map(n => n.vexKey);
        vexAccidentals = notesSorted.map(n => n.accidental);
        vexKey = vexKeys[0];
      }
      const isSlashRhythm = !(explicitPositions && explicitPositions.length > 0);
      events.push({
        beat: beatCursor,
        isRest: false,
        isChord: true,
        isSlashRhythm,
        type: "play",
        note: chordLabel,
        concertPitch: chordLabel,
        vexKey,
        vexKeys,
        vexAccidentals,
        accidental: null,
        duration: vexDuration,
        isDotted,
        tuplet,
        vexDuration,
        durationBeats,
        symbol,
        string: explicitPositions ? "custom" : (stringVal || (keyNorm === "C" ? "5-1" : "all")),
        fret: null,
        finger: null,
        pick,
        positions,
        tieToNext,
        tieFromPrev,
        chordChange: inlineChord,
        tip: `${chordLabel} Chord Strum`
      });
      beatCursor += durationBeats;
      return;
    }

    const pitchInfo = pitchToVexKey(head, transposeOctave);
    const inferred = OPEN_POSITION_GUITAR_MAP[pitchInfo.concertPitch] || { string: 1, fret: 0, finger: 0 };
    const finalStr = stringVal !== null ? stringVal : inferred.string;
    const finalFret = fretVal !== null ? fretVal : inferred.fret;
    const finalFinger = fingerOverride !== null ? fingerOverride : (fretVal !== null ? inferFingerFromFret(finalFret) : inferred.finger);

    events.push({
      beat: beatCursor,
      isRest: false,
      isChord: false,
      type: "play",
      note: pitchInfo.displayName,
      concertPitch: pitchInfo.concertPitch,
      vexKey: pitchInfo.vexKey,
      accidental: pitchInfo.accidental,
      preferFlat: pitchInfo.accidental === "b",
      duration: vexDuration,
      isDotted,
      tuplet,
      vexDuration,
      durationBeats,
      symbol,
      string: finalStr,
      fret: finalFret,
      finger: finalFinger,
      pick,
      positions: typeof finalStr === "number" ? [{ str: finalStr, fret: finalFret }] : [],
      tieToNext,
      tieFromPrev,
      chordChange: inlineChord,
      tip: `String ${finalStr}, Fret ${finalFret}`
    });
    beatCursor += durationBeats;
  });

  return {
    measureNumber,
    events
  };
}

/**
 * Converts parsed measure definitions into BOTH:
 * 1) VexFlow measure specs (`measures`) for crisp <ScoreRenderer /> rendering
 * 2) Compatible `tabData` beats array for audio.js synth + fretboard.js + lookahead cursor sync
 */
export function buildCurriculumMeasures(rawMeasures, defaults = {}) {
  const {
    clef = "treble",
    notationMode = "standard", // "standard" | "tab" | "chord-rhythm"
    timeSignature = "4/4",
    transposeOctave = 1
  } = defaults;

  const tsParts = String(timeSignature).split("/").map(n => parseInt(n, 10));
  const beatsPerBar = tsParts[0] || 4;

  const measures = [];
  const tabData = [];

  let prevRawSpec = "";
  let prevChordName = null;

  rawMeasures.forEach((rawM, idx) => {
    const mNum = rawM.measure || (idx + 1);
    const isSimile = Boolean(rawM && (rawM.simile || (typeof rawM.notes === "string" && rawM.notes.trim() === "%") || (typeof rawM === "string" && rawM.trim() === "%")));
    const chordName = (rawM && (rawM.chord || rawM.chordName)) || (isSimile ? null : null);
    const mClef = (rawM && rawM.clef) || clef;
    const mTs = (rawM && rawM.timeSignature) || timeSignature;
    let notationSpec = typeof rawM === "string" ? rawM : (rawM && rawM.notes) || "";
    if (isSimile) {
      notationSpec = prevRawSpec || "R/w";
    } else {
      prevRawSpec = notationSpec;
      if (chordName) prevChordName = chordName;
    }

    const parsed = parseMeasureNotation(notationSpec, {
      transposeOctave: mClef === "tab" ? 1 : transposeOctave,
      defaultChord: isSimile ? (chordName || prevChordName) : chordName,
      measureNumber: mNum
    });
    if (isSimile && !chordName) {
      parsed.events.forEach(ev => { ev.chordChange = null; });
    }

    measures.push({
      measure: mNum,
      clef: mClef,
      notationMode: (rawM && rawM.notationMode) || notationMode,
      timeSignature: mTs,
      chordName,
      lyrics: (rawM && rawM.lyrics) || null,
      isSimile,
      repeatStart: Boolean(rawM && rawM.repeatStart),
      repeatEnd: Boolean(rawM && rawM.repeatEnd),
      doubleBar: Boolean(rawM && rawM.doubleBar),
      volta: (rawM && rawM.volta) || null,
      events: parsed.events
    });

    // Build synchronized tabData array preserving multi-beat sustain padding for audio/fretboard scheduler
    const legacyBeats = [];
    let runningOffset = 0;

    parsed.events.forEach((ev, evIdx) => {
      const displayNote = ev.isRest ? "REST" : ev.note;
      const isTieCont = Boolean(ev.tieFromPrev && !ev.isRest);
      legacyBeats.push({
        beat: runningOffset + 1,
        eventIndex: evIdx,
        note: displayNote,
        concertPitch: ev.concertPitch,
        vexKey: ev.vexKey,
        accidental: ev.accidental,
        preferFlat: Boolean(ev.preferFlat),
        symbol: ev.symbol,
        type: ev.isRest ? "rest" : "play",
        string: ev.string,
        fret: ev.fret,
        finger: ev.finger,
        positions: ev.positions || [],
        isSlashRhythm: Boolean(ev.isSlashRhythm),
        pick: isTieCont ? "-" : ev.pick,
        duration: ev.durationBeats,
        isDotted: Boolean(ev.isDotted),
        tieFromPrev: Boolean(ev.tieFromPrev),
        tieToNext: Boolean(ev.tieToNext),
        isTieContinuation: isTieCont,
        isStart: true,
        isSustain: false,
        chordChange: ev.chordChange || null,
        tip: isTieCont ? "Keep Holding (Tied)" : ev.tip
      });

      const wholePads = Math.floor(ev.durationBeats) - 1;
      for (let p = 1; p <= wholePads; p++) {
        if (ev.isRest) {
          legacyBeats.push({
            beat: runningOffset + 1 + p,
            eventIndex: evIdx,
            note: "REST",
            symbol: "REST",
            type: "rest",
            string: null,
            fret: null,
            finger: null,
            pick: "-",
            duration: 1,
            isDotted: Boolean(ev.isDotted),
            isStart: false,
            isSustain: true,
            tip: "Rest"
          });
        } else {
          legacyBeats.push({
            beat: runningOffset + 1 + p,
            eventIndex: evIdx,
            note: displayNote,
            concertPitch: ev.concertPitch,
            accidental: ev.accidental,
            preferFlat: Boolean(ev.preferFlat),
            symbol: ev.symbol,
            type: "sustain",
            string: ev.string,
            fret: ev.fret,
            finger: ev.finger,
            pick: "-",
            duration: ev.durationBeats,
            isDotted: Boolean(ev.isDotted),
            tieToNext: Boolean(ev.tieToNext),
            isStart: false,
            isSustain: true,
            tip: ev.isDotted ? "Hold (Dotted Extension)" : "Hold"
          });
        }
      }
      runningOffset += ev.durationBeats;
    });

    tabData.push({
      measure: mNum,
      chordName,
      beats: legacyBeats.length > 0 ? legacyBeats : Array.from({ length: beatsPerBar }, (_, i) => ({
        beat: i + 1,
        note: "REST",
        symbol: "REST",
        type: "rest",
        duration: 1,
        pick: "-"
      }))
    });
  });

  return { measures, tabData };
}

export function buildExerciseFromCurriculum(exDef) {
  const tsStr = Array.isArray(exDef.timeSignature)
    ? exDef.timeSignature.join("/")
    : (exDef.timeSignature || "4/4");
  const tsArr = tsStr.split("/").map(n => parseInt(n, 10));
  const rawMeasures = exDef.measures || [];
  const { measures, tabData } = buildCurriculumMeasures(rawMeasures, {
    clef: exDef.clef || "treble",
    notationMode: exDef.notationMode || "standard",
    timeSignature: tsStr,
    transposeOctave: exDef.transposeOctave !== undefined ? exDef.transposeOctave : 1
  });
  const bpmObj = exDef.bpm && typeof exDef.bpm === "object" ? exDef.bpm : null;
  const pageFromStr = inferPageNumFromStrings(exDef.page, exDef.title, exDef.description, exDef.directions);
  const pageNumMatch = !pageFromStr && exDef.page ? String(exDef.page).match(/(\d+)/) : null;
  const resolvedPdfPage = exDef.pdfPage || pageFromStr || (pageNumMatch ? parseInt(pageNumMatch[1], 10) : null);

  return {
    ...exDef,
    description: exDef.description || exDef.directions || "",
    keySignature: exDef.keySignature || "C",
    pdfPage: resolvedPdfPage,
    clef: exDef.clef || "treble",
    notationMode: exDef.notationMode || "standard",
    hasBookTab: exDef.hasBookTab !== undefined ? exDef.hasBookTab : rawMeasures.some(m => typeof m === "string" ? m.includes("@") : (m && m.notes && m.notes.includes("@") && !m.notes.includes("@all"))),
    defaultBpm: exDef.defaultBpm || (bpmObj ? bpmObj.slow : 65),
    medBpm: exDef.medBpm || (bpmObj ? bpmObj.med : undefined),
    goalBpm: exDef.goalBpm || (bpmObj ? bpmObj.goal : 96),
    timeSignature: tsArr,
    timeSignatureString: tsStr,
    measures,
    tabData,
    verificationStatus: exDef.verificationStatus || "pdf-verified"
  };
}

/**
 * Exact PDF-Transcribed Curriculum Schema (Lesson Book Sessions 1 & 2)
 */
export const CURRICULUM_EXERCISES = {
  lessonBook: [
    // =========================================================================
    // SESSION 1: STARTING OFF RIGHT (Lesson Book pp. 2–6)
    // =========================================================================
    {
      sessionNumber: 1,
      sessionTitle: "Session 1: Starting Off Right",
      sessionSubtitle: "String Names, Tuning, Finger Exercises 1–5, C & G7 Chords (p. 2–6)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "String Names & Open String Orientation (p. 2)",
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s1-tour",
              title: "Open Strings Tour (6th Low E down to 1st High E)",
              description: "Memorize the 6 open strings from thickest to thinnest: 6th (E), 5th (A), 4th (D), 3rd (G), 2nd (B), 1st (E). Strike each open string cleanly for 3 beats and mute cleanly on beat 4.",
              pdfPage: 2,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 80,
              concepts: ["Open Strings EADGBE", "Beat 4 Damping"],
              measures: [
                "E2/h.@6:0[Down], R/q",
                "A2/h.@5:0[Down], R/q",
                "D3/h.@4:0[Down], R/q",
                "G3/h.@3:0[Down], R/q",
                "B3/h.@2:0[Down], R/q",
                "E4/h.@1:0[Down], R/q"
              ]
            })
          ]
        },
        {
          topicTitle: "Finger Exercises 1–5 (Lesson Book p. 4–5)",
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s1-fe1",
              title: "Finger Exercise 1: 1-1-1-1 2-2-2-2 (Down-Up-Down-Up, Repeat All Strings)",
              description: "Lesson Book p. 4: Play 4 alternate picks per finger ascending (1-2-3-4) and descending (3-2-1). Keep fingers curved directly behind the fret wire. The goal is control, not speed.",
              pdfPage: 4,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 90,
              concepts: ["Alternate Picking", "Finger Independence", "All 6 Strings"],
              measures: [
                "F4/q@1:1[Down], F4/q@1:1[Up], F4/q@1:1[Down], F4/q@1:1[Up]",
                "F#4/q@1:2[Down], F#4/q@1:2[Up], F#4/q@1:2[Down], F#4/q@1:2[Up]",
                "G4/q@1:3[Down], G4/q@1:3[Up], G4/q@1:3[Down], G4/q@1:3[Up]",
                "G#4/q@1:4[Down], G#4/q@1:4[Up], G#4/q@1:4[Down], G#4/q@1:4[Up]",
                "G4/q@1:3[Down], G4/q@1:3[Up], G4/q@1:3[Down], G4/q@1:3[Up]",
                "F#4/q@1:2[Down], F#4/q@1:2[Up], F#4/q@1:2[Down], F#4/q@1:2[Up]",
                "F4/q@1:1[Down], F4/q@1:1[Up], F4/q@1:1[Down], F4/q@1:1[Up]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s1-fe2",
              title: "Finger Exercise 2: 1-1 2-2 3-3 4-4 (Down-Up, Repeat All Strings)",
              description: "Lesson Book p. 4: Two alternate picks (Down-Up) per finger pattern 1-1 2-2 3-3 4-4 3-3 2-2 1-1. Final pair rings cleanly as half notes to complete the 4/4 turnaround.",
              pdfPage: 4,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 90,
              concepts: ["Down-Up Picking", "All 6 Strings"],
              measures: [
                "F4/q@1:1[Down], F4/q@1:1[Up], F#4/q@1:2[Down], F#4/q@1:2[Up]",
                "G4/q@1:3[Down], G4/q@1:3[Up], G#4/q@1:4[Down], G#4/q@1:4[Up]",
                "G4/q@1:3[Down], G4/q@1:3[Up], F#4/q@1:2[Down], F#4/q@1:2[Up]",
                "F4/h@1:1[Down], F4/h@1:1[Up]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s1-fe3",
              title: "Finger Exercise 3: 1-2-3-4-3-2-1 (All Downstrokes)",
              description: "Lesson Book p. 4: One stroke per finger (1-2-3-4-3-2-1) using all downstrokes. Hold the final 1st-finger note 2 beats to complete measure 2.",
              pdfPage: 4,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 95,
              concepts: ["All Down Strokes", "Finger Control"],
              measures: [
                "F4/q@1:1[Down], F#4/q@1:2[Down], G4/q@1:3[Down], G#4/q@1:4[Down]",
                "G4/q@1:3[Down], F#4/q@1:2[Down], F4/h@1:1[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s1-fe4",
              title: "Finger Exercise 4: 1-2-1-3-1-4-1-3-1-2-1 (1st String)",
              description: "Lesson Book p. 5: Pattern 1-2-1-3-1-4-1-3-1-2-1 keeping your 1st finger anchored as a pivot. Repeat across all 6 strings.",
              pdfPage: 5,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Pivot Finger", "All 6 Strings"],
              measures: [
                "F4/q@1:1[Down], F#4/q@1:2[Up], F4/q@1:1[Down], G4/q@1:3[Up]",
                "F4/q@1:1[Down], G#4/q@1:4[Up], F4/q@1:1[Down], G4/q@1:3[Up]",
                "F4/q@1:1[Down], F#4/q@1:2[Up], F4/h@1:1[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s1-fe5",
              title: "Finger Exercise 5: 4-3-4-2-4-1 Reverse Stretch (6th String)",
              description: "Lesson Book p. 5: Pattern 4-3-4-2-4-1-4-3-4-2-4-1 starting on the 6th string (thickest E string). Great stretch for 4th-finger strength.",
              pdfPage: 5,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 85,
              concepts: ["6th String", "Pinky Stretch"],
              measures: [
                "G#2/q@6:4[Down], G2/q@6:3[Up], G#2/q@6:4[Down], F#2/q@6:2[Up]",
                "G#2/q@6:4[Down], F2/q@6:1[Up], G#2/q@6:4[Down], G2/q@6:3[Up]",
                "G#2/q@6:4[Down], F#2/q@6:2[Up], G#2/q@6:4[Down], F2/q@6:1[Up]"
              ]
            })
          ]
        },
        {
          topicTitle: "The C and G7 Chords (Lesson Book p. 6)",
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s1-ch1",
              title: "Chord Exercise 1: C & G7 Whole-Note Diamonds (5 Bars)",
              description: "Lesson Book p. 6: Form C (omit 6th string) and G7 (all 6 strings). Strum once per measure on beat 1 and prepare your next chord shape cleanly without rushing.",
              pdfPage: 6,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 80,
              concepts: ["C Major", "G7", "Whole Strums"],
              measures: [
                { chord: "C", notes: "CHORD:C/w@5-1[Down]" },
                { chord: "G7", notes: "CHORD:G7/w@all[Down]" },
                { chord: "C", notes: "CHORD:C/w@5-1[Down]" },
                { chord: "G7", notes: "CHORD:G7/w@all[Down]" },
                { chord: "C", notes: "CHORD:C/w@5-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s1-ch2",
              title: "Chord Exercise 2: C & G7 Four Strums Per Measure (5 Bars)",
              description: "Lesson Book p. 6: Strum chord for each slash (4 strums per bar): 2 bars of C, 2 bars of G7, ending on C.",
              pdfPage: 6,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 90,
              concepts: ["C Major", "G7", "Quarter Strumming"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down]" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down]" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down]" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down]" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s1-ch3",
              title: "Chord Exercise 3: C & G7 Alternating Measures (5 Bars)",
              description: "Lesson Book p. 6: Change chords every measure: C | G7 | C | G7 | C with four even downward strums per bar.",
              pdfPage: 6,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 90,
              concepts: ["C Major", "G7", "Bar-by-Bar Changes"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down]" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down]" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down]" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down]" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down]" }
              ]
            })
          ]
        }
      ]
    },

    // =========================================================================
    // SESSION 2: READING MUSIC & NOTES ON THE 1ST & 2ND STRINGS (Lesson Book pp. 7–15)
    // =========================================================================
    {
      sessionNumber: 2,
      sessionTitle: "Session 2: Reading Music & Notes on the 1st & 2nd Strings",
      sessionSubtitle: "First String (E-F-G), Second String (B-C-D), Rests, Ode to Joy & Jingle Bells (p. 7–15)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "First String Exercises (E - F - G) (Lesson Book p. 9)",
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s2-str1-ex1",
              title: "First String Exercise 1: Whole Notes (7 Bars)",
              description: "Lesson Book p. 9: Whole notes get 4 beats. Play E (open), F (1st fret), and G (3rd fret) on the 1st string while counting all 4 beats cleanly.",
              pdfPage: 9,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 80,
              measures: [
                "E4/w@1:0[Down]",
                "F4/w@1:1[Down]",
                "G4/w@1:3[Down]",
                "F4/w@1:1[Down]",
                "E4/w@1:0[Down]",
                "G4/w@1:3[Down]",
                "E4/w@1:0[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-str1-ex2",
              title: "First String Exercise 2: Half Notes (4 Bars)",
              description: "Lesson Book p. 9: Half notes get 2 beats each.",
              pdfPage: 9,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "E4/h@1:0[Down], F4/h@1:1[Down]",
                "E4/h@1:0[Down], G4/h@1:3[Down]",
                "F4/h@1:1[Down], G4/h@1:3[Down]",
                "F4/h@1:1[Down], E4/h@1:0[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-str1-ex3",
              title: "First String Exercise 3: Quarter Notes & Half/Whole Mix (5 Bars)",
              description: "Lesson Book p. 9: Quarter notes get 1 beat. Keep a steady pulse as you move between E, F, and G.",
              pdfPage: 9,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "E4/q@1:0[Down], E4/q@1:0[Down], F4/q@1:1[Down], F4/q@1:1[Down]",
                "G4/q@1:3[Down], F4/q@1:1[Down], E4/h@1:0[Down]",
                "E4/q@1:0[Down], F4/q@1:1[Down], G4/h@1:3[Down]",
                "G4/q@1:3[Down], F4/q@1:1[Down], E4/q@1:0[Down], F4/q@1:1[Down]",
                "E4/w@1:0[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-str1-ex4",
              title: "First String Exercise 4: Mixed Rhythm Drill (6 Bars)",
              description: "Lesson Book p. 9: Starts on a half-note G (3rd fret), then mixes quarter and half notes across 6 bars.",
              pdfPage: 9,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "G4/h@1:3[Down], E4/q@1:0[Down], F4/q@1:1[Down]",
                "E4/q@1:0[Down], E4/q@1:0[Down], E4/h@1:0[Down]",
                "F4/q@1:1[Down], F4/q@1:1[Down], F4/h@1:1[Down]",
                "E4/q@1:0[Down], E4/q@1:0[Down], E4/h@1:0[Down]",
                "G4/q@1:3[Down], F4/q@1:1[Down], E4/q@1:0[Down], F4/q@1:1[Down]",
                "G4/q@1:3[Down], E4/q@1:0[Down], G4/h@1:3[Down]"
              ]
            })
          ]
        },
        {
          topicTitle: "More First String Exercises (Sight-Reading, Lesson Book p. 10)",
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s2-m1-ex1",
              title: "More First String Exercise 1 (7 Bars, Sight-Reading)",
              description: "Lesson Book p. 10: No tablature in the book—practice reading E, F, and G directly off the 5-line treble staff.",
              pdfPage: 10,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "E4/h@1:0, F4/h@1:1",
                "G4/w@1:3",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0, G4/q@1:3",
                "F4/h@1:1, F4/h@1:1",
                "G4/q@1:3, E4/q@1:0, F4/q@1:1, E4/q@1:0",
                "G4/h@1:3, E4/h@1:0",
                "G4/w@1:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-m1-ex2",
              title: "More First String Exercise 2 (4 Bars, Sight-Reading)",
              description: "Lesson Book p. 10: Sight-reading quarter & half notes on the 1st string.",
              pdfPage: 10,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "E4/q@1:0, F4/q@1:1, E4/q@1:0, G4/q@1:3",
                "F4/q@1:1, F4/q@1:1, E4/h@1:0",
                "F4/h@1:1, G4/h@1:3",
                "F4/q@1:1, F4/q@1:1, E4/h@1:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-m1-ex3",
              title: "More First String Exercise 3 (5 Bars, Sight-Reading)",
              description: "Lesson Book p. 10: Sight-reading mixed quarter, half, and whole notes on string 1.",
              pdfPage: 10,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "E4/q@1:0, F4/h@1:1, E4/q@1:0",
                "G4/q@1:3, F4/q@1:1, E4/h@1:0",
                "F4/h@1:1, G4/q@1:3, E4/q@1:0",
                "F4/q@1:1, G4/q@1:3, F4/q@1:1, E4/q@1:0",
                "F4/w@1:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-m1-ex4",
              title: "More First String Exercise 4 (6 Bars, Sight-Reading)",
              description: "Lesson Book p. 10: Keep counting beats steadily across syncopated half-note groupings.",
              pdfPage: 10,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "F4/h@1:1, E4/h@1:0",
                "F4/q@1:1, G4/h@1:3, E4/q@1:0",
                "F4/q@1:1, G4/h@1:3, E4/q@1:0",
                "F4/q@1:1, E4/h@1:0, G4/q@1:3",
                "G4/w@1:3",
                "F4/w@1:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-m1-ex5",
              title: "More First String Exercise 5 (10 Bars, Extended Sight-Reading)",
              description: "Lesson Book p. 10: Two-line extended sight-reading study on the 1st string.",
              pdfPage: 10,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 90,
              measures: [
                "E4/q@1:0, F4/q@1:1, G4/q@1:3, E4/q@1:0",
                "F4/q@1:1, G4/q@1:3, E4/q@1:0, G4/q@1:3",
                "F4/q@1:1, F4/q@1:1, F4/h@1:1",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0, F4/q@1:1",
                "F4/w@1:1",
                "E4/q@1:0, F4/q@1:1, G4/q@1:3, E4/q@1:0",
                "F4/q@1:1, G4/q@1:3, E4/q@1:0, E4/q@1:0",
                "F4/q@1:1, F4/q@1:1, G4/q@1:3, F4/q@1:1",
                "E4/h@1:0, G4/h@1:3",
                "F4/w@1:1"
              ]
            })
          ]
        },
        {
          topicTitle: "Second String Exercises (B - C - D) (Lesson Book p. 11)",
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s2-str2-ex1",
              title: "Second String Exercise 1: Whole Notes (7 Bars)",
              description: "Lesson Book p. 11: Learn B (open), C (1st fret), and D (3rd fret) on the 2nd string.",
              pdfPage: 11,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 80,
              measures: [
                "B3/w@2:0[Down]",
                "C4/w@2:1[Down]",
                "D4/w@2:3[Down]",
                "B3/w@2:0[Down]",
                "D4/w@2:3[Down]",
                "B3/w@2:0[Down]",
                "C4/w@2:1[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-str2-ex2",
              title: "Second String Exercise 2: Half Notes (4 Bars)",
              description: "Lesson Book p. 11: Half notes (2 beats each) on the 2nd string.",
              pdfPage: 11,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "B3/h@2:0[Down], C4/h@2:1[Down]",
                "B3/h@2:0[Down], D4/h@2:3[Down]",
                "C4/h@2:1[Down], D4/h@2:3[Down]",
                "C4/h@2:1[Down], B3/h@2:0[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-str2-ex3",
              title: "Second String Exercise 3: Quarter, Half & Whole Notes (5 Bars)",
              description: "Lesson Book p. 11: Play smoothly through B, C, and D on the 2nd string.",
              pdfPage: 11,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "B3/q@2:0, B3/q@2:0, C4/q@2:1, C4/q@2:1",
                "D4/q@2:3, C4/q@2:1, B3/h@2:0",
                "B3/q@2:0, C4/q@2:1, D4/h@2:3",
                "D4/q@2:3, C4/q@2:1, B3/q@2:0, C4/q@2:1",
                "D4/w@2:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-str2-ex4",
              title: "Second String Exercise 4: Mixed Rhythm Drill (6 Bars)",
              description: "Lesson Book p. 11: Mixed quarter and half-note rhythm study on string 2.",
              pdfPage: 11,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "D4/h@2:3, B3/q@2:0, C4/q@2:1",
                "B3/q@2:0, B3/q@2:0, B3/h@2:0",
                "C4/q@2:1, C4/q@2:1, C4/h@2:1",
                "B3/q@2:0, B3/q@2:0, B3/h@2:0",
                "D4/q@2:3, C4/q@2:1, B3/q@2:0, C4/q@2:1",
                "D4/q@2:3, B3/q@2:0, D4/h@2:3"
              ]
            })
          ]
        },
        {
          topicTitle: "More Second String Exercises (Sight-Reading, Lesson Book p. 11–12)",
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s2-m2-ex1",
              title: "More Second String Exercise 1 (7 Bars, Sight-Reading)",
              description: "Lesson Book p. 11: Read B, C, and D on the treble staff without hesitation between notes.",
              pdfPage: 11,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "B3/h@2:0, D4/h@2:3",
                "C4/w@2:1",
                "D4/q@2:3, C4/q@2:1, B3/q@2:0, D4/q@2:3",
                "C4/h@2:1, C4/h@2:1",
                "B3/q@2:0, C4/q@2:1, D4/q@2:3, C4/q@2:1",
                "B3/h@2:0, D4/h@2:3",
                "C4/w@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-m2-ex2",
              title: "More Second String Exercise 2 (4 Bars, Sight-Reading)",
              description: "Lesson Book p. 12: Sight-reading study on the 2nd string.",
              pdfPage: 12,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "D4/q@2:3, D4/q@2:3, B3/q@2:0, C4/q@2:1",
                "D4/q@2:3, D4/q@2:3, C4/h@2:1",
                "D4/h@2:3, C4/h@2:1",
                "B3/q@2:0, B3/q@2:0, C4/h@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-m2-ex3",
              title: "More Second String Exercise 3 (5 Bars, Sight-Reading)",
              description: "Lesson Book p. 12: Sight-reading study on the 2nd string.",
              pdfPage: 12,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "C4/q@2:1, B3/h@2:0, D4/q@2:3",
                "B3/q@2:0, D4/q@2:3, C4/h@2:1",
                "D4/h@2:3, C4/q@2:1, C4/q@2:1",
                "B3/q@2:0, B3/q@2:0, D4/q@2:3, B3/q@2:0",
                "C4/w@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-m2-ex4",
              title: "More Second String Exercise 4 (6 Bars, Sight-Reading)",
              description: "Lesson Book p. 12: Mixed quarter, half, and whole notes on string 2.",
              pdfPage: 12,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "B3/h@2:0, C4/h@2:1",
                "C4/q@2:1, D4/h@2:3, D4/q@2:3",
                "C4/q@2:1, D4/h@2:3, C4/q@2:1",
                "B3/q@2:0, D4/h@2:3, B3/q@2:0",
                "D4/w@2:3",
                "C4/w@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-m2-ex5",
              title: "More Second String Exercise 5 (10 Bars, Extended Sight-Reading)",
              description: "Lesson Book p. 12: Extended 10-bar sight-reading workout on string 2.",
              pdfPage: 12,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 90,
              measures: [
                "B3/q@2:0, C4/q@2:1, D4/q@2:3, B3/q@2:0",
                "C4/q@2:1, D4/q@2:3, B3/q@2:0, D4/q@2:3",
                "C4/q@2:1, D4/q@2:3, B3/q@2:0, B3/q@2:0",
                "D4/q@2:3, C4/q@2:1, B3/q@2:0, C4/q@2:1",
                "B3/w@2:0",
                "C4/q@2:1, D4/q@2:3, B3/q@2:0, D4/q@2:3",
                "C4/q@2:1, D4/q@2:3, B3/q@2:0, B3/q@2:0",
                "C4/q@2:1, C4/q@2:1, C4/h@2:1",
                "B3/h@2:0, D4/h@2:3",
                "B3/w@2:0"
              ]
            })
          ]
        },
        {
          topicTitle: "First and Second String Exercises (Lesson Book p. 12–13)",
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s2-comb-ex1",
              title: "1st & 2nd String Exercise 1 (7 Bars)",
              description: "Lesson Book p. 12: Combines E-F-G on string 1 with B-C-D on string 2 cleanly.",
              pdfPage: 12,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "E4/h@1:0, F4/h@1:1",
                "G4/q@1:3, F4/q@1:1, E4/h@1:0",
                "B3/h@2:0, C4/h@2:1",
                "D4/q@2:3, C4/q@2:1, B3/h@2:0",
                "C4/q@2:1, D4/q@2:3, E4/q@1:0, F4/q@1:1",
                "G4/h@1:3, G4/h@1:3",
                "C4/w@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-comb-ex2",
              title: "1st & 2nd String Exercise 2 (4 Bars)",
              description: "Lesson Book p. 12: Switch smoothly between string 2 (C, D, B) and string 1 (E, F).",
              pdfPage: 12,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "C4/q@2:1, C4/q@2:1, E4/q@1:0, E4/q@1:0",
                "D4/q@2:3, D4/q@2:3, C4/h@2:1",
                "F4/q@1:1, E4/q@1:0, D4/q@2:3, C4/q@2:1",
                "B3/q@2:0, D4/q@2:3, C4/h@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-comb-ex3",
              title: "1st & 2nd String Exercise 3 (5 Bars)",
              description: "Lesson Book p. 12: Alternating stepwise skips across strings 1 and 2.",
              pdfPage: 12,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "B3/q@2:0, D4/q@2:3, C4/q@2:1, E4/q@1:0",
                "D4/q@2:3, F4/q@1:1, E4/q@1:0, G4/q@1:3",
                "G4/q@1:3, D4/q@2:3, E4/q@1:0, B3/q@2:0",
                "D4/q@2:3, B3/q@2:0, C4/q@2:1, B3/q@2:0",
                "C4/h@2:1, C4/h@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-comb-ex4",
              title: "1st & 2nd String Exercise 4 (6 Bars)",
              description: "Lesson Book p. 13: Scale ascent & string crossings from B up to G and back down to C.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "B3/q@2:0, C4/q@2:1, D4/q@2:3, E4/q@1:0",
                "F4/q@1:1, G4/q@1:3, F4/q@1:1, E4/q@1:0",
                "D4/q@2:3, C4/q@2:1, B3/h@2:0",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0, F4/q@1:1",
                "E4/q@1:0, D4/q@2:3, E4/q@1:0, D4/q@2:3",
                "C4/q@2:1, B3/q@2:0, C4/h@2:1"
              ]
            })
          ]
        },
        {
          topicTitle: "More First & Second String Exercises with Rests (Lesson Book p. 13)",
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s2-mc-ex1",
              title: "More 1st & 2nd String Exercise 1 (8 Bars, Sight-Reading)",
              description: "Lesson Book p. 13: Sight-reading eighth-note/quarter-note arpeggio contours across strings 1 and 2.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 90,
              measures: [
                "C4/q@2:1, C4/q@2:1, E4/q@1:0, E4/q@1:0",
                "G4/q@1:3, G4/q@1:3, E4/h@1:0",
                "F4/q@1:1, F4/q@1:1, D4/q@2:3, D4/q@2:3",
                "B3/q@2:0, B3/q@2:0, G4/h@1:3",
                "C4/q@2:1, C4/q@2:1, E4/q@1:0, E4/q@1:0",
                "G4/q@1:3, G4/q@1:3, E4/h@1:0",
                "F4/q@1:1, F4/q@1:1, D4/q@2:3, D4/q@2:3",
                "C4/h@2:1, C4/h@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-mc-rest2",
              title: "More 1st & 2nd String Exercise 2: Quarter Rests (4 Bars)",
              description: "Lesson Book p. 13: Quarter rest gets 1 beat of complete silence. Damp strings cleanly with your palm/fingers on Beat 2 of every bar.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 80,
              measures: [
                "E4/q@1:0, R/q, C4/q@2:1, D4/q@2:3",
                "E4/q@1:0, R/q, C4/q@2:1, D4/q@2:3",
                "F4/q@1:1, R/q, E4/q@1:0, D4/q@2:3",
                "C4/q@2:1, R/q, C4/h@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-mc-rest3",
              title: "More 1st & 2nd String Exercise 3: Half & Quarter Rests (5 Bars)",
              description: "Lesson Book p. 13: Half rest gets 2 full beats of silence. Count rest beats carefully.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 80,
              measures: [
                "E4/h@1:0, R/h",
                "F4/q@1:1, E4/q@1:0, D4/q@2:3, R/q",
                "E4/h@1:0, R/q, C4/q@2:1",
                "C4/q@2:1, B3/q@2:0, C4/q@2:1, R/q",
                "R/h, C4/h@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-mc-rest4",
              title: "More 1st & 2nd String Exercise 4: Alternating Strings + Rest (4 Bars)",
              description: "Lesson Book p. 13: Practice clean string skips between G-C and F-B, finishing with a beat-3 quarter rest.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "G4/q@1:3, C4/q@2:1, G4/q@1:3, C4/q@2:1",
                "F4/q@1:1, B3/q@2:0, F4/q@1:1, B3/q@2:0",
                "G4/q@1:3, C4/q@2:1, G4/q@1:3, C4/q@2:1",
                "D4/q@2:3, E4/q@1:0, R/q, C4/q@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-mc-rest5",
              title: "More 1st & 2nd String Exercise 5: Dotted-Beat & Double-Rest Drill (4 Bars)",
              description: "Lesson Book p. 13: Focus on strict muting during multiple quarter rests in Bars 3 & 4.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "B3/h@2:0, C4/q@2:1, C4/q@2:1",
                "D4/h@2:3, C4/q@2:1, C4/q@2:1",
                "G4/q@1:3, R/q, D4/q@2:3, R/q",
                "C4/q@2:1, R/q, R/q, C4/q@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-mc-rest6",
              title: "More 1st & 2nd String Exercise 6: Rests & Whole Notes (4 Bars)",
              description: "Lesson Book p. 13: Whole-note E sustained 4 beats followed by a half rest entry in Bar 2 and final quarter rest damping.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 85,
              measures: [
                "E4/w@1:0",
                "R/h, F4/q@1:1, B3/q@2:0",
                "C4/q@2:1, D4/q@2:3, G4/q@1:3, B3/q@2:0",
                "C4/q@2:1, G4/q@1:3, C4/q@2:1, R/q"
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs (Lesson Book p. 14–15)",
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s2-song-ode",
              title: "Song: Ode to Joy - Full 16-Bar Arrangement (CD #1 Tracks 2, 3, 4)",
              description: "Lesson Book p. 14: Play the single-note melody first with clean fretting and steady timing, then practice strumming the C & G7 chord changes above each measure.",
              pdfPage: 14,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 75,
              goalBpm: 94,
              measures: [
                { chord: "C", notes: "E4/q@1:0, E4/q@1:0, F4/q@1:1, G4/q@1:3" },
                { chord: "G7", notes: "G4/q@1:3, F4/q@1:1, E4/q@1:0, D4/q@2:3" },
                { chord: "C", notes: "C4/q@2:1, C4/q@2:1, D4/q@2:3, E4/q@1:0" },
                { chord: "G7", notes: "E4/q@1:0, D4/q@2:3, D4/h@2:3" },
                { chord: "C", notes: "E4/q@1:0, E4/q@1:0, F4/q@1:1, G4/q@1:3" },
                { chord: "G7", notes: "G4/q@1:3, F4/q@1:1, E4/q@1:0, D4/q@2:3" },
                { chord: "C", notes: "C4/q@2:1, C4/q@2:1, D4/q@2:3, E4/q@1:0" },
                { chord: "G7", notes: "D4/q@2:3!G7, C4/q@2:1!C, C4/h@2:1" },
                { chord: "G7", notes: "D4/q@2:3, D4/q@2:3, E4/q@1:0, C4/q@2:1" },
                { chord: "G7", notes: "D4/q@2:3, F4/q@1:1, E4/q@1:0, C4/q@2:1" },
                { chord: "G7", notes: "D4/q@2:3, F4/q@1:1, E4/q@1:0, D4/q@2:3" },
                { chord: "C", notes: "C4/q@2:1!C, D4/q@2:3, G4/h@1:3!G7" },
                { chord: "C", notes: "E4/q@1:0, E4/q@1:0, F4/q@1:1, G4/q@1:3" },
                { chord: "G7", notes: "G4/q@1:3, F4/q@1:1, E4/q@1:0, D4/q@2:3" },
                { chord: "C", notes: "C4/q@2:1, C4/q@2:1, D4/q@2:3, E4/q@1:0" },
                { chord: "G7", notes: "D4/q@2:3!G7, C4/q@2:1!C, C4/h@2:1" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s2-song-jingle",
              title: "Song: Jingle Bells - Full 16-Bar Arrangement (CD #1 Tracks 5, 6, 7)",
              description: "Lesson Book p. 15: Play through the melody on the 1st and 2nd strings, then strum the C and G7 chord accompaniment.",
              pdfPage: 15,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 75,
              goalBpm: 94,
              measures: [
                { chord: "C", notes: "E4/q@1:0, E4/q@1:0, E4/h@1:0" },
                { chord: "C", notes: "E4/q@1:0, E4/q@1:0, E4/h@1:0" },
                { chord: "C", notes: "E4/q@1:0, G4/q@1:3, C4/q@2:1, D4/q@2:3" },
                { chord: "C", notes: "E4/w@1:0" },
                { chord: "G7", notes: "F4/q@1:1, F4/q@1:1, F4/q@1:1, F4/q@1:1" },
                { chord: "C", notes: "F4/q@1:1!C, E4/q@1:0, E4/q@1:0, E4/q@1:0" },
                { chord: "G7", notes: "E4/q@1:0!G7, D4/q@2:3, D4/q@2:3, E4/q@1:0" },
                { chord: "G7", notes: "D4/h@2:3, G4/h@1:3" },
                { chord: "C", notes: "E4/q@1:0, E4/q@1:0, E4/h@1:0" },
                { chord: "C", notes: "E4/q@1:0, E4/q@1:0, E4/h@1:0" },
                { chord: "C", notes: "E4/q@1:0, G4/q@1:3, C4/q@2:1, D4/q@2:3" },
                { chord: "C", notes: "E4/w@1:0" },
                { chord: "G7", notes: "F4/q@1:1, F4/q@1:1, F4/q@1:1, F4/q@1:1" },
                { chord: "C", notes: "F4/q@1:1!C, E4/q@1:0, E4/q@1:0, E4/q@1:0" },
                { chord: "G7", notes: "G4/q@1:3!G7, G4/q@1:3, F4/q@1:1, D4/q@2:3" },
                { chord: "C", notes: "C4/w@2:1" }
              ]
            })
          ]
        }
      ]
    },
    {
      sessionNumber: 3,
      sessionTitle: "Session 3: Notes on the 3rd & 4th Strings",
      sessionSubtitle: "Ties, Dots, Eighth Notes, 3rd String (G-A), 4th String (D-E-F), Yankee Doodle, Saints & Aura Lee (p. 16-22)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Ties, Dots, Repeat Signs & Rests (Lesson Book p. 16)",
          pdfPage: 16,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s3-ties-ex1",
              title: "Exercise 1: Ties Across Barlines (p. 16)",
              description: "Lesson Book p. 16: A tie combines the rhythmic duration of two notes of the same pitch. Play beat 1 of measure 1 and let it sustain smoothly into measure 2.",
              pdfPage: 16,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 80,
              concepts: ["Ties", "Whole Note + Half Note Sustain"],
              measures: [
                "B3/w~@2:0[Down]",
                "~B3/h@2:0, R/h"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-dot-ex1",
              title: "Exercise 2: Ties Within & Across Barlines (p. 16)",
              description: "Lesson Book p. 16: Sustain beat 4 across the barline into beat 1 of measure 2, then beat 3 across into measure 3.",
              pdfPage: 16,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 85,
              concepts: ["Ties", "Rhythmic Sustain"],
              measures: [
                "D4/q@2:3[Down], D4/h@2:3[Down], D4/q~@2:3[Down]",
                "~D4/q@2:3, D4/q@2:3[Down], D4/h~@2:3[Down]",
                "~D4/w@2:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-rests-ex1",
              title: "Exercise 3: Dotted Half Note Study in 3/4 (p. 16)",
              description: "Lesson Book p. 16: A dot adds half the value of the note it follows. A dotted half note receives 3 beats (2 + 1).",
              pdfPage: 16,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 65,
              goalBpm: 90,
              concepts: ["Dotted Half = 3 Beats", "3/4 Waltz Meter"],
              measures: [
                "B3/h.@2:0[Down]",
                "C4/h.@2:1[Down]",
                "D4/h.@2:3[Down]",
                "E4/h.@1:0[Down]"
              ]
            })
          ]
        },
        {
          topicTitle: "Eighth Note Exercises 1-6 (Lesson Book p. 17)",
          pdfPage: 17,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s3-8th-ex1",
              title: "Eighth Note Exercise 1 (p. 17)",
              description: "Lesson Book p. 17: Alternate picking (Down-Up-Down-Up) when playing repeated eighth notes on E and F.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 90,
              concepts: ["Eighth Notes (1/2 Beat)", "Alternate Picking"],
              measures: [
                "E4/q@1:0[Down], E4/q@1:0[Down], E4/8@1:0[Down], E4/8@1:0[Up], E4/8@1:0[Down], E4/8@1:0[Up]",
                "E4/q@1:0[Down], E4/q@1:0[Down], E4/8@1:0[Down], E4/8@1:0[Up], E4/8@1:0[Down], E4/8@1:0[Up]",
                "F4/q@1:1[Down], F4/8@1:1[Down], F4/8@1:1[Up], F4/q@1:1[Down], F4/8@1:1[Down], F4/8@1:1[Up]",
                "E4/q@1:0[Down], E4/8@1:0[Down], E4/8@1:0[Up], E4/h@1:0[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-8th-ex2",
              title: "Eighth Note Exercise 2 (p. 17)",
              description: "Lesson Book p. 17: Eighth-note pairs on C, D, E, F, G with a crisp beat-4 quarter rest.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Eighth Pairs", "Quarter Rests", "Strings 1 & 2"],
              measures: [
                "C4/q@2:1[Down], C4/8@2:1[Down], C4/8@2:1[Up], D4/q@2:3[Down], D4/8@2:3[Down], D4/8@2:3[Up]",
                "E4/8@1:0[Down], E4/8@1:0[Up], E4/q@1:0[Down], C4/q@2:1[Down], R/q",
                "G4/8@1:3[Down], G4/8@1:3[Up], F4/8@1:1[Down], F4/8@1:1[Up], E4/8@1:0[Down], E4/8@1:0[Up], D4/8@2:3[Down], D4/8@2:3[Up]",
                "C4/q@2:1[Down], R/q, D4/h@2:3[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-8th-ex3",
              title: "Eighth Note Exercise 3 (p. 17)",
              description: "Lesson Book p. 17: Mixed eighth notes, quarters, and half notes on Strings 1 and 2.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Eighth Notes", "Half Notes", "Alternate Picking"],
              measures: [
                "E4/8@1:0[Down], E4/8@1:0[Up], E4/8@1:0[Down], E4/8@1:0[Up], B3/h@2:0[Down]",
                "D4/8@2:3[Down], D4/8@2:3[Up], D4/8@2:3[Down], D4/8@2:3[Up], B3/h@2:0[Down]",
                "C4/q@2:1[Down], D4/q@2:3[Down], E4/8@1:0[Down], F4/8@1:1[Up], E4/8@1:0[Down], E4/8@1:0[Up]",
                "G4/q@1:3[Down], G4/q@1:3[Down], C4/h@2:1[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-8th-ex4",
              title: "Eighth Note Exercise 4 (p. 17)",
              description: "Lesson Book p. 17: Ascending and descending C–G eighth-note run.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 92,
              concepts: ["Scalewise Eighths", "Alternate Picking"],
              measures: [
                "C4/8@2:1[Down], D4/8@2:3[Up], E4/8@1:0[Down], F4/8@1:1[Up], G4/8@1:3[Down], G4/8@1:3[Up], G4/8@1:3[Down], G4/8@1:3[Up]",
                "G4/8@1:3[Down], F4/8@1:1[Up], E4/8@1:0[Down], D4/8@2:3[Up], C4/8@2:1[Down], C4/8@2:1[Up], C4/q@2:1[Down]",
                "G4/8@1:3[Down], G4/8@1:3[Up], G4/q@1:3[Down], C4/8@2:1[Down], C4/8@2:1[Up], C4/q@2:1[Down]",
                "C4/w@2:1[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-8th-ex5",
              title: "Eighth Note Exercise 5 (p. 17)",
              description: "Lesson Book p. 17: Flowing eighth-note melody across B, C, D, E, F, G.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 92,
              concepts: ["Melodic Eighths", "Smooth String Crossing"],
              measures: [
                "C4/8@2:1[Down], D4/8@2:3[Up], E4/8@1:0[Down], F4/8@1:1[Up], E4/8@1:0[Down], G4/8@1:3[Up], F4/8@1:1[Down], E4/8@1:0[Up]",
                "D4/8@2:3[Down], C4/8@2:1[Up], B3/8@2:0[Down], C4/8@2:1[Up], D4/h@2:3[Down]",
                "C4/8@2:1[Down], D4/8@2:3[Up], E4/8@1:0[Down], F4/8@1:1[Up], E4/8@1:0[Down], G4/8@1:3[Up], F4/8@1:1[Down], E4/8@1:0[Up]",
                "G4/8@1:3[Down], F4/8@1:1[Up], E4/8@1:0[Down], D4/8@2:3[Up], C4/h@2:1[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-8th-ex6",
              title: "Eighth Note Exercise 6 (p. 17)",
              description: "Lesson Book p. 17: Sight-reading study combining quarters, eighth pairs, and rests.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Syncopated Rest Entries", "Eighth Notes"],
              measures: [
                "G4/q@1:3[Down], F4/q@1:1[Down], E4/8@1:0[Down], D4/8@2:3[Up], C4/q@2:1[Down]",
                "R/q, C4/q@2:1[Down], E4/8@1:0[Down], G4/8@1:3[Up], C4/q@2:1[Down]",
                "R/q, C4/q@2:1[Down], R/q, D4/q@2:3[Down]",
                "D4/8@2:3[Down], E4/8@1:0[Up], G4/8@1:3[Down], E4/8@1:0[Up], C4/q@2:1[Down], R/q"
              ]
            })
          ]
        },
        {
          topicTitle: "Third String Notes & Exercises (G - A) (Lesson Book p. 18-19)",
          pdfPage: 18,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s3-str3-ex1",
              title: "Third String Exercise 1 (p. 18)",
              description: "Lesson Book p. 18: Open G (3rd string open) and A (3rd string, 2nd finger, 2nd fret).",
              pdfPage: 18,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["3rd String Open (G)", "3rd String Fret 2 (A)"],
              measures: [
                "G3/h@3:0, A3/h@3:2",
                "G3/q@3:0, G3/q@3:0, G3/h@3:0",
                "A3/q@3:2, A3/q@3:2, A3/h@3:2",
                "G3/q@3:0, G3/q@3:0, G3/h@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-str3-ex2",
              title: "Third String Exercise 2 (p. 18)",
              description: "Lesson Book p. 18: Alternate picking on G and A eighth-note pairs.",
              pdfPage: 18,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["3rd String Eighth Notes", "Alternate Picking"],
              measures: [
                "G3/q@3:0[Down], G3/8@3:0[Down], G3/8@3:0[Up], A3/q@3:2[Down], A3/8@3:2[Down], A3/8@3:2[Up]",
                "G3/q@3:0[Down], A3/q@3:2[Down], G3/h@3:0[Down]",
                "A3/8@3:2[Down], A3/8@3:2[Up], A3/8@3:2[Down], A3/8@3:2[Up], G3/q@3:0[Down], A3/q@3:2[Down]",
                "G3/q@3:0[Down], G3/8@3:0[Down], G3/8@3:0[Up], G3/h@3:0[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-str3-ex3",
              title: "Third String Exercise 3 (p. 18)",
              description: "Lesson Book p. 18: Connecting Strings 2 and 3 (C, B, G, A, D) with rests.",
              pdfPage: 18,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 85,
              concepts: ["Strings 2 & 3", "Quarter Rests"],
              measures: [
                "C4/q@2:1, B3/8@2:0, C4/8@2:1, G3/q@3:0, D4/q@2:3",
                "G3/q@3:0, C4/q@2:1, B3/q@2:0, C4/q@2:1",
                "C4/q@2:1, B3/8@2:0, C4/8@2:1, G3/8@3:0, A3/8@3:2, B3/8@2:0, D4/8@2:3",
                "R/q, C4/8@2:1, B3/8@2:0, C4/q@2:1, R/q"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-str3-ex4",
              title: "Third String Exercise 4 (3/4 Time, p. 19)",
              description: "Lesson Book p. 19: 3/4 waltz meter with across-barline tie from beat 3 into bar 5.",
              pdfPage: 19,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "3/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["3/4 Time", "Ties", "Strings 2 & 3"],
              measures: [
                "G3/q@3:0, D4/q@2:3, D4/q@2:3",
                "C4/q@2:1, D4/q@2:3, D4/q@2:3",
                "G3/q@3:0, D4/q@2:3, D4/q@2:3",
                "G3/8@3:0, A3/8@3:2, G3/8@3:0, A3/8@3:2, G3/q~@3:0",
                "~G3/q@3:0, D4/q@2:3, C4/q@2:1"
              ]
            })
          ]
        },
        {
          topicTitle: "Fourth String Notes & Exercises (D - E - F) (Lesson Book p. 19-20)",
          pdfPage: 19,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s3-str4-ex1",
              title: "Fourth String Exercise 1 (p. 19)",
              description: "Lesson Book p. 19: Fourth string notes D (open), E (2nd finger, 2nd fret), and F (3rd finger, 3rd fret).",
              pdfPage: 19,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["4th String D (Open)", "E (Fret 2)", "F (Fret 3)"],
              measures: [
                "D3/h@4:0, E3/h@4:2",
                "F3/w@4:3",
                "F3/q@4:3, E3/q@4:2, D3/h@4:0",
                "D3/q@4:0, E3/q@4:2, D3/h@4:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-str4-ex2",
              title: "Fourth String Exercise 2 (p. 20)",
              description: "Lesson Book p. 20: Alternate picking eighth notes across D, E, and F.",
              pdfPage: 20,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["4th String Eighths", "Alternate Picking"],
              measures: [
                "D3/q@4:0[Down], D3/8@4:0[Down], D3/8@4:0[Up], E3/q@4:2[Down], E3/8@4:2[Down], E3/8@4:2[Up]",
                "F3/q@4:3[Down], E3/q@4:2[Down], F3/h@4:3[Down]",
                "F3/8@4:3[Down], F3/8@4:3[Up], F3/8@4:3[Down], F3/8@4:3[Up], E3/8@4:2[Down], E3/8@4:2[Up], E3/8@4:2[Down], E3/8@4:2[Up]",
                "D3/q@4:0[Down], E3/q@4:2[Down], D3/h@4:0[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-str4-ex3",
              title: "Fourth String Exercise 3 (3/4 Time, p. 20)",
              description: "Lesson Book p. 20: Waltz-time eighth-note & quarter-note pattern on the 4th string.",
              pdfPage: 20,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "3/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["3/4 Meter", "4th String Fluency"],
              measures: [
                "F3/8@4:3, E3/8@4:2, F3/q@4:3, F3/q@4:3",
                "E3/8@4:2, D3/8@4:0, E3/q@4:2, E3/q@4:2",
                "D3/q@4:0, E3/q@4:2, D3/8@4:0, D3/8@4:0",
                "D3/8@4:0, E3/8@4:2, F3/8@4:3, E3/8@4:2, D3/q@4:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-str4-ex4",
              title: "Fourth String Exercise 4: Strings 1-4 Scale Run (p. 20)",
              description: "Lesson Book p. 20: Continuous scale run ascending from 4th string D3 up to 1st string G4 and returning cleanly to D3.",
              pdfPage: 20,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 88,
              concepts: ["Strings 1-4 Crossing", "Scale Run"],
              measures: [
                "D3/8@4:0, E3/8@4:2, F3/8@4:3, G3/8@3:0, A3/8@3:2, B3/8@2:0, C4/8@2:1, D4/8@2:3",
                "E4/8@1:0, F4/8@1:1, G4/q@1:3, G4/8@1:3, F4/8@1:1, E4/8@1:0, D4/8@2:3",
                "C4/8@2:1, B3/8@2:0, A3/8@3:2, G3/8@3:0, F3/8@4:3, E3/8@4:2, D3/q@4:0"
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs (Lesson Book p. 21-22)",
          pdfPage: 21,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s3-song-yankee",
              title: "Song: Yankee Doodle (p. 21, CD #1 Tracks 8-10)",
              description: "Lesson Book p. 21: Play single-note melody in C position (C & G7 accompaniment chords).",
              pdfPage: 21,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of C", "C & G7 Chords", "Repertoire"],
              measures: [
                { chord: "C", notes: "C4/q@2:1, C4/q@2:1, D4/q@2:3, E4/q@1:0" },
                { chord: "C", notes: "C4/q@2:1, E4/q@1:0, D4/q@2:3, G3/q@3:0" },
                { chord: "C", notes: "C4/q@2:1, C4/q@2:1, D4/q@2:3, E4/q@1:0" },
                { chord: "C", notes: "C4/h@2:1, B3/q@2:0!G7, G3/q@3:0" },
                { chord: "C", notes: "C4/q@2:1, C4/q@2:1, D4/q@2:3, E4/q@1:0" },
                { chord: "C", notes: "F4/q@1:1, E4/q@1:0, D4/q@2:3, C4/q@2:1" },
                { chord: "G7", notes: "B3/q@2:0, G3/q@3:0, A3/q@3:2, B3/q@2:0" },
                { chord: "C", notes: "C4/h@2:1, C4/h@2:1" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-song-saints",
              title: "Song: When The Saints Go Marchin' In (p. 21, CD #1 Tracks 11-13)",
              description: "Lesson Book p. 21: Melody in G using Strings 2 & 3 with tied whole-note holds and G, C, D, D7 chords.",
              pdfPage: 21,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 76,
              goalBpm: 108,
              concepts: ["Ties", "G, C, D, D7 Chords", "Rest Entries"],
              measures: [
                { chord: "G", notes: "R/q, G3/q@3:0, B3/q@2:0, C4/q@2:1" },
                { chord: "G", notes: "D4/w~@2:3" },
                { chord: "G", notes: "R/q, G3/q@3:0, B3/q@2:0, C4/q@2:1" },
                { chord: "G", notes: "D4/w@2:3" },
                { chord: "G", notes: "R/q, G3/q@3:0, B3/q@2:0, C4/q@2:1" },
                { chord: "G", notes: "D4/h@2:3, B3/h@2:0" },
                { chord: "G", notes: "G3/h@3:0, B3/h@2:0" },
                { chord: "D7", notes: "A3/w~@3:2" },
                { chord: "D7", notes: "~A3/h@3:2, B3/q@2:0, A3/q@3:2" },
                { chord: "G", notes: "G3/h.@3:0, G3/q@3:0" },
                { chord: "G", notes: "B3/h@2:0, D4/q@2:3, D4/q@2:3" },
                { chord: "C", notes: "D4/q@2:3, C4/h.~@2:1!C" },
                { chord: "C", notes: "~C4/q@2:1, R/q, A3/q@3:2, B3/q@2:0" },
                { chord: "G", notes: "D4/h@2:3, B3/h@2:0" },
                { chord: "C", notes: "G3/h@3:0!C, A3/h@3:2!D" },
                { chord: "G", notes: "G3/w~@3:0" },
                { chord: "G", notes: "~G3/w@3:0" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s3-song-auralie",
              title: "Song: Aura Lee (p. 22, CD #1 Tracks 14-16)",
              description: "Lesson Book p. 22: Full 16-bar arrangement (including the A-section repeat) across Strings 1, 2, 3 with C, D7, G, E7, Am, A7 chords.",
              pdfPage: 22,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 92,
              concepts: ["Lyrical Melody", "Open Chord Changes"],
              measures: [
                { chord: "C", notes: "G3/q@3:0, C4/q@2:1, B3/q@2:0, C4/q@2:1" },
                { chord: "D7", notes: "D4/q@2:3, A3/q@3:2, D4/h@2:3" },
                { chord: "G", notes: "C4/q@2:1, B3/q@2:0, A3/q@3:2, B3/q@2:0" },
                { chord: "C", notes: "C4/w@2:1" },
                { chord: "C", notes: "G3/q@3:0, C4/q@2:1, B3/q@2:0, C4/q@2:1" },
                { chord: "D7", notes: "D4/q@2:3, A3/q@3:2, D4/h@2:3" },
                { chord: "G", notes: "C4/q@2:1, B3/q@2:0, A3/q@3:2, B3/q@2:0" },
                { chord: "C", notes: "C4/w@2:1" },
                { chord: "C", notes: "E4/q@1:0, E4/q@1:0, E4/q@1:0, E4/q@1:0" },
                { chord: "E7", notes: "E4/q@1:0, E4/q@1:0, E4/h@1:0" },
                { chord: "Am", notes: "E4/q@1:0, D4/q@2:3, C4/q@2:1, D4/q@2:3" },
                { chord: "E7", notes: "E4/w@1:0" },
                { chord: "C", notes: "E4/q@1:0, E4/q@1:0, G4/q@1:3!A7, F4/q@1:1" },
                { chord: "D7", notes: "E4/q@1:0, A3/q@3:2, D4/q@2:3, C4/q@2:1" },
                { chord: "G", notes: "C4/q@2:1, B3/q@2:0, A3/q@3:2, D4/q@2:3" },
                { chord: "C", notes: "C4/w@2:1" }
              ]
            })
          ]
        }
      ]
    },
    {
      sessionNumber: 4,
      sessionTitle: "Session 4: Notes on the 5th & 6th Strings",
      sessionSubtitle: "5th & 6th Strings, Sharps/Flats/Naturals, Am & E Chords, Minuet in C, Simple Gifts, Star-Spangled Banner & Minuet in G (p. 23-30)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Fifth & Sixth String Notes & Exercises (Lesson Book p. 23-25)",
          pdfPage: 23,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s4-str5-ex1",
              title: "Notes on the 5th String (A - B - C, p. 23)",
              description: "Lesson Book p. 23: Practice the three 5th-string notes A (open), B (2nd fret), and C (3rd fret).",
              pdfPage: 23,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 84,
              concepts: ["5th String A, B, C"],
              measures: [
                "A2/w@5:0",
                "B2/w@5:2",
                "C3/w@5:3",
                "B2/w@5:2",
                "A2/w@5:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-str6-ex1",
              title: "Fifth & Sixth String Exercise 1 (p. 24)",
              description: "Lesson Book p. 24: Combining 5th-string A, B, C with Low E on the 6th string.",
              pdfPage: 24,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 85,
              concepts: ["5th & 6th Strings", "Half & Whole Notes"],
              measures: [
                "A2/h@5:0, B2/h@5:2",
                "C3/w@5:3",
                "C3/q@5:3, B2/q@5:2, A2/h@5:0",
                "E2/q@6:0, C3/q@5:3, E2/h@6:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-str6-ex2",
              title: "Fifth & Sixth String Exercise 2 (p. 24)",
              description: "Lesson Book p. 24: Eighth-note & quarter-note bass reading on Strings 5 and 6.",
              pdfPage: 24,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 85,
              concepts: ["5th & 6th Strings", "Alternate Picking Eighths"],
              measures: [
                "A2/q@5:0[Down], A2/8@5:0[Down], A2/8@5:0[Up], B2/q@5:2[Down], B2/8@5:2[Down], B2/8@5:2[Up]",
                "C3/q@5:3[Down], B2/q@5:2[Down], C3/h@5:3[Down]",
                "C3/8@5:3[Down], C3/8@5:3[Up], C3/8@5:3[Down], C3/8@5:3[Up], B2/8@5:2[Down], B2/8@5:2[Up], B2/8@5:2[Down], B2/8@5:2[Up]",
                "E2/q@6:0[Down], B2/q@5:2[Down], E2/h@6:0[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-str6-ex3",
              title: "Fifth & Sixth String Exercise 3 (3/4 Time, p. 25)",
              description: "Lesson Book p. 25: Waltz-time Low E, F, G eighth-note drill on the 6th string.",
              pdfPage: 25,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "3/4",
              defaultBpm: 60,
              goalBpm: 85,
              concepts: ["6th String E, F, G", "3/4 Time"],
              measures: [
                "E2/q@6:0, F2/q@6:1, G2/q@6:3",
                "G2/q@6:3, F2/q@6:1, E2/q@6:0",
                "E2/8@6:0, E2/8@6:0, F2/8@6:1, F2/8@6:1, G2/q@6:3",
                "E2/8@6:0, F2/8@6:1, G2/8@6:3, F2/8@6:1, E2/q@6:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-str6-ex4",
              title: "Fifth & Sixth String Exercise 4: Full 2-Octave Scale Run (p. 25)",
              description: "Lesson Book p. 25: Full open-position ascending and descending run across all 6 strings.",
              pdfPage: 25,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 56,
              goalBpm: 84,
              concepts: ["All 6 Strings", "First Position Fluency"],
              measures: [
                "E2/8@6:0, F2/8@6:1, G2/8@6:3, A2/8@5:0, B2/8@5:2, C3/8@5:3, D3/8@4:0, E3/8@4:2",
                "F3/8@4:3, G3/8@3:0, A3/8@3:2, B3/8@2:0, C4/8@2:1, D4/8@2:3, E4/8@1:0, F4/8@1:1",
                "G4/q@1:3, G4/q@1:3, G4/h@1:3",
                "G4/8@1:3, F4/8@1:1, E4/8@1:0, D4/8@2:3, C4/8@2:1, B3/8@2:0, A3/8@3:2, G3/8@3:0",
                "F3/8@4:3, E3/8@4:2, D3/8@4:0, C3/8@5:3, B2/8@5:2, A2/8@5:0, G2/8@6:3, F2/8@6:1",
                "E2/w@6:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-first-pos",
              title: "Notes in the First Position & C Scale Example (p. 25)",
              description: "Lesson Book p. 25: Every natural note in open position from Low E (6:0) up to G (1:3).",
              pdfPage: 25,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 90,
              concepts: ["First Position Map", "All 17 Natural Notes"],
              measures: [
                "C3/q@5:3, D3/q@4:0, E3/q@4:2, F3/q@4:3",
                "G3/q@3:0, A3/q@3:2, B3/q@2:0, C4/q@2:1",
                "D4/q@2:3, E4/q@1:0, F4/q@1:1, G4/q@1:3",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0, D4/q@2:3",
                "C4/q@2:1, B3/q@2:0, A3/q@3:2, G3/q@3:0",
                "F3/q@4:3, E3/q@4:2, D3/q@4:0, C3/q@5:3"
              ]
            })
          ]
        },
        {
          topicTitle: "Sharps, Flats, Naturals & Am/E Chords (Lesson Book p. 26-28)",
          pdfPage: 26,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s4-acc-ex1",
              title: "Sharps (#) Chromatic Drill Across Strings 1-6 (p. 26)",
              description: "Lesson Book p. 26: A sharp raises a note 1 fret (half step). Use one finger per fret (1-2-3-4).",
              pdfPage: 26,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 84,
              concepts: ["Sharps (#)", "1-2-3-4 Chromatic Fingering"],
              measures: [
                "F4/q@1:1, F#4/q@1:2, G4/q@1:3, G#4/q@1:4",
                "C4/q@2:1, C#4/q@2:2, D4/q@2:3, D#4/q@2:4",
                "G3/q@3:0, G#3/q@3:1, A3/q@3:2, A#3/q@3:3",
                "D3/q@4:0, D#3/q@4:1, E3/q@4:2, F3/q@4:3",
                "A2/q@5:0, A#2/q@5:1, B2/q@5:2, C3/q@5:3",
                "F2/q@6:1, F#2/q@6:2, G2/q@6:3, G#2/q@6:4"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-acc-ex2",
              title: "Flats (b) & Natural Signs Example (p. 27)",
              description: "Lesson Book p. 27: Practice accidental carryover within a bar (F#) followed by natural F in the next measure.",
              pdfPage: 27,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 84,
              concepts: ["Accidentals Through Bar", "Natural Cancelation"],
              measures: [
                "G3/8@3:0, D4/8@2:3, G3/8@3:0, F#4/8@1:2, D4/8@2:3, F#4/8@1:2, G3/8@3:0, D4/8@2:3",
                "G4/8@1:3, D4/8@2:3, F4/8@1:1, D4/8@2:3, E4/8@1:0, D4/8@2:3, C4/8@2:1, G3/8@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-ch-am-e",
              title: "Am & E Chord Exercise 1: Whole Diamonds (p. 27)",
              description: "Lesson Book p. 27: Switch cleanly between Am (5 strings) and E (6 strings), keeping fingers curved.",
              pdfPage: 27,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 88,
              concepts: ["Am Chord", "E Major Chord"],
              measures: [
                { chord: "Am", notes: "CHORD:Am/w@5-1[Down]" },
                { chord: "E", notes: "CHORD:E/w@all[Down]" },
                { chord: "Am", notes: "CHORD:Am/w@5-1[Down]" },
                { chord: "E", notes: "CHORD:E/w@all[Down]" },
                { chord: "Am", notes: "CHORD:Am/w@5-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-ch-2",
              title: "Chord Exercise 2: C - Am - E - G7 - C (p. 27)",
              description: "Lesson Book p. 27: Four quarter-note strums per measure switching through C, Am, E, G7, ending on C.",
              pdfPage: 27,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 94,
              concepts: ["Open Chord Transitions"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down]" },
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], CHORD:Am/q@5-1[Down], CHORD:Am/q@5-1[Down], CHORD:Am/q@5-1[Down]" },
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:E/q@all[Down], CHORD:E/q@all[Down], CHORD:E/q@all[Down]" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down]" },
                { chord: "C", notes: "CHORD:C/w@5-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-ch-3",
              title: "Chord Exercise 3: Split-Bar Transitions (p. 28)",
              description: "Lesson Book p. 28: Two beats per chord in bars 1 and 3: C-Am | G7 | E-Am | C.",
              pdfPage: 28,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 90,
              concepts: ["Half-Bar Chord Changes"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:Am/q@5-1[Down]!Am, CHORD:Am/q@5-1[Down]!Am" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down]" },
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:E/q@all[Down], CHORD:Am/q@5-1[Down]!Am, CHORD:Am/q@5-1[Down]!Am" },
                { chord: "C", notes: "CHORD:C/w@5-1[Down]" }
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs (Lesson Book p. 26, 28-30)",
          pdfPage: 26,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s4-song-minuet-c",
              title: "Song: Minuet in C (p. 26, CD #1 Tracks 17-19)",
              description: "Lesson Book p. 26: J.S. Bach's Minuet transposed into C using Strings 3, 4, and 5.",
              pdfPage: 26,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Classical Repertoire", "Bass Strings 4 & 5"],
              measures: [
                "G3/q@3:0, C3/8@5:3, D3/8@4:0, E3/8@4:2, F3/8@4:3",
                "G3/q@3:0, C3/q@5:3, C3/q@5:3",
                "A3/q@3:2, F3/8@4:3, G3/8@3:0, A3/8@3:2, B3/8@2:0",
                "C4/q@2:1, C3/q@5:3, C3/q@5:3",
                "F3/q@4:3, G3/8@3:0, F3/8@4:3, E3/8@4:2, D3/8@4:0",
                "E3/q@4:2, F3/8@4:3, E3/8@4:2, D3/8@4:0, C3/8@5:3",
                "B2/q@5:2, C3/8@5:3, D3/8@4:0, E3/8@4:2, C3/8@5:3",
                "E3/q@4:2, D3/h@4:0",
                "G3/q@3:0, C3/8@5:3, D3/8@4:0, E3/8@4:2, F3/8@4:3",
                "G3/q@3:0, C3/q@5:3, C3/q@5:3",
                "A3/q@3:2, F3/8@4:3, G3/8@3:0, A3/8@3:2, B3/8@2:0",
                "C4/q@2:1, C3/q@5:3, C3/q@5:3",
                "F3/q@4:3, G3/8@3:0, F3/8@4:3, E3/8@4:2, D3/8@4:0",
                "E3/q@4:2, F3/8@4:3, E3/8@4:2, D3/8@4:0, C3/8@5:3",
                "D3/q@4:0, E3/8@4:2, D3/8@4:0, C3/8@5:3, B2/8@5:2",
                "C3/h.@5:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-song-simple-gifts",
              keySignature: "G",
              title: "Song: Simple Gifts (p. 28, CD #1 Tracks 20-22)",
              description: "Lesson Book p. 28: Key of G (all F notes sharp: F# on 4th string 4th fret / 1st string 2nd fret). Starts on beat 4 pickup D.",
              pdfPage: 28,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of G (F#)", "Pickup Measure"],
              measures: [
                "R/h., D3/q@4:0",
                "G3/q@3:0, G3/8@3:0, A3/8@3:2, B3/8@2:0, G3/8@3:0, B3/8@2:0, C4/8@2:1",
                "D4/q@2:3, D4/8@2:3, C4/8@2:1, B3/q@2:0, A3/8@3:2, G3/8@3:0",
                "A3/q@3:2, A3/q@3:2, A3/q@3:2, A3/q@3:2",
                "A3/8@3:2, B3/8@2:0, A3/8@3:2, F#3/8@4:4, D3/q@4:0, D3/q@4:0",
                "G3/q@3:0, G3/8@3:0, A3/8@3:2, B3/q@2:0, B3/8@2:0, C4/8@2:1",
                "D4/q@2:3, D4/8@2:3, C4/8@2:1, B3/q@2:0, A3/8@3:2, G3/8@3:0",
                "A3/q@3:2, A3/8@3:2, B3/8@2:0, A3/q@3:2, A3/8@3:2, G3/8@3:0",
                "G3/q@3:0, G3/q@3:0, G3/h@3:0",
                "D4/h@2:3, B3/q@2:0, A3/8@3:2, B3/8@2:0",
                "C4/8@2:1, B3/8@2:0, A3/8@3:2, G3/8@3:0, A3/q@3:2, A3/8@3:2, B3/8@2:0",
                "C4/q@2:1, D4/q@2:3, C4/8@2:1, B3/8@2:0, A3/8@3:2, G3/8@3:0",
                "A3/8@3:2, B3/8@2:0, A3/8@3:2, G3/8@3:0, F#3/q@4:4, D3/q@4:0",
                "G3/h@3:0, G3/q@3:0, G3/8@3:0, A3/8@3:2",
                "B3/q@2:0, B3/8@2:0, C4/8@2:1, D4/q@2:3, C4/8@2:1, B3/8@2:0",
                "A3/q@3:2, A3/q@3:2, B3/q@2:0, A3/8@3:2, G3/8@3:0",
                "G3/q@3:0, G3/q@3:0, G3/q@3:0, R/q"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-song-star-spangled",
              title: "Song: The Star-Spangled Banner (p. 29, CD #1 Tracks 23-25)",
              description: "Lesson Book p. 29: Full 3/4 arrangement in C with explicit F# accidentals.",
              pdfPage: 29,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 72,
              goalBpm: 96,
              concepts: ["3/4 Meter", "Arpeggio Melody", "Accidentals"],
              measures: [
                "R/h, G3/8@3:0, E3/8@4:2",
                "C3/q@5:3, E3/q@4:2, G3/q@3:0",
                "C4/h@2:1, E4/8@1:0, D4/8@2:3",
                "C4/q@2:1, E3/q@4:2, F#3/q@4:4",
                "G3/h@3:0, G3/8@3:0, G3/8@3:0",
                "E4/q.@1:0, D4/8@2:3, C4/q@2:1",
                "B3/h@2:0, A3/8@3:2, B3/8@2:0",
                "C4/q@2:1, C4/q@2:1, G3/q@3:0",
                "E3/q@4:2, C3/q@5:3, G3/8@3:0, E3/8@4:2",
                "C3/q@5:3, E3/q@4:2, G3/q@3:0",
                "C4/h@2:1, E4/8@1:0, D4/8@2:3",
                "C4/q@2:1, E3/q@4:2, F#3/q@4:4",
                "G3/h@3:0, G3/8@3:0, G3/8@3:0",
                "E4/q.@1:0, D4/8@2:3, C4/q@2:1",
                "B3/h@2:0, A3/8@3:2, B3/8@2:0",
                "C4/q@2:1, C4/q@2:1, G3/q@3:0",
                "E3/q@4:2, C3/q@5:3, E4/8@1:0, E4/8@1:0",
                "E4/q@1:0, F4/q@1:1, G4/q@1:3",
                "G4/h@1:3, F4/8@1:1, E4/8@1:0",
                "D4/q@2:3, E4/q@1:0, F4/q@1:1",
                "F4/h@1:1, F4/q@1:1",
                "E4/q.@1:0, D4/8@2:3, C4/q@2:1",
                "B3/h@2:0, A3/8@3:2, B3/8@2:0",
                "C4/q@2:1, E3/q@4:2, F#3/q@4:4",
                "G3/h@3:0, G3/q@3:0",
                "C4/q@2:1, C4/q@2:1, C4/8@2:1, B3/8@2:0",
                "A3/q@3:2, A3/q@3:2, A3/q@3:2",
                "D4/q@2:3, F4/8@1:1, E4/8@1:0, D4/8@2:3, C4/8@2:1",
                "C4/q@2:1, B3/q@2:0, G3/8@3:0, G3/8@3:0",
                "C4/q.@2:1, D4/8@2:3, E4/8@1:0, F4/8@1:1",
                "G4/h@1:3, C4/8@2:1, D4/8@2:3",
                "E4/q.@1:0, F4/8@1:1, D4/q@2:3",
                "C4/h@2:1, R/q"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s4-song-minuet-g",
              keySignature: "G",
              title: "Song: Minuet in G (p. 30, CD #1 Tracks 26-28)",
              description: "Lesson Book p. 30: J.S. Bach's full 32-bar Minuet in G (Key of G: all F notes are F#, with explicit C# in bars 20–23).",
              pdfPage: 30,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of G (F#)", "Full 32-Bar Binary Form"],
              measures: [
                "D4/q@2:3, G3/8@3:0, A3/8@3:2, B3/8@2:0, C4/8@2:1",
                "D4/q@2:3, G3/q@3:0, G3/q@3:0",
                "E4/q@1:0, C4/8@2:1, D4/8@2:3, E4/8@1:0, F#4/8@1:2",
                "G4/q@1:3, G3/q@3:0, G3/q@3:0",
                "C4/q@2:1, D4/8@2:3, C4/8@2:1, B3/8@2:0, A3/8@3:2",
                "B3/q@2:0, C4/8@2:1, B3/8@2:0, A3/8@3:2, G3/8@3:0",
                "F#3/q@4:4, G3/8@3:0, A3/8@3:2, B3/8@2:0, G3/8@3:0",
                "B3/q@2:0, A3/h@3:2",
                "D4/q@2:3, G3/8@3:0, A3/8@3:2, B3/8@2:0, C4/8@2:1",
                "D4/q@2:3, G3/q@3:0, G3/q@3:0",
                "E4/q@1:0, C4/8@2:1, D4/8@2:3, E4/8@1:0, F#4/8@1:2",
                "G4/q@1:3, G3/q@3:0, G3/q@3:0",
                "C4/q@2:1, D4/8@2:3, C4/8@2:1, B3/8@2:0, A3/8@3:2",
                "B3/q@2:0, C4/8@2:1, B3/8@2:0, A3/8@3:2, G3/8@3:0",
                "A3/q@3:2, B3/8@2:0, A3/8@3:2, G3/8@3:0, F#3/8@4:4",
                "G3/h.@3:0",
                "B3/q@2:0, G3/8@3:0, A3/8@3:2, B3/8@2:0, G3/8@3:0",
                "A3/q@3:2, D4/8@2:3, E4/8@1:0, F#4/8@1:2, D4/8@2:3",
                "G4/q@1:3, E4/8@1:0, F#4/8@1:2, G4/8@1:3, D4/8@2:3",
                "C#4/q@2:2, B3/8@2:0, C#4/8@2:2, A3/q@3:2",
                "A3/8@3:2, B3/8@2:0, C#4/8@2:2, D4/8@2:3, E4/8@1:0, F#4/8@1:2",
                "G4/q@1:3, F#4/q@1:2, E4/q@1:0",
                "F#4/q@1:2, A3/q@3:2, C#4/q@2:2",
                "D4/h.@2:3",
                "D4/q@2:3, G3/8@3:0, F#3/8@4:4, G3/q@3:0",
                "E4/q@1:0, G3/8@3:0, F#3/8@4:4, G3/q@3:0",
                "D4/q@2:3, C4/q@2:1, B3/q@2:0",
                "A3/8@3:2, G3/8@3:0, F#3/8@4:4, G3/8@3:0, A3/q@3:2",
                "D3/8@4:0, E3/8@4:2, F#3/8@4:4, G3/8@3:0, A3/8@3:2, B3/8@2:0",
                "C4/q@2:1, B3/q@2:0, A3/q@3:2",
                "B3/8@2:0, D4/8@2:3, G3/q@3:0, F#3/q@4:4",
                "G3/h.@3:0"
              ]
            })
          ]
        }
      ]
    },
    {
      sessionNumber: 5,
      sessionTitle: "Session 5: Basic Open Chords",
      sessionSubtitle: "Open Chords (C, G7, Am, E, Dm, G, D7, Em, B7, D, A, C7, A7, E7), Basic Exercises 1-3, Morning Has Broken & America The Beautiful (p. 31-36)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Basic Open Chord Exercises - 1 (C, G7, Am, E, Dm, Lesson Book p. 32)",
          pdfPage: 32,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s5-ch-c-g",
              title: "Basic Chord Exercise 1-1: C & G7 Quarter Strums (p. 32)",
              description: "Lesson Book p. 32 #1: 4 quarter strums on C (5 strings), 1 full-bar rest to prepare G7, 4 quarter strums on G7 (6 strings), 1 full-bar rest.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["C (5-String)", "G7 (6-String)", "Whole Rest Prep"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down]" },
                "R/w",
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down]" },
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch1-2",
              title: "Basic Chord Exercise 1-2: Am & E (p. 32)",
              description: "Lesson Book p. 32 #2: Am (5-string chord) and E (6-string chord) with full-bar rests between chord changes.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Am (5-String)", "E (6-String)"],
              measures: [
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], CHORD:Am/q@5-1[Down], CHORD:Am/q@5-1[Down], CHORD:Am/q@5-1[Down]" },
                "R/w",
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:E/q@all[Down], CHORD:E/q@all[Down], CHORD:E/q@all[Down]" },
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch1-3",
              title: "Basic Chord Exercise 1-3: C & Am Eighth-Note Strumming (p. 32)",
              description: "Lesson Book p. 32 #3: Strum chord Down & Up for each eighth-note pair on C and Am.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Down-Up Eighth Strumming", "C & Am"],
              measures: [
                { chord: "C", notes: "CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up]" },
                "R/w",
                { chord: "Am", notes: "CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up]" },
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch1-4",
              title: "Basic Chord Exercise 1-4: Am & Dm Eighth-Note Strumming (p. 32)",
              description: "Lesson Book p. 32 #4: Practice keeping your right-hand strum restricted cleanly to strings 4–1 on Dm.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Dm (4-String)", "Down-Up Eighths"],
              measures: [
                { chord: "Am", notes: "CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up]" },
                "R/w",
                { chord: "Dm", notes: "CHORD:Dm/8@4-1[Down], CHORD:Dm/8@4-1[Up], CHORD:Dm/8@4-1[Down], CHORD:Dm/8@4-1[Up], CHORD:Dm/8@4-1[Down], CHORD:Dm/8@4-1[Up], CHORD:Dm/8@4-1[Down], CHORD:Dm/8@4-1[Up]" },
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch1-5",
              title: "Basic Chord Exercise 1-5: Dm Quarters & G7 Eighths (p. 32)",
              description: "Lesson Book p. 32 #5: 4 quarter strums on Dm (4 strings), rest, 8 eighth strums on G7 (6 strings), rest.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["Mixed Quarter & Eighth Strums"],
              measures: [
                { chord: "Dm", notes: "CHORD:Dm/q@4-1[Down], CHORD:Dm/q@4-1[Down], CHORD:Dm/q@4-1[Down], CHORD:Dm/q@4-1[Down]" },
                "R/w",
                { chord: "G7", notes: "CHORD:G7/8@all[Down], CHORD:G7/8@all[Up], CHORD:G7/8@all[Down], CHORD:G7/8@all[Up], CHORD:G7/8@all[Down], CHORD:G7/8@all[Up], CHORD:G7/8@all[Down], CHORD:G7/8@all[Up]" },
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch1-6",
              title: "Basic Chord Exercise 1-6: C - Am - Dm - G7 Quick Transitions (p. 32)",
              description: "Lesson Book p. 32 #6: Beat 1 chord strum followed by 3 silent beats to switch rapidly between C, Am, Dm, G7.",
              pdfPage: 32,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 100,
              concepts: ["C - Am - Dm - G7 Progression", "Chord Switching"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], R/q, R/q, R/q" },
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], R/q, R/q, R/q" },
                { chord: "Dm", notes: "CHORD:Dm/q@4-1[Down], R/q, R/q, R/q" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], R/q, R/q, R/q" }
              ]
            })
          ]
        },
        {
          topicTitle: "Basic Open Chord Exercises - 2 (G, D7, B7, Em, Lesson Book p. 33)",
          pdfPage: 33,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s5-ch-g-d7",
              title: "Basic Chord Exercise 2-1: G & D7 (p. 33)",
              description: "Lesson Book p. 33 #1: G (6-string chord) to D7 (4-string chord) with full-measure rest prep.",
              pdfPage: 33,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["G Major (6-String)", "D7 (4-String)"],
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/q@all[Down], CHORD:G/q@all[Down], CHORD:G/q@all[Down]" },
                "R/w",
                { chord: "D7", notes: "CHORD:D7/q@4-1[Down], CHORD:D7/q@4-1[Down], CHORD:D7/q@4-1[Down], CHORD:D7/q@4-1[Down]" },
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch2-2",
              title: "Basic Chord Exercise 2-2: C Eighths & D7 Quarters (p. 33)",
              description: "Lesson Book p. 33 #2: 8 eighth strums on C, whole rest, 4 quarter strums on D7, whole rest.",
              pdfPage: 33,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["C & D7", "Down-Up Eighths"],
              measures: [
                { chord: "C", notes: "CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up]" },
                "R/w",
                { chord: "D7", notes: "CHORD:D7/q@4-1[Down], CHORD:D7/q@4-1[Down], CHORD:D7/q@4-1[Down], CHORD:D7/q@4-1[Down]" },
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch2-3",
              title: "Basic Chord Exercise 2-3: B7 & Em (p. 33)",
              description: "Lesson Book p. 33 #3: Use fingertips cleanly so every string rings on B7 (5 strings) and Em (6 strings).",
              pdfPage: 33,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 88,
              concepts: ["B7 (5-String)", "Em (6-String)"],
              measures: [
                { chord: "B7", notes: "CHORD:B7/q@5-1[Down], CHORD:B7/q@5-1[Down], CHORD:B7/q@5-1[Down], CHORD:B7/q@5-1[Down]" },
                "R/w",
                { chord: "Em", notes: "CHORD:Em/q@all[Down], CHORD:Em/q@all[Down], CHORD:Em/q@all[Down], CHORD:Em/q@all[Down]" },
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch-em-am",
              title: "Basic Chord Exercise 2-4: Am & B7 Syncopated Rests (p. 33)",
              description: "Lesson Book p. 33 #4: Beats 1–2 four eighth strums (D-U-D-U), Beats 3–4 quarter rests: 2 bars Am, 2 bars B7.",
              pdfPage: 33,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 64,
              goalBpm: 92,
              concepts: ["Am & B7", "Beats 3-4 Rests"],
              measures: [
                { chord: "Am", notes: "CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], R/q, R/q" },
                { chord: "Am", notes: "CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], R/q, R/q" },
                { chord: "B7", notes: "CHORD:B7/8@5-1[Down], CHORD:B7/8@5-1[Up], CHORD:B7/8@5-1[Down], CHORD:B7/8@5-1[Up], R/q, R/q" },
                { chord: "B7", notes: "CHORD:B7/8@5-1[Down], CHORD:B7/8@5-1[Up], CHORD:B7/8@5-1[Down], CHORD:B7/8@5-1[Up], R/q, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch2-5",
              title: "Basic Chord Exercise 2-5: G & Em Rhythm Study (p. 33)",
              description: "Lesson Book p. 33 #5: Beat 1 quarter strum, Beat 2 rest, Beat 3 eighth pair, Beat 4 rest.",
              pdfPage: 33,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Rhythm Precision", "G & Em"],
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down], R/q, CHORD:G/8@all[Down], CHORD:G/8@all[Up], R/q" },
                { chord: "G", notes: "CHORD:G/q@all[Down], R/q, CHORD:G/8@all[Down], CHORD:G/8@all[Up], R/q" },
                { chord: "Em", notes: "CHORD:Em/q@all[Down], R/q, CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], R/q" },
                { chord: "Em", notes: "CHORD:Em/q@all[Down], R/q, CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch2-6",
              title: "Basic Chord Exercise 2-6: G - D7 - Em - B7 Progression (p. 33)",
              description: "Lesson Book p. 33 #6: Alternate eighth-pair down-up strums (G, Em) and single quarter strums (D7, B7).",
              pdfPage: 33,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["G - D7 - Em - B7", "Beat 1 Switch"],
              measures: [
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8@all[Up], R/q, R/q, R/q" },
                { chord: "D7", notes: "CHORD:D7/q@4-1[Down], R/q, R/q, R/q" },
                { chord: "Em", notes: "CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], R/q, R/q, R/q" },
                { chord: "B7", notes: "CHORD:B7/q@5-1[Down], R/q, R/q, R/q" }
              ]
            })
          ]
        },
        {
          topicTitle: "Basic Open Chord Exercises - 3 (D, A, C7, A7, E7, Lesson Book p. 34)",
          pdfPage: 34,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s5-ch-d-a7",
              title: "Basic Chord Exercise 3-1: D & A (p. 34)",
              description: "Lesson Book p. 34 #1: 4 quarter strums on D (4-string chord), rest, 4 quarter strums on A (5-string chord), rest.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["D Major (4-String)", "A Major (5-String)"],
              measures: [
                { chord: "D", notes: "CHORD:D/q@4-1[Down], CHORD:D/q@4-1[Down], CHORD:D/q@4-1[Down], CHORD:D/q@4-1[Down]" },
                "R/w",
                { chord: "A", notes: "CHORD:A/q@5-1[Down], CHORD:A/q@5-1[Down], CHORD:A/q@5-1[Down], CHORD:A/q@5-1[Down]" },
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch3-2",
              title: "Basic Chord Exercise 3-2: C7 & A7 (p. 34)",
              description: "Lesson Book p. 34 #2: C7 (add pinky on 3rd string 3rd fret) and A7 (open 3rd string) 5-string chords.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["C7 (5-String)", "A7 (5-String)"],
              measures: [
                { chord: "C7", notes: "CHORD:C7/q@5-1[Down], CHORD:C7/q@5-1[Down], CHORD:C7/q@5-1[Down], CHORD:C7/q@5-1[Down]" },
                "R/w",
                { chord: "A7", notes: "CHORD:A7/q@5-1[Down], CHORD:A7/q@5-1[Down], CHORD:A7/q@5-1[Down], CHORD:A7/q@5-1[Down]" },
                "R/w"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch3-3",
              title: "Basic Chord Exercise 3-3: Em - A7 - Em - B7 (p. 34)",
              description: "Lesson Book p. 34 #3: Quarter, eighth pair, two rests on Em; two quarters, two rests on A7 and B7.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 66,
              goalBpm: 94,
              concepts: ["Em - A7 - Em - B7", "Mixed Strum Patterns"],
              measures: [
                { chord: "Em", notes: "CHORD:Em/q@all[Down], CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], R/q, R/q" },
                { chord: "A7", notes: "CHORD:A7/q@5-1[Down], CHORD:A7/q@5-1[Down], R/q, R/q" },
                { chord: "Em", notes: "CHORD:Em/q@all[Down], CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], R/q, R/q" },
                { chord: "B7", notes: "CHORD:B7/q@5-1[Down], CHORD:B7/q@5-1[Down], R/q, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch-e-a",
              title: "Basic Chord Exercise 3-4: A - D - E - E7 (p. 34)",
              description: "Lesson Book p. 34 #4: Classic I–IV–V–V7 chord turnaround in A: Beat 1 quarter, Beat 2 eighths, Beats 3–4 rest.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 66,
              goalBpm: 94,
              concepts: ["A - D - E - E7 Progression", "Key of A Open Chords"],
              measures: [
                { chord: "A", notes: "CHORD:A/q@5-1[Down], CHORD:A/8@5-1[Down], CHORD:A/8@5-1[Up], R/q, R/q" },
                { chord: "D", notes: "CHORD:D/q@4-1[Down], CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], R/q, R/q" },
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:E/8@all[Down], CHORD:E/8@all[Up], R/q, R/q" },
                { chord: "E7", notes: "CHORD:E7/q@all[Down], CHORD:E7/8@all[Down], CHORD:E7/8@all[Up], R/q, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch3-5",
              title: "Basic Chord Exercise 3-5: G - Em - C7 - D7 (p. 34)",
              description: "Lesson Book p. 34 #5: Beat 1 quarter, Beat 2 rest, Beat 3 eighth pair, Beat 4 rest.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 66,
              goalBpm: 94,
              concepts: ["G - Em - C7 - D7"],
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down], R/q, CHORD:G/8@all[Down], CHORD:G/8@all[Up], R/q" },
                { chord: "Em", notes: "CHORD:Em/q@all[Down], R/q, CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], R/q" },
                { chord: "C7", notes: "CHORD:C7/q@5-1[Down], R/q, CHORD:C7/8@5-1[Down], CHORD:C7/8@5-1[Up], R/q" },
                { chord: "D7", notes: "CHORD:D7/q@4-1[Down], R/q, CHORD:D7/8@4-1[Down], CHORD:D7/8@4-1[Up], R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-ch-all",
              title: "Basic Chord Exercise 3-6: C - Dm - Am - G7 Turnaround (p. 34)",
              description: "Lesson Book p. 34 #6: Beats 1–2 quarter strums, Beat 3 eighth pair, Beat 4 rest to switch fast.",
              pdfPage: 34,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["C - Dm - Am - G7", "Quick Switches"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], R/q" },
                { chord: "Dm", notes: "CHORD:Dm/q@4-1[Down], CHORD:Dm/q@4-1[Down], CHORD:Dm/8@4-1[Down], CHORD:Dm/8@4-1[Up], R/q" },
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], CHORD:Am/q@5-1[Down], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], R/q" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/8@all[Down], CHORD:G7/8@all[Up], R/q" }
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs - Melody & Chords (Lesson Book p. 35-36)",
          pdfPage: 35,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s5-song-morning-mel",
              title: "Song: Morning Has Broken - Full Arrangement (p. 35, CD #2 Tracks 2-4)",
              description: "Lesson Book p. 35: Full 22-bar 3/4 arrangement in C with melody and chord symbols (C, Dm, G, Em, Am, D7, D, G7).",
              pdfPage: 35,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["3/4 Waltz", "Open Chords", "Repertoire"],
              measures: [
                "C3/q@5:3, E3/q@4:2, G3/q@3:0",
                { chord: "C", notes: "C4/h.@2:1" },
                { chord: "Dm", notes: "D4/h.@2:3" },
                { chord: "G", notes: "B3/q@2:0, A3/q@3:2, G3/q@3:0" },
                { chord: "Dm", notes: "A3/q@3:2, B3/q@2:0, A3/q@3:2" },
                { chord: "C", notes: "E3/h.@4:2" },
                { chord: "C", notes: "C3/q@5:3, D3/q@4:0, E3/q@4:2" },
                { chord: "Em", notes: "G3/h.@3:0" },
                { chord: "Am", notes: "A3/h.@3:2" },
                { chord: "D7", notes: "G3/q@3:0, E3/q@4:2, C3/q@5:3" },
                { chord: "G", notes: "D3/q@4:0, G3/h@3:0" },
                { chord: "C", notes: "G3/q@3:0, E3/q@4:2, G3/q@3:0" },
                { chord: "Dm", notes: "C4/h.@2:1" },
                { chord: "Dm", notes: "A3/h.@3:2" },
                { chord: "C", notes: "G3/q@3:0, E3/q@4:2, D3/q@4:0" },
                { chord: "Am", notes: "C3/h.@5:3" },
                { chord: "D", notes: "D3/h.@4:0" },
                { chord: "G", notes: "E3/q@4:2, D3/q@4:0, E3/q@4:2" },
                { chord: "C", notes: "G3/h.@3:0" },
                { chord: "Dm", notes: "A3/h.@3:2" },
                { chord: "G7", notes: "D3/q@4:0, E3/q@4:2, D3/q@4:0" },
                { chord: "C", notes: "C3/h.@5:3" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s5-song-america-mel",
              keySignature: "G",
              title: "Song: America The Beautiful - Full Arrangement (p. 36, CD #2 Tracks 5-7)",
              description: "Lesson Book p. 36: Key of G (all F notes are F#). Starts on Beat 4 pickup D3; includes G, D7, E7, A7, D, Am, C chords.",
              pdfPage: 36,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 96,
              concepts: ["Key of G (F#)", "Dotted Quarter-Eighth Rhythm", "Pickup Measure"],
              measures: [
                "R/h., D3/q@4:0",
                { chord: "G", notes: "D3/q.@4:0, B2/8@5:2, B2/q@5:2, D3/q@4:0" },
                { chord: "D7", notes: "D3/q.@4:0, A2/8@5:0, A2/q@5:0, B2/q@5:2" },
                "C3/q@5:3, D3/q@4:0, E3/q@4:2, F#3/q@4:4",
                { chord: "G", notes: "D3/h.@4:0, D3/q@4:0" },
                "D3/q.@4:0, B2/8@5:2, B2/q@5:2, D3/q@4:0",
                { chord: "D7", notes: "D3/q.@4:0, A2/8@5:0, A2/q@5:0, A3/q@3:2" },
                { chord: "E7", notes: "G#3/q@3:1, A3/q@3:2!A7, B3/q@2:0, E3/q@4:2" },
                { chord: "D7", notes: "A3/h.@3:2, D3/q@4:0" },
                { chord: "G", notes: "B3/q.@2:0, B3/8@2:0, A3/q@3:2, G3/q@3:0" },
                { chord: "D", notes: "G3/q.@3:0, F#3/8@4:4!D7, F#3/q@4:4, G3/q@3:0" },
                { chord: "Am", notes: "A3/q@3:2, F#3/q@4:4!D7, E3/q@4:2, D3/q@4:0" },
                { chord: "G", notes: "G3/h.@3:0, G3/q@3:0" },
                { chord: "C", notes: "G3/q.@3:0, E3/8@4:2, E3/q@4:2, G3/q@3:0" },
                { chord: "G", notes: "G3/q.@3:0, D3/8@4:0, D3/q@4:0, D3/q@4:0" },
                { chord: "Am", notes: "E3/q@4:2, G3/q@3:0!D7, D3/q@4:0, A3/q@3:2" },
                { chord: "G", notes: "G3/h.@3:0, R/q" }
              ]
            })
          ]
        }
      ]
    },
    {
      sessionNumber: 6,
      sessionTitle: "Session 6: Minor Seventh & Suspended Chords",
      sessionSubtitle: "Am7, Dm7, Em7, Asus, Dsus, Esus, Strumming with Ties, Key of C/G/D Open Chords, Scarborough Fair, Greensleeves & Island Groove (p. 37-42)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Minor Seventh Chord Exercises (p. 37)",
          pdfPage: 37,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s6-m7-ex1",
              title: "Minor 7th Exercise 1: Am - Am7 - D7 - G (p. 37)",
              description: "Lesson Book p. 37 #1: Down, Down-Up, Half-Diamond (Beats 3–4) across Am, Am7, D7, and G.",
              pdfPage: 37,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Am7", "Half-Note Diamond Strum"],
              measures: [
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/h@5-1[Down]" },
                { chord: "Am7", notes: "CHORD:Am7/q@5-1[Down], CHORD:Am7/8@5-1[Down], CHORD:Am7/8@5-1[Up], CHORD:Am7/h@5-1[Down]" },
                { chord: "D7", notes: "CHORD:D7/q@4-1[Down], CHORD:D7/8@4-1[Down], CHORD:D7/8@4-1[Up], CHORD:D7/h@4-1[Down]" },
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/h@all[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-m7-ex2",
              title: "Minor 7th Exercise 2: D - Em7 - Am7/D - G (p. 37)",
              description: "Lesson Book p. 37 #2: Notice measure 3 splits evenly: Am7 (Beats 1–2 half) into D (Beats 3–4 half).",
              pdfPage: 37,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Em7", "Am7", "Split-Bar Change"],
              measures: [
                { chord: "D", notes: "CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], CHORD:D/q@4-1[Down], CHORD:D/q@4-1[Down]" },
                { chord: "Em7", notes: "CHORD:Em7/8@all[Down], CHORD:Em7/8@all[Up], CHORD:Em7/8@all[Down], CHORD:Em7/8@all[Up], CHORD:Em7/q@all[Down], CHORD:Em7/q@all[Down]" },
                { chord: "Am7", notes: "CHORD:Am7/h@5-1[Down], CHORD:D/h@4-1[Down]!D" },
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/h@all[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-m7-ex3",
              title: "Minor 7th Exercise 3: C & Dm7 (p. 37)",
              description: "Lesson Book p. 37 #3: Two measures of C followed by two measures of Dm7.",
              pdfPage: 37,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Dm7 (4-String)", "C Major"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/h@5-1[Down]" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/h@5-1[Down]" },
                { chord: "Dm7", notes: "CHORD:Dm7/q@4-1[Down], CHORD:Dm7/8@4-1[Down], CHORD:Dm7/8@4-1[Up], CHORD:Dm7/h@4-1[Down]" },
                { chord: "Dm7", notes: "CHORD:Dm7/q@4-1[Down], CHORD:Dm7/8@4-1[Down], CHORD:Dm7/8@4-1[Up], CHORD:Dm7/h@4-1[Down]" }
              ]
            })
          ]
        },
        {
          topicTitle: "Suspended Chords, Strumming with Ties & 3 Basic Patterns (p. 38)",
          pdfPage: 38,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s6-sus-ex1",
              title: "Suspended Exercise 1: A - Asus - D - Asus (p. 38)",
              description: "Lesson Book p. 38 #1: A and D to Asus (press pinky/ring finger onto 2nd string 3rd fret).",
              pdfPage: 38,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Asus4", "Suspended Chord Embellishments"],
              measures: [
                { chord: "A", notes: "CHORD:A/q@5-1[Down], CHORD:A/8@5-1[Down], CHORD:A/8@5-1[Up], CHORD:A/h@5-1[Down]" },
                { chord: "Asus", notes: "CHORD:Asus/q@5-1[Down], CHORD:Asus/8@5-1[Down], CHORD:Asus/8@5-1[Up], CHORD:Asus/h@5-1[Down]" },
                { chord: "D", notes: "CHORD:D/q@4-1[Down], CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], CHORD:D/h@4-1[Down]" },
                { chord: "Asus", notes: "CHORD:Asus/q@5-1[Down], CHORD:Asus/8@5-1[Down], CHORD:Asus/8@5-1[Up], CHORD:Asus/h@5-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-sus-ex2",
              title: "Suspended Exercise 2: D - Dsus - G - Dsus with Tied Syncopation (p. 38)",
              description: "Lesson Book p. 38 #2: Beat 1, Beat 2&, tie Beat 2's Up-strum across Beat 3 into a half-beat ring!",
              pdfPage: 38,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Dsus4", "Tied Strumming"],
              measures: [
                { chord: "D", notes: "CHORD:D/q@4-1[Down], CHORD:D/8@4-1[Down], CHORD:D/8~@4-1[Up], ~CHORD:D/h@4-1" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@4-1[Down], CHORD:Dsus/8@4-1[Down], CHORD:Dsus/8~@4-1[Up], ~CHORD:Dsus/h@4-1" },
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/h@all" },
                { chord: "Dsus", notes: "CHORD:Dsus/q@4-1[Down], CHORD:Dsus/8@4-1[Down], CHORD:Dsus/8~@4-1[Up], ~CHORD:Dsus/h@4-1" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-sus-ex3",
              title: "Suspended Exercise 3: E - Esus Groove (p. 38)",
              description: "Lesson Book p. 38 #3: Syncopated tie across Beat 2& into Beat 3 with final Beat 4 Quarter Down-strum.",
              pdfPage: 38,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Esus4", "Syncopated Groove"],
              measures: [
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:E/8@all[Down], CHORD:E/8~@all[Up], ~CHORD:E/q@all, CHORD:E/q@all[Down]" },
                { chord: "Esus", notes: "CHORD:Esus/q@all[Down], CHORD:Esus/8@all[Down], CHORD:Esus/8~@all[Up], ~CHORD:Esus/q@all, CHORD:Esus/q@all[Down]" },
                { chord: "E", notes: "CHORD:E/q@all[Down], CHORD:E/8@all[Down], CHORD:E/8~@all[Up], ~CHORD:E/q@all, CHORD:E/q@all[Down]" },
                { chord: "Esus", notes: "CHORD:Esus/q@all[Down], CHORD:Esus/8@all[Down], CHORD:Esus/8~@all[Up], ~CHORD:Esus/q@all, CHORD:Esus/q@all[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-ties-1",
              title: "Strumming with Ties #1: Without Tie vs With Tie (p. 38)",
              description: "Lesson Book p. 38 Top #1: Bar 1 without tie (Down, Down-Up, Half-Diamond); Bar 2 ties Beat 2& Up-strum into Beat 3.",
              pdfPage: 38,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Tied Strumming Comparison", "Half Diamond"],
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/h@all[Down]" },
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/h@all" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-ties-2",
              title: "Strumming with Ties #2: Pattern #1 Without Tie vs With Tie (p. 38)",
              description: "Lesson Book p. 38 Top #2: Bar 1 without tie (D, D-U, D-U, D); Bar 2 ties Beat 2& across Beat 3 (D, D-U, tie U, D).",
              pdfPage: 38,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Tied Strumming Comparison", "Pattern #1"],
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/q@all[Down]" },
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], CHORD:G/q@all[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-ties-3",
              title: "Strumming with Ties #3: Syncopated Up-Strum Comparison (p. 38)",
              description: "Lesson Book p. 38 Top #3: Bar 1 D-U D-U Half-Diamond; Bar 2 ties Beat 2& Up-strum directly into Beat 3 Half-Diamond.",
              pdfPage: 38,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 68,
              goalBpm: 96,
              concepts: ["Tied Strumming Comparison", "Eighth Syncopation"],
              measures: [
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/h@all[Down]" },
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/h@all" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-pat-1",
              title: "Three Basic Strumming Patterns (#1, #2, #3 Combined, p. 38)",
              description: "Lesson Book p. 38 bottom: Master the 3 foundational pop/rock strum patterns using G major: #1 D D U (tie) U D, #2 D U D U (tie) U D, #3 D U (tie) U (tie) U D.",
              pdfPage: 38,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 104,
              concepts: ["Pendulum Strumming", "Beat 3 Tied Syncopation"],
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], CHORD:G/q@all[Down]" },
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], CHORD:G/q@all[Down]" },
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], CHORD:G/q@all[Down]" }
              ]
            })
          ]
        },
        {
          topicTitle: "Open Chords in the Keys of C, G & D (Lesson Book p. 39-41)",
          pdfPage: 39,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s6-keyc-1",
              title: "Key of C Chords #1: C - Dm - C - G7 (p. 39)",
              description: "Lesson Book p. 39 Key of C #1: Basic Strumming Pattern #1 across C, Dm, C, G7.",
              pdfPage: 39,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of C Chords", "Pattern #1"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/8@5-1[Down], CHORD:C/8~@5-1[Up], ~CHORD:C/8@5-1, CHORD:C/8@5-1[Up], CHORD:C/q@5-1[Down]" },
                { chord: "Dm", notes: "CHORD:Dm/q@4-1[Down], CHORD:Dm/8@4-1[Down], CHORD:Dm/8~@4-1[Up], ~CHORD:Dm/8@4-1, CHORD:Dm/8@4-1[Up], CHORD:Dm/q@4-1[Down]" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/8@5-1[Down], CHORD:C/8~@5-1[Up], ~CHORD:C/8@5-1, CHORD:C/8@5-1[Up], CHORD:C/q@5-1[Down]" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/8@all[Down], CHORD:G7/8~@all[Up], ~CHORD:G7/8@all, CHORD:G7/8@all[Up], CHORD:G7/q@all[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyc-2",
              title: "Key of C Chords #2: C - Am - G - Em (p. 39)",
              description: "Lesson Book p. 39 Key of C #2: Eighth pairs + upbeat eighth + quarter rest across C, Am, G, Em.",
              pdfPage: 39,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of C Chords", "Upbeat Eighth Syncopation"],
              measures: [
                { chord: "C", notes: "CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], R/8, CHORD:C/8@5-1[Up], R/q" },
                { chord: "Am", notes: "CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], R/8, CHORD:Am/8@5-1[Up], R/q" },
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/8@all[Down], CHORD:G/8@all[Up], R/8, CHORD:G/8@all[Up], R/q" },
                { chord: "Em", notes: "CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], R/8, CHORD:Em/8@all[Up], R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyc-3",
              title: "Key of C Chords #3: C - Am - Dm7 - G7 (p. 39)",
              description: "Lesson Book p. 39 Key of C #3: Pattern #2 (I-vi-ii7-V7 turnaround in C).",
              pdfPage: 39,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["I-vi-ii7-V7", "Key of C"],
              measures: [
                { chord: "C", notes: "CHORD:C/8@5-1[Down], CHORD:C/8@5-1[Up], CHORD:C/8@5-1[Down], CHORD:C/8~@5-1[Up], ~CHORD:C/8@5-1, CHORD:C/8@5-1[Up], CHORD:C/q@5-1[Down]" },
                { chord: "Am", notes: "CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/8@5-1[Down], CHORD:Am/8~@5-1[Up], ~CHORD:Am/8@5-1, CHORD:Am/8@5-1[Up], CHORD:Am/q@5-1[Down]" },
                { chord: "Dm7", notes: "CHORD:Dm7/8@4-1[Down], CHORD:Dm7/8@4-1[Up], CHORD:Dm7/8@4-1[Down], CHORD:Dm7/8~@4-1[Up], ~CHORD:Dm7/8@4-1, CHORD:Dm7/8@4-1[Up], CHORD:Dm7/q@4-1[Down]" },
                { chord: "G7", notes: "CHORD:G7/8@all[Down], CHORD:G7/8@all[Up], CHORD:G7/8@all[Down], CHORD:G7/8~@all[Up], ~CHORD:G7/8@all, CHORD:G7/8@all[Up], CHORD:G7/q@all[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyc-4",
              title: "Key of C Chords #4: Am7 - Em7 - G - C (p. 39)",
              description: "Lesson Book p. 39 Key of C #4: Down-Up, (tie) Up + half rest through Am7, Em7, G, C.",
              pdfPage: 39,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of C Chords", "Half Rest Prep"],
              measures: [
                { chord: "Am7", notes: "CHORD:Am7/8@5-1[Down], CHORD:Am7/8~@5-1[Up], ~CHORD:Am7/8@5-1, CHORD:Am7/8@5-1[Up], R/h" },
                { chord: "Em7", notes: "CHORD:Em7/8@all[Down], CHORD:Em7/8~@all[Up], ~CHORD:Em7/8@all, CHORD:Em7/8@all[Up], R/h" },
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], R/h" },
                { chord: "C", notes: "CHORD:C/8@5-1[Down], CHORD:C/8~@5-1[Up], ~CHORD:C/8@5-1, CHORD:C/8@5-1[Up], R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyc-5",
              title: "Key of C Chords #5: C - Em - Am - Dm (p. 39)",
              description: "Lesson Book p. 39 Key of C #5: Strumming Pattern #1 through C, Em, Am, Dm.",
              pdfPage: 39,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of C Chords", "Pattern #1"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/8@5-1[Down], CHORD:C/8~@5-1[Up], ~CHORD:C/8@5-1, CHORD:C/8@5-1[Up], CHORD:C/q@5-1[Down]" },
                { chord: "Em", notes: "CHORD:Em/q@all[Down], CHORD:Em/8@all[Down], CHORD:Em/8~@all[Up], ~CHORD:Em/8@all, CHORD:Em/8@all[Up], CHORD:Em/q@all[Down]" },
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], CHORD:Am/8@5-1[Down], CHORD:Am/8~@5-1[Up], ~CHORD:Am/8@5-1, CHORD:Am/8@5-1[Up], CHORD:Am/q@5-1[Down]" },
                { chord: "Dm", notes: "CHORD:Dm/q@4-1[Down], CHORD:Dm/8@4-1[Down], CHORD:Dm/8~@4-1[Up], ~CHORD:Dm/8@4-1, CHORD:Dm/8@4-1[Up], CHORD:Dm/q@4-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyc-6",
              title: "Key of C Chords #6: C - Am7 - G - G7 (p. 39)",
              description: "Lesson Book p. 39 Key of C #6: Syncopated eighth-rest upbeat feel through C, Am7, G, G7.",
              pdfPage: 39,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of C Chords", "Rest Syncopation"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], R/8, CHORD:C/8@5-1[Up], R/h" },
                { chord: "Am7", notes: "CHORD:Am7/q@5-1[Down], R/8, CHORD:Am7/8@5-1[Up], R/h" },
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8@all[Up], R/q, CHORD:G/8@all[Down], CHORD:G/8@all[Up], R/q" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], R/8, CHORD:G7/8@all[Up], R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyg-1",
              title: "Key of G Chords #1: G - Am - C - D7 (p. 40)",
              description: "Lesson Book p. 40 Key of G #1: Basic Strumming Pattern #1 across G, Am, C, D7.",
              pdfPage: 40,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of G Chords", "Pattern #1"],
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], CHORD:G/q@all[Down]" },
                { chord: "Am", notes: "CHORD:Am/q@5-1[Down], CHORD:Am/8@5-1[Down], CHORD:Am/8~@5-1[Up], ~CHORD:Am/8@5-1, CHORD:Am/8@5-1[Up], CHORD:Am/q@5-1[Down]" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/8@5-1[Down], CHORD:C/8~@5-1[Up], ~CHORD:C/8@5-1, CHORD:C/8@5-1[Up], CHORD:C/q@5-1[Down]" },
                { chord: "D7", notes: "CHORD:D7/q@4-1[Down], CHORD:D7/8@4-1[Down], CHORD:D7/8~@4-1[Up], ~CHORD:D7/8@4-1, CHORD:D7/8@4-1[Up], CHORD:D7/q@4-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyg-2",
              title: "Key of G Chords #2: G - Em - Am7 - Dsus (p. 40)",
              description: "Lesson Book p. 40 Key of G #2: Four eighths, R/8 + 8[Up], R/q across G, Em, Am7, Dsus.",
              pdfPage: 40,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of G Chords", "Upbeat Eighth Syncopation"],
              measures: [
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/8@all[Down], CHORD:G/8@all[Up], R/8, CHORD:G/8@all[Up], R/q" },
                { chord: "Em", notes: "CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], CHORD:Em/8@all[Down], CHORD:Em/8@all[Up], R/8, CHORD:Em/8@all[Up], R/q" },
                { chord: "Am7", notes: "CHORD:Am7/8@5-1[Down], CHORD:Am7/8@5-1[Up], CHORD:Am7/8@5-1[Down], CHORD:Am7/8@5-1[Up], R/8, CHORD:Am7/8@5-1[Up], R/q" },
                { chord: "Dsus", notes: "CHORD:Dsus/8@4-1[Down], CHORD:Dsus/8@4-1[Up], CHORD:Dsus/8@4-1[Down], CHORD:Dsus/8@4-1[Up], R/8, CHORD:Dsus/8@4-1[Up], R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyg-3",
              title: "Key of G Chords #3: G - Em7 - Am - D (p. 40)",
              description: "Lesson Book p. 40 Key of G #3: Strumming Pattern #2 across G, Em7, Am, D.",
              pdfPage: 40,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of G Chords", "Pattern #2"],
              measures: [
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], CHORD:G/q@all[Down]" },
                { chord: "Em7", notes: "CHORD:Em7/8@all[Down], CHORD:Em7/8@all[Up], CHORD:Em7/8@all[Down], CHORD:Em7/8~@all[Up], ~CHORD:Em7/8@all, CHORD:Em7/8@all[Up], CHORD:Em7/q@all[Down]" },
                { chord: "Am", notes: "CHORD:Am/8@5-1[Down], CHORD:Am/8@5-1[Up], CHORD:Am/8@5-1[Down], CHORD:Am/8~@5-1[Up], ~CHORD:Am/8@5-1, CHORD:Am/8@5-1[Up], CHORD:Am/q@5-1[Down]" },
                { chord: "D", notes: "CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], CHORD:D/8@4-1[Down], CHORD:D/8~@4-1[Up], ~CHORD:D/8@4-1, CHORD:D/8@4-1[Up], CHORD:D/q@4-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyg-4",
              title: "Key of G Chords #4: Em - Am7 - Dsus - D7 (p. 40)",
              description: "Lesson Book p. 40 Key of G #4: Down-Up, (tie) Up + half rest through Em, Am7, Dsus, D7.",
              pdfPage: 40,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of G Chords", "Half Rest Prep"],
              measures: [
                { chord: "Em", notes: "CHORD:Em/8@all[Down], CHORD:Em/8~@all[Up], ~CHORD:Em/8@all, CHORD:Em/8@all[Up], R/h" },
                { chord: "Am7", notes: "CHORD:Am7/8@5-1[Down], CHORD:Am7/8~@5-1[Up], ~CHORD:Am7/8@5-1, CHORD:Am7/8@5-1[Up], R/h" },
                { chord: "Dsus", notes: "CHORD:Dsus/8@4-1[Down], CHORD:Dsus/8~@4-1[Up], ~CHORD:Dsus/8@4-1, CHORD:Dsus/8@4-1[Up], R/h" },
                { chord: "D7", notes: "CHORD:D7/8@4-1[Down], CHORD:D7/8~@4-1[Up], ~CHORD:D7/8@4-1, CHORD:D7/8@4-1[Up], R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyg-5",
              title: "Key of G Chords #5: G - D - Em - C (p. 40)",
              description: "Lesson Book p. 40 Key of G #5: Classic pop/rock I-V-vi-IV progression with Pattern #1.",
              pdfPage: 40,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["I-V-vi-IV", "Pattern #1"],
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], CHORD:G/q@all[Down]" },
                { chord: "D", notes: "CHORD:D/q@4-1[Down], CHORD:D/8@4-1[Down], CHORD:D/8~@4-1[Up], ~CHORD:D/8@4-1, CHORD:D/8@4-1[Up], CHORD:D/q@4-1[Down]" },
                { chord: "Em", notes: "CHORD:Em/q@all[Down], CHORD:Em/8@all[Down], CHORD:Em/8~@all[Up], ~CHORD:Em/8@all, CHORD:Em/8@all[Up], CHORD:Em/q@all[Down]" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/8@5-1[Down], CHORD:C/8~@5-1[Up], ~CHORD:C/8@5-1, CHORD:C/8@5-1[Up], CHORD:C/q@5-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyg-6",
              title: "Key of G Chords #6: G - Em7 - Am7/D7 - G (p. 40)",
              description: "Lesson Book p. 40 Key of G #6: Syncopated rest entries plus rapid split-bar Am7 -> D7 cadence.",
              pdfPage: 40,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of G Chords", "Split-Bar Cadence"],
              measures: [
                { chord: "G", notes: "CHORD:G/q@all[Down], R/8, CHORD:G/8@all[Up], R/h" },
                { chord: "Em7", notes: "CHORD:Em7/q@all[Down], R/8, CHORD:Em7/8@all[Up], R/h" },
                { chord: "Am7", notes: "CHORD:Am7/8@5-1[Down], CHORD:Am7/8@5-1[Up], R/q, CHORD:D7/8@4-1[Down]!D7, CHORD:D7/8@4-1[Up], R/q" },
                { chord: "G", notes: "CHORD:G/q@all[Down], R/8, CHORD:G/8@all[Up], R/h" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyd-1",
              title: "Key of D Chords #1: D - Em - G - A (p. 40)",
              description: "Lesson Book p. 40 Key of D #1: Strumming Pattern #1 through D, Em, G, A.",
              pdfPage: 40,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of D Chords", "Pattern #1"],
              measures: [
                { chord: "D", notes: "CHORD:D/q@4-1[Down], CHORD:D/8@4-1[Down], CHORD:D/8~@4-1[Up], ~CHORD:D/8@4-1, CHORD:D/8@4-1[Up], CHORD:D/q@4-1[Down]" },
                { chord: "Em", notes: "CHORD:Em/q@all[Down], CHORD:Em/8@all[Down], CHORD:Em/8~@all[Up], ~CHORD:Em/8@all, CHORD:Em/8@all[Up], CHORD:Em/q@all[Down]" },
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], CHORD:G/q@all[Down]" },
                { chord: "A", notes: "CHORD:A/q@5-1[Down], CHORD:A/8@5-1[Down], CHORD:A/8~@5-1[Up], ~CHORD:A/8@5-1, CHORD:A/8@5-1[Up], CHORD:A/q@5-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyd-2",
              title: "Key of D Chords #2: D7 - Em7 - A7 - G7 (p. 40)",
              description: "Lesson Book p. 40 Key of D #2: Quarter, Down-Up, tied Beat 2& into Half-Diamond across D7, Em7, A7, G7.",
              pdfPage: 40,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of D Chords", "Seventh Chords"],
              measures: [
                { chord: "D7", notes: "CHORD:D7/q@4-1[Down], CHORD:D7/8@4-1[Down], CHORD:D7/8~@4-1[Up], ~CHORD:D7/h@4-1" },
                { chord: "Em7", notes: "CHORD:Em7/q@all[Down], CHORD:Em7/8@all[Down], CHORD:Em7/8~@all[Up], ~CHORD:Em7/h@all" },
                { chord: "A7", notes: "CHORD:A7/q@5-1[Down], CHORD:A7/8@5-1[Down], CHORD:A7/8~@5-1[Up], ~CHORD:A7/h@5-1" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/8@all[Down], CHORD:G7/8~@all[Up], ~CHORD:G7/h@all" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyd-3",
              title: "Key of D Chords #3: D - G - Asus - A (p. 40)",
              description: "Lesson Book p. 40 Key of D #3: Strumming Pattern #2 through D, G, Asus, A.",
              pdfPage: 40,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of D Chords", "Asus", "Pattern #2"],
              measures: [
                { chord: "D", notes: "CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], CHORD:D/8@4-1[Down], CHORD:D/8~@4-1[Up], ~CHORD:D/8@4-1, CHORD:D/8@4-1[Up], CHORD:D/q@4-1[Down]" },
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], CHORD:G/q@all[Down]" },
                { chord: "Asus", notes: "CHORD:Asus/8@5-1[Down], CHORD:Asus/8@5-1[Up], CHORD:Asus/8@5-1[Down], CHORD:Asus/8~@5-1[Up], ~CHORD:Asus/8@5-1, CHORD:Asus/8@5-1[Up], CHORD:Asus/q@5-1[Down]" },
                { chord: "A", notes: "CHORD:A/8@5-1[Down], CHORD:A/8@5-1[Up], CHORD:A/8@5-1[Down], CHORD:A/8~@5-1[Up], ~CHORD:A/8@5-1, CHORD:A/8@5-1[Up], CHORD:A/q@5-1[Down]" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyd-4",
              title: "Key of D Chords #4: D - A7 - Em7 - G (p. 41)",
              description: "Lesson Book p. 41 Key of D #4: Strumming Pattern #2 across D, A7, Em7, G.",
              pdfPage: 41,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of D Chords", "Pattern #2"],
              measures: [
                { chord: "D", notes: "CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], CHORD:D/8@4-1[Down], CHORD:D/8~@4-1[Up], ~CHORD:D/8@4-1, CHORD:D/8@4-1[Up], CHORD:D/q@4-1[Down]", repeatStart: true },
                { chord: "A7", notes: "CHORD:A7/8@5-1[Down], CHORD:A7/8@5-1[Up], CHORD:A7/8@5-1[Down], CHORD:A7/8~@5-1[Up], ~CHORD:A7/8@5-1, CHORD:A7/8@5-1[Up], CHORD:A7/q@5-1[Down]" },
                { chord: "Em7", notes: "CHORD:Em7/8@all[Down], CHORD:Em7/8@all[Up], CHORD:Em7/8@all[Down], CHORD:Em7/8~@all[Up], ~CHORD:Em7/8@all, CHORD:Em7/8@all[Up], CHORD:Em7/q@all[Down]" },
                { chord: "G", notes: "CHORD:G/8@all[Down], CHORD:G/8@all[Up], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], CHORD:G/q@all[Down]", repeatEnd: true }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyd-5",
              title: "Key of D Chords #5: Em - G - Asus - D (p. 41)",
              description: "Lesson Book p. 41 Key of D #5: Strumming Pattern #1 across Em, G, Asus, D.",
              pdfPage: 41,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of D Chords", "Pattern #1"],
              measures: [
                { chord: "Em", notes: "CHORD:Em/q@all[Down], CHORD:Em/8@all[Down], CHORD:Em/8~@all[Up], ~CHORD:Em/8@all, CHORD:Em/8@all[Up], CHORD:Em/q@all[Down]", repeatStart: true },
                { chord: "G", notes: "CHORD:G/q@all[Down], CHORD:G/8@all[Down], CHORD:G/8~@all[Up], ~CHORD:G/8@all, CHORD:G/8@all[Up], CHORD:G/q@all[Down]" },
                { chord: "Asus", notes: "CHORD:Asus/q@5-1[Down], CHORD:Asus/8@5-1[Down], CHORD:Asus/8~@5-1[Up], ~CHORD:Asus/8@5-1, CHORD:Asus/8@5-1[Up], CHORD:Asus/q@5-1[Down]" },
                { chord: "D", notes: "CHORD:D/q@4-1[Down], CHORD:D/8@4-1[Down], CHORD:D/8~@4-1[Up], ~CHORD:D/8@4-1, CHORD:D/8@4-1[Up], CHORD:D/q@4-1[Down]", repeatEnd: true }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-keyd-6",
              title: "Key of D Chords #6: D - G | A - G Quick Split-Bar Switches (p. 41)",
              description: "Lesson Book p. 41 Key of D #6: Two chords per measure with eighth-rest syncopation (D-G | A-G | D-G | A-G).",
              pdfPage: 41,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Key of D Chords", "Split-Bar Switching"],
              measures: [
                { chord: "D", notes: "CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], CHORD:D/q@4-1[Down], R/8, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]", repeatStart: true },
                { chord: "A", notes: "CHORD:A/8@5-1[Down], CHORD:A/8@5-1[Up], CHORD:A/q@5-1[Down], R/8, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]" },
                { chord: "D", notes: "CHORD:D/8@4-1[Down], CHORD:D/8@4-1[Up], CHORD:D/q@4-1[Down], R/8, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]" },
                { chord: "A", notes: "CHORD:A/8@5-1[Down], CHORD:A/8@5-1[Up], CHORD:A/q@5-1[Down], R/8, CHORD:G/8@all[Up]!G, CHORD:G/q@all[Down]", repeatEnd: true }
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs - Melody & Chords (Lesson Book p. 41-42)",
          pdfPage: 41,
          exercises: [
            buildExerciseFromCurriculum({
              id: "lb-s6-song-scarborough-mel",
              keySignature: "G",
              title: "Song: Scarborough Fair - Full Arrangement (p. 41, CD #2 Tracks 8-10)",
              description: "Lesson Book p. 41: Full 20-bar 3/4 Dorian arrangement in E minor (F# throughout, C# in m. 8) with Em, Em7, D, G, A chords.",
              pdfPage: 41,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 72,
              goalBpm: 98,
              concepts: ["Em & Em7", "3/4 Strumming Pattern", "Ties"],
              measures: [
                { chord: "Em", notes: "E3/h@4:2, E3/q@4:2" },
                { chord: "Em7", notes: "B3/8@2:0, B3/8~@2:0, ~B3/q@2:0, B3/q@2:0" },
                { chord: "D", notes: "F#3/q.@4:4, G3/8@3:0, F#3/q@4:4" },
                { chord: "Em", notes: "E3/h.~@4:2" },
                { chord: "Em7", notes: "~E3/h.@4:2" },
                { chord: "G", notes: "R/q, B3/q@2:0, D4/q@2:3" },
                { chord: "Em", notes: "D4/h@2:3, B3/q@2:0" },
                { chord: "A", notes: "B3/q@2:0, C#4/q@2:2, A3/q@3:2" },
                { chord: "Em7", notes: "B3/h.@2:0" },
                { chord: "Em", notes: "B3/q@2:0, R/q, E4/q@1:0" },
                { chord: "Em", notes: "E4/h@1:0, E4/q@1:0" },
                { chord: "G", notes: "D4/h@2:3, B3/8@2:0, B3/8@2:0" },
                { chord: "Em", notes: "B3/q@2:0, A3/q@3:2, G3/q@3:0" },
                { chord: "D", notes: "F#3/8@4:4, D3/8~@4:0, ~D3/h~@4:0" },
                { chord: "D", notes: "~D3/h.@4:0" },
                { chord: "Em", notes: "E3/h@4:2, B3/q@2:0" },
                { chord: "A", notes: "A3/h@3:2, G3/q@3:0" },
                { chord: "D", notes: "F#3/q@4:4, E3/q@4:2, D3/q@4:0" },
                { chord: "Em", notes: "E3/h.~@4:2" },
                { chord: "Em", notes: "~E3/h.@4:2" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-song-greensleeves-mel",
              title: "Song: Greensleeves - Full Arrangement (p. 42, CD #2 Tracks 11-13)",
              description: "Lesson Book p. 42: Full 33-bar 3/4 arrangement with Am7, D7, G, Em, Am, E7, C chords (starts on Beat 3 pickup A3).",
              pdfPage: 42,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Am7, E7, D7 Chords", "Pickup Bar", "3/4 Waltz"],
              measures: [
                "R/h, A3/q@3:2",
                { chord: "Am7", notes: "C4/h@2:1, D4/q@2:3" },
                { chord: "D7", notes: "E4/q.@1:0, F#4/8@1:2, E4/q@1:0" },
                { chord: "G", notes: "D4/h@2:3, B3/q@2:0" },
                { chord: "Em", notes: "G3/q.@3:0, A3/8@3:2, B3/q@2:0" },
                { chord: "Am7", notes: "C4/h@2:1, A3/q@3:2" },
                { chord: "Am7", notes: "A3/q.@3:2, G3/8@3:0, A3/q@3:2" },
                { chord: "Em", notes: "B3/h@2:0, G3/q@3:0" },
                { chord: "Em", notes: "E3/h@4:2, A3/q@3:2" },
                { chord: "Am7", notes: "C4/h@2:1, D4/q@2:3" },
                { chord: "D7", notes: "E4/q.@1:0, F#4/8@1:2, E4/q@1:0" },
                { chord: "G", notes: "D4/h@2:3, B3/q@2:0" },
                { chord: "Em", notes: "G3/q.@3:0, A3/8@3:2, B3/q@2:0" },
                { chord: "Am", notes: "C4/q@2:1, B3/q@2:0, A3/q@3:2" },
                { chord: "E7", notes: "G#3/q@3:1, F#3/q@4:4, G#3/q@3:1" },
                { chord: "Am", notes: "A3/h.@3:2" },
                { chord: "Am", notes: "A3/h.@3:2" },
                { chord: "C", notes: "G4/h.@1:3" },
                { chord: "C", notes: "G4/q@1:3, F#4/q@1:2, E4/q@1:0" },
                { chord: "G", notes: "D4/h@2:3, B3/q@2:0" },
                { chord: "Em", notes: "G3/q.@3:0, A3/8@3:2, B3/q@2:0" },
                { chord: "Am7", notes: "C4/h@2:1, A3/q@3:2" },
                { chord: "Am7", notes: "A3/q.@3:2, G3/8@3:0, A3/q@3:2" },
                { chord: "Em", notes: "B3/h@2:0, G3/q@3:0" },
                { chord: "Em", notes: "E3/h.@4:2" },
                { chord: "C", notes: "G4/h.@1:3" },
                { chord: "C", notes: "G4/q@1:3, F#4/q@1:2, E4/q@1:0" },
                { chord: "G", notes: "D4/h@2:3, B3/q@2:0" },
                { chord: "Em", notes: "G3/q.@3:0, A3/8@3:2, B3/q@2:0" },
                { chord: "Am", notes: "C4/q@2:1, B3/q@2:0, A3/q@3:2" },
                { chord: "E7", notes: "G#3/q@3:1, F#3/q@4:4, G#3/q@3:1" },
                { chord: "Am", notes: "A3/h.~@3:2" },
                { chord: "Am", notes: "~A3/h@3:2, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "lb-s6-song-wind-bound",
              keySignature: "G",
              title: "Song: Island Groove (p. 42, CD #2 Tracks 14-16)",
              description: "Lesson Book p. 42: Upbeat tied 4/4 groove in G (F# in Key Signature; syncopated ties across Beat 2& to Beat 3) using G & D7.",
              pdfPage: 42,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 80,
              goalBpm: 112,
              concepts: ["Tied Syncopation", "G & D7 Groove"],
              measures: [
                { chord: "G", notes: "D4/8@2:3, D4/8@2:3, B3/8@2:0, D4/8~@2:3, ~D4/8@2:3, D4/8@2:3, B3/q@2:0", repeatStart: true },
                { chord: "D7", notes: "C4/8@2:1, A3/8@3:2, F#3/8@4:4, D3/8~@4:0, ~D3/h@4:0" },
                { chord: "G", notes: "D4/8@2:3, D4/8@2:3, B3/8@2:0, D4/8~@2:3, ~D4/8@2:3, D4/8@2:3, B3/q@2:0" },
                { chord: "D7", notes: "A3/8@3:2, G3/8@3:0, A3/q@3:2, G3/q@3:0!G, R/q", repeatEnd: true },
                { chord: "G", notes: "G4/8@1:3, F#4/8@1:2, D4/8@2:3, D4/8~@2:3, ~D4/h@2:3", repeatStart: true },
                { chord: "G", notes: "B3/8@2:0, A3/8@3:2, B3/8@2:0, D4/8~@2:3, ~D4/h@2:3" },
                { chord: "G", notes: "G4/8@1:3, F#4/8@1:2, D4/8@2:3, D4/8~@2:3, ~D4/8@2:3, B3/8@2:0, G3/8@3:0, A3/8@3:2" },
                { chord: "D7", notes: "C4/8@2:1, B3/8@2:0, A3/q@3:2, G3/q@3:0!G, R/q", repeatEnd: true },
                { chord: "G", notes: "B3/8@2:0, D4/8@2:3, B3/8@2:0, G4/8~@1:3, ~G4/h@1:3", repeatStart: true },
                { chord: "G", notes: "E4/8@1:0, G4/8@1:3, D4/8@2:3, D4/8~@2:3, ~D4/h@2:3" },
                { chord: "G", notes: "B3/8@2:0, B3/8~@2:0, ~B3/8@2:0, D4/8~@2:3, ~D4/8@2:3, E4/8~@1:0, ~E4/8@1:0, D4/8@2:3" },
                { chord: "D7", notes: "F#4/8@1:2, D4/8@2:3, F#4/q@1:2, G4/q@1:3!G, R/q", repeatEnd: true }
              ]
            })
          ]
        }
      ]
    }
  ],

  bonusWorkshop: [
    {
      sessionNumber: 1,
      sessionTitle: "Workshop 1: Starting Off Right",
      sessionSubtitle: "Finger Exercises 1–3, Alternating Finger Exercise & C/G7 Chords (Bonus Book p. 5–9)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Finger Exercise 1 Across All 6 Strings (Bonus Book p. 5)",
          pdfPage: 5,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w1-fe1-s1",
              title: "Finger Exercise 1 on String 1 (1-1-1-1 2-2-2-2 3-3-3-3 4-4-4-4, p. 5)",
              description: "Bonus Book p. 5: Down-Up-Down-Up alternate picking on the 1st string. Repeat across Strings 2–6.",
              pdfPage: 5,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 92,
              concepts: ["Alternate Picking", "Finger Control"],
              measures: [
                "F4/q@1:1[Down], F4/q@1:1[Up], F4/q@1:1[Down], F4/q@1:1[Up]",
                "F#4/q@1:2[Down], F#4/q@1:2[Up], F#4/q@1:2[Down], F#4/q@1:2[Up]",
                "G4/q@1:3[Down], G4/q@1:3[Up], G4/q@1:3[Down], G4/q@1:3[Up]",
                "G#4/q@1:4[Down], G#4/q@1:4[Up], G#4/q@1:4[Down], G#4/q@1:4[Up]",
                "G4/q@1:3[Down], G4/q@1:3[Up], G4/q@1:3[Down], G4/q@1:3[Up]",
                "F#4/q@1:2[Down], F#4/q@1:2[Up], F#4/q@1:2[Down], F#4/q@1:2[Up]",
                "F4/q@1:1[Down], F4/q@1:1[Up], F4/q@1:1[Down], F4/q@1:1[Up]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w1-fe1-s2",
              title: "Finger Exercise 1 on String 2 (p. 5)",
              description: "Bonus Book p. 5: Finger Exercise 1 on the 2nd (B) string.",
              pdfPage: 5,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 92,
              concepts: ["2nd String", "Alternate Picking"],
              measures: [
                "C4/q@2:1[Down], C4/q@2:1[Up], C4/q@2:1[Down], C4/q@2:1[Up]",
                "C#4/q@2:2[Down], C#4/q@2:2[Up], C#4/q@2:2[Down], C#4/q@2:2[Up]",
                "D4/q@2:3[Down], D4/q@2:3[Up], D4/q@2:3[Down], D4/q@2:3[Up]",
                "D#4/q@2:4[Down], D#4/q@2:4[Up], D#4/q@2:4[Down], D#4/q@2:4[Up]",
                "D4/q@2:3[Down], D4/q@2:3[Up], D4/q@2:3[Down], D4/q@2:3[Up]",
                "C#4/q@2:2[Down], C#4/q@2:2[Up], C#4/q@2:2[Down], C#4/q@2:2[Up]",
                "C4/q@2:1[Down], C4/q@2:1[Up], C4/q@2:1[Down], C4/q@2:1[Up]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w1-fe1-s3",
              title: "Finger Exercise 1 on String 3 (p. 5)",
              description: "Bonus Book p. 5: Finger Exercise 1 on the 3rd (G) string.",
              pdfPage: 5,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 92,
              concepts: ["3rd String", "Alternate Picking"],
              measures: [
                "G#3/q@3:1[Down], G#3/q@3:1[Up], G#3/q@3:1[Down], G#3/q@3:1[Up]",
                "A3/q@3:2[Down], A3/q@3:2[Up], A3/q@3:2[Down], A3/q@3:2[Up]",
                "A#3/q@3:3[Down], A#3/q@3:3[Up], A#3/q@3:3[Down], A#3/q@3:3[Up]",
                "B3/q@3:4[Down], B3/q@3:4[Up], B3/q@3:4[Down], B3/q@3:4[Up]",
                "A#3/q@3:3[Down], A#3/q@3:3[Up], A#3/q@3:3[Down], A#3/q@3:3[Up]",
                "A3/q@3:2[Down], A3/q@3:2[Up], A3/q@3:2[Down], A3/q@3:2[Up]",
                "G#3/q@3:1[Down], G#3/q@3:1[Up], G#3/q@3:1[Down], G#3/q@3:1[Up]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w1-fe1-s4",
              title: "Finger Exercise 1 on String 4 (p. 5)",
              description: "Bonus Book p. 5: Finger Exercise 1 on the 4th (D) string.",
              pdfPage: 5,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 92,
              concepts: ["4th String", "Alternate Picking"],
              measures: [
                "D#3/q@4:1[Down], D#3/q@4:1[Up], D#3/q@4:1[Down], D#3/q@4:1[Up]",
                "E3/q@4:2[Down], E3/q@4:2[Up], E3/q@4:2[Down], E3/q@4:2[Up]",
                "F3/q@4:3[Down], F3/q@4:3[Up], F3/q@4:3[Down], F3/q@4:3[Up]",
                "F#3/q@4:4[Down], F#3/q@4:4[Up], F#3/q@4:4[Down], F#3/q@4:4[Up]",
                "F3/q@4:3[Down], F3/q@4:3[Up], F3/q@4:3[Down], F3/q@4:3[Up]",
                "E3/q@4:2[Down], E3/q@4:2[Up], E3/q@4:2[Down], E3/q@4:2[Up]",
                "D#3/q@4:1[Down], D#3/q@4:1[Up], D#3/q@4:1[Down], D#3/q@4:1[Up]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w1-fe1-s5",
              title: "Finger Exercise 1 on String 5 (p. 5)",
              description: "Bonus Book p. 5: Finger Exercise 1 on the 5th (A) string.",
              pdfPage: 5,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 92,
              concepts: ["5th String", "Alternate Picking"],
              measures: [
                "A#2/q@5:1[Down], A#2/q@5:1[Up], A#2/q@5:1[Down], A#2/q@5:1[Up]",
                "B2/q@5:2[Down], B2/q@5:2[Up], B2/q@5:2[Down], B2/q@5:2[Up]",
                "C3/q@5:3[Down], C3/q@5:3[Up], C3/q@5:3[Down], C3/q@5:3[Up]",
                "C#3/q@5:4[Down], C#3/q@5:4[Up], C#3/q@5:4[Down], C#3/q@5:4[Up]",
                "C3/q@5:3[Down], C3/q@5:3[Up], C3/q@5:3[Down], C3/q@5:3[Up]",
                "B2/q@5:2[Down], B2/q@5:2[Up], B2/q@5:2[Down], B2/q@5:2[Up]",
                "A#2/q@5:1[Down], A#2/q@5:1[Up], A#2/q@5:1[Down], A#2/q@5:1[Up]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w1-fe1-s6",
              title: "Finger Exercise 1 on String 6 (p. 5)",
              description: "Bonus Book p. 5: Finger Exercise 1 on the 6th (Low E) string.",
              pdfPage: 5,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 92,
              concepts: ["6th String", "Alternate Picking"],
              measures: [
                "F2/q@6:1[Down], F2/q@6:1[Up], F2/q@6:1[Down], F2/q@6:1[Up]",
                "F#2/q@6:2[Down], F#2/q@6:2[Up], F#2/q@6:2[Down], F#2/q@6:2[Up]",
                "G2/q@6:3[Down], G2/q@6:3[Up], G2/q@6:3[Down], G2/q@6:3[Up]",
                "G#2/q@6:4[Down], G#2/q@6:4[Up], G#2/q@6:4[Down], G#2/q@6:4[Up]",
                "G2/q@6:3[Down], G2/q@6:3[Up], G2/q@6:3[Down], G2/q@6:3[Up]",
                "F#2/q@6:2[Down], F#2/q@6:2[Up], F#2/q@6:2[Down], F#2/q@6:2[Up]",
                "F2/q@6:1[Down], F2/q@6:1[Up], F2/q@6:1[Down], F2/q@6:1[Up]"
              ]
            })
          ]
        },
        {
          topicTitle: "Finger Exercises 2, 3 & Alternating Finger Exercise (Bonus Book p. 6-8)",
          pdfPage: 6,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w1-fe2",
              title: "Finger Exercise 2: Two Picks Per Finger (1-1 2-2 3-3 4-4, p. 6)",
              description: "Bonus Book p. 6: Smooth Down-Up picking twice per finger across 1-1 2-2 3-3 4-4 3-3 2-2 1-1 on all 6 strings.",
              pdfPage: 6,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 92,
              concepts: ["Down-Up Picking", "Finger Independence"],
              measures: [
                "F4/q@1:1[Down], F4/q@1:1[Up], F#4/q@1:2[Down], F#4/q@1:2[Up]",
                "G4/q@1:3[Down], G4/q@1:3[Up], G#4/q@1:4[Down], G#4/q@1:4[Up]",
                "G4/q@1:3[Down], G4/q@1:3[Up], F#4/q@1:2[Down], F#4/q@1:2[Up]",
                "F4/h@1:1[Down], F4/h@1:1[Up]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w1-fe3",
              title: "Finger Exercise 3: One Pick Per Finger (1-2-3-4-3-2-1, All Down, p. 7)",
              description: "Bonus Book p. 7: All downstrokes, one note per finger (1-2-3-4-3-2-1). Repeat on all 6 strings.",
              pdfPage: 7,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 96,
              concepts: ["All Downstrokes", "Control"],
              measures: [
                "F4/q@1:1[Down], F#4/q@1:2[Down], G4/q@1:3[Down], G#4/q@1:4[Down]",
                "G4/q@1:3[Down], F#4/q@1:2[Down], F4/h@1:1[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w1-alt",
              title: "Alternating Finger Exercise: Pick Each Four Times (1-3-2-4, p. 8)",
              description: "Bonus Book p. 8: Finger pattern 1-1-1-1 3-3-3-3 2-2-2-2 4-4-4-4 with Down-Up-Down-Up picking across all strings.",
              pdfPage: 8,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 90,
              concepts: ["Alternating Fingers (1-3-2-4)", "Down-Up-Down-Up"],
              measures: [
                "F4/q@1:1[Down], F4/q@1:1[Up], F4/q@1:1[Down], F4/q@1:1[Up]",
                "G4/q@1:3[Down], G4/q@1:3[Up], G4/q@1:3[Down], G4/q@1:3[Up]",
                "F#4/q@1:2[Down], F#4/q@1:2[Up], F#4/q@1:2[Down], F#4/q@1:2[Up]",
                "G#4/q@1:4[Down], G#4/q@1:4[Up], G#4/q@1:4[Down], G#4/q@1:4[Up]",
                "F4/q@1:1[Down], F4/q@1:1[Up], F4/q@1:1[Down], F4/q@1:1[Up]",
                "G4/q@1:3[Down], G4/q@1:3[Up], G4/q@1:3[Down], G4/q@1:3[Up]",
                "F#4/q@1:2[Down], F#4/q@1:2[Up], F#4/q@1:2[Down], F#4/q@1:2[Up]",
                "G#4/q@1:4[Down], G#4/q@1:4[Up], G#4/q@1:4[Down], G#4/q@1:4[Up]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w1-alt-2",
              title: "Alternating Finger Exercise: Pick Each Two Times (1-3-2-4, p. 8)",
              description: "Bonus Book p. 8 middle: Finger pattern 1-1 3-3 2-2 4-4 1-1 3-3 2-2 4-4 with Down-Up alternate picking across all strings.",
              pdfPage: 8,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 92,
              concepts: ["1-3-2-4 Dexterity", "Down-Up Picking"],
              measures: [
                "F4/q@1:1[Down], F4/q@1:1[Up], G4/q@1:3[Down], G4/q@1:3[Up]",
                "F#4/q@1:2[Down], F#4/q@1:2[Up], G#4/q@1:4[Down], G#4/q@1:4[Up]",
                "F4/q@1:1[Down], F4/q@1:1[Up], G4/q@1:3[Down], G4/q@1:3[Up]",
                "F#4/q@1:2[Down], F#4/q@1:2[Up], G#4/q@1:4[Down], G#4/q@1:4[Up]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w1-alt-3",
              title: "Alternating Finger Exercise: One Time Each (1-3-2-4 All Down, p. 8)",
              description: "Bonus Book p. 8 bottom: Pattern 1-3-2-4 1-3-2-4 with All Down Strokes across all strings.",
              pdfPage: 8,
              clef: "tab",
              notationMode: "tab",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 94,
              concepts: ["1-3-2-4 Dexterity", "All Down Strokes"],
              measures: [
                "F4/q@1:1[Down], G4/q@1:3[Down], F#4/q@1:2[Down], G#4/q@1:4[Down]",
                "F4/q@1:1[Down], G4/q@1:3[Down], F#4/q@1:2[Down], G#4/q@1:4[Down]"
              ]
            })
          ]
        },
        {
          topicTitle: "C & G7 Chord Exercise - Full Chords, 4-Note Chords & 3-Note Chords (Bonus Book p. 9)",
          pdfPage: 9,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w1-ch-speed",
              title: "C & G7 Chord Exercise (Full, 4-Note, or 3-Note Voicings, p. 9)",
              description: "Bonus Book p. 9: Practice 2 bars of C (4 strums per bar) switching smoothly to 2 bars of G7. Switch fretboard voicing between Full, 4-Note, and 3-Note shapes.",
              pdfPage: 9,
              clef: "treble",
              notationMode: "chord-rhythm",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 96,
              concepts: ["C & G7", "3-Note / 4-Note / Full Chords"],
              measures: [
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down]" },
                { chord: "C", notes: "CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down], CHORD:C/q@5-1[Down]" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down]" },
                { chord: "G7", notes: "CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down], CHORD:G7/q@all[Down]" }
              ]
            })
          ]
        }
      ]
    },
    {
      sessionNumber: 2,
      sessionTitle: "Workshop 2: 1st & 2nd Strings Reading",
      sessionSubtitle: "First String (p. 12-13), Second String (p. 14-15), Combined & Rests (p. 16-17), London Bridge & Skip To My Lou (p. 18-19)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "First String & More First String Exercises (Bonus Book p. 12-13)",
          pdfPage: 12,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w2-s1",
              title: "First String Exercise 1: Whole Notes (7 Bars: G, F, E, p. 12)",
              description: "Bonus Book p. 12 #1: 7 bars of whole notes reading G (3), F (1), and E (0) on the 1st string.",
              pdfPage: 12,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["1st String G, F, E", "Whole Notes"],
              measures: [
                "G4/w@1:3",
                "F4/w@1:1",
                "E4/w@1:0",
                "G4/w@1:3",
                "E4/w@1:0",
                "F4/w@1:1",
                "E4/w@1:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s1-ex2",
              title: "First String Exercise 2: Half Notes (4 Bars, p. 12)",
              description: "Bonus Book p. 12 #2: Half notes on G (3), E (0), F (1).",
              pdfPage: 12,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Half Notes", "1st String"],
              measures: [
                "G4/h@1:3, E4/h@1:0",
                "G4/h@1:3, E4/h@1:0",
                "F4/h@1:1, E4/h@1:0",
                "F4/h@1:1, G4/h@1:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s1-more",
              title: "First String Exercise 3 (5 Bars, p. 12)",
              description: "Bonus Book p. 12 #3: Quarter, half, and whole notes on Strings 1 (E, F, G).",
              pdfPage: 12,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Mixed Note Values", "1st String"],
              measures: [
                "E4/q@1:0, F4/q@1:1, G4/q@1:3, F4/q@1:1",
                "E4/q@1:0, F4/q@1:1, E4/h@1:0",
                "E4/q@1:0, G4/q@1:3, F4/q@1:1, F4/q@1:1",
                "E4/q@1:0, G4/q@1:3, F4/h@1:1",
                "E4/w@1:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s1-ex4",
              title: "First String Exercise 4 (6 Bars, p. 12)",
              description: "Bonus Book p. 12 #4: Rhythm mix on 1st String starting on half-note E4.",
              pdfPage: 12,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Mixed Note Values", "1st String"],
              measures: [
                "E4/h@1:0, G4/q@1:3, G4/q@1:3",
                "F4/q@1:1, F4/q@1:1, E4/h@1:0",
                "G4/q@1:3, E4/q@1:0, G4/h@1:3",
                "F4/q@1:1, F4/q@1:1, E4/h@1:0",
                "G4/q@1:3, F4/q@1:1, G4/q@1:3, F4/q@1:1",
                "G4/q@1:3, E4/q@1:0, G4/h@1:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s1-sr1",
              title: "More First String Exercise 1 (Sight-Reading, p. 13)",
              description: "Bonus Book p. 13 #1: Sight-reading without printed TAB on the 1st string (E, F, G).",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "1st String"],
              measures: [
                "E4/q@1:0, E4/q@1:0, E4/h@1:0",
                "F4/q@1:1, F4/q@1:1, F4/h@1:1",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0, F4/q@1:1",
                "E4/h@1:0, E4/h@1:0",
                "G4/q@1:3, E4/q@1:0, G4/q@1:3, E4/q@1:0",
                "G4/q@1:3, F4/q@1:1, E4/h@1:0",
                "E4/w@1:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s1-sr2",
              title: "More First String Exercise 2 (4 Bars, Sight-Reading, p. 13)",
              description: "Bonus Book p. 13 #2: Sight-reading without TAB on E, F, and G.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "1st String"],
              measures: [
                "F4/q@1:1, G4/q@1:3, E4/q@1:0, G4/q@1:3",
                "F4/h@1:1, E4/h@1:0",
                "F4/q@1:1, G4/h@1:3, F4/q@1:1",
                "F4/q@1:1, F4/q@1:1, E4/h@1:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s1-sr3",
              title: "More First String Exercise 3 (5 Bars, Sight-Reading, p. 13)",
              description: "Bonus Book p. 13 #3: Half & whole note sight-reading on the 1st string.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "1st String"],
              measures: [
                "E4/q@1:0, F4/q@1:1, E4/h@1:0",
                "E4/h@1:0, G4/h@1:3",
                "G4/w@1:3",
                "F4/q@1:1, F4/q@1:1, E4/h@1:0",
                "E4/w@1:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s1-sr4",
              title: "More First String Exercise 4 (6 Bars, Sight-Reading, p. 13)",
              description: "Bonus Book p. 13 #4: Quarter & half-note patterns on E, F, and G.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "1st String"],
              measures: [
                "E4/q@1:0, F4/q@1:1, E4/q@1:0, G4/q@1:3",
                "F4/q@1:1, E4/q@1:0, E4/h@1:0",
                "G4/q@1:3, F4/q@1:1, G4/q@1:3, E4/q@1:0",
                "G4/q@1:3, F4/q@1:1, G4/h@1:3",
                "E4/q@1:0, F4/q@1:1, G4/q@1:3, F4/q@1:1",
                "E4/w@1:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s1-sr5",
              title: "More First String Exercise 5 (6 Bars, Sight-Reading, p. 13)",
              description: "Bonus Book p. 13 #5: Half notes alternating with quarters on E, F, and G.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "1st String"],
              measures: [
                "E4/q@1:0, E4/h@1:0, E4/q@1:0",
                "G4/q@1:3, G4/h@1:3, E4/q@1:0",
                "G4/q@1:3, G4/q@1:3, F4/q@1:1, F4/q@1:1",
                "E4/h@1:0, E4/h@1:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s1-sr6",
              title: "More First String Exercise 6 (4 Bars, Sight-Reading, p. 13)",
              description: "Bonus Book p. 13 #6: Skips between E, F, and G ending on whole note E4.",
              pdfPage: 13,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "1st String"],
              measures: [
                "E4/q@1:0, G4/q@1:3, F4/q@1:1, G4/q@1:3",
                "E4/q@1:0, F4/q@1:1, E4/q@1:0, F4/q@1:1",
                "G4/q@1:3, E4/q@1:0, G4/q@1:3, E4/q@1:0",
                "E4/w@1:0"
              ]
            })
          ]
        },
        {
          topicTitle: "Second String & More Second String Exercises (Bonus Book p. 14-15)",
          pdfPage: 14,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w2-s2",
              title: "Second String Exercise 1: Whole Notes (7 Bars: D, B, C, p. 14)",
              description: "Bonus Book p. 14 #1: 7 bars of whole notes reading D (3), B (0), and C (1) on the 2nd string.",
              pdfPage: 14,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["2nd String D, B, C", "Whole Notes"],
              measures: [
                "D4/w@2:3",
                "B3/w@2:0",
                "C4/w@2:1",
                "D4/w@2:3",
                "C4/w@2:1",
                "B3/w@2:0",
                "C4/w@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s2-more",
              title: "Second String Exercises 2 & 3 (p. 14)",
              description: "Bonus Book p. 14 #2: 4-bar half-note drill on 2nd string (C, D, B).",
              pdfPage: 14,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["Half Notes", "2nd String"],
              measures: [
                "C4/h@2:1, D4/h@2:3",
                "C4/h@2:1, B3/h@2:0",
                "D4/h@2:3, D4/h@2:3",
                "B3/h@2:0, C4/h@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s2-ex3",
              title: "Second String Exercise 3 (5 Bars, p. 14)",
              description: "Bonus Book p. 14 #3: Quarter, half, and whole notes on B, C, D.",
              pdfPage: 14,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["2nd String Mixed Rhythm"],
              measures: [
                "C4/q@2:1, C4/q@2:1, D4/q@2:3, B3/q@2:0",
                "C4/q@2:1, B3/q@2:0, C4/h@2:1",
                "D4/h@2:3, D4/q@2:3, B3/q@2:0",
                "D4/q@2:3, D4/q@2:3, B3/q@2:0, B3/q@2:0",
                "C4/w@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s2-ex4",
              title: "Second String Exercise 4 (6 Bars, p. 14)",
              description: "Bonus Book p. 14 #4: Quarter and half-note combinations across B, C, and D.",
              pdfPage: 14,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["2nd String Mixed Rhythm"],
              measures: [
                "C4/q@2:1, D4/q@2:3, C4/q@2:1, B3/q@2:0",
                "C4/q@2:1, D4/q@2:3, C4/q@2:1, B3/q@2:0",
                "B3/q@2:0, D4/q@2:3, B3/q@2:0, D4/q@2:3",
                "C4/q@2:1, C4/q@2:1, C4/h@2:1",
                "D4/q@2:3, D4/q@2:3, B3/q@2:0, B3/q@2:0",
                "C4/h@2:1, D4/q@2:3, C4/q@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s2-sr1",
              title: "More Second String Exercise 1 (Sight-Reading, p. 15)",
              description: "Bonus Book p. 15 #1: Sight-reading without printed TAB on the 2nd string (B, C, D).",
              pdfPage: 15,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "2nd String"],
              measures: [
                "C4/q@2:1, C4/q@2:1, C4/h@2:1",
                "D4/q@2:3, D4/q@2:3, D4/h@2:3",
                "D4/q@2:3, C4/q@2:1, B3/q@2:0, C4/q@2:1",
                "B3/h@2:0, B3/h@2:0",
                "D4/q@2:3, B3/q@2:0, D4/q@2:3, B3/q@2:0",
                "D4/q@2:3, C4/q@2:1, B3/h@2:0",
                "C4/w@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s2-sr2",
              title: "More Second String Exercise 2 (4 Bars, Sight-Reading, p. 15)",
              description: "Bonus Book p. 15 #2: Sight-reading on 2nd string notes B, C, and D.",
              pdfPage: 15,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "2nd String"],
              measures: [
                "C4/q@2:1, D4/q@2:3, B3/q@2:0, D4/q@2:3",
                "C4/q@2:1, C4/q@2:1, B3/h@2:0",
                "D4/h@2:3, B3/h@2:0",
                "C4/q@2:1, D4/h@2:3, C4/q@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s2-sr3",
              title: "More Second String Exercise 3 (5 Bars, Sight-Reading, p. 15)",
              description: "Bonus Book p. 15 #3: Quarter, half, and whole note sight-reading on String 2.",
              pdfPage: 15,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "2nd String"],
              measures: [
                "C4/q@2:1, C4/q@2:1, B3/h@2:0",
                "B3/h@2:0, D4/h@2:3",
                "D4/w@2:3",
                "C4/q@2:1, C4/q@2:1, B3/h@2:0",
                "B3/w@2:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s2-sr4",
              title: "More Second String Exercise 4 (6 Bars, Sight-Reading, p. 15)",
              description: "Bonus Book p. 15 #4: Melodic contour reading on B, C, and D.",
              pdfPage: 15,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "2nd String"],
              measures: [
                "C4/q@2:1, D4/q@2:3, B3/q@2:0, D4/q@2:3",
                "B3/q@2:0, C4/q@2:1, B3/h@2:0",
                "D4/q@2:3, C4/q@2:1, D4/q@2:3, B3/q@2:0",
                "D4/q@2:3, C4/q@2:1, D4/h@2:3",
                "C4/q@2:1, C4/q@2:1, D4/q@2:3, C4/q@2:1",
                "B3/w@2:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s2-sr5",
              title: "More Second String Exercise 5 (4 Bars, Sight-Reading, p. 15)",
              description: "Bonus Book p. 15 #5: Half notes alternating with quarters on B, C, and D.",
              pdfPage: 15,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "2nd String"],
              measures: [
                "C4/q@2:1, B3/h@2:0, B3/q@2:0",
                "D4/q@2:3, D4/h@2:3, B3/q@2:0",
                "D4/q@2:3, D4/q@2:3, C4/q@2:1, C4/q@2:1",
                "B3/h@2:0, B3/h@2:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-s2-sr6",
              title: "More Second String Exercise 6 (4 Bars, Sight-Reading, p. 15)",
              description: "Bonus Book p. 15 #6: String 2 skips ending on whole note B3.",
              pdfPage: 15,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Sight-Reading", "2nd String"],
              measures: [
                "C4/q@2:1, D4/q@2:3, D4/q@2:3, B3/q@2:0",
                "C4/q@2:1, C4/q@2:1, D4/q@2:3, B3/q@2:0",
                "C4/q@2:1, D4/q@2:3, C4/q@2:1, D4/q@2:3",
                "B3/w@2:0"
              ]
            })
          ]
        },
        {
          topicTitle: "First & Second String Combined & Rests (Bonus Book p. 16-17)",
          pdfPage: 16,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w2-comb",
              title: "First & Second String Combined Exercise 1 (7 Bars, p. 16)",
              description: "Bonus Book p. 16 #1: Smooth crossing between 2nd string (B, C, D) and 1st string (E, F, G).",
              pdfPage: 16,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Strings 1 & 2 Combined", "String Crossing"],
              measures: [
                "C4/q@2:1, D4/q@2:3, E4/q@1:0, F4/q@1:1",
                "G4/q@1:3, G4/q@1:3, G4/h@1:3",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0, D4/q@2:3",
                "C4/q@2:1, C4/q@2:1, C4/h@2:1",
                "G4/q@1:3, G4/q@1:3, G4/h@1:3",
                "E4/q@1:0, E4/q@1:0, E4/h@1:0",
                "C4/w@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-comb-2",
              title: "First & Second String Exercise 2 (4 Bars, p. 16)",
              description: "Bonus Book p. 16 #2: Half & quarter note string crossing across Strings 1 and 2.",
              pdfPage: 16,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Strings 1 & 2 Combined"],
              measures: [
                "G4/h@1:3, G4/q@1:3, E4/q@1:0",
                "G4/h@1:3, E4/h@1:0",
                "F4/q@1:1, G4/q@1:3, E4/q@1:0, D4/q@2:3",
                "C4/h@2:1, C4/h@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-comb-3",
              title: "First & Second String Exercise 3 (4 Bars, p. 16)",
              description: "Bonus Book p. 16 #3: Melodic phrases on E, F, G and B, C, D.",
              pdfPage: 16,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Strings 1 & 2 Combined"],
              measures: [
                "E4/h@1:0, E4/q@1:0, E4/q@1:0",
                "C4/q@2:1, C4/q@2:1, E4/h@1:0",
                "D4/q@2:3, D4/q@2:3, F4/q@1:1, E4/q@1:0",
                "C4/q@2:1, E4/q@1:0, C4/h@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-comb-4",
              title: "First & Second String Exercise 4 (6 Bars, p. 16)",
              description: "Bonus Book p. 16 #4: Syncopated stepwise leaps finishing on B3-C4.",
              pdfPage: 16,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 92,
              concepts: ["Strings 1 & 2 Combined"],
              measures: [
                "E4/h@1:0, G4/q@1:3, G4/q@1:3",
                "E4/q@1:0, E4/q@1:0, G4/h@1:3",
                "F4/q@1:1, F4/q@1:1, F4/q@1:1, D4/q@2:3",
                "E4/q@1:0, G4/h@1:3, F4/q@1:1",
                "C4/q@2:1, C4/q@2:1, E4/q@1:0, G4/q@1:3",
                "G4/q@1:3, B3/q@2:0, C4/h@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-rests",
              title: "More 1st & 2nd String Exercise 1: Rests Drill (p. 17)",
              description: "Bonus Book p. 17 #1: Damp strings strictly on quarter rests and half rests.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 88,
              concepts: ["Quarter & Half Rests", "Strings 1 & 2"],
              measures: [
                "C4/q@2:1, R/q, D4/h@2:3",
                "E4/q@1:0, R/q, E4/h@1:0",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0, D4/q@2:3",
                "E4/h@1:0, G4/h@1:3",
                "R/h, G4/h@1:3",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0, B3/q@2:0",
                "C4/w@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-rests-2",
              title: "More 1st & 2nd String Exercise 2: Quarter Rests (p. 17)",
              description: "Bonus Book p. 17 #2: Count beat-4 quarter rests cleanly.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 88,
              concepts: ["Quarter Rests", "Strings 1 & 2"],
              measures: [
                "C4/q@2:1, B3/q@2:0, D4/q@2:3, R/q",
                "E4/q@1:0, C4/q@2:1, D4/q@2:3, R/q",
                "F4/q@1:1, D4/q@2:3, E4/q@1:0, G4/q@1:3",
                "C4/q@2:1, C4/q@2:1, D4/h@2:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-rests-3",
              title: "More 1st & 2nd String Exercise 3: Half & Whole Notes (p. 17)",
              description: "Bonus Book p. 17 #3: Sustained half & whole notes across Strings 1 and 2.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 88,
              concepts: ["Strings 1 & 2 Sight-Reading"],
              measures: [
                "C4/h@2:1, G4/h@1:3",
                "D4/h@2:3, F4/h@1:1",
                "E4/q@1:0, D4/q@2:3, B3/q@2:0, D4/q@2:3",
                "G4/q@1:3, G4/q@1:3, G4/h@1:3",
                "C4/w@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-rests-4",
              title: "More 1st & 2nd String Exercise 4 (6 Bars, Sight-Reading, p. 17)",
              description: "Bonus Book p. 17 #4: Stepwise runs across Strings 1 & 2 ending on C4.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 88,
              concepts: ["Strings 1 & 2 Sight-Reading"],
              measures: [
                "C4/q@2:1, E4/q@1:0, B3/q@2:0, F4/q@1:1",
                "C4/q@2:1, D4/q@2:3, C4/h@2:1",
                "F4/q@1:1, G4/q@1:3, F4/q@1:1, E4/q@1:0",
                "F4/q@1:1, E4/q@1:0, F4/h@1:1",
                "F4/q@1:1, G4/q@1:3, F4/q@1:1, B3/q@2:0",
                "C4/q@2:1, D4/q@2:3, C4/h@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-rests-5",
              title: "More 1st & 2nd String Exercise 5: Half Rest & Triple Rests (p. 17)",
              description: "Bonus Book p. 17 #5: Crisp string muting on multiple quarter & half rests.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 88,
              concepts: ["Quarter & Half Rests", "Damping"],
              measures: [
                "C4/q@2:1, R/q, R/h",
                "R/q, D4/h@2:3, R/q",
                "R/q, E4/q@1:0, G4/q@1:3, E4/q@1:0",
                "C4/q@2:1, R/q, R/q, C4/q@2:1"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-rests-6",
              title: "More 1st & 2nd String Exercise 6: Wide String Jumps & Rests (p. 17)",
              description: "Bonus Book p. 17 #6: Alternate high/low notes cleanly and mute on beat-4 rests.",
              pdfPage: 17,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 88,
              concepts: ["String Skips", "Rest Control"],
              measures: [
                "C4/q@2:1, G4/q@1:3, B3/q@2:0, F4/q@1:1",
                "C4/q@2:1, G4/q@1:3, R/q, C4/q@2:1",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0, D4/q@2:3",
                "R/q, R/q, R/q, R/q"
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs: London Bridge & Skip To My Lou (Bonus Book p. 18-19)",
          pdfPage: 18,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w2-song-london",
              title: "Song: London Bridge is Falling Down (8 Bars, p. 18)",
              description: "Bonus Book p. 18: Key of C melody on Strings 1 & 2 with C & G7 chords and printed TAB.",
              pdfPage: 18,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 72,
              goalBpm: 100,
              concepts: ["Repertoire", "C & G7 Chords"],
              measures: [
                { chord: "C", notes: "E4/q@1:0, D4/q@2:3, C4/q@2:1, D4/q@2:3" },
                { chord: "C", notes: "E4/q@1:0, E4/q@1:0, E4/h@1:0" },
                { chord: "G7", notes: "D4/q@2:3, D4/q@2:3, D4/h@2:3" },
                { chord: "C", notes: "E4/q@1:0, G4/q@1:3, G4/h@1:3" },
                { chord: "C", notes: "E4/q@1:0, D4/q@2:3, C4/q@2:1, D4/q@2:3" },
                { chord: "C", notes: "E4/q@1:0, E4/q@1:0, E4/h@1:0" },
                { chord: "G7", notes: "D4/h@2:3, G4/h@1:3" },
                { chord: "C", notes: "E4/q@1:0, C4/h@2:1, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w2-song-skip",
              title: "Song: Skip To My Lou (16 Bars, p. 19)",
              description: "Bonus Book p. 19: Full 16-bar arrangement in C with C & G7 accompaniment chords.",
              pdfPage: 19,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 76,
              goalBpm: 108,
              concepts: ["Repertoire", "C & G7 Chords", "16-Bar Form"],
              measures: [
                { chord: "C", notes: "E4/h@1:0, E4/q@1:0, E4/q@1:0" },
                { chord: "C", notes: "C4/q@2:1, C4/q@2:1, C4/h@2:1" },
                { chord: "C", notes: "E4/h@1:0, E4/h@1:0" },
                { chord: "C", notes: "G4/w@1:3" },
                { chord: "G7", notes: "D4/h@2:3, D4/q@2:3, D4/q@2:3" },
                { chord: "G7", notes: "B3/q@2:0, B3/q@2:0, B3/h@2:0" },
                { chord: "G7", notes: "D4/h@2:3, D4/h@2:3" },
                { chord: "G7", notes: "F4/w@1:1" },
                { chord: "C", notes: "E4/h@1:0, E4/q@1:0, E4/q@1:0" },
                { chord: "C", notes: "C4/q@2:1, C4/q@2:1, C4/h@2:1" },
                { chord: "C", notes: "E4/h@1:0, E4/h@1:0" },
                { chord: "C", notes: "G4/w@1:3" },
                { chord: "G7", notes: "D4/h@2:3, E4/q@1:0, F4/q@1:1" },
                { chord: "G7", notes: "E4/h@1:0, D4/h@2:3" },
                { chord: "C", notes: "C4/w@2:1" },
                { chord: "C", notes: "C4/w@2:1" }
              ]
            })
          ]
        }
      ]
    },
    {
      sessionNumber: 3,
      sessionTitle: "Workshop 3: 3rd & 4th Strings & Ties/Dots/Rests",
      sessionSubtitle: "Third String (p. 22-23), Fourth String (p. 24-25), Ties/Dots/Rests (p. 26), Amazing Grace & We Wish You A Merry Christmas (p. 27-28)",
      verificationStatus: "pdf-verified",
      topics: [
        {
          topicTitle: "Third String & More Third String Exercises (Bonus Book p. 22-23)",
          pdfPage: 22,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w3-s3",
              title: "Third String Exercise 1 (7 Bars: G & A, p. 22)",
              description: "Bonus Book p. 22 #1: Half notes, quarter notes, and whole note on the 3rd string (G open, A 2nd fret).",
              pdfPage: 22,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["3rd String G, A", "Half & Quarter Notes"],
              measures: [
                "G3/h@3:0, G3/h@3:0",
                "A3/h@3:2, A3/h@3:2",
                "G3/h@3:0, A3/h@3:2",
                "G3/h@3:0, A3/h@3:2",
                "G3/q@3:0, G3/q@3:0, A3/q@3:2, A3/q@3:2",
                "G3/q@3:0, A3/q@3:2, G3/q@3:0, A3/q@3:2",
                "G3/w@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s3-ex2",
              title: "Third String Exercise 2: Eighth Pairs (p. 22)",
              description: "Bonus Book p. 22 #2: Alternate picking on G and A eighth notes.",
              pdfPage: 22,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["3rd String Eighths", "Alternate Picking"],
              measures: [
                "G3/q@3:0, A3/q@3:2, G3/q@3:0, A3/q@3:2",
                "G3/8@3:0, G3/8@3:0, A3/8@3:2, A3/8@3:2, G3/8@3:0, G3/8@3:0, A3/8@3:2, A3/8@3:2",
                "G3/q@3:0, G3/8@3:0, A3/8@3:2, G3/q@3:0, G3/8@3:0, A3/8@3:2",
                "G3/8@3:0, A3/8@3:2, G3/8@3:0, A3/8@3:2, G3/h@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s3-ex3",
              title: "Third String Exercise 3: Strings 1-3 Melody (6 Bars, p. 22)",
              description: "Bonus Book p. 22 #3: Combining G & A on String 3 with String 2 (B, C, D).",
              pdfPage: 22,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["Strings 2 & 3 Crossing"],
              measures: [
                "G3/q@3:0, A3/q@3:2, B3/q@2:0, C4/q@2:1",
                "D4/q@2:3, D4/q@2:3, D4/h@2:3",
                "D4/q@2:3, C4/q@2:1, B3/q@2:0, A3/q@3:2",
                "G3/q@3:0, G3/q@3:0, G3/h@3:0",
                "G3/q@3:0, B3/q@2:0, D4/q@2:3, B3/q@2:0",
                "G3/q@3:0, D4/q@2:3, G3/h@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s3-ex4",
              title: "Third String Exercise 4: Descending Sequence Strings 1-3 (p. 22)",
              description: "Bonus Book p. 22 #4: Continuous eighth-note descending sequence across Strings 1, 2, and 3.",
              pdfPage: 22,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 88,
              concepts: ["Strings 1-3 Sequences", "Eighth Notes"],
              measures: [
                "G4/8@1:3, F4/8@1:1, E4/8@1:0, D4/8@2:3, C4/8@2:1, B3/8@2:0, A3/8@3:2, G3/8@3:0",
                "G3/8@3:0, A3/8@3:2, B3/8@2:0, C4/8@2:1, D4/8@2:3, E4/8@1:0, F4/8@1:1, G4/8@1:3",
                "G3/8@3:0, B3/8@2:0, A3/8@3:2, C4/8@2:1, B3/8@2:0, D4/8@2:3, E4/8@1:0, G4/8@1:3",
                "E4/8@1:0, C4/8@2:1, D4/8@2:3, B3/8@2:0, C4/8@2:1, A3/8@3:2, G3/q@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s3-more",
              title: "More Third String Exercise 1 (Sight-Reading & Tie, p. 23)",
              description: "Bonus Book p. 23 #1: Sight-reading without TAB—watch carefully for the Beat 4 tie across Bar 4 into Bar 5!",
              pdfPage: 23,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Ties", "Sight-Reading"],
              measures: [
                "G3/q@3:0, G3/8@3:0, A3/8@3:2, B3/q@2:0, B3/q@2:0",
                "G3/8@3:0, A3/8@3:2, B3/q@2:0, B3/h@2:0",
                "A3/q@3:2, B3/h@2:0, G3/q@3:0",
                "G3/q@3:0, A3/h@3:2, G3/q~@3:0",
                "~G3/q@3:0, A3/q@3:2, A3/q@3:2, B3/8@2:0, B3/8@2:0",
                "B3/h@2:0, R/q, G3/q@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s3-more-2",
              title: "More Third String Exercise 2: Syncopated Rests Strings 2-3 (p. 23)",
              description: "Bonus Book p. 23 #2: Eighths, quarters, and rests across Strings 2 and 3.",
              pdfPage: 23,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Rests", "Sight-Reading"],
              measures: [
                "B3/8@2:0, G3/8@3:0, A3/8@3:2, G3/8@3:0, A3/8@3:2, B3/8@2:0, G3/q@3:0",
                "D4/q@2:3, R/q, D4/8@2:3, D4/8@2:3, R/q",
                "D4/q@2:3, C4/8@2:1, C4/8@2:1, B3/8@2:0, B3/8@2:0, A3/q@3:2",
                "B3/8@2:0, B3/8@2:0, A3/8@3:2, A3/8@3:2, R/q, G3/q@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s3-more-3",
              title: "More Third String Exercise 3: Arpeggio Climbs Strings 3-1 (p. 23)",
              description: "Bonus Book p. 23 #3: Quarter & eighth-pair leaps climbing across G-B-D-G.",
              pdfPage: 23,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 88,
              concepts: ["Arpeggios", "String Crossing"],
              measures: [
                "G3/q@3:0, B3/q@2:0, D4/8@2:3, D4/8@2:3, G4/q@1:3",
                "G3/q@3:0, B3/q@2:0, D4/8@2:3, D4/8@2:3, G4/q@1:3",
                "B3/q@2:0, D4/q@2:3, F4/8@1:1, F4/8@1:1, G4/q@1:3",
                "D4/8@2:3, B3/8@2:0, D4/8@2:3, B3/8@2:0, C4/q@2:1, C4/q@2:1",
                "G4/h@1:3, R/h"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s3-more-4",
              title: "More Third String Exercise 4: Arpeggio Contour Sequences (p. 23)",
              description: "Bonus Book p. 23 #4: Triad arpeggios ascending and descending across Strings 3-1.",
              pdfPage: 23,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 86,
              concepts: ["Arpeggios", "Strings 1-3"],
              measures: [
                "G3/8@3:0, B3/8@2:0, D4/q@2:3, A3/8@3:2, C4/8@2:1, D4/q@2:3",
                "B3/8@2:0, D4/8@2:3, F4/q@1:1, C4/8@2:1, E4/8@1:0, G4/q@1:3",
                "G4/8@1:3, E4/8@1:0, C4/q@2:1, F4/8@1:1, D4/8@2:3, B3/q@2:0",
                "E4/8@1:0, C4/8@2:1, A3/q@3:2, D4/8@2:3, B3/8@2:0, G3/q@3:0",
                "G3/8@3:0, B3/8@2:0, D4/8@2:3, G4/8@1:3, D4/8@2:3, B3/8@2:0, G3/q@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s3-more-5",
              title: "More Third String Exercise 5: Two-String Scale Arc (p. 23)",
              description: "Bonus Book p. 23 #5: Smooth eighth-note scale ascent from G3 up to G4 and back down.",
              pdfPage: 23,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 86,
              concepts: ["Eighth Scale Runs", "Strings 1-3"],
              measures: [
                "G3/8@3:0, A3/8@3:2, B3/8@2:0, C4/8@2:1, D4/8@2:3, E4/8@1:0, F4/8@1:1, G4/8@1:3",
                "G4/8@1:3, F4/8@1:1, E4/8@1:0, D4/8@2:3, C4/8@2:1, B3/8@2:0, A3/8@3:2, G3/8@3:0",
                "G3/8@3:0, A3/8@3:2, B3/8@2:0, C4/8@2:1, D4/8@2:3, E4/8@1:0, F4/8@1:1, G4/8@1:3",
                "G4/q@1:3, G3/q@3:0, G4/h@1:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s3-more-6",
              title: "More Third String Exercise 6 (3/4 Waltz, p. 23)",
              description: "Bonus Book p. 23 #6: Only 3 beats per measure—flowing waltz across Strings 3, 2, and 1.",
              pdfPage: 23,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 62,
              goalBpm: 92,
              concepts: ["3/4 Meter", "Sight-Reading"],
              measures: [
                "B3/q@2:0, B3/q@2:0, D4/8@2:3, D4/8@2:3",
                "C4/q@2:1, C4/q@2:1, E4/8@1:0, E4/8@1:0",
                "G4/q@1:3, F4/q@1:1, E4/q@1:0",
                "D4/q@2:3, D4/8@2:3, D4/8@2:3, D4/q@2:3"
              ]
            })
          ]
        },
        {
          topicTitle: "Fourth String & More Fourth String Exercises (Bonus Book p. 24-25)",
          pdfPage: 24,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w3-s4",
              title: "Fourth String Exercise 1 (7 Bars: D, E, F, p. 24)",
              description: "Bonus Book p. 24 #1: Open D, 2nd-fret E, and 3rd-fret F across half, quarter, eighth, and whole notes.",
              pdfPage: 24,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["4th String D, E, F"],
              measures: [
                "D3/h@4:0, E3/h@4:2",
                "D3/h@4:0, F3/h@4:3",
                "E3/q@4:2, D3/q@4:0, D3/h@4:0",
                "F3/q@4:3, E3/q@4:2, F3/q@4:3, E3/q@4:2",
                "D3/q@4:0, D3/q@4:0, D3/h@4:0",
                "D3/8@4:0, D3/8@4:0, E3/8@4:2, E3/8@4:2, F3/8@4:3, F3/8@4:3, E3/8@4:2, E3/8@4:2",
                "D3/w@4:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s4-ex2",
              title: "Fourth String Exercise 2: Quarters & Eighths (p. 24)",
              description: "Bonus Book p. 24 #2: Half, quarter, and eighth-pair rhythmic patterns on D, E, and F.",
              pdfPage: 24,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["4th String Eighths", "D, E, F"],
              measures: [
                "F3/h@4:3, E3/h@4:2",
                "D3/q@4:0, F3/q@4:3, D3/q@4:0, F3/q@4:3",
                "D3/q@4:0, E3/8@4:2, E3/8@4:2, F3/q@4:3, E3/8@4:2, E3/8@4:2",
                "D3/q@4:0, E3/q@4:2, F3/q@4:3, D3/q@4:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s4-ex3",
              title: "Fourth String Exercise 3: Strings 1-4 Arpeggio Scale (p. 24)",
              description: "Bonus Book p. 24 #3: Climb up Strings 4-3-2-1 to G4 and step smoothly back down to D3.",
              pdfPage: 24,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 88,
              concepts: ["Strings 1-4 Scale", "Eighths & Quarters"],
              measures: [
                "D3/8@4:0, E3/8@4:2, F3/8@4:3, G3/8@3:0, A3/8@3:2, B3/8@2:0, C4/8@2:1, D4/8@2:3",
                "E4/8@1:0, F4/8@1:1, G4/q@1:3, G4/8@1:3, G4/8@1:3, G4/q@1:3",
                "G4/8@1:3, F4/8@1:1, E4/8@1:0, D4/8@2:3, C4/8@2:1, B3/8@2:0, A3/8@3:2, G3/8@3:0",
                "F3/8@4:3, E3/8@4:2, D3/q@4:0, D3/8@4:0, D3/8@4:0, D3/q@4:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s4-ex4",
              title: "Fourth String Exercise 4: Strings 1-4 Melodic Mix (p. 24)",
              description: "Bonus Book p. 24 #4: Eighth-pair and quarter-note hops across Strings 4 through 1.",
              pdfPage: 24,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: true,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 88,
              concepts: ["Strings 1-4 Crossing", "Eighth Pairs"],
              measures: [
                "G4/8@1:3, D4/8@2:3, G4/q@1:3, D4/8@2:3, D4/8@2:3, G4/q@1:3",
                "G3/8@3:0, D3/8@4:0, G3/q@3:0, D3/8@4:0, D3/8@4:0, G3/q@3:0",
                "G4/q@1:3, G3/q@3:0, G4/q@1:3, G3/q@3:0",
                "D4/q@2:3, D3/q@4:0, D4/q@2:3, D3/q@4:0",
                "G3/8@3:0, D3/8@4:0, G3/8@3:0, D4/8@2:3, G3/h@3:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s4-more",
              title: "More Fourth String Exercise 1 (Sight-Reading, p. 25)",
              description: "Bonus Book p. 25 #1: Mixed eighth-pair and quarter-note 4th-string reading.",
              pdfPage: 25,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["Sight-Reading", "4th String"],
              measures: [
                "D3/q@4:0, D3/8@4:0, D3/8@4:0, D3/q@4:0, D3/q@4:0",
                "E3/q@4:2, F3/8@4:3, F3/8@4:3, E3/q@4:2, E3/q@4:2",
                "D3/q@4:0, D3/8@4:0, D3/8@4:0, D3/h@4:0",
                "D3/q@4:0, D3/8@4:0, D3/8@4:0, E3/q@4:2, F3/8@4:3, E3/8@4:2",
                "D3/q@4:0, D3/8@4:0, D3/8@4:0, D3/h@4:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s4-more-2",
              title: "More Fourth String Exercise 2: Rests & Eighths (p. 25)",
              description: "Bonus Book p. 25 #2: Bass eighth pairs with quarter rest breaks.",
              pdfPage: 25,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 62,
              goalBpm: 90,
              concepts: ["Sight-Reading", "4th String"],
              measures: [
                "F3/8@4:3, F3/8@4:3, D3/q@4:0, F3/8@4:3, F3/8@4:3, D3/q@4:0",
                "E3/q@4:2, F3/8@4:3, F3/8@4:3, E3/q@4:2, R/q",
                "D3/8@4:0, D3/8@4:0, E3/q@4:2, D3/8@4:0, D3/8@4:0, E3/q@4:2",
                "F3/8@4:3, F3/8@4:3, E3/q@4:2, D3/8@4:0, D3/8@4:0, D3/q@4:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s4-more-3",
              title: "More Fourth String Exercise 3: Full 4-String Arc (p. 25)",
              description: "Bonus Book p. 25 #3: Continuous eighth-note climb to G4 and stepwise descent to D3.",
              pdfPage: 25,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 88,
              concepts: ["Strings 1-4 Arc", "Sight-Reading"],
              measures: [
                "D3/8@4:0, E3/8@4:2, F3/8@4:3, G3/8@3:0, A3/8@3:2, B3/8@2:0, C4/8@2:1, D4/8@2:3",
                "E4/8@1:0, F4/8@1:1, G4/8@1:3, E4/8@1:0, F4/8@1:1, D4/8@2:3, E4/8@1:0, G4/8@1:3",
                "F4/8@1:1, D4/8@2:3, E4/8@1:0, C4/8@2:1, D4/8@2:3, B3/8@2:0, C4/8@2:1, A3/8@3:2",
                "F3/8@4:3, E3/8@4:2, D3/8@4:0, E3/8@4:2, D3/8@4:0, E3/8@4:2, F3/8@4:3, E3/8@4:2",
                "D3/w@4:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s4-more-4",
              title: "More Fourth String Exercise 4: Ascending Sequences Strings 4-1 (p. 25)",
              description: "Bonus Book p. 25 #4: Ascending stepwise sequence climbing from D3 to G4.",
              pdfPage: 25,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 88,
              concepts: ["Ascending Sequences", "Sight-Reading"],
              measures: [
                "D3/8@4:0, E3/8@4:2, F3/8@4:3, G3/8@3:0, E3/8@4:2, F3/8@4:3, G3/8@3:0, A3/8@3:2",
                "F3/8@4:3, G3/8@3:0, A3/8@3:2, B3/8@2:0, G3/8@3:0, A3/8@3:2, B3/8@2:0, C4/8@2:1",
                "A3/8@3:2, B3/8@2:0, C4/8@2:1, D4/8@2:3, B3/8@2:0, C4/8@2:1, D4/8@2:3, E4/8@1:0",
                "C4/8@2:1, D4/8@2:3, E4/8@1:0, F4/8@1:1, D4/8@2:3, E4/8@1:0, F4/8@1:1, G4/8@1:3",
                "G4/w@1:3"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s4-more-5",
              title: "More Fourth String Exercise 5: Descending Sequences Strings 1-4 (p. 25)",
              description: "Bonus Book p. 25 #5: Descending stepwise sequence from G4 down to D3.",
              pdfPage: 25,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 88,
              concepts: ["Descending Sequences", "Sight-Reading"],
              measures: [
                "G4/8@1:3, F4/8@1:1, E4/8@1:0, D4/8@2:3, F4/8@1:1, E4/8@1:0, D4/8@2:3, C4/8@2:1",
                "E4/8@1:0, D4/8@2:3, C4/8@2:1, B3/8@2:0, D4/8@2:3, C4/8@2:1, B3/8@2:0, A3/8@3:2",
                "C4/8@2:1, B3/8@2:0, A3/8@3:2, G3/8@3:0, B3/8@2:0, A3/8@3:2, G3/8@3:0, F3/8@4:3",
                "A3/8@3:2, G3/8@3:0, F3/8@4:3, E3/8@4:2, D3/h@4:0"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-s4-more-6",
              title: "More Fourth String Exercise 6 (3/4 Time, p. 25)",
              description: "Bonus Book p. 25 #6: 3/4 waltz melody descending smoothly across Strings 1 through 4.",
              pdfPage: 25,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 62,
              goalBpm: 92,
              concepts: ["3/4 Meter", "Sight-Reading"],
              measures: [
                "G4/8@1:3, D4/8@2:3, G4/8@1:3, D4/8@2:3, G4/q@1:3",
                "F4/8@1:1, D4/8@2:3, F4/8@1:1, D4/8@2:3, F4/q@1:1",
                "E4/8@1:0, D4/8@2:3, E4/8@1:0, D4/8@2:3, E4/q@1:0",
                "D4/8@2:3, G3/8@3:0, D4/8@2:3, G3/8@3:0, G3/q@3:0"
              ]
            })
          ]
        },
        {
          topicTitle: "Ties, Dots & Rests! (Bonus Book p. 26)",
          pdfPage: 26,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w3-tdr-ex1",
              title: "Exercise 1: Ties Across Barlines & Alternating Eighth Pairs",
              description: "Bonus Book p. 26: Beat 4 ties across the barline into Beat 1. Pluck Beat 4 cleanly and hold its sustain into the next bar without re-picking.",
              pdfPage: 26,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 88,
              concepts: ["Ties Across Barlines", "Eighth Pairs", "Strings 2, 3, 4"],
              measures: [
                "D3/q@4:0[Down], D3/8@4:0[Down], D3/8@4:0[Up], D3/q@4:0[Down], D3/q~@4:0[Up]",
                "~D3/q@4:0, G3/8@3:0[Down], G3/8@3:0[Up], D3/q@4:0[Down], D3/q~@4:0[Up]",
                "~D3/q@4:0, G3/8@3:0[Down], G3/8@3:0[Up], D3/q@4:0[Down], D3/q~@4:0[Up]",
                "~D3/q@4:0, G3/8@3:0[Down], G3/8@3:0[Up], C4/q@2:1[Down], C4/q~@2:1[Up]",
                "~C4/q@2:1, G3/8@3:0[Down], G3/8@3:0[Up], C4/q@2:1[Down], C4/q~@2:1[Up]",
                "~C4/q@2:1, G3/8@3:0[Down], G3/8@3:0[Up], D3/h@4:0[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-tdr-ex2",
              title: "Exercise 2: Tied Descending Scalar Pattern (G–F–E–D)",
              description: "Bonus Book p. 26: Each bar ties Beat 4 cleanly across the barline into Beat 1 while stepping smoothly down from 3rd string G to 4th string D.",
              pdfPage: 26,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 88,
              concepts: ["Ties Across Barlines", "Stepwise Bass Motion"],
              measures: [
                "G3/8@3:0[Down], A3/8@3:2[Up], G3/8@3:0[Down], A3/8@3:2[Up], G3/q@3:0[Down], G3/q~@3:0[Up]",
                "~G3/q@3:0, F3/8@4:3[Down], G3/8@3:0[Up], F3/q@4:3[Down], F3/q~@4:3[Up]",
                "~F3/q@4:3, E3/8@4:2[Down], F3/8@4:3[Up], E3/q@4:2[Down], E3/q~@4:2[Up]",
                "~E3/q@4:2, D3/8@4:0[Down], E3/8@4:2[Up], G3/q@3:0[Down], C4/q@2:1[Up]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-tdr-ex3",
              title: "Exercise 3: Dotted Half Notes & D-String Upbeats",
              description: "Bonus Book p. 26: Dotted half notes hold for 3 beats followed by a pair of open 4th-string D eighth notes on Beat 4 (and final quarter rest mute).",
              pdfPage: 26,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 65,
              goalBpm: 90,
              concepts: ["Dotted Half = 3 Beats", "Eighth Upbeats", "Quarter Rest"],
              measures: [
                "G3/h.@3:0[Down], D3/8@4:0[Down], D3/8@4:0[Up]",
                "G3/h.@3:0[Down], D3/8@4:0[Down], D3/8@4:0[Up]",
                "G3/q@3:0[Down], D3/8@4:0[Down], D3/8@4:0[Up], G3/q@3:0[Down], D3/8@4:0[Down], D3/8@4:0[Up]",
                "G3/h.@3:0[Down], R/q"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-tdr-ex4",
              title: "Exercise 4: Dotted Quarter Syncopation (+1/2 Beat)",
              description: "Bonus Book p. 26: Feel the dotted quarter note hold past Beat 2 into the '&' of Beat 2 (1 1/2 beats) before picking the following eighth note.",
              pdfPage: 26,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 84,
              concepts: ["Dotted Quarter = 1.5 Beats", "Off-Beat Eighths"],
              measures: [
                "G3/q@3:0[Down], G3/8@3:0[Down], A3/8@3:2[Up], G3/h@3:0[Down]",
                "G3/q.@3:0[Down], A3/8@3:2[Up], G3/h@3:0[Down]",
                "C4/q@2:1[Down], C4/8@2:1[Down], D4/8@2:3[Up], C4/h@2:1[Down]",
                "C4/q.@2:1[Down], D4/8@2:3[Up], C4/h@2:1[Down]",
                "G4/q.@1:3[Down], D4/8@2:3[Up], G3/q@3:0[Down], G3/q@3:0[Down]"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-tdr-ex5",
              title: "Exercise 5: Eighth Rests & Quarter Rest Damping",
              description: "Bonus Book p. 26: Damp cleanly on every eighth rest ('2') before plucking the '&' upbeat, and mute silently on all quarter rests.",
              pdfPage: 26,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 60,
              goalBpm: 84,
              concepts: ["Eighth Rests", "Quarter Rests", "Syncopated Upbeats"],
              measures: [
                "G3/q@3:0[Down], R/8, G3/8@3:0[Up], C4/q@2:1[Down], R/q",
                "D4/q@2:3[Down], R/8, D4/8@2:3[Up], G3/q@3:0[Down], R/q",
                "C4/q@2:1[Down], R/8, D4/8@2:3[Up], G3/q@3:0[Down], R/8, G3/8@3:0[Up]",
                "C4/q@2:1[Down], B3/8@2:0[Down], G3/8@3:0[Up], C4/q@2:1[Down], R/q"
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-tdr-ex6",
              title: "Exercise 6: Full Mix — Rests, Dotted Quarters & Octave Leaps",
              description: "Bonus Book p. 26: Capstone rhythm reading combining quarter rests, eighth rests, dotted quarter syncopations, and D4-to-D3 octave jumps.",
              pdfPage: 26,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "4/4",
              defaultBpm: 58,
              goalBpm: 82,
              concepts: ["Mixed Rests", "Dotted Quarters", "Octave Leaps"],
              measures: [
                "R/q, C4/8@2:1[Down], C4/8@2:1[Up], R/q, G3/8@3:0[Down], G3/8@3:0[Up]",
                "C4/8@2:1[Down], C4/8@2:1[Up], R/8, G3/8@3:0[Up], D4/8@2:3[Down], D3/8@4:0[Up], D3/q@4:0[Down]",
                "D3/8@4:0[Down], E3/q.@4:2[Up], G3/8@3:0[Up], A3/q.@3:2[Down]",
                "D4/8@2:3[Down], G3/8@3:0[Up], R/8, G3/8@3:0[Up], D4/8@2:3[Down], D3/8@4:0[Up], D3/q@4:0[Down]"
              ]
            })
          ]
        },
        {
          topicTitle: "Repertoire Songs: Amazing Grace & We Wish You A Merry Christmas (Bonus Book p. 27-28)",
          pdfPage: 27,
          exercises: [
            buildExerciseFromCurriculum({
              id: "bw-w3-song-amazing-grace",
              title: "Song: Amazing Grace (3/4 Waltz, p. 27)",
              description: "Bonus Book p. 27: 3/4 time in G (pickup Beat 3 D3) with G, G7, C, and D7 accompaniment chords.",
              pdfPage: 27,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 68,
              goalBpm: 94,
              concepts: ["3/4 Waltz", "Pickup Measure", "G, G7, C, D7"],
              measures: [
                "R/h, D3/q@4:0",
                { chord: "G", notes: "G3/h@3:0, B3/8@2:0, G3/8@3:0" },
                { chord: "G7", notes: "B3/h@2:0, A3/q@3:2" },
                { chord: "C", notes: "G3/h@3:0, E3/q@4:2" },
                { chord: "G", notes: "D3/h@4:0, D3/q@4:0" },
                { chord: "G", notes: "G3/h@3:0, B3/8@2:0, G3/8@3:0" },
                { chord: "G", notes: "B3/h@2:0, A3/q@3:2" },
                { chord: "D7", notes: "D4/h.~@2:3" },
                { chord: "D7", notes: "~D4/h@2:3, B3/q@2:0" },
                { chord: "G", notes: "D4/q.@2:3, B3/8@2:0, D4/8@2:3, B3/8@2:0" },
                { chord: "G7", notes: "G3/h@3:0, D3/q@4:0" },
                { chord: "C", notes: "E3/q@4:2, G3/q@3:0, G3/8@3:0, E3/8@4:2" },
                { chord: "G", notes: "D3/h@4:0, D3/q@4:0" },
                { chord: "G", notes: "G3/h@3:0, B3/8@2:0, G3/8@3:0" },
                { chord: "D7", notes: "B3/h@2:0, A3/q@3:2" },
                { chord: "G", notes: "G3/h.~@3:0" },
                { chord: "G", notes: "~G3/h@3:0, R/q" }
              ]
            }),
            buildExerciseFromCurriculum({
              id: "bw-w3-song-merry-christmas",
              title: "Song: We Wish You A Merry Christmas (3/4 Time, p. 28)",
              description: "Bonus Book p. 28: Traditional carol in C (Beat 3 pickup G3) with C, F, D7, G7, E, Am, Em, and G chords.",
              pdfPage: 28,
              clef: "treble",
              notationMode: "standard",
              hasBookTab: false,
              timeSignature: "3/4",
              defaultBpm: 76,
              goalBpm: 112,
              concepts: ["3/4 Meter", "Open Chord Transitions"],
              measures: [
                "R/h, G3/q@3:0",
                { chord: "C", notes: "C4/q@2:1, C4/8@2:1, D4/8@2:3, C4/8@2:1, B3/8@2:0" },
                { chord: "F", notes: "A3/q@3:2, A3/q@3:2, A3/q@3:2" },
                { chord: "D7", notes: "D4/q@2:3, D4/8@2:3, E4/8@1:0, D4/8@2:3, C4/8@2:1" },
                { chord: "G7", notes: "B3/q@2:0, G3/q@3:0, G3/q@3:0" },
                { chord: "E", notes: "E4/q@1:0, E4/8@1:0, F4/8@1:1, E4/8@1:0, D4/8@2:3" },
                { chord: "Am", notes: "C4/q@2:1, A3/q@3:2, G3/8@3:0, G3/8@3:0" },
                { chord: "G7", notes: "A3/q@3:2, D4/q@2:3, B3/q@2:0" },
                { chord: "C", notes: "C4/h@2:1, G3/q@3:0" },
                { chord: "C", notes: "C4/q@2:1, C4/q@2:1, C4/q@2:1" },
                { chord: "Em", notes: "B3/h@2:0, B3/q@2:0" },
                { chord: "D7", notes: "C4/q@2:1, B3/q@2:0, A3/q@3:2" },
                { chord: "G", notes: "G3/h@3:0, D4/q@2:3" },
                { chord: "C", notes: "E4/q@1:0, D4/q@2:3, C4/q@2:1" },
                { chord: "G", notes: "G4/q@1:3, G3/q@3:0, G3/8@3:0, G3/8@3:0" },
                { chord: "G7", notes: "A3/q@3:2, D4/q@2:3, B3/q@2:0" },
                { chord: "C", notes: "C4/h@2:1, R/q" }
              ]
            })
          ]
        }
      ]
    }
  ],

  /**
   * Sessions 7–20 Page-by-Page Transcription Registry
   * Sessions 1–6 and Bonus Workshops 1–3 above are 100% transcribed from PDF.
   */
  pendingSessionsTemplate: []
};

function inferPageNumFromStrings(...texts) {
  for (const raw of texts) {
    if (!raw) continue;
    const m = String(raw).match(/\bp\.\s*(\d+)/i);
    if (m) return parseInt(m[1], 10);
  }
  return null;
}

function normalizeBookTree(sessions, bookCategory) {
  return (sessions || []).map((session) => {
    const fallbackSessionPage = inferPageNumFromStrings(session.sessionSubtitle, session.sessionTitle) || 1;
    return {
      ...session,
      topics: (session.topics || []).map((topic, topicIdx) => {
        const topicId = topic.topicId || `${bookCategory}_s${session.sessionNumber}_t${topicIdx}`;
        const topicPdfPage = topic.pdfPage || inferPageNumFromStrings(topic.topicTitle) || fallbackSessionPage;
        const normalizedExercises = (topic.exercises || []).map((ex, exIdx) => ({
          ...ex,
          topicId,
          topicTitle: topic.topicTitle,
          pdfPage: ex.pdfPage || inferPageNumFromStrings(ex.title, ex.description) || topicPdfPage,
          exerciseNumberInTopic: exIdx + 1,
          verificationStatus: ex.verificationStatus || session.verificationStatus || "pending-pdf-transcription"
        }));
        return {
          ...topic,
          topicId,
          pdfPage: topicPdfPage,
          exercises: normalizedExercises
        };
      })
    };
  });
}

/**
 * Overlays verified PDF transcriptions into legacy course tree and normalizes every
 * session/topic/exercise with explicit `topicId` and `pdfPage`.
 */
export function mergeVerifiedCurriculumIntoCourses(legacyCourses) {
  if (!legacyCourses || !Array.isArray(legacyCourses.lessonBook)) return legacyCourses;

  const allLessonSessions = [
    ...CURRICULUM_EXERCISES.lessonBook,
    ...getLessonSessions7to10(buildExerciseFromCurriculum),
    ...getLessonSessions11to15(buildExerciseFromCurriculum),
    ...getLessonSessions16to20(buildExerciseFromCurriculum)
  ];

  const verifiedBySession = new Map(
    allLessonSessions.map(s => [s.sessionNumber, s])
  );

  legacyCourses.lessonBook = normalizeBookTree(
    legacyCourses.lessonBook.map((session) => {
      if (verifiedBySession.has(session.sessionNumber)) {
        return verifiedBySession.get(session.sessionNumber);
      }
      return {
        ...session,
        verificationStatus: "pending-pdf-transcription",
        topics: (session.topics || []).map(t => ({
          ...t,
          exercises: (t.exercises || []).map(ex => ({
            ...ex,
            verificationStatus: ex.verificationStatus || "pending-pdf-transcription"
          }))
        }))
      };
    }),
    "lessonBook"
  );

  const allBonusSessions = [
    ...CURRICULUM_EXERCISES.bonusWorkshop,
    ...getWorkshopSessions4to6(buildExerciseFromCurriculum),
    ...getWorkshopSessions7to10(buildExerciseFromCurriculum),
    ...getWorkshopSessions11to15(buildExerciseFromCurriculum),
    ...getWorkshopSessions16to20(buildExerciseFromCurriculum)
  ];

  const bonusSessionsByNum = new Map(
    allBonusSessions.map(s => [s.sessionNumber, s])
  );

  if (Array.isArray(legacyCourses.bonusWorkshop)) {
    legacyCourses.bonusWorkshop = normalizeBookTree(
      legacyCourses.bonusWorkshop.map(s => {
        const verifiedSession = bonusSessionsByNum.get(s.sessionNumber);
        if (verifiedSession && Array.isArray(verifiedSession.topics)) {
          return verifiedSession;
        }
        const overrides = (verifiedSession && verifiedSession.verifiedTopics) || [];
        return {
          ...s,
          verificationStatus: s.verificationStatus || "pending-pdf-transcription",
          topics: (s.topics || []).map(t => {
            const matchedOverride = overrides.find(ov => ov.matchTopic && ov.matchTopic.test(t.topicTitle || ""));
            if (matchedOverride) {
              return {
                topicTitle: matchedOverride.topicTitle || t.topicTitle,
                pdfPage: matchedOverride.pdfPage,
                exercises: matchedOverride.exercises
              };
            }
            return {
              ...t,
              exercises: (t.exercises || []).map(ex => ({
                ...ex,
                verificationStatus: ex.verificationStatus || "pending-pdf-transcription"
              }))
            };
          })
        };
      }),
      "bonusWorkshop"
    );
  }

  return legacyCourses;
}
