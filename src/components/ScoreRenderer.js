/**
 * <ScoreRenderer /> — VexFlow 4 Music Engraving & Guitar Tablature Engine
 * ----------------------------------------------------------------------
 * Renders authentic Standard Notation (Treble Clef, Bravura Font, StaveNote,
 * GhostNote, Rests wr/hr/qr/8r, Dot, Beam, Accidental, StaveTie) paired with
 * 6-String TabStave + synchronized playback cursor.
 */

export const GUITAR_OPEN_MIDI = { 1: 64, 2: 59, 3: 55, 4: 50, 5: 45, 6: 40 };
export const GUITAR_SHARP_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const GUITAR_FLAT_NAMES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
export const GUITAR_BLACK_KEY_PCS = new Set([1, 3, 6, 8, 10]);

/**
 * Single source of truth deriving exact pitch, accidental, written VexFlow key,
 * and display name strictly from guitar string (1-6) and fret (0-24).
 */
export function deriveGuitarNoteFromPosition(strVal, fretVal, preferFlat = false) {
  const str = Math.max(1, Math.min(6, parseInt(strVal, 10) || 1));
  const fret = Math.max(0, Math.min(24, parseInt(fretVal, 10) || 0));
  const midi = (GUITAR_OPEN_MIDI[str] || 64) + fret;
  const oct = Math.floor(midi / 12) - 1;
  const pc = ((midi % 12) + 12) % 12;
  const isBlackKey = GUITAR_BLACK_KEY_PCS.has(pc);
  const useFlat = isBlackKey && Boolean(preferFlat);
  const name = (useFlat ? GUITAR_FLAT_NAMES : GUITAR_SHARP_NAMES)[pc];
  const acc = isBlackKey ? (useFlat ? "b" : "#") : null;
  const letter = name[0];
  let displayName = name;
  if (name === "E" && oct >= 4) displayName = "High E";
  if (name === "E" && oct <= 2) displayName = "Low E";
  return {
    string: str,
    fret,
    midi,
    oct,
    isBlackKey,
    preferFlat: useFlat,
    concertPitch: `${name}${oct}`,
    vexKey: `${letter.toLowerCase()}${acc || ""}/${oct + 1}`,
    accidental: acc,
    displayName
  };
}

export const KEY_SIGNATURE_INFO = {
  "C":   { vfKey: null, accs: {}, preferFlat: false },
  "Am":  { vfKey: null, accs: {}, preferFlat: false },
  "G":   { vfKey: "G",  accs: { F: "#" }, preferFlat: false },
  "Em":  { vfKey: "G",  accs: { F: "#" }, preferFlat: false },
  "D":   { vfKey: "D",  accs: { F: "#", C: "#" }, preferFlat: false },
  "Bm":  { vfKey: "D",  accs: { F: "#", C: "#" }, preferFlat: false },
  "A":   { vfKey: "A",  accs: { F: "#", C: "#", G: "#" }, preferFlat: false },
  "F#m": { vfKey: "A",  accs: { F: "#", C: "#", G: "#" }, preferFlat: false },
  "E":   { vfKey: "E",  accs: { F: "#", C: "#", G: "#", D: "#" }, preferFlat: false },
  "C#m": { vfKey: "E",  accs: { F: "#", C: "#", G: "#", D: "#" }, preferFlat: false },
  "B":   { vfKey: "B",  accs: { F: "#", C: "#", G: "#", D: "#", A: "#" }, preferFlat: false },
  "F":   { vfKey: "F",  accs: { B: "b" }, preferFlat: true },
  "Dm":  { vfKey: "F",  accs: { B: "b" }, preferFlat: true },
  "Bb":  { vfKey: "Bb", accs: { B: "b", E: "b" }, preferFlat: true },
  "Gm":  { vfKey: "Bb", accs: { B: "b", E: "b" }, preferFlat: true },
  "Eb":  { vfKey: "Eb", accs: { B: "b", E: "b", A: "b" }, preferFlat: true },
  "Cm":  { vfKey: "Eb", accs: { B: "b", E: "b", A: "b" }, preferFlat: true },
  "Ab":  { vfKey: "Ab", accs: { B: "b", E: "b", A: "b", D: "b" }, preferFlat: true },
  "Fm":  { vfKey: "Ab", accs: { B: "b", E: "b", A: "b", D: "b" }, preferFlat: true },
  "Db":  { vfKey: "Db", accs: { B: "b", E: "b", A: "b", D: "b", G: "b" }, preferFlat: true }
};

export function getKeySignatureInfo(keyStr) {
  const clean = String(keyStr || "C").trim();
  return KEY_SIGNATURE_INFO[clean] || KEY_SIGNATURE_INFO["C"];
}

