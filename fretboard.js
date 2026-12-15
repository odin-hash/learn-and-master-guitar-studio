// Luxury Fretboard Visualizer (Frets 0 to 14 with Muted String X Markers & Beginner Chord Modes)
export class FretboardVisualizer {
  constructor(containerElement) {
    this.container = containerElement;
    this.strings = [
      { num: 1, name: "E4", label: "1 (High E)" },
      { num: 2, name: "B3", label: "2 (B)" },
      { num: 3, name: "G3", label: "3 (G)" },
      { num: 4, name: "D3", label: "4 (D)" },
      { num: 5, name: "A2", label: "5 (A)" },
      { num: 6, name: "E2", label: "6 (Low E)" }
    ];
    this.frets = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
    this.chordMode = "full"; // "full" | "easy3" | "easy4"
    this.render();
  }

  setChordMode(mode) {
    this.chordMode = mode || "melody";
  }

  render() {
    const inlayFrets = new Set([3, 5, 7, 9, 12]);
    this.container.innerHTML = `
      <div class="fretboard-card" style="width: 100%; box-sizing: border-box; overflow-x: auto;">
        <div class="fretboard-neck-board" id="fretboard-neck-board" style="position: relative; width: 100%; box-sizing: border-box;">
          <div class="fretboard-header-row">
            <div class="string-header-blank">String</div>
            <div class="fret-col-title nut-title">Open</div>
            ${this.frets.filter(f => f > 0).map(f => {
              if (f === 12) return `<div class="fret-col-title fret-inlay">${f}&nbsp;&bull;&bull;</div>`;
              if (inlayFrets.has(f)) return `<div class="fret-col-title fret-inlay">${f}&nbsp;&bull;</div>`;
              return `<div class="fret-col-title">${f}</div>`;
            }).join("")}
          </div>
          ${this.strings.map(s => `
            <div class="fret-string-row" data-string="${s.num}">
              <div class="string-title">${s.label}</div>
              <div class="fret-space nut-space" data-string="${s.num}" data-fret="0">
                <div class="finger-marker" id="fret-dot-${s.num}-0"></div>
              </div>
              ${this.frets.filter(f => f > 0).map(f => `
                <div class="fret-space" data-string="${s.num}" data-fret="${f}">
                  <div class="finger-marker" id="fret-dot-${s.num}-${f}"></div>
                </div>
              `).join("")}
            </div>
          `).join("")}
          <div class="mute-damp-overlay" id="mute-damp-overlay">
            <div class="mute-damp-badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 6px;"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg>
              PALM MUTE / REST - SILENCE ALL STRINGS
            </div>
          </div>
        </div>
      </div>
    `;
  }

  update(beatData, isRest, chordName = null) {
    const neck = this.container.querySelector("#fretboard-neck-board");
    const overlay = this.container.querySelector("#mute-damp-overlay");

    // Clear previous markers
    const dots = this.container.querySelectorAll(".finger-marker");
    dots.forEach(d => {
      d.className = "finger-marker";
      d.textContent = "";
    });

    if (isRest) {
      neck.classList.add("is-muted-state");
      overlay.style.display = "flex";
      return;
    }

    neck.classList.remove("is-muted-state");
    overlay.style.display = "none";

    // Priority 1: When user explicitly selects Full Chords, 4-Note Chords, or 3-Note Chords
    // AND an active chord is present (or propagated forward), render that exact chord voicing!
    if (chordName && this.chordMode !== "melody") {
      this._highlightChord(chordName, false);
      return;
    }

    // Priority 1.5: Stacked fingerstyle chord / multi-note explicit positions (e.g. 3 0 1 0)
    if (beatData && Array.isArray(beatData.positions) && beatData.positions.length > 1 && !beatData.isSlashRhythm) {
      const usedStrings = new Set();
      beatData.positions.forEach(p => {
        const s = Number(p.str);
        const f = Number(p.fret);
        if (!isNaN(s) && !isNaN(f)) {
          usedStrings.add(s);
          this._activate(s, f, f === 0 ? "0" : String(f), false);
        }
      });
      return;
    }

    // Priority 2: When Fretboard mode is "Melody Notes" (or chordName is null),
    // render ONLY the single melody note for the current beat on the Fretboard.
    if (beatData && typeof beatData.string === "number" && beatData.fret !== null && beatData.fret !== undefined) {
      const s = beatData.string;
      const f = beatData.fret;
      const dot = this.container.querySelector(`#fret-dot-${s}-${f}`);
      if (dot) {
        dot.className = "finger-marker active-play-dot";
        dot.textContent = beatData.finger !== undefined && beatData.finger !== null ? beatData.finger : (f === 0 ? "0" : "");
      }
      return;
    }

    // Priority 3: Pure chord exercise without individual melody string coordinates
    if (chordName) {
      this._highlightChord(chordName, false);
    }
  }