export function resolvePrintedAccidental(barAccState, keyAccs, vexKey, explicitAcc) {
  const raw = String(vexKey || "b/4").trim();
  const step = raw[0].toUpperCase();
  const octPart = raw.split("/")[1] || "4";
  const oct = octPart.replace(/[^0-9]/g, "") || "4";
  const barKey = `${step}/${oct}`;
  let targetAcc = (explicitAcc && explicitAcc !== "n") ? explicitAcc : null;
  if (!targetAcc) {
    const km = raw.match(/^[a-g](#|b)\//i);
    if (km) targetAcc = km[1].toLowerCase();
  }
  const activeAcc = (barAccState[barKey] !== undefined) ? barAccState[barKey] : (keyAccs[step] || null);
  if (targetAcc !== activeAcc) {
    barAccState[barKey] = targetAcc;
    return targetAcc || "n";
  }
  return null;
}

export function isPreferFlatEvent(ev, defaultPreferFlat = false) {
  if (!ev) return Boolean(defaultPreferFlat);
  if (ev.preferFlat !== undefined && ev.preferFlat !== null) return Boolean(ev.preferFlat);
  if (ev.accidental === "#") return false;
  if (ev.accidental === "b") return true;
  const label = String(ev.concertPitch || ev.note || "").trim();
  if (/^[A-G]b(?:\d+)?$/i.test(label)) return true;
  if (/^[A-G]#(?:\d+)?$/i.test(label)) return false;
  return Boolean(defaultPreferFlat);
}

export class ScoreRenderer {
  constructor(containerElement, onBeatClick = null, onTabPeekToggle = null) {
    this.container = containerElement;
    this.onBeatClick = onBeatClick;
    this.onTabPeekToggle = onTabPeekToggle;
    this.exercise = null;
    this.measures = [];
    this.timeSignature = "4/4";
    this.noteNameMode = "above"; // "off" | "above" | "inside"
    this.tabVisibilityMode = "both"; // "both" | "staff-only" | "blur"
    this.showRhythmGuide = true;
    this.showCoachBanner = true;
    this.showChordDiagrams = true;
    this.showNoteNames = true;
    this.showTabNumbers = true;
    this.showFingerNumbers = false;
    this._tabPeeked = false;
    this.loopMeasureIndex = null;
    this.activeKey = null;
    this._lastRenderWidth = 0;
    this._noteMap = new Map();
    this._measureBounds = new Map();
    this._coachPillEl = null;
    this._lastCoachArgs = null;

    if (typeof ResizeObserver !== "undefined" && this.container) {
      this._ro = new ResizeObserver(() => {
        if (!this.exercise) return;
        const w = this.container.clientWidth || 0;
        if (w > 120 && Math.abs(w - this._lastRenderWidth) > 24) {
          const prevActive = this._lastActiveArgs;
          const prevCoach = this._lastCoachArgs;
          this.render();
          if (prevActive) {
            this.highlightBeat(prevActive.mIdx, prevActive.bIdx, prevActive.isRest, prevCoach);
          }
        }
      });
      this._ro.observe(this.container);
    }
  }

  static getVexFlowStatic() {
    if (typeof window === "undefined") return null;
    if (window.Vex && window.Vex.Flow) return window.Vex.Flow;
    if (window.Vex && window.Vex.Renderer) return window.Vex;
    return null;
  }

  /**
   * Renders an authentic Bravura VexFlow note/rest/tempo icon directly inside any
   * small UI container (eliminating all custom hand-drawn note/rest SVGs).
   */
  static renderInlineBravuraNote(targetEl, { sym = "1/4", dur = 1, isRest = false, color = "#18181B", width = 34, height = 34 } = {}) {
    if (!targetEl) return false;
    const VF = ScoreRenderer.getVexFlowStatic();
    if (!VF) return false;

    targetEl.innerHTML = "";
    try {
      const renderer = new VF.Renderer(targetEl, VF.Renderer.Backends.SVG);
      const scale = 0.62;
      const lw = Math.round(width / scale);
      const lh = Math.round(height / scale);
      renderer.resize(width, height);
      const ctx = renderer.getContext();
      ctx.scale(scale, scale);

      const svg = targetEl.querySelector("svg");
      if (svg) {
        svg.setAttribute("viewBox", `0 0 ${lw} ${lh}`);
        svg.classList.add("vf-mini-glyph");
      }

      const normSym = String(sym || "").toLowerCase();
      let baseDur = "q";
      let isDotted = false;
      if (normSym === "1/1" || dur >= 4) baseDur = "w";
      else if (normSym === "3/4" || dur >= 3) { baseDur = "h"; isDotted = true; }
      else if (normSym === "1/2" || dur >= 2) baseDur = "h";
      else if (normSym === "3/8" || Math.abs((dur || 1) - 1.5) < 0.05) { baseDur = "q"; isDotted = true; }
      else if (normSym === "1/8" || dur <= 0.5) baseDur = "8";

      const staveY = -20;
      const stave = new VF.Stave(0, staveY, lw, {
        spacing_between_lines_px: 10,
        left_bar: false,
        right_bar: false
      });
      if (VF.Barline && VF.Barline.type) {
        stave.setBegBarType(VF.Barline.type.NONE);
        stave.setEndBarType(VF.Barline.type.NONE);
      }
      stave.setNoteStartX(4);

      const duration = isRest ? `${baseDur}r` : baseDur;
      const keys = isRest ? (baseDur === "w" ? ["d/5"] : ["b/4"]) : ["b/4"];

      if (isRest && (baseDur === "w" || baseDur === "h") && svg) {
        const lineY = stave.getYForLine(baseDur === "w" ? 1 : 2);
        const refLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
        refLine.setAttribute("x1", String(Math.round(lw * 0.2)));
        refLine.setAttribute("x2", String(Math.round(lw * 0.8)));
        refLine.setAttribute("y1", String(lineY));
        refLine.setAttribute("y2", String(lineY));
        refLine.setAttribute("stroke", "rgba(113,113,122,0.55)");
        refLine.setAttribute("stroke-width", "1.4");
        svg.appendChild(refLine);
      }

      const notes = [];
      if (!isRest && baseDur === "8") {
        const n1 = new VF.StaveNote({ keys: ["b/4"], duration: "8", stem_direction: 1 });
        const n2 = new VF.StaveNote({ keys: ["b/4"], duration: "8", stem_direction: 1 });
        n1.setStyle({ fillStyle: color, strokeStyle: color });
        n2.setStyle({ fillStyle: color, strokeStyle: color });
        notes.push(n1, n2);
        const beam = new VF.Beam(notes);
        beam.setStyle({ fillStyle: color, strokeStyle: color });
        const voice = new VF.Voice({ num_beats: 1, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
        voice.addTickables(notes);
        new VF.Formatter().joinVoices([voice]).format([voice], Math.max(16, lw - 14));
        voice.draw(ctx, stave);
        beam.setContext(ctx).draw();
      } else {
        const note = new VF.StaveNote({
          keys,
          duration,
          stem_direction: 1,
          align_center: true
        });
        if (isDotted) {
          VF.Dot.buildAndAttach([note], { all: true });
        }
        note.setStyle({ fillStyle: color, strokeStyle: color });
        notes.push(note);
        const voiceBeats = isDotted ? 3 : (baseDur === "w" ? 4 : (baseDur === "h" ? 2 : 1));
        const voice = new VF.Voice({ num_beats: voiceBeats, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT);
        voice.addTickables(notes);
        new VF.Formatter().joinVoices([voice]).format([voice], Math.max(12, lw - 10));
        voice.draw(ctx, stave);
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  getVexFlow() {
    return ScoreRenderer.getVexFlowStatic();
  }

  setTutorOptions(opts = {}) {
    const prevNoteMode = this.noteNameMode;
    const prevTabMode = this.tabVisibilityMode;
    const prevRhythm = this.showRhythmGuide;
    const prevChordDiag = this.showChordDiagrams;

    if (opts.noteNameMode && ["off", "above", "inside"].includes(opts.noteNameMode)) {
      this.noteNameMode = opts.noteNameMode;
      this.showNoteNames = opts.noteNameMode !== "off";
    } else if (opts.showNoteNames !== undefined) {
      this.showNoteNames = Boolean(opts.showNoteNames);
      this.noteNameMode = this.showNoteNames ? (this.noteNameMode === "inside" ? "inside" : "above") : "off";
    }

    if (opts.tabVisibilityMode && ["both", "staff-only", "blur"].includes(opts.tabVisibilityMode)) {
      this.tabVisibilityMode = opts.tabVisibilityMode;
      this.showTabNumbers = opts.tabVisibilityMode !== "staff-only";
      if (this.tabVisibilityMode !== "blur") this._tabPeeked = false;
    } else if (opts.showTabNumbers !== undefined) {
      this.showTabNumbers = Boolean(opts.showTabNumbers);
      this.tabVisibilityMode = this.showTabNumbers ? (this.tabVisibilityMode === "blur" ? "blur" : "both") : "staff-only";
    }

    if (opts.showRhythmGuide !== undefined) {
      this.showRhythmGuide = Boolean(opts.showRhythmGuide);
    }
    if (opts.showCoachBanner !== undefined) {
      this.showCoachBanner = Boolean(opts.showCoachBanner);
      if (!this.showCoachBanner) this.clearCoachBanner();
    }
    if (opts.showChordDiagrams !== undefined) {
      this.showChordDiagrams = Boolean(opts.showChordDiagrams);
    }

    const needsRerender = Boolean(
      this.exercise && (
        prevNoteMode !== this.noteNameMode ||
        prevTabMode !== this.tabVisibilityMode ||
        prevRhythm !== this.showRhythmGuide ||
        prevChordDiag !== this.showChordDiagrams
      )
    );

    if (needsRerender) {
      const prevActive = this._lastActiveArgs;
      const prevCoach = this._lastCoachArgs;
      this.render();
      if (prevActive) {
        this.highlightBeat(prevActive.mIdx, prevActive.bIdx, prevActive.isRest, prevCoach);
      }
      return;
    }

    if (this.container) {
      this.container.classList.toggle("hide-note-names", this.noteNameMode === "off");
      this.container.classList.toggle("hide-tab-numbers", this.tabVisibilityMode === "staff-only");
      const sheet = this.container.querySelector(".vf-score-sheet");
      if (sheet) {
        sheet.classList.toggle("is-tab-blurred", this.tabVisibilityMode === "blur");
        if (this.tabVisibilityMode !== "blur") {
          sheet.classList.remove("is-tab-peeked");
          const oldPeek = sheet.querySelector(".vf-tab-peek-bar");
          if (oldPeek) oldPeek.remove();
        }
      }
    }
  }

  setSightReadingOptions(opts = {}) {
    this.setTutorOptions(opts);
  }

  setLoopMeasure(measureIndexOrNull) {
    this.loopMeasureIndex = measureIndexOrNull;
    if (!this.container) return;
    this.container.querySelectorAll(".vf-loop-band").forEach(el => {
      const m = parseInt(el.dataset.measure, 10);
      el.classList.toggle("is-looped", this.loopMeasureIndex !== null && m === this.loopMeasureIndex);
    });
  }

  loadExercise(exercise, options = null) {
    this.exercise = exercise;
    this._lastActiveArgs = null;
    this._lastCoachArgs = null;
    this.activeKey = null;
    this._tabPeeked = false;

    if (options) {
      if (options.noteNameMode) {
        this.noteNameMode = options.noteNameMode;
        this.showNoteNames = options.noteNameMode !== "off";
      }
      if (options.tabVisibilityMode) {
        this.tabVisibilityMode = options.tabVisibilityMode;
        this.showTabNumbers = options.tabVisibilityMode !== "staff-only";
      }
      if (options.showRhythmGuide !== undefined) {
        this.showRhythmGuide = Boolean(options.showRhythmGuide);
      }
      if (options.showCoachBanner !== undefined) {
        this.showCoachBanner = Boolean(options.showCoachBanner);
      }
      if (options.showChordDiagrams !== undefined) {
        this.showChordDiagrams = Boolean(options.showChordDiagrams);
      }
    }

    if (this.tabVisibilityMode !== "blur") {
      this._tabPeeked = false;
    }

    const ts = exercise.timeSignature || [4, 4];
    this.timeSignature = Array.isArray(ts) ? `${ts[0]}/${ts[1]}` : String(ts);

    if (Array.isArray(exercise.measures) && exercise.measures.length > 0) {
      this.measures = exercise.measures;
    } else {
      this.measures = this._adaptLegacyTabData(exercise);
    }

    this.render();
  }

  hasStandardStaff(exercise) {
    if (!exercise) return false;
    if (exercise.notationMode === "tab" || exercise.clef === "tab") return false;
    const id = exercise.id || "";
    if (id.startsWith("lb-s1-fe") || id.startsWith("bw-w1-fe") || id.startsWith("bw-w1-alt")) return false;
    return true;
  }

  _adaptLegacyTabData(exercise) {
    const isTabOnly = !this.hasStandardStaff(exercise);
    const openMidi = { 1: 64, 2: 59, 3: 55, 4: 50, 5: 45, 6: 40 };
    const pitchNames = ["c", "c#", "d", "d#", "e", "f", "f#", "g", "g#", "a", "a#", "b"];
    const rawMeasures = exercise.tabData || [];

    const durSpecForBeats = (durBeats, sym) => {
      const s = String(sym || "").toLowerCase();
      if (durBeats >= 4 || s === "1/1") return { vexDur: "w", isDotted: false };
      if (durBeats >= 3 || s === "3/4") return { vexDur: "h", isDotted: true };
      if (durBeats >= 2 || s === "1/2") return { vexDur: "h", isDotted: false };
      if (Math.abs(durBeats - 1.5) < 0.05 || s === "3/8") return { vexDur: "q", isDotted: true };
      if (s === "1/8" || durBeats === 0.5) return { vexDur: "8", isDotted: false };
      if (s === "1/16" || durBeats === 0.25) return { vexDur: "16", isDotted: false };
      return { vexDur: "q", isDotted: false };
    };

    const adapted = rawMeasures.map((m, idx) => {
      const events = [];
      const beats = m.beats || [];

      beats.forEach((b, bIdx) => {
        // Detect tie carryover on beat 1 (e.g. "Tied from previous bar" in Session 3 Exercises)
        const isLeadingCrossBarTie = bIdx === 0 && idx > 0 && (b.isSustain || b.type === "sustain") && b.type !== "rest";
        if ((b.isSustain || b.type === "sustain") && !isLeadingCrossBarTie) return;

        let effectiveDur = b.duration || 1;
        if (isLeadingCrossBarTie) {
          let tieSpan = 1;
          for (let k = bIdx + 1; k < beats.length; k++) {
            if ((beats[k].isSustain || beats[k].type === "sustain") && beats[k].note === b.note) {
              tieSpan++;
            } else {
              break;
            }
          }
          effectiveDur = tieSpan;
        }

        const { vexDur, isDotted } = durSpecForBeats(effectiveDur, isLeadingCrossBarTie ? null : b.symbol);

        if (b.type === "rest") {
          events.push({
            beat: b.beat || (bIdx + 1),
            tabBeatIndex: bIdx,
            isRest: true,
            note: "REST",
            vexKey: vexDur === "w" ? "d/5" : "b/4",
            accidental: null,
            duration: vexDur,
            isDotted,
            vexDuration: `${vexDur}r`,
            durationBeats: effectiveDur,
            string: null,
            fret: null,
            pick: "-",
            positions: []
          });
          return;
        }

        if (b.type === "metronome" || exercise.isMetronomeOnly) {
          events.push({
            beat: b.beat || (bIdx + 1),
            tabBeatIndex: bIdx,
            isRest: false,
            isChord: true,
            isMetronomeOnly: true,
            note: b.note || `Beat ${bIdx + 1}`,
            vexKey: "b/4",
            accidental: null,
            duration: vexDur,
            isDotted,
            vexDuration: vexDur,
            durationBeats: effectiveDur,
            string: null,
            fret: null,
            pick: "-",
            positions: []
          });
          return;
        }

        let vexKey = "b/4";
        let accidental = null;
        let positions = [];
        let isChord = false;
        let noteName = b.note || "";
        let preferFlat = isPreferFlatEvent(b);

        if (typeof b.string === "number" && b.fret !== null && b.fret !== undefined) {
          const derived = deriveGuitarNoteFromPosition(b.string, b.fret, preferFlat);
          vexKey = derived.vexKey;
          accidental = derived.accidental;
          preferFlat = derived.preferFlat;
          positions = [{ str: derived.string, fret: derived.fret }];
          noteName = derived.displayName;
        } else {
          isChord = true;
          positions = [{ str: 3, fret: 0 }, { str: 2, fret: 1 }, { str: 1, fret: 0 }];
        }

        events.push({
          beat: b.beat || (bIdx + 1),
          tabBeatIndex: bIdx,
          isRest: false,
          isChord,
          note: noteName,
          preferFlat,
          vexKey,
          accidental,
          duration: vexDur,
          isDotted,
          vexDuration: vexDur,
          durationBeats: effectiveDur,
          string: b.string,
          fret: b.fret,
          pick: isLeadingCrossBarTie ? "-" : (b.pick || "Down"),
          positions,
          tieFromPrev: isLeadingCrossBarTie || Boolean(b.tieFromPrev),
          tieToNext: Boolean(b.tieToNext)
        });
      });

      return {
        measure: m.measure || (idx + 1),
        clef: isTabOnly ? "tab" : "treble",
        notationMode: isTabOnly ? "tab" : "standard",
        timeSignature: this.timeSignature,
        chordName: m.chordName || null,
        events
      };
    });

    // Propagate tieToNext onto previous bar's final event if next bar begins with tieFromPrev
    for (let i = 0; i < adapted.length - 1; i++) {
      const curEvs = adapted[i].events;
      const nxtEvs = adapted[i + 1].events;
      if (curEvs.length > 0 && nxtEvs.length > 0 && nxtEvs[0].tieFromPrev && !curEvs[curEvs.length - 1].isRest) {
        curEvs[curEvs.length - 1].tieToNext = true;
      }
    }

    return adapted;
  }

  _getMeasuresPerSystem(containerWidth) {
    if (!this.measures || this.measures.length === 0) return 4;
    const total = this.measures.length;
    // Always keep standard exercises (up to 8 bars) AND compact / simile drills (up to 11 bars, like p.93/p.94 Ex. 1) on ONE single horizontal line matching the PDF!
    const hasSimile = this.measures.some(m => Boolean(m.isSimile));
    const maxEvents = this.measures.reduce((mx, m) => Math.max(mx, (m.events || []).length), 1);
    if (total <= 8 || (total <= 11 && (hasSimile || maxEvents <= 4))) return total;
    // For longer multi-system pieces (> 8 measures), wrap into balanced systems of 4 or 6:
    if (total % 4 === 0) return 4;
    if (total % 6 === 0) return 6;
    if (total % 3 === 0 && total <= 9) return 3;
    return 4;
  }

  _buildBeatIndexLookup(mIdx) {
    const legacyM = this.exercise && this.exercise.tabData && this.exercise.tabData[mIdx];
    const map = {};
    if (legacyM && Array.isArray(legacyM.beats)) {
      let nonSustainCounter = 0;
      legacyM.beats.forEach((b, bIdx) => {
        if (b.eventIndex !== undefined) {
          if (map[b.eventIndex] === undefined) map[b.eventIndex] = bIdx;
        } else {
          const isLeadingTie = bIdx === 0 && mIdx > 0 && (b.isSustain || b.type === "sustain") && b.type !== "rest";
          if ((!b.isSustain && b.type !== "sustain") || isLeadingTie) {
            map[nonSustainCounter] = bIdx;
            nonSustainCounter++;
          }
        }
      });
    }
    return map;
  }

  render() {
    if (!this.container || !this.exercise) return;
    const VF = this.getVexFlow();
    if (!VF) {
      this.container.innerHTML = `<div class="vf-fallback-notice">VexFlow engraving engine not loaded.</div>`;
      return;
    }

    if (typeof VF.setMusicFont === "function") {
      try { VF.setMusicFont("Bravura"); } catch (e) {}
    }

    this._noteMap.clear();
    this._measureBounds.clear();
    this.container.innerHTML = "";
    this.container.style.position = "relative";

    const totalMeasures = this.measures.length;
    if (totalMeasures === 0) return;

    const availW = Math.max(240, this.container.clientWidth || 760);
    this._lastRenderWidth = availW;

    const showTreble = this.hasStandardStaff(this.exercise);
    const isMetOnly = Boolean(this.exercise && (this.exercise.isMetronomeOnly || this.exercise.id === "free-metronome"));
    const showTab = !isMetOnly && (!showTreble || this.tabVisibilityMode !== "staff-only");
    const isTabBlurred = showTab && this.tabVisibilityMode === "blur";

    const exKeyInfo = getKeySignatureInfo(this.exercise && this.exercise.keySignature);
    const keyGlyphCount = Object.keys(exKeyInfo.accs).length;

    const baseScale = availW < 540 ? 0.86 : 0.82;
    const mps = this._getMeasuresPerSystem(availW);
    const leftGutter = showTreble && showTab ? 18 : 6;
    const rightMargin = availW < 540 ? 18 : 16;
    const clefExtra = showTreble ? (86 + keyGlyphCount * 12) : 58;

    const getMeasureReqWidth = (m, mIdx) => {
      if (m.isSimile) return 72;
      const evs = m.events || [];
      const evCount = Math.max(1, evs.length);
      const mKeyInfo = m.keySignature ? getKeySignatureInfo(m.keySignature) : exKeyInfo;
      const simAccState = Object.create(null);
      let accCount = 0;
      let dotCount = 0;
      let bigFretCount = 0;
      let hasTuplet = false;
      evs.forEach(ev => {
        if (!ev.isRest) {
          if (ev.isChord && Array.isArray(ev.vexKeys) && ev.vexKeys.length > 0) {
            ev.vexKeys.forEach((vk, kIdx) => {
              const cAcc = Array.isArray(ev.vexAccidentals) ? ev.vexAccidentals[kIdx] : null;
              if (resolvePrintedAccidental(simAccState, mKeyInfo.accs, vk, cAcc)) accCount += 1;
            });
          } else if (!ev.isChord) {
            const posD = (typeof ev.string === "number" && ev.fret !== null && ev.fret !== undefined)
              ? deriveGuitarNoteFromPosition(ev.string, ev.fret, isPreferFlatEvent(ev, mKeyInfo.preferFlat))
              : null;
            const vk = posD ? posD.vexKey : (ev.vexKey || "b/4");
            const dAcc = posD ? posD.accidental : ev.accidental;
            if (resolvePrintedAccidental(simAccState, mKeyInfo.accs, vk, dAcc)) accCount += 1;
          }
        }
        if (ev.isDotted) dotCount += 1;
        if (ev.tuplet) hasTuplet = true;
        if ((ev.fret >= 10) || (Array.isArray(ev.positions) && ev.positions.some(p => Number(p.fret) >= 10))) {
          bigFretCount += 1;
        }
      });
      const perEv = evCount >= 12 ? 21 : (evCount >= 8 ? ((accCount === 0 && !hasTuplet) ? 17 : 20) : 18);
      const timeSigExtra = mIdx === 0 ? 18 : 0;
      const repeatExtra = (m.repeatStart ? 14 : 0) + (m.repeatEnd ? 12 : 0);
      const minBarW = evCount <= 2 ? 68 : 90;
      return Math.max(
        minBarW,
        40 + timeSigExtra + repeatExtra + evCount * perEv + accCount * 15 + dotCount * 8 + bigFretCount * 5 + (hasTuplet ? 26 : 0)
      );
    };

    const measureReqWidths = this.measures.map((m, idx) => getMeasureReqWidth(m, idx));
    const systems = [];
    let maxSysMinLogicalW = 0;
    const customSizes = Array.isArray(this.exercise && this.exercise.systemSizes)
      ? this.exercise.systemSizes.filter(n => Number.isInteger(n) && n > 0)
      : null;
    const customSum = customSizes ? customSizes.reduce((a, b) => a + b, 0) : 0;
    if (customSizes && customSum === totalMeasures) {
      let ptr = 0;
      customSizes.forEach(sz => {
        const items = this.measures.slice(ptr, ptr + sz);
        const rws = measureReqWidths.slice(ptr, ptr + sz);
        const reqSum = rws.reduce((s, v) => s + v, 0);
        const barGridCols = sz === 1 && totalMeasures > 1 ? 2 : sz;
        const scaledReq = sz < barGridCols ? Math.ceil(reqSum * (barGridCols / sz)) : reqSum;
        maxSysMinLogicalW = Math.max(maxSysMinLogicalW, leftGutter + clefExtra + scaledReq + rightMargin);
        systems.push({ startIdx: ptr, items, reqWidths: rws, reqSum });
        ptr += sz;
      });
    } else {
      for (let i = 0; i < totalMeasures; i += mps) {
        const items = this.measures.slice(i, i + mps);
        const reqSum = items.reduce((s, _, k) => s + measureReqWidths[i + k], 0);
        const countInRow = items.length;
        const barGridCols = countInRow === 1 && totalMeasures > 1 ? Math.min(2, mps) : countInRow;
        const scaledReq = countInRow < barGridCols ? Math.ceil(reqSum * (barGridCols / countInRow)) : reqSum;
        maxSysMinLogicalW = Math.max(maxSysMinLogicalW, leftGutter + clefExtra + scaledReq + rightMargin);
        systems.push({ startIdx: i, items, reqWidths: measureReqWidths.slice(i, i + mps), reqSum });
      }
    }

    const logicalW = Math.max(Math.floor(availW / baseScale), maxSysMinLogicalW);

    const naturalScale = availW / logicalW;
    const minReadableScale = (customSizes && customSum === totalMeasures) ? 0.46 : 0.54;
    const SCALE = Math.max(naturalScale, minReadableScale);
    this._activeScale = SCALE;

    const renderedW = Math.max(availW, Math.ceil(logicalW * SCALE));

    const SVG_NS = "http://www.w3.org/2000/svg";
    const sheetWrap = document.createElement("div");
    sheetWrap.className = `vf-score-sheet ${isTabBlurred ? "is-tab-blurred" : ""} ${this._tabPeeked ? "is-tab-peeked" : ""}`;
    this.container.appendChild(sheetWrap);

    if (isTabBlurred) {
      const peekBar = document.createElement("div");
      peekBar.className = "vf-tab-peek-bar";
      peekBar.innerHTML = `
        <span class="vf-peek-hint">TAB blurred for sight-reading &middot; Hover staff or click to peek</span>
        <button type="button" class="micro-pill vf-peek-toggle-btn">${this._tabPeeked ? "Re-Blur TAB" : "Peek TAB"}</button>
      `;
      peekBar.querySelector(".vf-peek-toggle-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        this._tabPeeked = !this._tabPeeked;
        sheetWrap.classList.toggle("is-tab-peeked", this._tabPeeked);
        e.currentTarget.textContent = this._tabPeeked ? "Re-Blur TAB" : "Peek TAB";
      });
      sheetWrap.appendChild(peekBar);
    }

    // Floating Live Action Coach Pill (anchored above active measure during playback/seek)
    const coachPill = document.createElement("div");
    coachPill.className = "vf-coach-pill";
    coachPill.hidden = true;
    this.container.appendChild(coachPill);
    this._coachPillEl = coachPill;

    let prevMeasureTail = null;

    const hasAnyChordDiagrams = Boolean(
      showTreble &&
      this.showChordDiagrams &&
      typeof window !== "undefined" &&
      typeof window.lookupGuitarChordShape === "function" &&
      this.measures.some(m => !m.isSimile && (m.chordName || (m.events || []).some(ev => ev.chordChange)))
    );

    systems.forEach((sys, sysIdx) => {
      const sysEl = document.createElement("div");
      sysEl.className = "vf-system-block";
      sysEl.id = `score-system-${sysIdx}`;
      sheetWrap.appendChild(sysEl);

      const sysHasChords = hasAnyChordDiagrams && sys.items.some(m => !m.isSimile && (m.chordName || (m.events || []).some(ev => ev.chordChange)));
      const sysHasVolta = sys.items.some(m => Boolean(m.volta));
      const topPad = sysHasChords
        ? ((this.noteNameMode === "above" ? 90 : 80) + (sysHasVolta ? 18 : 0))
        : (sysHasVolta ? 72 : 56);
      const trebleY = topPad;
      const tabY = showTreble ? (topPad + 128) : (topPad + 4);
      const tabLinesH = 5 * 10.5;
      const bottomMarkingsH = (this.showRhythmGuide ? 52 : 28) + 20;
      const rawSysH = showTab ? (tabY + tabLinesH + bottomMarkingsH) : (trebleY + 54 + bottomMarkingsH);
      const sysH = Math.ceil(Math.max(rawSysH, (showTreble && showTab) ? (topPad + 280) : 180));

      const renderer = new VF.Renderer(sysEl, VF.Renderer.Backends.SVG);
      renderer.resize(renderedW, Math.ceil(sysH * SCALE));
      const ctx = renderer.getContext();
      ctx.scale(SCALE, SCALE);

      const svgEl = sysEl.querySelector("svg");
      if (svgEl) {
        svgEl.classList.add("vf-system-svg");
        svgEl.setAttribute("viewBox", `0 0 ${logicalW} ${sysH}`);
        svgEl.setAttribute("preserveAspectRatio", "xMidYMin meet");
        svgEl.removeAttribute("height");
        svgEl.removeAttribute("width");
        svgEl.style.removeProperty("height");
        svgEl.style.removeProperty("max-height");
        if (renderedW > availW + 2) {
          svgEl.classList.add("is-wide-scroll");
          svgEl.style.setProperty("width", `${renderedW}px`, "important");
          svgEl.style.minWidth = `${renderedW}px`;
        } else {
          svgEl.classList.remove("is-wide-scroll");
          svgEl.style.width = "100%";
          svgEl.style.minWidth = "";
        }
        svgEl.style.height = "auto";
        svgEl.style.maxHeight = "none";
        svgEl.style.overflow = "visible";
      }

      const backdropLayer = document.createElementNS(SVG_NS, "g");
      backdropLayer.setAttribute("class", "vf-backdrop-layer");
      const tabLayer = document.createElementNS(SVG_NS, "g");
      tabLayer.setAttribute("class", "vf-tab-blur-wrap");
      const overlayLayer = document.createElementNS(SVG_NS, "g");
      overlayLayer.setAttribute("class", "vf-overlay-layer");

      if (svgEl) {
        svgEl.insertBefore(backdropLayer, svgEl.firstChild);
        svgEl.appendChild(tabLayer);
      }

      if (isTabBlurred) {
        tabLayer.addEventListener("click", (e) => {
          e.stopPropagation();
          this._tabPeeked = !this._tabPeeked;
          sheetWrap.classList.toggle("is-tab-peeked", this._tabPeeked);
          const btn = sheetWrap.querySelector(".vf-peek-toggle-btn");
          if (btn) btn.textContent = this._tabPeeked ? "Re-Blur TAB" : "Peek TAB";
          if (this.onTabPeekToggle) this.onTabPeekToggle(this._tabPeeked);
        });
      }

      const captureIntoTabLayer = (fn) => {
        if (!svgEl) { fn(); return; }
        const before = new Set(Array.from(svgEl.children));
        fn();
        Array.from(svgEl.children).forEach(ch => {
          if (!before.has(ch) && ch !== backdropLayer && ch !== tabLayer && ch !== overlayLayer) {
            tabLayer.appendChild(ch);
          }
        });
      };

      const usableW = logicalW - leftGutter - rightMargin;
      const countInRow = sys.items.length;
      const barGridCols = countInRow === 1 && totalMeasures > 1 ? Math.min(2, mps) : countInRow;
      const remainingW = usableW - clefExtra;
      const targetContentW = countInRow < barGridCols
        ? Math.max(sys.reqSum, Math.floor(remainingW * (countInRow / barGridCols)))
        : remainingW;
      const barContentWidths = sys.reqWidths.map(rw => Math.floor((targetContentW * rw) / Math.max(1, sys.reqSum)));
      const allocDiff = targetContentW - barContentWidths.reduce((a, b) => a + b, 0);
      if (barContentWidths.length > 0 && allocDiff !== 0) {
        barContentWidths[barContentWidths.length - 1] += allocDiff;
      }

      if (isTabBlurred && svgEl) {
        const hoverZone = document.createElementNS(SVG_NS, "rect");
        hoverZone.setAttribute("class", "vf-tab-hover-zone");
        hoverZone.setAttribute("x", String(leftGutter));
        hoverZone.setAttribute("y", String(tabY - 8));
        hoverZone.setAttribute("width", String(usableW));
        hoverZone.setAttribute("height", "72");
        hoverZone.setAttribute("fill", "transparent");
        hoverZone.style.cursor = "pointer";
        tabLayer.appendChild(hoverZone);
      }

      let curX = leftGutter;
      const voltaRuns = [];
      let sysLastChordX = -Infinity;

      sys.items.forEach((m, mInSysIdx) => {
        const mIdx = sys.startIdx + mInSysIdx;
        const isFirstInSys = mInSysIdx === 0;
        const isLastOfPiece = mIdx === totalMeasures - 1;
        const contentW = barContentWidths[mInSysIdx] || Math.floor(remainingW / barGridCols);
        const mWidth = isFirstInSys ? (contentW + clefExtra) : contentW;
        const tsStr = m.timeSignature || this.timeSignature || "4/4";
        const events = m.events || [];
        const beatLookup = this._buildBeatIndexLookup(mIdx);

        if (m.volta) {
          const prevRun = voltaRuns[voltaRuns.length - 1];
          if (prevRun && prevRun.label === String(m.volta) && prevRun.endIdx === mIdx - 1) {
            prevRun.endIdx = mIdx;
            prevRun.endX = curX + mWidth;
          } else {
            voltaRuns.push({ label: String(m.volta), startIdx: mIdx, endIdx: mIdx, startX: curX, endX: curX + mWidth, hasRepeatEnd: Boolean(m.repeatEnd) });
          }
          if (m.repeatEnd && voltaRuns.length > 0) {
            voltaRuns[voltaRuns.length - 1].hasRepeatEnd = true;
          }
        }

        let stave = null;
        let tabStave = null;

        if (showTreble) {
          stave = new VF.Stave(curX, trebleY, mWidth, {
            spacing_between_lines_px: 11
          });
          stave.setStyle({ strokeStyle: "#27272A", lineWidth: 1.0 });
          stave.setMeasure(m.measure || (mIdx + 1));

          if (isFirstInSys) {
            stave.addClef("treble");
            const sysKeyInfo = (sys.items[0] && sys.items[0].keySignature)
              ? getKeySignatureInfo(sys.items[0].keySignature)
              : exKeyInfo;
            if (sysKeyInfo.vfKey) {
              stave.addKeySignature(sysKeyInfo.vfKey);
            }
            if (mIdx === 0) stave.addTimeSignature(tsStr);
          }
          if (m.repeatStart) {
            stave.setBegBarType(VF.Barline.type.REPEAT_BEGIN);
          }
          if (m.repeatEnd) {
            stave.setEndBarType(VF.Barline.type.REPEAT_END);
          } else if (m.doubleBar) {
            stave.setEndBarType(VF.Barline.type.DOUBLE);
          } else if (isLastOfPiece) {
            stave.setEndBarType(VF.Barline.type.END);
          }
          stave.setContext(ctx);
        }

        if (showTab) {
          tabStave = new VF.TabStave(curX, tabY, mWidth, {
            spacing_between_lines_px: 10.5
          });
          tabStave.setStyle({ strokeStyle: "#3F3F46", lineWidth: 0.95 });
          if (!showTreble) tabStave.setMeasure(m.measure || (mIdx + 1));

          if (isFirstInSys) {
            tabStave.addClef("tab");
            if (!showTreble && mIdx === 0) tabStave.addTimeSignature(tsStr);
          }
          if (m.repeatStart) {
            tabStave.setBegBarType(VF.Barline.type.REPEAT_BEGIN);
          }
          if (m.repeatEnd) {
            tabStave.setEndBarType(VF.Barline.type.REPEAT_END);
          } else if (m.doubleBar) {
            tabStave.setEndBarType(VF.Barline.type.DOUBLE);
          } else if (isLastOfPiece) {
            tabStave.setEndBarType(VF.Barline.type.END);
          }
          tabStave.setContext(ctx);
        }

        if (stave) stave.draw();
        if (tabStave) captureIntoTabLayer(() => tabStave.draw());

        const extraBarStartPad = isFirstInSys ? (m.repeatStart ? 10 : 0) : (m.repeatStart ? 12 : 8);
        const commonNoteStartX = (showTreble && showTab
          ? Math.max(stave.getNoteStartX(), tabStave.getNoteStartX()) + 6
          : (showTreble ? stave.getNoteStartX() : tabStave.getNoteStartX()) + 4) + extraBarStartPad;
        if (stave) stave.setNoteStartX(commonNoteStartX);
        if (tabStave) tabStave.setNoteStartX(commonNoteStartX);
        if (m.volta && isFirstInSys && voltaRuns.length > 0) {
          const activeVolta = voltaRuns[voltaRuns.length - 1];
          if (activeVolta.startIdx === mIdx) {
            activeVolta.startX = Math.max(curX, commonNoteStartX - 14);
          }
        }

        if (showTreble && showTab) {
          if (isFirstInSys) {
            const bracket = new VF.StaveConnector(stave, tabStave);
            bracket.setType(VF.StaveConnector.type.BRACKET);
            bracket.setContext(ctx).draw();

            const leftLine = new VF.StaveConnector(stave, tabStave);
            leftLine.setType(VF.StaveConnector.type.SINGLE_LEFT);
            leftLine.setContext(ctx).draw();
          }

          const rightConn = new VF.StaveConnector(stave, tabStave);
          rightConn.setType(
            m.repeatEnd
              ? VF.StaveConnector.type.BOLD_DOUBLE_RIGHT
              : (isLastOfPiece ? VF.StaveConnector.type.THIN_DOUBLE : VF.StaveConnector.type.SINGLE_RIGHT)
          );
          rightConn.setContext(ctx).draw();
        }

        const topLineY = showTreble ? stave.getYForLine(0) : tabStave.getYForLine(0);
        const trebleBotY = showTreble ? stave.getYForLine(4) : topLineY;
        const tabTopY = showTab ? tabStave.getYForLine(0) : trebleBotY;
        const botLineY = showTab ? tabStave.getYForLine(5) : trebleBotY;

        this._measureBounds.set(mIdx, {
          sysEl,
          x: curX,
          width: mWidth,
          topLineY,
          botLineY
        });

        const loopTop = topLineY - 6;
        const loopBot = botLineY + 6;
        const loopBand = document.createElementNS(SVG_NS, "rect");
        loopBand.setAttribute("class", `vf-loop-band ${this.loopMeasureIndex === mIdx ? "is-looped" : ""}`);
        loopBand.setAttribute("data-measure", String(mIdx));
        loopBand.setAttribute("x", String(curX + 1));
        loopBand.setAttribute("y", String(loopTop));
        loopBand.setAttribute("width", String(Math.max(10, mWidth - 2)));
        loopBand.setAttribute("height", String(loopBot - loopTop));
        loopBand.setAttribute("stroke", "none");
        backdropLayer.appendChild(loopBand);

        if (m.isSimile) {
          const barLeft = commonNoteStartX;
          const barRight = curX + mWidth - 10;
          const simCenterX = (barLeft + barRight) / 2;
          const simileEls = [];

          if (showTreble) {
            const trMidY = trebleY + 22;
            const trG = this._drawSimileGlyph(SVG_NS, overlayLayer, simCenterX, trMidY);
            simileEls.push(trG);
          }
          if (showTab) {
            const tbMidY = tabY + 26.25;
            const tbG = this._drawSimileGlyph(SVG_NS, tabLayer, simCenterX, tbMidY);
            simileEls.push(tbG);
          }

          const evCountSim = Math.max(1, events.length);
          const spanW = Math.max(24, barRight - barLeft);
          const simSlotW = spanW / evCountSim;
          let runB = 0;

          events.forEach((ev, evIdx) => {
            const startBeatIdx = beatLookup[evIdx] !== undefined ? beatLookup[evIdx] : evIdx;
            const slotCenterX = barLeft + simSlotW * (evIdx + 0.5);
            const bandRect = document.createElementNS(SVG_NS, "rect");
            bandRect.setAttribute("class", "vf-cursor-band");
            bandRect.setAttribute("id", `vf-cursor-${mIdx}-${evIdx}`);
            bandRect.setAttribute("x", String(Math.round(simCenterX - 18)));
            bandRect.setAttribute("y", String(topLineY - 8));
            bandRect.setAttribute("width", "36");
            bandRect.setAttribute("height", String(botLineY - topLineY + 16));
            bandRect.setAttribute("rx", "6");
            bandRect.setAttribute("ry", "6");
            bandRect.setAttribute("stroke", "none");
            backdropLayer.appendChild(bandRect);

            const hitRect = document.createElementNS(SVG_NS, "rect");
            hitRect.setAttribute("class", "vf-hit-target");
            hitRect.setAttribute("x", String(Math.round(barLeft + simSlotW * evIdx)));
            hitRect.setAttribute("y", String(topLineY - 12));
            hitRect.setAttribute("width", String(Math.max(12, Math.round(simSlotW))));
            hitRect.setAttribute("height", String(Math.max(24, botLineY - topLineY + 24)));
            hitRect.setAttribute("fill", "transparent");
            hitRect.setAttribute("stroke", "none");
            hitRect.style.cursor = "pointer";
            hitRect.addEventListener("click", (e) => {
              e.stopPropagation();
              if (this.onBeatClick) this.onBeatClick(mIdx, startBeatIdx, evIdx);
            });
            overlayLayer.appendChild(hitRect);

            if (this.showRhythmGuide) {
              const guideG = document.createElementNS(SVG_NS, "g");
              guideG.setAttribute("class", "vf-rhythm-item is-normal");
              const numText = document.createElementNS(SVG_NS, "text");
              numText.setAttribute("class", "vf-rhythm-count");
              numText.setAttribute("x", String(slotCenterX));
              numText.setAttribute("y", String(botLineY + 20));
              numText.setAttribute("text-anchor", "middle");
              numText.textContent = String(Math.round(runB + 1));
              guideG.appendChild(numText);
              overlayLayer.appendChild(guideG);
            }
            runB += (ev.durationBeats || 1);

            this._noteMap.set(`${mIdx}-${evIdx}`, {
              bandEl: bandRect,
              noteEls: simileEls,
              textEls: [],
              sysEl,
              headX: simCenterX
            });
          });
        } else if (events.length > 0) {
          const mKeyInfo = m.keySignature ? getKeySignatureInfo(m.keySignature) : exKeyInfo;
          const barAccState = Object.create(null);
          const vfStaveNotes = [];
          const vfTabNotes = [];
          const beatMeta = [];
          const vfTies = [];
          const vfTabTies = [];

          events.forEach((ev, evIdx) => {
            const rawDur = (ev.duration || "q").replace(/[^0-9a-z]/gi, "").replace(/r$/i, "").toLowerCase();
            const normalizedDur = rawDur === "e" ? "8" : rawDur;
            const safeDur = (normalizedDur === "w" || normalizedDur === "h" || normalizedDur === "q" || normalizedDur === "8" || normalizedDur === "16" || normalizedDur === "32")
              ? normalizedDur
              : "q";
            const durCode = ev.isRest ? `${safeDur}r` : safeDur;

            let sn = null;
            let tn = null;

            const posDerived = (!ev.isRest && !ev.isChord && typeof ev.string === "number" && ev.fret !== null && ev.fret !== undefined)
              ? deriveGuitarNoteFromPosition(ev.string, ev.fret, isPreferFlatEvent(ev, mKeyInfo.preferFlat))
              : null;

            if (showTreble) {
              let keys = [posDerived ? posDerived.vexKey : (ev.vexKey || (safeDur === "w" && ev.isRest ? "d/5" : "b/4"))];
              let alignCenter = false;
              const derivedAcc = posDerived ? posDerived.accidental : ev.accidental;

              if (ev.isRest) {
                keys = safeDur === "w" ? ["d/5"] : ["b/4"];
                alignCenter = events.length === 1 && safeDur === "w";
              } else if (ev.isChord) {
                if (Array.isArray(ev.vexKeys) && ev.vexKeys.length > 0) {
                  keys = ev.vexKeys;
                } else {
                  keys = (safeDur === "w" || safeDur === "h") ? ["b/4"] : ["b/4/s"];
                }
              }

              sn = new VF.StaveNote({
                clef: "treble",
                keys,
                duration: durCode,
                auto_stem: true,
                align_center: alignCenter
              });

              if (ev.isDotted) {
                VF.Dot.buildAndAttach([sn], { all: true });
              }
              if (ev.isChord && Array.isArray(ev.vexKeys) && ev.vexKeys.length > 0) {
                ev.vexKeys.forEach((vk, kIdx) => {
                  const rawAcc = Array.isArray(ev.vexAccidentals) ? ev.vexAccidentals[kIdx] : null;
                  const printedAcc = resolvePrintedAccidental(barAccState, mKeyInfo.accs, vk, rawAcc);
                  if (printedAcc) {
                    sn.addModifier(new VF.Accidental(printedAcc), kIdx);
                  }
                });
              } else if (!ev.isChord && !ev.isRest) {
                const printedAcc = resolvePrintedAccidental(barAccState, mKeyInfo.accs, keys[0], derivedAcc);
                if (printedAcc) {
                  sn.addModifier(new VF.Accidental(printedAcc), 0);
                }
              }
              if (ev.isRest) {
                sn.setStyle({ fillStyle: "#DC2626", strokeStyle: "#DC2626" });
              } else {
                sn.setStyle({ fillStyle: "#18181B", strokeStyle: "#18181B" });
              }
              vfStaveNotes.push(sn);
            }

            if (showTab) {
              if (ev.isRest || ev.isSlashRhythm) {
                tn = new VF.GhostNote({ duration: safeDur });
              } else {
                const pos = posDerived
                  ? [{ str: posDerived.string, fret: String(posDerived.fret) }]
                  : ((ev.positions && ev.positions.length > 0)
                      ? ev.positions.map(p => ({ str: p.str, fret: String(p.fret) }))
                      : [{ str: 1, fret: "0" }]);
                tn = new VF.TabNote({
                  positions: pos,
                  duration: safeDur
                });
                if (ev.isDotted) {
                  VF.Dot.buildAndAttach([tn], { all: true });
                }
                tn.setStyle({ fillStyle: "#18181B", strokeStyle: "#18181B" });
              }
              vfTabNotes.push(tn);
            }

            beatMeta.push({
              ev,
              evIdx,
              safeDur,
              sn,
              tn,
              startBeatIdx: beatLookup[evIdx] !== undefined ? beatLookup[evIdx] : evIdx
            });
          });

          try {
            const tsParts = tsStr.split("/");
            const voiceOpts = {
              num_beats: parseInt(tsParts[0], 10) || 4,
              beat_value: parseInt(tsParts[1], 10) || 4
            };
            const voices = [];

            let beams = [];
            let tuplets = [];
            for (let ti = 0; ti + 2 < beatMeta.length; ) {
              if (beatMeta[ti].ev.tuplet === 3 && beatMeta[ti + 1].ev.tuplet === 3 && beatMeta[ti + 2].ev.tuplet === 3) {
                if (showTreble && vfStaveNotes[ti] && vfStaveNotes[ti + 1] && vfStaveNotes[ti + 2]) {
                  tuplets.push(new VF.Tuplet([vfStaveNotes[ti], vfStaveNotes[ti + 1], vfStaveNotes[ti + 2]], { location: VF.Tuplet.LOCATION_TOP }));
                }
                if (showTab && vfTabNotes[ti] && vfTabNotes[ti + 1] && vfTabNotes[ti + 2]) {
                  new VF.Tuplet([vfTabNotes[ti], vfTabNotes[ti + 1], vfTabNotes[ti + 2]]);
                }
                ti += 3;
              } else {
                ti++;
              }
            }

            if (showTreble && vfStaveNotes.length > 0) {
              const stdVoice = new VF.Voice(voiceOpts).setMode(VF.Voice.Mode.SOFT);
              stdVoice.addTickables(vfStaveNotes);
              beams = VF.Beam.generateBeams(vfStaveNotes);
              voices.push(stdVoice);
            }

            if (showTab && vfTabNotes.length > 0) {
              const tabVoice = new VF.Voice(voiceOpts).setMode(VF.Voice.Mode.SOFT);
              tabVoice.addTickables(vfTabNotes);
              voices.push(tabVoice);
            }

            if (voices.length > 0) {
              const noteStartX = showTreble ? stave.getNoteStartX() : tabStave.getNoteStartX();
              const noteEndX = curX + mWidth - (isLastOfPiece ? 22 : 16);
              const formatWidth = Math.max(40, noteEndX - noteStartX);

              new VF.Formatter().joinVoices(voices).format(voices, formatWidth);

              if (showTreble && voices[0]) {
                voices[0].draw(ctx, stave);
                beams.forEach(b => b.setContext(ctx).draw());
                tuplets.forEach(tp => tp.setContext(ctx).draw());
              }
              const tabVoice = showTreble ? voices[1] : voices[0];
              if (showTab && tabVoice) {
                captureIntoTabLayer(() => tabVoice.draw(ctx, tabStave));
              }

              beatMeta.forEach((meta, i) => {
                if (meta.ev.tieFromPrev && prevMeasureTail && prevMeasureTail.sameSystem === sysIdx && i === 0) {
                  if (showTreble && prevMeasureTail.sn && meta.sn) {
                    vfTies.push(new VF.StaveTie({
                      first_note: prevMeasureTail.sn,
                      last_note: meta.sn,
                      first_indices: [0],
                      last_indices: [0]
                    }));
                  }
                  if (showTab && prevMeasureTail.tn && meta.tn && !meta.ev.isRest) {
                    vfTabTies.push(new VF.TabTie({
                      first_note: prevMeasureTail.tn,
                      last_note: meta.tn,
                      first_indices: [0],
                      last_indices: [0]
                    }));
                  }
                } else if (meta.ev.tieFromPrev && i === 0 && showTreble && meta.sn) {
                  vfTies.push(new VF.StaveTie({
                    first_note: null,
                    last_note: meta.sn,
                    first_indices: [0],
                    last_indices: [0]
                  }));
                }

                if (meta.ev.tieToNext && i + 1 < beatMeta.length) {
                  const nxt = beatMeta[i + 1];
                  if (showTreble && meta.sn && nxt.sn) {
                    vfTies.push(new VF.StaveTie({
                      first_note: meta.sn,
                      last_note: nxt.sn,
                      first_indices: [0],
                      last_indices: [0]
                    }));
                  }
                  if (showTab && meta.tn && nxt.tn && !meta.ev.isRest && !nxt.ev.isRest) {
                    vfTabTies.push(new VF.TabTie({
                      first_note: meta.tn,
                      last_note: nxt.tn,
                      first_indices: [0],
                      last_indices: [0]
                    }));
                  }
                } else if (meta.ev.tieToNext && i === beatMeta.length - 1 && mInSysIdx === countInRow - 1 && showTreble && meta.sn) {
                  vfTies.push(new VF.StaveTie({
                    first_note: meta.sn,
                    last_note: null,
                    first_indices: [0],
                    last_indices: [0]
                  }));
                }
              });

              vfTies.forEach(t => t.setContext(ctx).draw());
              if (vfTabTies.length > 0) {
                captureIntoTabLayer(() => vfTabTies.forEach(t => t.setContext(ctx).draw()));
              }
            }
          } catch (vfErr) {
            console.warn(`VexFlow formatting error on Measure ${mIdx + 1}:`, vfErr);
          }

          if (beatMeta.length > 0) {
            const lastB = beatMeta[beatMeta.length - 1];
            prevMeasureTail = { sameSystem: sysIdx, sn: lastB.sn, tn: lastB.tn };
          }

          const hasAnyPick = beatMeta.some(x => !x.ev.isRest && x.ev.pick && x.ev.pick !== "-");
          let runningBeatPos = 0.0;

          // Compute aligned Y clearance above stems, beams, ties, dots, and measure numbers
          let measureNoteTopY = topLineY;
          beatMeta.forEach(meta => {
            if (!meta.sn) return;
            try {
              if (typeof meta.sn.getBoundingBox === "function") {
                const bb = meta.sn.getBoundingBox();
                if (bb) measureNoteTopY = Math.min(measureNoteTopY, bb.getY());
              }
              if (typeof meta.sn.getYs === "function") {
                const ys = meta.sn.getYs();
                if (ys && ys.length > 0 && (meta.ev.tieToNext || meta.ev.tieFromPrev) && ys[0] <= topLineY + 12) {
                  measureNoteTopY = Math.min(measureNoteTopY, ys[0] - 14);
                }
              }
            } catch (e) {}
          });
          const aboveNoteY = Math.min(topLineY - 17, measureNoteTopY - 8);

          // Overlay labels, Note Names (Above/Inside), Rhythm Counting Guide, Cursors & Hit Targets
          let lastPrintedChord = null;
          beatMeta.forEach((meta, idx) => {
            const { ev, evIdx, safeDur, sn, tn, startBeatIdx } = meta;
            const refNote = sn || tn;
            if (!refNote) return;

            let headX = curX + 24;
            let headY = topLineY + 22;
            if (sn) {
              try {
                if (typeof sn.getNoteHeadBeginX === "function" && typeof sn.getNoteHeadEndX === "function") {
                  const bX = sn.getNoteHeadBeginX();
                  const eX = sn.getNoteHeadEndX();
                  if (typeof bX === "number" && typeof eX === "number" && !isNaN(bX) && !isNaN(eX) && eX > bX) {
                    headX = (bX + eX) / 2;
                  } else if (tn && typeof tn.getAbsoluteX === "function") {
                    headX = tn.getAbsoluteX();
                  } else if (typeof sn.getAbsoluteX === "function") {
                    headX = sn.getAbsoluteX() + 4.75;
                  }
                } else if (tn && typeof tn.getAbsoluteX === "function") {
                  headX = tn.getAbsoluteX();
                } else if (typeof sn.getAbsoluteX === "function") {
                  headX = sn.getAbsoluteX() + 4.75;
                }
                if (typeof sn.getYs === "function") {
                  const ys = sn.getYs();
                  if (ys && ys.length > 0) headY = ys[0];
                }
              } catch (e) {}
            } else if (tn) {
              try {
                if (typeof tn.getAbsoluteX === "function") {
                  headX = tn.getAbsoluteX();
                }
              } catch (e) {}
            }

            const rawChordLabel = ev.chordChange || (idx === 0 ? m.chordName : null);
            const chordLabel = rawChordLabel && rawChordLabel !== lastPrintedChord ? rawChordLabel : null;
            if (rawChordLabel) lastPrintedChord = rawChordLabel;
            if (chordLabel) {
              const chTextY = this.noteNameMode === "above" ? (aboveNoteY - 13) : (topLineY - 18);
              const chordRenderX = Math.min(logicalW - 22, Math.max(headX, sysLastChordX + 30));
              sysLastChordX = chordRenderX;
              const chText = document.createElementNS(SVG_NS, "text");
              chText.setAttribute("class", "vf-chord-label");
              chText.setAttribute("x", String(chordRenderX - 3));
              chText.setAttribute("y", String(chTextY));
              chText.textContent = chordLabel;
              overlayLayer.appendChild(chText);

              if (showTreble && this.showChordDiagrams) {
                this._drawChordDiagramSvg(SVG_NS, overlayLayer, chordRenderX + 4, chTextY - 11, chordLabel);
              }
            }

            const textEls = [];
            const noteEls = [];
            const labelSrc = (!ev.isRest && !ev.isChord && typeof ev.string === "number" && ev.fret !== null && ev.fret !== undefined)
              ? deriveGuitarNoteFromPosition(ev.string, ev.fret, isPreferFlatEvent(ev, mKeyInfo.preferFlat)).displayName
              : (ev.note || "");
            const shortPitch = String(labelSrc).replace(/^High\s+/i, "").replace(/^Low\s+/i, "").trim();

            if (showTreble && !ev.isRest && !ev.isChord && shortPitch) {
              if (this.noteNameMode === "above") {
                const nmText = document.createElementNS(SVG_NS, "text");
                nmText.setAttribute("class", "vf-note-label vf-note-above");
                nmText.setAttribute("x", String(headX));
                nmText.setAttribute("y", String(aboveNoteY));
                nmText.setAttribute("text-anchor", "middle");
                nmText.textContent = shortPitch;
                overlayLayer.appendChild(nmText);
                textEls.push(nmText);
              } else if (this.noteNameMode === "inside") {
                const isHollow = safeDur === "w" || safeDur === "h";

                // Mask underlying Bravura notehead glyph path while preserving stems, dots, accidentals, and ledger lines
                if (ev.isSlashRhythm && showTab) {
              const tabMidY = tabY + 26.25;
              const slashG = document.createElementNS(SVG_NS, "g");
              slashG.setAttribute("class", "vf-tab-slash");
              const slashLn = document.createElementNS(SVG_NS, "line");
              slashLn.setAttribute("x1", String(headX - 4));
              slashLn.setAttribute("y1", String(tabMidY + 7));
              slashLn.setAttribute("x2", String(headX + 4));
              slashLn.setAttribute("y2", String(tabMidY - 7));
              slashLn.setAttribute("stroke", "#18181B");
              slashLn.setAttribute("stroke-width", "1.7");
              slashLn.setAttribute("stroke-linecap", "round");
              slashG.appendChild(slashLn);
              tabLayer.appendChild(slashG);
              noteEls.push(slashG);
            }

            if (sn && typeof sn.getSVGElement === "function") {
                  const snSvg = sn.getSVGElement();
                  const nhPath = snSvg ? snSvg.querySelector(".vf-notehead > path") : null;
                  if (nhPath) nhPath.classList.add("vf-alpha-head-hidden");
                }

                const insideG = document.createElementNS(SVG_NS, "g");
                insideG.setAttribute("class", "vf-inside-head-group");

                const oval = document.createElementNS(SVG_NS, "ellipse");
                oval.setAttribute("class", `vf-alpha-oval ${isHollow ? "is-hollow" : "is-filled"}`);
                oval.setAttribute("cx", String(headX));
                oval.setAttribute("cy", String(headY));
                oval.setAttribute("rx", shortPitch.length > 1 ? "6.6" : "5.5");
                oval.setAttribute("ry", "4.2");

                const letter = document.createElementNS(SVG_NS, "text");
                letter.setAttribute("class", `vf-alpha-letter ${isHollow ? "is-hollow" : "is-filled"} ${shortPitch.length > 1 ? "is-accidental" : ""}`);
                letter.setAttribute("x", String(headX));
                letter.setAttribute("y", String(headY));
                letter.setAttribute("text-anchor", "middle");
                letter.setAttribute("dominant-baseline", "central");
                letter.textContent = shortPitch;

                insideG.appendChild(oval);
                insideG.appendChild(letter);
                overlayLayer.appendChild(insideG);
                noteEls.push(insideG);
              }
            }

            if (!ev.isRest && ev.pick && ev.pick !== "-") {
              const pkText = document.createElementNS(SVG_NS, "text");
              pkText.setAttribute("class", "vf-pick-label");
              pkText.setAttribute("x", String(headX));
              pkText.setAttribute("y", String(botLineY + 17));
              pkText.setAttribute("text-anchor", "middle");
              pkText.textContent = ev.pick === "Up" ? "\u2191" : (ev.pick === "Down" ? "\u2193" : ev.pick);
              overlayLayer.appendChild(pkText);
              textEls.push(pkText);
            }

            if ((this.showFingerNumbers || ev.showFinger) && !ev.isRest && ev.finger !== null && ev.finger !== undefined) {
              const fgText = document.createElementNS(SVG_NS, "text");
              fgText.setAttribute("class", "vf-finger-label");
              fgText.setAttribute("x", String(headX));
              fgText.setAttribute("y", String(botLineY + (ev.pick && ev.pick !== "-" ? 28 : 17)));
              fgText.setAttribute("text-anchor", "middle");
              fgText.textContent = String(ev.finger);
              overlayLayer.appendChild(fgText);
              textEls.push(fgText);
            }

            // Rhythm & Counting Guide beneath each measure
            const beatDisplayNum = runningBeatPos + 1;
            const isHalfBeatOff = Math.abs((runningBeatPos % 1) - 0.5) < 0.08;
            const beatLabel = isHalfBeatOff ? "&" : String(Math.round(beatDisplayNum));
            runningBeatPos += (ev.durationBeats || 1);

            if (this.showRhythmGuide) {
              const guideLine1Y = botLineY + (hasAnyPick ? 32 : 20);
              const guideBadgeY = guideLine1Y + 13;
              const guideG = document.createElementNS(SVG_NS, "g");

              if (!ev.isRest && ev.tieFromPrev) {
                guideG.setAttribute("class", "vf-rhythm-item is-tied");

                // Curved continuation arrow pointing into Hold(beat)
                const arc = document.createElementNS(SVG_NS, "path");
                arc.setAttribute("class", "vf-rhythm-tie-arrow");
                arc.setAttribute("d", `M ${headX - 24} ${guideLine1Y - 6} Q ${headX - 15} ${guideLine1Y - 13}, ${headX - 7} ${guideLine1Y - 5}`);
                guideG.appendChild(arc);

                const arrowHead = document.createElementNS(SVG_NS, "path");
                arrowHead.setAttribute("class", "vf-rhythm-tie-head");
                arrowHead.setAttribute("d", `M ${headX - 10} ${guideLine1Y - 7} L ${headX - 6} ${guideLine1Y - 4} L ${headX - 9} ${guideLine1Y - 2}`);
                guideG.appendChild(arrowHead);

                const holdText = `Hold (${beatLabel})`;
                const pillW = Math.max(38, holdText.length * 5.2 + 8);
                const pill = document.createElementNS(SVG_NS, "rect");
                pill.setAttribute("class", "vf-rhythm-pill is-tied");
                pill.setAttribute("x", String(headX - pillW / 2));
                pill.setAttribute("y", String(guideLine1Y - 9));
                pill.setAttribute("width", String(pillW));
                pill.setAttribute("height", "12.5");
                pill.setAttribute("rx", "3");
                guideG.appendChild(pill);

                const lbl = document.createElementNS(SVG_NS, "text");
                lbl.setAttribute("class", "vf-rhythm-badge-text is-tied");
                lbl.setAttribute("x", String(headX));
                lbl.setAttribute("y", String(guideLine1Y));
                lbl.setAttribute("text-anchor", "middle");
                lbl.textContent = holdText;
                guideG.appendChild(lbl);
              } else if (ev.isRest) {
                guideG.setAttribute("class", "vf-rhythm-item is-rest");

                const numText = document.createElementNS(SVG_NS, "text");
                numText.setAttribute("class", "vf-rhythm-count is-rest");
                numText.setAttribute("x", String(headX));
                numText.setAttribute("y", String(guideLine1Y));
                numText.setAttribute("text-anchor", "middle");
                numText.textContent = beatLabel;
                guideG.appendChild(numText);

                const restLbl = "Rest / Mute";
                const pillW = 48;
                const pill = document.createElementNS(SVG_NS, "rect");
                pill.setAttribute("class", "vf-rhythm-pill is-rest");
                pill.setAttribute("x", String(headX - pillW / 2));
                pill.setAttribute("y", String(guideBadgeY - 8.5));
                pill.setAttribute("width", String(pillW));
                pill.setAttribute("height", "11.5");
                pill.setAttribute("rx", "3");
                guideG.appendChild(pill);

                const lbl = document.createElementNS(SVG_NS, "text");
                lbl.setAttribute("class", "vf-rhythm-badge-text is-rest");
                lbl.setAttribute("x", String(headX));
                lbl.setAttribute("y", String(guideBadgeY));
                lbl.setAttribute("text-anchor", "middle");
                lbl.textContent = restLbl;
                guideG.appendChild(lbl);
              } else if (ev.isDotted) {
                guideG.setAttribute("class", "vf-rhythm-item is-dotted");

                const numText = document.createElementNS(SVG_NS, "text");
                numText.setAttribute("class", "vf-rhythm-count is-dotted");
                numText.setAttribute("x", String(headX));
                numText.setAttribute("y", String(guideLine1Y));
                numText.setAttribute("text-anchor", "middle");
                numText.textContent = beatLabel;
                guideG.appendChild(numText);

                const dotLbl = "+1/2 beat";
                const pillW = 44;
                const pill = document.createElementNS(SVG_NS, "rect");
                pill.setAttribute("class", "vf-rhythm-pill is-dotted");
                pill.setAttribute("x", String(headX - pillW / 2));
                pill.setAttribute("y", String(guideBadgeY - 8.5));
                pill.setAttribute("width", String(pillW));
                pill.setAttribute("height", "11.5");
                pill.setAttribute("rx", "3");
                guideG.appendChild(pill);

                const lbl = document.createElementNS(SVG_NS, "text");
                lbl.setAttribute("class", "vf-rhythm-badge-text is-dotted");
                lbl.setAttribute("x", String(headX));
                lbl.setAttribute("y", String(guideBadgeY));
                lbl.setAttribute("text-anchor", "middle");
                lbl.textContent = dotLbl;
                guideG.appendChild(lbl);
              } else {
                guideG.setAttribute("class", "vf-rhythm-item is-normal");
                const numText = document.createElementNS(SVG_NS, "text");
                numText.setAttribute("class", "vf-rhythm-count");
                numText.setAttribute("x", String(headX));
                numText.setAttribute("y", String(guideLine1Y));
                numText.setAttribute("text-anchor", "middle");
                const extraHold = (ev.durationBeats && ev.durationBeats >= 2)
                  ? `–${Math.round(beatDisplayNum + ev.durationBeats - 1)}`
                  : "";
                numText.textContent = `${beatLabel}${extraHold}`;
                guideG.appendChild(numText);
              }

              overlayLayer.appendChild(guideG);
              textEls.push(guideG);
            }

            // Strict constant highlight bar centered on note axis (no barline shrinking)
            const HIGHLIGHT_WIDTH = 30;
            const bandX = Math.round(headX - (HIGHLIGHT_WIDTH / 2));
            const bandY = topLineY - 8;
            const bandBot = botLineY + 8;

            const bandRect = document.createElementNS(SVG_NS, "rect");
            bandRect.setAttribute("class", "vf-cursor-band");
            bandRect.setAttribute("id", `vf-cursor-${mIdx}-${evIdx}`);
            bandRect.setAttribute("x", String(bandX));
            bandRect.setAttribute("y", String(bandY));
            bandRect.setAttribute("width", String(HIGHLIGHT_WIDTH));
            bandRect.setAttribute("height", String(bandBot - bandY));
            bandRect.setAttribute("rx", "6");
            bandRect.setAttribute("ry", "6");
            bandRect.setAttribute("stroke", "none");
            backdropLayer.appendChild(bandRect);

            const hitW = Math.max(HIGHLIGHT_WIDTH, 36);
            const hitX = Math.round(headX - (hitW / 2));
            const hitBot = (isTabBlurred && showTreble) ? (trebleBotY + 14) : (bandBot + 10);
            const hitRect = document.createElementNS(SVG_NS, "rect");
            hitRect.setAttribute("class", "vf-hit-target");
            hitRect.setAttribute("x", String(hitX));
            hitRect.setAttribute("y", String(bandY - 6));
            hitRect.setAttribute("width", String(hitW));
            hitRect.setAttribute("height", String(Math.max(24, hitBot - (bandY - 6))));
            hitRect.setAttribute("fill", "transparent");
            hitRect.setAttribute("stroke", "none");
            hitRect.style.cursor = "pointer";
            hitRect.addEventListener("click", (e) => {
              e.stopPropagation();
              if (this.onBeatClick) this.onBeatClick(mIdx, startBeatIdx, evIdx);
            });
            overlayLayer.appendChild(hitRect);

            if (ev.isSlashRhythm && showTab) {
              const tabMidY = tabY + 26.25;
              const slashG = document.createElementNS(SVG_NS, "g");
              slashG.setAttribute("class", "vf-tab-slash");
              const slashLn = document.createElementNS(SVG_NS, "line");
              slashLn.setAttribute("x1", String(headX - 4));
              slashLn.setAttribute("y1", String(tabMidY + 7));
              slashLn.setAttribute("x2", String(headX + 4));
              slashLn.setAttribute("y2", String(tabMidY - 7));
              slashLn.setAttribute("stroke", "#18181B");
              slashLn.setAttribute("stroke-width", "1.7");
              slashLn.setAttribute("stroke-linecap", "round");
              slashG.appendChild(slashLn);
              tabLayer.appendChild(slashG);
              noteEls.push(slashG);
            }

            if (sn && typeof sn.getSVGElement === "function") {
              const el = sn.getSVGElement();
              if (el) {
                el.classList.add("vf-tracked-note");
                noteEls.push(el);
              }
            }
            if (tn && typeof tn.getSVGElement === "function") {
              const el = tn.getSVGElement();
              if (el) {
                el.classList.add("vf-tracked-tabnote");
                noteEls.push(el);

                // Align TAB fret numbers and cutout backdrops directly onto headX axis
                const tabTexts = el.querySelectorAll("text");
                const tabRects = el.querySelectorAll("rect");
                tabTexts.forEach(t => {
                  t.setAttribute("x", String(headX));
                  t.setAttribute("text-anchor", "middle");
                });
                tabRects.forEach(r => {
                  const w = parseFloat(r.getAttribute("width")) || 8;
                  r.setAttribute("x", String(headX - (w / 2)));
                });
              }
            }

            this._noteMap.set(`${mIdx}-${evIdx}`, {
              bandEl: bandRect,
              noteEls,
              textEls,
              sysEl,
              headX
            });
          });
        }

        curX += mWidth;
      });

      // Render Volta brackets (1. / 2.) cleanly above chord labels & diagrams
      if (voltaRuns.length > 0 && showTreble) {
        const voltaY = sysHasChords ? (trebleY - (this.noteNameMode === "above" ? 82 : 72)) : (trebleY - 18);
        const voltaDrop = sysHasChords ? 14 : 10;
        voltaRuns.forEach(vr => {
          const vG = document.createElementNS(SVG_NS, "g");
          vG.setAttribute("class", "vf-volta-bracket");
          const endDrop = vr.hasRepeatEnd ? `L ${vr.endX - 4} ${voltaY + voltaDrop}` : "";
          const path = document.createElementNS(SVG_NS, "path");
          path.setAttribute("d", `M ${vr.startX + 2} ${voltaY + voltaDrop} L ${vr.startX + 2} ${voltaY} L ${vr.endX - 4} ${voltaY} ${endDrop}`);
          path.setAttribute("fill", "none");
          path.setAttribute("stroke", "#27272A");
          path.setAttribute("stroke-width", "1.1");
          vG.appendChild(path);

          const vTxt = document.createElementNS(SVG_NS, "text");
          vTxt.setAttribute("x", String(vr.startX + 6));
          vTxt.setAttribute("y", String(voltaY + 10));
          vTxt.setAttribute("font-family", "var(--font-sans)");
          vTxt.setAttribute("font-size", "9.5");
          vTxt.setAttribute("font-weight", "700");
          vTxt.setAttribute("fill", "#27272A");
          vTxt.textContent = `${vr.label}.`;
          vG.appendChild(vTxt);
          overlayLayer.appendChild(vG);
        });
      }

      // Ensure overlayLayer paints strictly ON TOP of all VexFlow staves, noteheads, stems, beams, and ties
      if (svgEl) {
        svgEl.appendChild(overlayLayer);
      }
    });
  }

  _drawSimileGlyph(SVG_NS, parentLayer, cx, cy) {
    const g = document.createElementNS(SVG_NS, "g");
    g.setAttribute("class", "vf-simile-glyph");
    const slash = document.createElementNS(SVG_NS, "line");
    slash.setAttribute("x1", String(cx - 7));
    slash.setAttribute("y1", String(cy + 8));
    slash.setAttribute("x2", String(cx + 7));
    slash.setAttribute("y2", String(cy - 8));
    slash.setAttribute("stroke", "#18181B");
    slash.setAttribute("stroke-width", "2.6");
    slash.setAttribute("stroke-linecap", "round");
    g.appendChild(slash);

    const dot1 = document.createElementNS(SVG_NS, "circle");
    dot1.setAttribute("cx", String(cx - 6));
    dot1.setAttribute("cy", String(cy - 4.5));
    dot1.setAttribute("r", "2.1");
    dot1.setAttribute("fill", "#18181B");
    g.appendChild(dot1);

    const dot2 = document.createElementNS(SVG_NS, "circle");
    dot2.setAttribute("cx", String(cx + 6));
    dot2.setAttribute("cy", String(cy + 4.5));
    dot2.setAttribute("r", "2.1");
    dot2.setAttribute("fill", "#18181B");
    g.appendChild(dot2);

    parentLayer.appendChild(g);
    return g;
  }

  _drawChordDiagramSvg(SVG_NS, parentLayer, centerX, bottomY, chordName) {
    if (typeof window === "undefined" || typeof window.lookupGuitarChordShape !== "function") return;
    const shape = window.lookupGuitarChordShape(chordName, "full");
    if (!shape || !Array.isArray(shape.notes) || shape.notes.length === 0) return;

    const frets = shape.notes.map(n => n[1]).filter(f => f > 0);
    const maxFret = frets.length > 0 ? Math.max(...frets) : 1;
    const minFret = frets.length > 0 ? Math.min(...frets) : 1;
    const baseFret = maxFret <= 4 ? 1 : Math.max(1, minFret);

    const dx = 4.6;
    const dy = 5.6;
    const numFrets = 4;
    const gridW = dx * 5;
    const gridH = dy * numFrets;
    const x0 = centerX - gridW / 2;
    const y0 = bottomY - gridH;

    const g = document.createElementNS(SVG_NS, "g");
    g.setAttribute("class", "vf-chord-diagram");

    for (let s = 0; s < 6; s++) {
      const vx = x0 + s * dx;
      const vLine = document.createElementNS(SVG_NS, "line");
      vLine.setAttribute("x1", String(vx));
      vLine.setAttribute("y1", String(y0));
      vLine.setAttribute("x2", String(vx));
      vLine.setAttribute("y2", String(y0 + gridH));
      vLine.setAttribute("stroke", "#3F3F46");
      vLine.setAttribute("stroke-width", "0.7");
      g.appendChild(vLine);
    }

    for (let f = 0; f <= numFrets; f++) {
      const hy = y0 + f * dy;
      const hLine = document.createElementNS(SVG_NS, "line");
      hLine.setAttribute("x1", String(x0));
      hLine.setAttribute("y1", String(hy));
      hLine.setAttribute("x2", String(x0 + gridW));
      hLine.setAttribute("y2", String(hy));
      hLine.setAttribute("stroke", f === 0 && baseFret === 1 ? "#18181B" : "#52525B");
      hLine.setAttribute("stroke-width", f === 0 && baseFret === 1 ? "2.0" : "0.7");
      g.appendChild(hLine);
    }

    if (baseFret > 1) {
      const frTxt = document.createElementNS(SVG_NS, "text");
      frTxt.setAttribute("x", String(x0 + gridW + 2));
      frTxt.setAttribute("y", String(y0 + dy - 0.5));
      frTxt.setAttribute("font-family", "var(--font-sans)");
      frTxt.setAttribute("font-size", "6.8");
      frTxt.setAttribute("font-weight", "600");
      frTxt.setAttribute("fill", "#27272A");
      frTxt.textContent = `${baseFret}fr.`;
      g.appendChild(frTxt);
    }

    const mutedSet = new Set(shape.muted || []);
    mutedSet.forEach(strNum => {
      const col = 6 - strNum;
      if (col < 0 || col > 5) return;
      const mx = x0 + col * dx;
      const my = y0 - 3.8;
      const xt = document.createElementNS(SVG_NS, "text");
      xt.setAttribute("x", String(mx));
      xt.setAttribute("y", String(my + 1.5));
      xt.setAttribute("text-anchor", "middle");
      xt.setAttribute("font-family", "var(--font-sans)");
      xt.setAttribute("font-size", "6.2");
      xt.setAttribute("font-weight", "700");
      xt.setAttribute("fill", "#52525B");
      xt.textContent = "\u00d7";
      g.appendChild(xt);
    });

    shape.notes.forEach(([strNum, fret]) => {
      const col = 6 - strNum;
      if (col < 0 || col > 5) return;
      const nx = x0 + col * dx;
      if (fret === 0) {
        const oc = document.createElementNS(SVG_NS, "circle");
        oc.setAttribute("cx", String(nx));
        oc.setAttribute("cy", String(y0 - 3.6));
        oc.setAttribute("r", "1.6");
        oc.setAttribute("fill", "none");
        oc.setAttribute("stroke", "#27272A");
        oc.setAttribute("stroke-width", "0.8");
        g.appendChild(oc);
      } else {
        const rel = fret - baseFret + 1;
        if (rel >= 1 && rel <= numFrets) {
          const dot = document.createElementNS(SVG_NS, "circle");
          dot.setAttribute("cx", String(nx));
          dot.setAttribute("cy", String(y0 + (rel - 0.5) * dy));
          dot.setAttribute("r", "1.8");
          dot.setAttribute("fill", "#18181B");
          g.appendChild(dot);
        }
      }
    });

    parentLayer.appendChild(g);
  }

  updateCoachBanner(measureIdx, coachMeta, activeHeadX = null) {
    if (!this._coachPillEl || !this.showCoachBanner || !coachMeta || !coachMeta.text) {
      this.clearCoachBanner();
      return;
    }
    const bounds = this._measureBounds.get(measureIdx);
    if (!bounds || !bounds.sysEl) {
      this.clearCoachBanner();
      return;
    }

    const SCALE = this._activeScale || 0.82;
    const pill = this._coachPillEl;
    const variant = coachMeta.variant || "play";
    pill.className = `vf-coach-pill is-${variant}`;
    pill.textContent = coachMeta.text;
    pill.hidden = false;

    const containerW = (this.container && this.container.clientWidth) ? this.container.clientWidth : 740;
    const svgEl = bounds.sysEl ? bounds.sysEl.querySelector("svg") : null;
    const svgWidth = (svgEl && svgEl.clientWidth) ? svgEl.clientWidth : containerW;
    const measureLeftPx = bounds.x * SCALE;
    const measureWidthPx = bounds.width * SCALE;
    const targetCenterX = (activeHeadX !== null && activeHeadX !== undefined)
      ? (activeHeadX * SCALE)
      : (measureLeftPx + (measureWidthPx / 2));
    const pillW = Math.max(pill.scrollWidth || 0, pill.offsetWidth || 0, 190);
    const minX = 12;
    const maxX = Math.max(minX, svgWidth - pillW - 12);
    const idealLeft = targetCenterX - (pillW / 2);
    const leftPx = Math.max(minX, Math.min(maxX, idealLeft));
    const topPx = bounds.sysEl.offsetTop + Math.max(2, Math.round(bounds.topLineY * SCALE) - 44);

    pill.style.left = `${Math.round(leftPx)}px`;
    pill.style.top = `${Math.round(topPx)}px`;
  }

  clearCoachBanner() {
    if (this._coachPillEl) {
      this._coachPillEl.hidden = true;
    }
  }

  highlightBeat(measureIdx, beatIdx, isRest, coachMeta = null, explicitEvIdx = null) {
    if (!this.container) return;
    this._lastActiveArgs = { mIdx: measureIdx, bIdx: beatIdx, isRest };
    if (coachMeta !== undefined) this._lastCoachArgs = coachMeta;

    let evIdx = (explicitEvIdx !== null && explicitEvIdx !== undefined) ? explicitEvIdx : beatIdx;
    const legacyM = this.exercise && this.exercise.tabData && this.exercise.tabData[measureIdx];
    const beatObj = legacyM && legacyM.beats && legacyM.beats[beatIdx];
    if (explicitEvIdx === null || explicitEvIdx === undefined) {
      if (beatObj && beatObj.eventIndex !== undefined) {
        evIdx = beatObj.eventIndex;
      } else if (legacyM && legacyM.beats) {
        let walk = beatIdx;
        while (walk > 0 && (legacyM.beats[walk].isSustain || legacyM.beats[walk].type === "sustain")) {
          walk--;
        }
        let evCounter = 0;
        for (let i = 0; i < walk; i++) {
          const b = legacyM.beats[i];
          const isLeadingTie = i === 0 && measureIdx > 0 && (b.isSustain || b.type === "sustain") && b.type !== "rest";
          if ((!b.isSustain && b.type !== "sustain") || isLeadingTie) evCounter++;
        }
        evIdx = evCounter;
      }
    }

    const key = `${measureIdx}-${evIdx}`;
    this._clearActiveClasses();

    const entry = this._noteMap.get(key);
    if (entry) {
      this.activeKey = key;
      const cls = isRest ? "is-active-rest" : "is-active";
      if (entry.bandEl) entry.bandEl.classList.add(cls);
      entry.noteEls.forEach(el => el.classList.add(cls));
      entry.textEls.forEach(el => el.classList.add(cls));

      if (beatIdx === 0 && entry.sysEl) {
        const viewport = this.container ? this.container.closest(".studio-score-viewport") : null;
        if (viewport) {
          const vpRect = viewport.getBoundingClientRect();
          const sysRect = entry.sysEl.getBoundingClientRect();
          if (sysRect.top < vpRect.top + 8 || sysRect.bottom > vpRect.bottom - 8) {
            const targetTop = viewport.scrollTop + (sysRect.top - vpRect.top) - 12;
            viewport.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
          }
        } else {
          entry.sysEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    }

    if (coachMeta && this.showCoachBanner) {
      this.updateCoachBanner(measureIdx, coachMeta, entry ? entry.headX : null);
    } else if (!this.showCoachBanner) {
      this.clearCoachBanner();
    }
  }

  _clearActiveClasses() {
    if (!this.activeKey) return;
    const prev = this._noteMap.get(this.activeKey);
    if (prev) {
      if (prev.bandEl) prev.bandEl.classList.remove("is-active", "is-active-rest");
      prev.noteEls.forEach(el => el.classList.remove("is-active", "is-active-rest"));
      prev.textEls.forEach(el => el.classList.remove("is-active", "is-active-rest"));
    }
    this.activeKey = null;
  }

  reset() {
    this._lastActiveArgs = null;
    this._lastCoachArgs = null;
    this._clearActiveClasses();
    this.clearCoachBanner();
  }
}