  _normalizeChordKey(chord) {
    let c = (chord || "").trim().toUpperCase();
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

  _highlightChord(chord, isGhost = false) {
    const rawUp = (chord || "").trim().toUpperCase();
    const shape = FretboardVisualizer.lookupChordDiagram(chord, this.chordMode);

    if (shape) {
      shape.notes.forEach(([s, f, label]) => this._activate(s, f, label, isGhost));
      if (!isGhost && shape.muted) {
        shape.muted.forEach(s => this._markMutedString(s));
      }
    }
  }

  static _normalizeChordKeyStatic(chord) {
    let c = (chord || "").trim().toUpperCase();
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

  static lookupChordDiagram(chord, chordMode = "full") {
    const rawUp = (chord || "").trim().toUpperCase();
    if (!rawUp) return null;
    const c = FretboardVisualizer._normalizeChordKeyStatic(chord);

    const EASY3_MAP = {
      "C": { notes: [[3,0,"0"],[2,1,"1"],[1,0,"0"]], muted: [6,5,4] },
      "C MAJOR": { notes: [[3,0,"0"],[2,1,"1"],[1,0,"0"]], muted: [6,5,4] },
      "G": { notes: [[3,0,"0"],[2,0,"0"],[1,3,"3"]], muted: [6,5,4] },
      "G MAJOR": { notes: [[3,0,"0"],[2,0,"0"],[1,3,"3"]], muted: [6,5,4] },
      "G7": { notes: [[3,0,"0"],[2,0,"0"],[1,1,"1"]], muted: [6,5,4] },
      "AM": { notes: [[3,2,"2"],[2,1,"1"],[1,0,"0"]], muted: [6,5,4] },
      "E": { notes: [[3,1,"1"],[2,0,"0"],[1,0,"0"]], muted: [6,5,4] },
      "EM": { notes: [[3,0,"0"],[2,0,"0"],[1,0,"0"]], muted: [6,5,4] },
      "D": { notes: [[3,2,"1"],[2,3,"3"],[1,2,"2"]], muted: [6,5,4] },
      "D7": { notes: [[3,2,"2"],[2,1,"1"],[1,2,"3"]], muted: [6,5,4] },
      "DM": { notes: [[3,2,"2"],[2,3,"3"],[1,1,"1"]], muted: [6,5,4] },
      "A": { notes: [[3,2,"1"],[2,2,"2"],[1,0,"0"]], muted: [6,5,4] },
      "A7": { notes: [[3,0,"0"],[2,2,"2"],[1,0,"0"]], muted: [6,5,4] },
      "F": { notes: [[3,2,"2"],[2,1,"1"],[1,1,"1"]], muted: [6,5,4] }
    };

    const EASY4_MAP = {
      "C": { notes: [[4,2,"2"],[3,0,"0"],[2,1,"1"],[1,0,"0"]], muted: [6,5] },
      "C MAJOR": { notes: [[4,2,"2"],[3,0,"0"],[2,1,"1"],[1,0,"0"]], muted: [6,5] },
      "G": { notes: [[4,0,"0"],[3,0,"0"],[2,0,"0"],[1,3,"3"]], muted: [6,5] },
      "G7": { notes: [[4,0,"0"],[3,0,"0"],[2,0,"0"],[1,1,"1"]], muted: [6,5] },
      "AM": { notes: [[4,2,"2"],[3,2,"3"],[2,1,"1"],[1,0,"0"]], muted: [6,5] },
      "E": { notes: [[4,2,"2"],[3,1,"1"],[2,0,"0"],[1,0,"0"]], muted: [6,5] },
      "EM": { notes: [[4,2,"2"],[3,0,"0"],[2,0,"0"],[1,0,"0"]], muted: [6,5] },
      "F": { notes: [[4,3,"3"],[3,2,"2"],[2,1,"1"],[1,1,"1"]], muted: [6,5] },
      "F BARRE": { notes: [[4,3,"3"],[3,2,"2"],[2,1,"1"],[1,1,"1"]], muted: [6,5] },
      "D": { notes: [[4,0,"0"],[3,2,"1"],[2,3,"3"],[1,2,"2"]], muted: [6,5] },
      "D7": { notes: [[4,0,"0"],[3,2,"2"],[2,1,"1"],[1,2,"3"]], muted: [6,5] },
      "DM": { notes: [[4,0,"0"],[3,2,"2"],[2,3,"3"],[1,1,"1"]], muted: [6,5] },
      "A": { notes: [[4,2,"1"],[3,2,"2"],[2,2,"3"],[1,0,"0"]], muted: [6,5] },
      "A7": { notes: [[4,2,"2"],[3,0,"0"],[2,2,"3"],[1,0,"0"]], muted: [6,5] }
    };

    const FULL_CHORD_MAP = {
      "C": { notes: [[5,3,"3"],[4,2,"2"],[3,0,"0"],[2,1,"1"],[1,0,"0"]], muted: [6] },
      "C MAJOR": { notes: [[5,3,"3"],[4,2,"2"],[3,0,"0"],[2,1,"1"],[1,0,"0"]], muted: [6] },
      "C7": { notes: [[5,3,"3"],[4,2,"2"],[3,3,"4"],[2,1,"1"],[1,0,"0"]], muted: [6] },
      "CMAJ7": { notes: [[5,3,"3"],[4,2,"2"],[3,0,"0"],[2,0,"0"],[1,0,"0"]], muted: [6] },
      "CADD9": { notes: [[5,3,"2"],[4,2,"1"],[3,0,"0"],[2,3,"3"],[1,0,"0"]], muted: [6] },
      "CSUS": { notes: [[5,3,"3"],[4,3,"4"],[3,0,"0"],[2,1,"1"],[1,0,"0"]], muted: [6] },
      "CM": { notes: [[5,3,"1"],[4,5,"3"],[3,5,"4"],[2,4,"2"],[1,3,"1"]], muted: [6] },
      "C9": { notes: [[5,3,"2"],[4,2,"1"],[3,3,"3"],[2,3,"3"],[1,3,"3"]], muted: [6] },
      "C BARRE": { notes: [[5,3,"1"],[4,5,"3"],[3,5,"3"],[2,5,"3"],[1,3,"1"]], muted: [6] },
      "C7 BARRE": { notes: [[5,3,"1"],[4,5,"3"],[3,3,"1"],[2,5,"4"],[1,3,"1"]], muted: [6] },
      "G": { notes: [[6,3,"2"],[5,2,"1"],[4,0,"0"],[3,0,"0"],[2,0,"0"],[1,3,"3"]], muted: [] },
      "G MAJOR": { notes: [[6,3,"2"],[5,2,"1"],[4,0,"0"],[3,0,"0"],[2,0,"0"],[1,3,"3"]], muted: [] },
      "G7": { notes: [[6,3,"3"],[5,2,"2"],[4,0,"0"],[3,0,"0"],[2,0,"0"],[1,1,"1"]], muted: [] },
      "GADD9": { notes: [[6,3,"2"],[5,0,"0"],[4,0,"0"],[3,2,"1"],[2,0,"0"],[1,3,"3"]], muted: [] },
      "GM": { notes: [[6,3,"1"],[5,5,"3"],[4,5,"4"],[3,3,"1"],[2,3,"1"],[1,3,"1"]], muted: [] },
      "G13": { notes: [[6,3,"1"],[4,3,"2"],[3,4,"3"],[2,5,"4"]], muted: [5,1] },
      "G9": { notes: [[6,3,"2"],[5,2,"1"],[4,3,"3"],[3,2,"1"],[2,3,"4"]], muted: [1] },
      "G BARRE": { notes: [[6,3,"1"],[5,5,"3"],[4,5,"4"],[3,4,"2"],[2,3,"1"],[1,3,"1"]], muted: [] },
      "D": { notes: [[4,0,"0"],[3,2,"1"],[2,3,"3"],[1,2,"2"]], muted: [6,5] },
      "D MAJOR": { notes: [[4,0,"0"],[3,2,"1"],[2,3,"3"],[1,2,"2"]], muted: [6,5] },
      "D7": { notes: [[4,0,"0"],[3,2,"2"],[2,1,"1"],[1,2,"3"]], muted: [6,5] },
      "DM": { notes: [[4,0,"0"],[3,2,"2"],[2,3,"3"],[1,1,"1"]], muted: [6,5] },
      "DM7": { notes: [[4,0,"0"],[3,2,"2"],[2,1,"1"],[1,1,"1"]], muted: [6,5] },
      "DM9": { notes: [[5,5,"2"],[4,3,"1"],[3,5,"3"],[2,5,"4"]], muted: [6,1] },
      "DM11": { notes: [[4,0,"0"],[3,0,"0"],[2,1,"1"],[1,1,"1"]], muted: [6,5] },
      "DSUS": { notes: [[4,0,"0"],[3,2,"1"],[2,3,"3"],[1,3,"4"]], muted: [6,5] },
      "D9": { notes: [[5,5,"2"],[4,4,"1"],[3,5,"3"],[2,5,"3"]], muted: [6,1] },
      "D13": { notes: [[6,10,"1"],[4,10,"2"],[3,11,"3"],[2,12,"4"]], muted: [5,1] },
      "D7#9": { notes: [[5,5,"2"],[4,4,"1"],[3,5,"3"],[2,6,"4"]], muted: [6,1] },
      "D BARRE": { notes: [[5,5,"1"],[4,7,"3"],[3,7,"3"],[2,7,"3"],[1,5,"1"]], muted: [6] },
      "A": { notes: [[5,0,"0"],[4,2,"1"],[3,2,"2"],[2,2,"3"],[1,0,"0"]], muted: [6] },
      "A7": { notes: [[5,0,"0"],[4,2,"2"],[3,0,"0"],[2,2,"3"],[1,0,"0"]], muted: [6] },
      "AM": { notes: [[5,0,"0"],[4,2,"2"],[3,2,"3"],[2,1,"1"],[1,0,"0"]], muted: [6] },
      "AM7": { notes: [[5,0,"0"],[4,2,"2"],[3,0,"0"],[2,1,"1"],[1,0,"0"]], muted: [6] },
      "AM9": { notes: [[5,0,"0"],[4,2,"1"],[3,4,"3"],[2,1,"1"],[1,0,"0"]], muted: [6] },
      "ASUS": { notes: [[5,0,"0"],[4,2,"1"],[3,2,"2"],[2,3,"3"],[1,0,"0"]], muted: [6] },
      "A13": { notes: [[6,5,"1"],[4,5,"2"],[3,6,"3"],[2,7,"4"]], muted: [5,1] },
      "A BARRE": { notes: [[6,5,"1"],[5,7,"3"],[4,7,"4"],[3,6,"2"],[2,5,"1"],[1,5,"1"]], muted: [] },
      "E": { notes: [[6,0,"0"],[5,2,"2"],[4,2,"3"],[3,1,"1"],[2,0,"0"],[1,0,"0"]], muted: [] },
      "E7": { notes: [[6,0,"0"],[5,2,"2"],[4,0,"0"],[3,1,"1"],[2,0,"0"],[1,0,"0"]], muted: [] },
      "EM": { notes: [[6,0,"0"],[5,2,"2"],[4,2,"3"],[3,0,"0"],[2,0,"0"],[1,0,"0"]], muted: [] },
      "EM7": { notes: [[6,0,"0"],[5,2,"1"],[4,2,"2"],[3,0,"0"],[2,3,"3"],[1,0,"0"]], muted: [] },
      "ESUS": { notes: [[6,0,"0"],[5,2,"2"],[4,2,"3"],[3,2,"4"],[2,0,"0"],[1,0,"0"]], muted: [] },
      "E9": { notes: [[6,0,"0"],[5,7,"2"],[4,6,"1"],[3,7,"3"],[2,7,"3"]], muted: [1] },
      "E7#9": { notes: [[6,0,"0"],[5,7,"2"],[4,6,"1"],[3,7,"3"],[2,8,"4"]], muted: [1] },
      "F": { notes: [[6,1,"1"],[5,3,"3"],[4,3,"4"],[3,2,"2"],[2,1,"1"],[1,1,"1"]], muted: [] },
      "F MAJOR": { notes: [[6,1,"1"],[5,3,"3"],[4,3,"4"],[3,2,"2"],[2,1,"1"],[1,1,"1"]], muted: [] },
      "F BARRE": { notes: [[6,1,"1"],[5,3,"3"],[4,3,"4"],[3,2,"2"],[2,1,"1"],[1,1,"1"]], muted: [] },
      "FMAJ7": { notes: [[4,3,"3"],[3,2,"2"],[2,1,"1"],[1,0,"0"]], muted: [6,5] },
      "FMAJ7#11": { notes: [[4,3,"3"],[3,2,"2"],[2,0,"0"],[1,0,"0"]], muted: [6,5] },
      "FM": { notes: [[6,1,"1"],[5,3,"3"],[4,3,"4"],[3,1,"1"],[2,1,"1"],[1,1,"1"]], muted: [] },
      "F9": { notes: [[5,8,"2"],[4,7,"1"],[3,8,"3"],[2,8,"4"]], muted: [6,1] },
      "B7": { notes: [[5,2,"2"],[4,1,"1"],[3,2,"3"],[2,0,"0"],[1,2,"4"]], muted: [6] },
      "BM": { notes: [[5,2,"1"],[4,4,"3"],[3,4,"4"],[2,3,"2"],[1,2,"1"]], muted: [6] },
      "BM7": { notes: [[5,2,"1"],[4,4,"3"],[3,2,"1"],[2,3,"2"],[1,2,"1"]], muted: [6] },
      "B7#9": { notes: [[5,2,"1"],[4,1,"3"],[3,2,"3"],[2,3,"4"]], muted: [6,1] },
      "BB BARRE": { notes: [[5,1,"1"],[4,3,"3"],[3,3,"3"],[2,3,"3"],[1,1,"1"]], muted: [6] },
      "F#M": { notes: [[6,2,"1"],[5,4,"3"],[4,4,"4"],[3,2,"1"],[2,2,"1"],[1,2,"1"]], muted: [] },
      "F#M7": { notes: [[6,2,"1"],[5,4,"3"],[4,2,"1"],[3,2,"1"],[2,2,"1"],[1,2,"1"]], muted: [] },
      "F#7": { notes: [[6,2,"1"],[5,4,"3"],[4,2,"1"],[3,3,"2"],[2,2,"1"],[1,2,"1"]], muted: [] },
      "C#M7": { notes: [[5,4,"1"],[4,6,"3"],[3,4,"1"],[2,5,"2"],[1,4,"1"]], muted: [6] },
      "C#7": { notes: [[5,4,"1"],[4,6,"3"],[3,4,"1"],[2,6,"4"],[1,4,"1"]], muted: [6] },
      "G#M7": { notes: [[6,4,"1"],[5,6,"3"],[4,4,"1"],[3,4,"1"],[2,4,"1"],[1,4,"1"]], muted: [] },
      "AB BARRE": { notes: [[6,4,"1"],[5,6,"3"],[4,6,"4"],[3,5,"2"],[2,4,"1"],[1,4,"1"]], muted: [] },
      "EB BARRE": { notes: [[5,6,"1"],[4,8,"3"],[3,8,"3"],[2,8,"3"],[1,6,"1"]], muted: [6] },
      "DB BARRE": { notes: [[5,4,"1"],[4,6,"3"],[3,6,"3"],[2,6,"3"],[1,4,"1"]], muted: [6] },
      "E5": { notes: [[6,0,"0"],[5,2,"1"]], muted: [4,3,2,1] },
      "G5": { notes: [[6,3,"1"],[5,5,"3"]], muted: [4,3,2,1] },
      "A5": { notes: [[5,0,"0"],[4,2,"1"]], muted: [6,3,2,1] },
      "B5": { notes: [[5,2,"1"],[4,4,"3"]], muted: [6,3,2,1] },
      "C5": { notes: [[5,3,"1"],[4,5,"3"]], muted: [6,3,2,1] },
      "D5": { notes: [[5,5,"1"],[4,7,"3"]], muted: [6,3,2,1] },
      "A TRIAD": { notes: [[3,2,"1"],[2,2,"2"],[1,0,"0"]], muted: [6,5,4] },
      "D TRIAD": { notes: [[3,2,"1"],[2,3,"3"],[1,2,"2"]], muted: [6,5,4] },
      "E TRIAD": { notes: [[3,1,"1"],[2,0,"0"],[1,0,"0"]], muted: [6,5,4] },
      "G/B": { notes: [[5,2,"1"],[4,0,"0"],[3,0,"0"],[2,3,"3"],[1,3,"4"]], muted: [6] },
      "D/F#": { notes: [[6,2,"1"],[5,0,"0"],[4,0,"0"],[3,2,"2"],[2,3,"4"],[1,2,"3"]], muted: [] },
      "C/E": { notes: [[6,0,"0"],[5,3,"3"],[4,2,"2"],[3,0,"0"],[2,1,"1"],[1,0,"0"]], muted: [] },
      "C/G": { notes: [[6,3,"3"],[5,3,"4"],[4,2,"2"],[3,0,"0"],[2,1,"1"],[1,0,"0"]], muted: [] },
      "A/C#": { notes: [[5,4,"4"],[4,2,"1"],[3,2,"1"],[2,2,"1"],[1,0,"0"]], muted: [6] },
      "A9": { notes: [[5,0,"0"],[4,2,"1"],[3,4,"4"],[2,2,"2"],[1,3,"3"]], muted: [6] },
      "AADD9": { notes: [[5,0,"0"],[4,2,"1"],[3,4,"4"],[2,2,"2"],[1,0,"0"]], muted: [6] },
      "B9": { notes: [[5,2,"2"],[4,1,"1"],[3,2,"3"],[2,2,"4"],[1,2,"4"]], muted: [6] },
      "F7": { notes: [[6,1,"1"],[5,3,"3"],[4,1,"1"],[3,2,"2"],[2,1,"1"],[1,1,"1"]], muted: [] },
      "ASUS4": { notes: [[5,0,"0"],[4,2,"1"],[3,2,"2"],[2,3,"3"],[1,0,"0"]], muted: [6] },
      "DSUS4": { notes: [[4,0,"0"],[3,2,"1"],[2,3,"3"],[1,3,"4"]], muted: [6,5] },
      "ESUS4": { notes: [[6,0,"0"],[5,2,"2"],[4,2,"3"],[3,2,"4"],[2,0,"0"],[1,0,"0"]], muted: [] },
      "CSUS4": { notes: [[5,3,"3"],[4,3,"4"],[3,0,"0"],[2,1,"1"],[1,1,"1"]], muted: [6] },
      "G6": { notes: [[6,3,"2"],[5,2,"1"],[4,0,"0"],[3,0,"0"],[2,0,"0"],[1,0,"0"]], muted: [] },
      "D6": { notes: [[4,0,"0"],[3,2,"1"],[2,0,"0"],[1,2,"2"]], muted: [6,5] },
      "DM/F": { notes: [[6,1,"1"],[4,0,"0"],[3,2,"2"],[2,3,"4"],[1,1,"1"]], muted: [5] },
      "C2": { notes: [[5,3,"2"],[4,0,"0"],[3,0,"0"],[2,3,"3"],[1,0,"0"]], muted: [6] },
      "G2": { notes: [[6,3,"2"],[5,0,"0"],[4,0,"0"],[3,2,"1"],[2,3,"3"],[1,3,"4"]], muted: [] },
      "E2": { notes: [[6,0,"0"],[5,2,"1"],[4,4,"3"],[3,1,"1"],[2,0,"0"],[1,0,"0"]], muted: [] },
      "A2": { notes: [[5,0,"0"],[4,2,"1"],[3,2,"2"],[2,0,"0"],[1,0,"0"]], muted: [6] },
      "F#M11": { notes: [[6,2,"1"],[5,4,"3"],[4,4,"4"],[3,2,"1"],[2,0,"0"],[1,0,"0"]], muted: [] },
      "BM11": { notes: [[5,2,"1"],[4,0,"0"],[3,2,"2"],[2,3,"4"],[1,0,"0"]], muted: [6] },
      "BBMAJ7": { notes: [[5,1,"1"],[4,3,"3"],[3,2,"2"],[2,3,"4"],[1,1,"1"]], muted: [6] },
      "G 4THS": { notes: [[4,5,"1"],[3,5,"1"]], muted: [6,5,2,1] },
      "A 4THS": { notes: [[4,7,"1"],[3,7,"1"]], muted: [6,5,2,1] },
      "B 4THS": { notes: [[4,9,"1"],[3,9,"1"]], muted: [6,5,2,1] },
      "C 4THS": { notes: [[4,10,"1"],[3,10,"1"]], muted: [6,5,2,1] },
      "F#": { notes: [[6,2,"1"],[5,4,"3"],[4,4,"4"],[3,3,"2"],[2,2,"1"],[1,2,"1"]], muted: [] },
      "F#SUS": { notes: [[6,2,"1"],[5,4,"3"],[4,4,"4"],[3,4,"4"],[2,2,"1"],[1,2,"1"]], muted: [] },
      "F#M9": { notes: [[6,2,"1"],[4,2,"1"],[3,2,"1"],[2,2,"1"],[1,4,"4"]], muted: [5] },
      "F#AUG": { notes: [[4,4,"4"],[3,3,"3"],[2,3,"3"],[1,2,"1"]], muted: [6,5] },
      "F#M7B5": { notes: [[5,9,"1"],[4,10,"3"],[3,9,"2"],[2,10,"4"]], muted: [6,1] },
      "FM7": { notes: [[6,1,"1"],[5,3,"3"],[4,1,"1"],[3,1,"1"],[2,1,"1"],[1,1,"1"]], muted: [] },
      "FM9": { notes: [[5,8,"2"],[4,6,"1"],[3,8,"3"],[2,8,"4"],[1,8,"4"]], muted: [6] },
      "FSUS": { notes: [[6,1,"1"],[5,3,"3"],[4,3,"4"],[3,3,"4"],[2,1,"1"],[1,1,"1"]], muted: [] },
      "F2": { notes: [[4,3,"1"],[3,0,"0"],[2,1,"1"],[1,3,"4"]], muted: [6,5] },
      "F5": { notes: [[6,1,"1"],[5,3,"3"],[4,3,"4"]], muted: [3,2,1] },
      "F13": { notes: [[6,1,"1"],[4,1,"2"],[3,2,"3"],[2,3,"4"]], muted: [5,1] },
      "F6/9": { notes: [[6,1,"1"],[4,0,"0"],[3,0,"0"],[2,1,"1"],[1,1,"1"]], muted: [5] },
      "F/G": { notes: [[6,3,"3"],[4,3,"2"],[3,2,"1"],[2,1,"1"]], muted: [5,1] },
      "FAUG/B": { notes: [[5,2,"2"],[4,3,"3"],[3,2,"1"],[2,2,"1"]], muted: [6,1] },
      "GM7": { notes: [[6,3,"1"],[5,5,"3"],[4,3,"1"],[3,3,"1"],[2,3,"1"],[1,3,"1"]], muted: [] },
      "GM9": { notes: [[6,3,"2"],[4,3,"3"],[3,2,"1"],[2,3,"4"]], muted: [5,1] },
      "GM11": { notes: [[6,3,"2"],[4,3,"3"],[3,3,"3"],[2,1,"1"]], muted: [5,1] },
      "GSUS": { notes: [[6,3,"1"],[5,5,"3"],[4,5,"4"],[3,5,"4"],[2,3,"1"],[1,3,"1"]], muted: [] },
      "GMAJ7": { notes: [[6,3,"2"],[5,2,"1"],[4,0,"0"],[3,0,"0"],[2,0,"0"],[1,2,"1"]], muted: [] },
      "GMAJ9": { notes: [[6,3,"2"],[4,4,"3"],[3,2,"1"],[2,3,"4"]], muted: [5,1] },
      "GAUG7": { notes: [[6,3,"1"],[4,3,"2"],[3,4,"3"],[2,4,"4"]], muted: [5,1] },
      "G#M": { notes: [[6,4,"1"],[5,6,"3"],[4,6,"4"],[3,4,"1"],[2,4,"1"],[1,4,"1"]], muted: [] },
      "G#M11": { notes: [[6,4,"1"],[5,6,"3"],[4,6,"4"],[3,4,"1"],[2,0,"0"],[1,0,"0"]], muted: [] },
      "G#DIM7": { notes: [[6,4,"2"],[4,3,"1"],[3,4,"3"],[2,3,"1"]], muted: [5,1] },
      "G#M7B5": { notes: [[6,4,"2"],[4,4,"3"],[3,4,"4"],[2,3,"1"]], muted: [5,1] },
      "AB": { notes: [[6,4,"1"],[5,6,"3"],[4,6,"4"],[3,5,"2"],[2,4,"1"],[1,4,"1"]], muted: [] },
      "AB7": { notes: [[6,4,"1"],[5,6,"3"],[4,4,"1"],[3,5,"2"],[2,4,"1"],[1,4,"1"]], muted: [] },
      "ABSUS": { notes: [[6,4,"1"],[5,6,"3"],[4,6,"4"],[3,6,"4"],[2,4,"1"],[1,4,"1"]], muted: [] },
      "AB5": { notes: [[6,4,"1"],[5,6,"3"],[4,6,"4"]], muted: [3,2,1] },
      "ABMAJ7": { notes: [[6,4,"1"],[4,5,"3"],[3,5,"4"],[2,4,"2"]], muted: [5,1] },
      "ABMAJ13": { notes: [[6,4,"1"],[4,5,"2"],[3,5,"3"],[2,6,"4"]], muted: [5,1] },
      "AB13": { notes: [[6,4,"1"],[4,4,"2"],[3,5,"3"],[2,6,"4"]], muted: [5,1] },
      "AB/BB": { notes: [[5,1,"1"],[4,1,"1"],[3,1,"1"],[2,1,"1"],[1,4,"4"]], muted: [6] },
      "AMAJ7": { notes: [[5,0,"0"],[4,2,"2"],[3,1,"1"],[2,2,"3"],[1,0,"0"]], muted: [6] },
      "AM11": { notes: [[5,0,"0"],[4,5,"2"],[3,5,"3"],[2,3,"1"],[1,3,"1"]], muted: [6] },
      "AAUG/EB": { notes: [[5,6,"3"],[4,7,"4"],[3,6,"1"],[2,6,"2"]], muted: [6,1] },
      "BB": { notes: [[5,1,"1"],[4,3,"2"],[3,3,"3"],[2,3,"4"],[1,1,"1"]], muted: [6] },
      "BB2": { notes: [[5,1,"1"],[4,3,"3"],[3,3,"4"],[2,1,"1"],[1,1,"1"]], muted: [6] },
      "BB5": { notes: [[5,1,"1"],[4,3,"3"],[3,3,"4"]], muted: [6,2,1] },
      "BB7": { notes: [[5,1,"1"],[4,3,"3"],[3,1,"1"],[2,3,"4"],[1,1,"1"]], muted: [6] },
      "BB9": { notes: [[5,1,"2"],[4,0,"0"],[3,1,"3"],[2,1,"4"],[1,1,"4"]], muted: [6] },
      "BBSUS": { notes: [[5,1,"1"],[4,3,"2"],[3,3,"3"],[2,4,"4"],[1,1,"1"]], muted: [6] },
      "BBM": { notes: [[5,1,"1"],[4,3,"3"],[3,3,"4"],[2,2,"2"],[1,1,"1"]], muted: [6] },
      "BBM6": { notes: [[6,6,"2"],[4,5,"1"],[3,6,"3"],[2,6,"4"]], muted: [5,1] },
      "BBM7": { notes: [[5,1,"1"],[4,3,"3"],[3,1,"1"],[2,2,"2"],[1,1,"1"]], muted: [6] },
      "BBMAJ13": { notes: [[6,6,"1"],[4,7,"2"],[3,7,"3"],[2,8,"4"]], muted: [5,1] },
      "BBDIM7": { notes: [[6,6,"2"],[4,5,"1"],[3,6,"3"],[2,5,"1"]], muted: [5,1] },
      "B": { notes: [[5,2,"1"],[4,4,"2"],[3,4,"3"],[2,4,"4"],[1,2,"1"]], muted: [6] },
      "B2": { notes: [[5,2,"1"],[4,4,"3"],[3,4,"4"],[2,0,"0"],[1,0,"0"]], muted: [6] },
      "BAUG": { notes: [[5,2,"1"],[4,5,"4"],[3,4,"2"],[2,4,"3"]], muted: [6,1] },
      "BM9": { notes: [[6,7,"1"],[4,7,"2"],[3,6,"1"],[2,7,"3"],[1,9,"4"]], muted: [5] },
      "BM7B5": { notes: [[5,2,"1"],[4,3,"3"],[3,2,"2"],[2,3,"4"]], muted: [6,1] },
      "BDIM": { notes: [[5,2,"1"],[4,3,"2"],[3,4,"4"],[2,3,"3"]], muted: [6,1] },
      "BSUS": { notes: [[5,2,"1"],[4,4,"3"],[3,4,"4"],[2,0,"0"],[1,0,"0"]], muted: [6] },
      "C6": { notes: [[5,3,"3"],[4,2,"2"],[3,2,"3"],[2,1,"1"],[1,0,"0"]], muted: [6] },
      "C13": { notes: [[5,3,"1"],[4,2,"1"],[3,3,"2"],[2,5,"4"],[1,5,"4"]], muted: [6] },
      "CAUG": { notes: [[5,3,"4"],[4,2,"2"],[3,1,"1"],[2,1,"1"]], muted: [6,1] },
      "CAUG/GB": { notes: [[6,2,"1"],[4,2,"2"],[3,1,"1"],[2,1,"1"]], muted: [5,1] },
      "CM7": { notes: [[5,3,"1"],[4,5,"3"],[3,3,"1"],[2,4,"2"],[1,3,"1"]], muted: [6] },
      "CM9": { notes: [[5,3,"2"],[4,1,"1"],[3,3,"3"],[2,3,"4"],[1,3,"4"]], muted: [6] },
      "CM11": { notes: [[5,3,"1"],[4,3,"2"],[3,3,"3"],[2,1,"1"]], muted: [6,1] },
      "CMAJ9": { notes: [[5,3,"2"],[4,2,"1"],[3,4,"4"],[2,3,"3"]], muted: [6,1] },
      "C/D": { notes: [[4,0,"0"],[3,5,"2"],[2,5,"3"],[1,3,"1"]], muted: [6,5] },
      "C#": { notes: [[5,4,"1"],[4,6,"2"],[3,6,"3"],[2,6,"4"],[1,4,"1"]], muted: [6] },
      "DB": { notes: [[5,4,"1"],[4,6,"2"],[3,6,"3"],[2,6,"4"],[1,4,"1"]], muted: [6] },
      "C#7#9": { notes: [[5,4,"2"],[4,3,"1"],[3,4,"3"],[2,5,"4"]], muted: [6,1] },
      "C#7B9": { notes: [[5,4,"2"],[4,3,"1"],[3,4,"3"],[2,3,"1"]], muted: [6,1] },
      "C#M": { notes: [[5,4,"1"],[4,6,"3"],[3,6,"4"],[2,5,"2"],[1,4,"1"]], muted: [6] },
      "C#M7B5": { notes: [[5,4,"1"],[4,5,"3"],[3,4,"1"],[2,5,"4"]], muted: [6,1] },
      "DB13": { notes: [[6,9,"1"],[4,9,"2"],[3,10,"3"],[2,11,"4"]], muted: [5,1] },
      "DB/EB": { notes: [[5,6,"1"],[4,6,"1"],[3,6,"1"],[2,6,"1"],[1,9,"4"]], muted: [6] },
      "D2": { notes: [[4,0,"0"],[3,2,"1"],[2,3,"3"],[1,0,"0"]], muted: [6,5] },
      "D6/9": { notes: [[5,5,"2"],[4,4,"1"],[3,4,"1"],[2,5,"3"],[1,5,"4"]], muted: [6] },
      "DMAJ7": { notes: [[4,0,"0"],[3,2,"1"],[2,2,"1"],[1,2,"1"]], muted: [6,5] },
      "DMAJ9": { notes: [[5,5,"2"],[4,4,"1"],[3,6,"4"],[2,5,"3"]], muted: [6,1] },
      "D2/C#": { notes: [[5,4,"3"],[4,0,"0"],[3,2,"1"],[2,3,"2"],[1,0,"0"]], muted: [6] },
      "DAUG/AB": { notes: [[6,4,"1"],[4,4,"2"],[3,3,"1"],[2,3,"1"]], muted: [5,1] },
      "EB": { notes: [[5,6,"1"],[4,8,"2"],[3,8,"3"],[2,8,"4"],[1,6,"1"]], muted: [6] },
      "EB5": { notes: [[5,6,"1"],[4,8,"3"],[3,8,"4"]], muted: [6,2,1] },
      "EB7": { notes: [[5,6,"1"],[4,8,"3"],[3,6,"1"],[2,8,"4"],[1,6,"1"]], muted: [6] },
      "EBM": { notes: [[5,6,"1"],[4,8,"3"],[3,8,"4"],[2,7,"2"],[1,6,"1"]], muted: [6] },
      "EBMAJ7": { notes: [[5,6,"1"],[4,8,"3"],[3,7,"2"],[2,8,"4"],[1,6,"1"]], muted: [6] },
      "EBMAJ9": { notes: [[5,6,"2"],[4,5,"1"],[3,7,"4"],[2,6,"3"]], muted: [6,1] },
      "EBSUS": { notes: [[5,6,"1"],[4,8,"2"],[3,8,"3"],[2,9,"4"],[1,6,"1"]], muted: [6] },
      "EB/G": { notes: [[6,3,"2"],[4,5,"4"],[3,3,"1"],[2,4,"3"]], muted: [5,1] },
      "E13": { notes: [[6,0,"0"],[5,2,"2"],[4,0,"0"],[3,1,"1"],[2,2,"3"],[1,0,"0"]], muted: [] },
      "E7B9": { notes: [[6,0,"0"],[5,2,"2"],[4,3,"3"],[3,1,"1"],[2,3,"4"]], muted: [1] },
      "EM9": { notes: [[6,0,"0"],[5,2,"1"],[4,4,"4"],[3,0,"0"],[2,0,"0"],[1,0,"0"]], muted: [] },
      "EM11": { notes: [[6,0,"0"],[5,7,"1"],[4,7,"2"],[3,7,"3"],[2,7,"4"],[1,0,"0"]], muted: [] },
      "EM7B5": { notes: [[5,7,"1"],[4,8,"3"],[3,7,"2"],[2,8,"4"]], muted: [6,1] },
      "EM9/A": { notes: [[5,0,"0"],[4,4,"3"],[3,0,"0"],[2,3,"1"],[1,0,"0"]], muted: [6] },
      "E/G#": { notes: [[6,4,"3"],[5,2,"1"],[4,2,"2"],[3,1,"1"],[2,0,"0"],[1,0,"0"]], muted: [] },
      "GB13": { notes: [[6,2,"1"],[4,2,"2"],[3,3,"3"],[2,4,"4"]], muted: [5,1] }
    };

    if (chordMode === "easy3") {
      const s3 = EASY3_MAP[c] || EASY3_MAP[rawUp];
      if (s3) return s3;
      const base = FULL_CHORD_MAP[c] || FULL_CHORD_MAP[rawUp];
      return base ? { notes: base.notes.filter(([s]) => s <= 3), muted: [6, 5, 4] } : null;
    }
    if (chordMode === "easy4") {
      const s4 = EASY4_MAP[c] || EASY4_MAP[rawUp];
      if (s4) return s4;
      const base = FULL_CHORD_MAP[c] || FULL_CHORD_MAP[rawUp];
      return base ? { notes: base.notes.filter(([s]) => s <= 4), muted: [6, 5] } : null;
    }
    return FULL_CHORD_MAP[c] || FULL_CHORD_MAP[rawUp] || null;
  }

  _activate(s, f, label, isGhost = false) {
    const dot = this.container.querySelector(`#fret-dot-${s}-${f}`);
    if (dot) {
      dot.classList.add(isGhost ? "ghost-chord-dot" : "active-play-dot");
      dot.textContent = label;
    }
  }

  _markMutedString(s) {
    const dot = this.container.querySelector(`#fret-dot-${s}-0`);
    if (dot && !dot.classList.contains("active-play-dot")) {
      dot.classList.add("muted-string-x");
      dot.textContent = "X";
    }
  }

  reset() {
    const dots = this.container.querySelectorAll(".finger-marker");
    dots.forEach(d => {
      d.className = "finger-marker";
      d.textContent = "";
    });
    const neck = this.container.querySelector("#fretboard-neck-board");
    if (neck) neck.classList.remove("is-muted-state");
    const overlay = this.container.querySelector("#mute-damp-overlay");
    if (overlay) overlay.style.display = "none";
  }
}

if (typeof window !== "undefined") {
  window.lookupGuitarChordShape = (chord, mode = "full") => FretboardVisualizer.lookupChordDiagram(chord, mode);
}
