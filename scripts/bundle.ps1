$ErrorActionPreference = "Stop"
$root = if ($PSScriptRoot) { Split-Path -Parent $PSScriptRoot } else { "C:\Users\govin\.gemini\antigravity\scratch\guitar-master-metronome" }
$artifactFile = "C:\Users\govin\.gemini\antigravity\brain\8def1509-2011-4df8-b8fc-420615ecf64f\guitar_metronome_companion.html"

Write-Host "--- Starting Bundle Compilation ---" -ForegroundColor Cyan

$requiredFiles = @(
    "style.css",
    "exercises.js",
    "src\vendor\vexflow.min.js",
    "src\data\curriculumExercises.js",
    "src\components\ScoreRenderer.js",
    "audio.js",
    "dial.js",
    "fretboard.js",
    "src\data\primerCatalog.js",
    "src\components\FoundationsPrimer.js",
    "src\components\PdfAiExtractor.js",
    "src\components\NotationEditor.js",
    "app.js"
)
foreach ($f in $requiredFiles) {
    $fullPath = Join-Path $root $f
    if (-not (Test-Path $fullPath)) {
        throw "Required file missing: $fullPath"
    }
}

Write-Host "Reading style.css..."
$css = [System.IO.File]::ReadAllText((Join-Path $root "style.css"), [System.Text.Encoding]::UTF8)

Write-Host "Reading VexFlow library..."
$vexflowJs = [System.IO.File]::ReadAllText((Join-Path $root "src\vendor\vexflow.min.js"), [System.Text.Encoding]::UTF8)
$vexflowJs = $vexflowJs -replace "</script>", "<\/script>"

Write-Host "Reading exercises.js..."
$exercisesJs = [System.IO.File]::ReadAllText((Join-Path $root "exercises.js"), [System.Text.Encoding]::UTF8)
$exercisesJs = $exercisesJs -replace "export\s+const\s+GUITAR_COURSES", "const GUITAR_COURSES"

Write-Host "Reading src/data/verified/*.js..."
$verifiedFiles = @(
    "src\data\verified\lesson_7_10.js",
    "src\data\verified\lesson_11_15.js",
    "src\data\verified\lesson_16_20.js",
    "src\data\verified\workshop_4_6.js",
    "src\data\verified\workshop_7_10.js",
    "src\data\verified\workshop_11_15.js",
    "src\data\verified\workshop_16_20.js"
)
$verifiedJsList = @()
foreach ($vf in $verifiedFiles) {
    $vfPath = Join-Path $root $vf
    if (Test-Path $vfPath) {
        $vfRaw = [System.IO.File]::ReadAllText($vfPath, [System.Text.Encoding]::UTF8)
        $vfRaw = $vfRaw -replace 'import\s*\{[^}]+\}\s*from\s*["''][^"'']+["''];?', ''
        $vfRaw = $vfRaw -replace "export\s+(const|function|class)\s+", '$1 '
        $verifiedJsList += $vfRaw
    }
}
$verifiedBundleJs = $verifiedJsList -join "`n"

Write-Host "Reading src/data/curriculumExercises.js..."
$curriculumJs = [System.IO.File]::ReadAllText((Join-Path $root "src\data\curriculumExercises.js"), [System.Text.Encoding]::UTF8)
$curriculumJs = $curriculumJs -replace 'import\s*\{[^}]+\}\s*from\s*["''][^"'']+["''];?', ''
$curriculumJs = $curriculumJs -replace "export\s+(const|function|class)\s+", '$1 '

Write-Host "Reading src/components/ScoreRenderer.js..."
$scoreRendererJs = [System.IO.File]::ReadAllText((Join-Path $root "src\components\ScoreRenderer.js"), [System.Text.Encoding]::UTF8)
$scoreRendererJs = $scoreRendererJs -replace "export\s+(const|function|class)\s+", '$1 '

Write-Host "Reading audio.js..."
$audioJs = [System.IO.File]::ReadAllText((Join-Path $root "audio.js"), [System.Text.Encoding]::UTF8)
$audioJs = $audioJs -replace "export\s+class\s+MetronomeAudioEngine", "class MetronomeAudioEngine"

Write-Host "Reading dial.js..."
$dialJs = [System.IO.File]::ReadAllText((Join-Path $root "dial.js"), [System.Text.Encoding]::UTF8)
$dialJs = $dialJs -replace "export\s+class\s+GuitarSpeedDial", "class GuitarSpeedDial"

Write-Host "Reading fretboard.js..."
$fretboardJs = [System.IO.File]::ReadAllText((Join-Path $root "fretboard.js"), [System.Text.Encoding]::UTF8)
$fretboardJs = $fretboardJs -replace "export\s+class\s+FretboardVisualizer", "class FretboardVisualizer"

Write-Host "Reading src/data/primerCatalog.js..."
$primerCatalogJs = [System.IO.File]::ReadAllText((Join-Path $root "src\data\primerCatalog.js"), [System.Text.Encoding]::UTF8)
$primerCatalogJs = $primerCatalogJs -replace "export\s+(const|function|class)\s+", '$1 '

Write-Host "Reading src/components/FoundationsPrimer.js..."
$primerJs = [System.IO.File]::ReadAllText((Join-Path $root "src\components\FoundationsPrimer.js"), [System.Text.Encoding]::UTF8)
$primerJs = $primerJs -replace 'import\s*\{[^}]+\}\s*from\s*["''][^"'']+["''];?', ''
$primerJs = $primerJs -replace "export\s+(const|function|class)\s+", '$1 '

Write-Host "Reading src/components/PdfAiExtractor.js..."
$pdfAiExtractorJs = [System.IO.File]::ReadAllText((Join-Path $root "src\components\PdfAiExtractor.js"), [System.Text.Encoding]::UTF8)
$pdfAiExtractorJs = $pdfAiExtractorJs -replace 'import\s*\{[^}]+\}\s*from\s*["''][^"'']+["''];?', ''
$pdfAiExtractorJs = $pdfAiExtractorJs -replace "export\s+(const|function|class)\s+", '$1 '

Write-Host "Reading src/components/NotationEditor.js..."
$notationEditorJs = [System.IO.File]::ReadAllText((Join-Path $root "src\components\NotationEditor.js"), [System.Text.Encoding]::UTF8)
$notationEditorJs = $notationEditorJs -replace 'import\s*\{[^}]+\}\s*from\s*["''][^"'']+["''];?', ''
$notationEditorJs = $notationEditorJs -replace "export\s+(const|function|class)\s+", '$1 '

Write-Host "Reading app.js..."
$appJs = [System.IO.File]::ReadAllText((Join-Path $root "app.js"), [System.Text.Encoding]::UTF8)
$appJs = $appJs -replace 'import\s*\{[^}]+\}\s*from\s*["''][^"'']+["''];?', ''
$appJs = $appJs -replace "export\s+class\s+GuitarMasterApp", "class GuitarMasterApp"
$appJs = $appJs -replace '(?s)// Auto-boot.*', ''
$appJs = $appJs -replace '(?s)if\s*\(\s*typeof window !== "undefined"\s*\)[\s\S]*', ''

$htmlHeader = @"
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Learn &amp; Master Guitar &mdash; Practice Workspace</title>
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2318181B'/%3E%3Cpath d='M18.5 7v11.2a4.2 4.2 0 1 1-2.2-3.7V9.4l7-1.9V11l-4.8 1.3z' fill='%23FFFEFC'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap" rel="stylesheet">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
  <style>
$css
  </style>
</head>
<body data-app-mode="primer">

  <!-- ZONE 1: TOP BAR (48px) -->
  <header class="topbar" id="workspace-topbar">
    <div class="topbar-left">
      <button type="button" class="icon-btn mobile-only-menu-btn" id="btn-mobile-menu" title="Open Curriculum &amp; Metronome Menu" aria-label="Open Menu">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <div class="segmented-control app-mode-switch" id="app-mode-tabs" role="tablist" aria-label="Workspace Section">
        <button class="seg-btn active" data-app-mode="primer" id="btn-mode-primer" role="tab" aria-selected="true">Foundation</button>
        <button class="seg-btn" data-app-mode="studio" id="btn-mode-studio" role="tab" aria-selected="false">Curriculum</button>
        <button class="seg-btn" data-app-mode="metronome" id="btn-mode-metronome" role="tab" aria-selected="false">Metronome</button>
      </div>

      <div class="topbar-studio-only topbar-studio-crumb">
        <button class="icon-btn" id="btn-toggle-drawer" title="Toggle Curriculum Sidebar" aria-label="Toggle Curriculum Sidebar">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2"></rect>
            <line x1="9" y1="3" x2="9" y2="21"></line>
          </svg>
        </button>
        <nav class="breadcrumb" aria-label="Current Exercise">
          <span class="crumb-session" id="nav-crumb-session">Lesson Book &middot; S2</span>
          <span class="crumb-sep">/</span>
          <span class="crumb-exercise" id="studio-exercise-title" data-editable-field="title" title="Exercise Title">First String Notes</span>
        </nav>
      </div>
    </div>

    <div class="topbar-center">
      <div class="segmented-control topbar-studio-only" id="workspace-view-tabs" role="tablist" aria-label="Workspace View Mode">
        <button class="seg-btn active" data-pane="score" id="btn-pane-score" role="tab" aria-selected="true"><span class="lbl-desktop">Interactive Score</span><span class="lbl-mobile">Score</span></button>
        <button class="seg-btn" data-pane="pdf" id="btn-pane-pdf" role="tab" aria-selected="false"><span class="lbl-desktop">PDF Reference</span><span class="lbl-mobile">PDF</span></button>
        <button class="seg-btn" data-pane="split" id="btn-pane-split" role="tab" aria-selected="false"><span class="lbl-desktop">Split View</span><span class="lbl-mobile">Split</span></button>
      </div>
    </div>

    <div class="topbar-right">
      <button type="button" class="admin-mode-badge admin-only-control" id="admin-mode-badge" title="Admin / Creator Mode Active (Ctrl+Shift+A to toggle)">Admin Mode &times;</button>
      <div class="topbar-studio-only topbar-studio-actions">
        <div class="topbar-steppers">
          <button class="icon-btn" id="btn-prev-exercise" title="Previous Exercise (&larr;)" aria-label="Previous Exercise">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          <button class="icon-btn" id="btn-next-exercise" title="Next Exercise (&rarr;)" aria-label="Next Exercise">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
        <button class="topbar-action-btn" id="btn-mark-done" title="Mark this exercise completed">
          <svg class="done-check-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span class="done-label">Mark Done</span>
        </button>
        <button class="icon-btn" id="btn-toggle-guide" title="Steve Krenz Notes &amp; Session Goals" aria-label="Playing Instructions">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
        </button>
      </div>
    </div>
  </header>

  <!-- FOUNDATIONS PRIMER (Landing / Home View) -->
  <section class="primer-view" id="primer-view" aria-label="Notation & Rhythm Primer"></section>

  <!-- MIDDLE WORKSPACE: DRAWER + MAIN CANVAS (calc(100vh - 104px)) -->
  <div class="workspace-body" id="workspace-body" data-pane-mode="score">

    <!-- Tap-to-close backdrop for slide-over drawer (mobile & tablet <= 1024px only) -->
    <div class="drawer-backdrop" id="drawer-backdrop" aria-hidden="true"></div>

    <!-- ZONE 2: LEFT COLLAPSIBLE DRAWER (240px) -->
    <aside class="left-drawer" id="workspace-sidebar" aria-label="Curriculum Navigation">
      <div class="drawer-header">
        <div class="drawer-book-tabs">
          <button class="drawer-book-btn active" id="choice-lesson-book" data-book="lessonBook">Lessons</button>
          <button class="drawer-book-btn" id="choice-workshop-book" data-book="bonusWorkshop">Workshops</button>
        </div>
        <div class="drawer-search-wrap">
          <svg class="drawer-search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input type="text" id="catalog-search-input" class="drawer-search-input" placeholder="Search sessions, drills..." autocomplete="off">
        </div>
      </div>

      <nav class="drawer-scroll" id="sessions-accordion"></nav>
    </aside>

    <!-- ZONE 3: MAIN CANVAS -->
    <main class="main-canvas" id="main-canvas">

      <!-- INTERACTIVE SCORE PANE -->
      <section class="canvas-pane canvas-score-pane" id="score-pane">

        <!-- PINNED TOP DECK: Telemetry, Tutor Assists & Interactive Fretboard -->
        <div class="studio-pinned-deck" id="studio-pinned-deck">
          <!-- Collapsible Instructions & Session Goals Panel -->
          <div class="guide-drawer" id="studio-guide-panel" hidden>
            <div class="guide-header">
              <span class="guide-title">Playing Notes &middot; <span id="studio-exercise-topic-badge">Session</span></span>
              <button class="guide-close-btn" id="btn-close-guide" aria-label="Close Notes">&times;</button>
            </div>
            <p class="guide-body" id="studio-instruction-text" data-editable-field="description" title="Exercise Instructions">Select any exercise to view playing instructions and technique tips.</p>
            <div class="guide-checklist" id="active-session-checklist"></div>
          </div>

          <!-- Subtle Inline Telemetry & Notation Toggles Bar -->
          <div class="canvas-subbar">
            <div class="telemetry-inline mode-play" id="note-active-card">
              <div class="telemetry-slot-pitch" id="telemetry-slot-pitch">
                <div class="telemetry-glyph" id="note-glyph-large"><svg width="14" height="16" viewBox="0 0 14 16" style="flex-shrink:0;display:block;" aria-hidden="true"><ellipse cx="4.8" cy="12.2" rx="3.8" ry="2.6" transform="rotate(-20 4.8 12.2)" fill="#C2410C"/><rect x="7.8" y="1" width="1.4" height="11.5" rx="0.5" fill="#C2410C"/></svg></div>
                <span class="telemetry-primary" id="note-header-big">E (High E Open)</span>
              </div>
              <div class="telemetry-slot-instruction" id="telemetry-slot-instruction">
                <span class="telemetry-secondary" id="note-sub-instruction">String 1 | Open Position</span>
              </div>
              <div class="telemetry-slot-badge" id="telemetry-slot-badge">
                <span class="telemetry-pick-badge" id="note-right-guidance">Pick: Down | Beat 1</span>
              </div>
            </div>

            <div class="notation-toggles" id="studio-trainer-bar">
              <button class="micro-pill active" id="btn-toggle-fretboard" title="Show/Hide Fretboard">Fretboard</button>
            </div>
          </div>

          <!-- TUTOR SCAFFOLDING HEADER CONTROLS (Pinned) -->
          <div class="tutor-scaffolding-bar" id="tutor-scaffolding-bar" role="region" aria-label="Tutor Scaffolding Assists">
            <div class="tutor-assist-group">
              <span class="tutor-assist-label">Note Names</span>
              <div class="tutor-seg-group" id="tutor-note-mode-group" role="group" aria-label="Note Name Display">
                <button type="button" class="tutor-seg-btn" data-note-mode="off">Off</button>
                <button type="button" class="tutor-seg-btn active" data-note-mode="above">Above Note</button>
                <button type="button" class="tutor-seg-btn" data-note-mode="inside">Inside Notehead</button>
              </div>
            </div>

            <div class="tutor-assist-group">
              <span class="tutor-assist-label">Tab Visibility</span>
              <div class="tutor-seg-group" id="tutor-tab-mode-group" role="group" aria-label="Tab Visibility Mode">
                <button type="button" class="tutor-seg-btn active" data-tab-mode="both">Show Both</button>
                <button type="button" class="tutor-seg-btn" data-tab-mode="staff-only">Staff Only</button>
                <button type="button" class="tutor-seg-btn" data-tab-mode="blur">Blur Tab</button>
              </div>
            </div>

            <div class="tutor-assist-group tutor-assist-bools">
              <button type="button" class="tutor-toggle-pill active" id="btn-tutor-rhythm-guide" aria-pressed="true" title="Toggle beat numbers, Hold continuation arrows, +1/2 beat and Rest / Mute cues">
                <span class="tutor-pill-dot"></span>
                <span>Rhythm Guide: <strong id="tutor-rhythm-state">ON</strong></span>
              </button>
              <button type="button" class="tutor-toggle-pill active" id="btn-tutor-coach-banner" aria-pressed="true" title="Toggle real-time Live Action Coach pill above the active measure during playback">
                <span class="tutor-pill-dot"></span>
                <span>Live Coach: <strong id="tutor-coach-state">ON</strong></span>
              </button>
              <button type="button" class="tutor-toggle-pill active" id="btn-tutor-chord-diagrams" aria-pressed="true" title="Toggle miniature guitar chord diagrams above chord symbols">
                <span class="tutor-pill-dot"></span>
                <span>Chord Grids: <strong id="tutor-chord-diagrams-state">ON</strong></span>
              </button>
            </div>
          </div>

          <!-- Interactive Fretboard Visualizer (Pinned) -->
          <div class="fretboard-stage" id="fretboard-wrapper">
            <div class="fretboard-header-bar" id="fretboard-header-bar">
              <div class="toggle-group" id="chord-mode-group" style="display:none;">
                <button class="micro-pill active" data-chord-mode="melody" title="Melody Notes — Show only the active melody note on fretboard">Melody Notes</button>
                <button class="micro-pill" data-chord-mode="full" title="Full Chords — Standard 5 & 6-String Chord Shapes">Full Chords</button>
                <button class="micro-pill" data-chord-mode="easy4" title="4-Note Chords — Simplified 4-String Shapes">4-Note Chords</button>
                <button class="micro-pill" data-chord-mode="easy3" title="3-Note Chords — Easy 3-String Shapes">3-Note Chords</button>
              </div>
              <div class="toggle-group" id="string-selector-group" style="display:none;">
                <span class="toggle-lbl">String</span>
                <button class="micro-pill active" data-str="1">1</button>
                <button class="micro-pill" data-str="2">2</button>
                <button class="micro-pill" data-str="3">3</button>
                <button class="micro-pill" data-str="4">4</button>
                <button class="micro-pill" data-str="5">5</button>
                <button class="micro-pill" data-str="6">6</button>
              </div>
            </div>
            <div id="fretboard-container"></div>
          </div>
        </div>

        <!-- SCROLLABLE SCORE VIEWPORT -->
        <div class="studio-score-viewport" id="studio-score-viewport">
          <!-- Printed Book Page Container ("Sheet-on-Desk") -->
          <article class="book-page-sheet" id="book-page-sheet">
            <header class="book-page-header">
              <div class="book-page-top-meta">
                <div class="book-page-session" id="book-page-session">LEARN &amp; MASTER GUITAR &middot; SESSION 2</div>
                <span class="book-verified-pill is-verified" id="book-verification-badge">PDF Transcribed &middot; p. 9</span>
              </div>
              <div class="book-page-title-row">
                <h1 class="book-page-title" id="book-page-title" data-editable-field="title" title="Page / Exercise Title">First String Exercises</h1>
                <span class="book-topic-count-pill" id="book-topic-count-pill" hidden>1 Exercise</span>
              </div>
              <p class="book-page-desc" id="book-page-desc" data-editable-field="description" title="Instructions">Select any exercise to view playing instructions and technique tips.</p>
            </header>

            <div class="book-tempo-row" id="book-tempo-marking">
              <span class="tempo-glyph-slot" id="book-tempo-glyph" aria-hidden="true"></span>
              <span class="tempo-eq">=</span>
              <span class="tempo-bpm-val" id="book-tempo-bpm">60</span>
            </div>

            <div class="notation-stage">
              <div id="topic-exercises-stack" class="topic-exercises-stack">
                <div id="tab-container"></div>
              </div>
            </div>
          </article>
        </div>

        <!-- ZEN FREE METRONOME STAGE (Visible only in Free Metronome mode) -->
        <section class="free-metronome-stage" id="free-metronome-stage" aria-label="Free Practice Metronome">
          <div class="free-met-header-block">
            <div class="free-met-kicker">PRACTICE METRONOME</div>

            <div class="free-met-tempo-row">
              <button type="button" class="free-met-step-btn is-jump" id="free-met-bpm-minus5" aria-label="Decrease Tempo by 5">&minus;5</button>
              <button type="button" class="free-met-step-btn" id="free-met-bpm-minus" aria-label="Decrease Tempo by 1">&minus;1</button>
              <div class="free-met-tempo-readout">
                <span class="free-met-bpm-val" id="free-met-bpm-val">60</span>
                <span class="free-met-bpm-unit">BPM</span>
              </div>
              <button type="button" class="free-met-step-btn" id="free-met-bpm-plus" aria-label="Increase Tempo by 1">+1</button>
              <button type="button" class="free-met-step-btn is-jump" id="free-met-bpm-plus5" aria-label="Increase Tempo by 5">+5</button>
            </div>

            <div class="free-met-slider-row">
              <input type="range" class="free-met-bpm-slider" id="free-met-bpm-slider" min="30" max="240" value="60" aria-label="Tempo Slider">
              <button type="button" class="free-met-tap-btn" id="free-met-tap-btn" title="Tap repeatedly to set tempo">Tap Tempo</button>
            </div>
          </div>

          <!-- TIME SIGNATURE & SUBDIVISION PILL BAR -->
          <div class="free-met-meter-bar">
            <div class="free-met-pill-group" role="group" aria-label="Time Signature">
              <span class="free-met-pill-lbl">Meter</span>
              <div class="segmented-control" id="free-met-timesig-group">
                <button type="button" class="seg-btn" data-ts="2/4">2/4</button>
                <button type="button" class="seg-btn" data-ts="3/4">3/4</button>
                <button type="button" class="seg-btn active" data-ts="4/4">4/4</button>
                <button type="button" class="seg-btn" data-ts="5/4">5/4</button>
                <button type="button" class="seg-btn" data-ts="6/8">6/8</button>
              </div>
            </div>

            <div class="free-met-pill-group" role="group" aria-label="Subdivision">
              <span class="free-met-pill-lbl">Subdivision</span>
              <div class="segmented-control" id="free-met-subdiv-group">
                <button type="button" class="seg-btn active" data-subdiv="1">&#9833; Quarter</button>
                <button type="button" class="seg-btn" data-subdiv="2">&#9835; Eighth (1 &amp; 2 &amp;)</button>
                <button type="button" class="seg-btn" data-subdiv="3">3 Triplets</button>
              </div>
            </div>
          </div>

          <div class="free-met-dots-row" id="free-met-dots-row" role="group" aria-label="Interactive Visual Beat Indicators"></div>

          <div class="free-met-status-cue" id="free-met-status-cue">Click any beat dot to cycle Accent &middot; Normal &middot; Muted</div>
        </section>

      </section>

      <!-- PDF REFERENCE PANE -->
      <section class="canvas-pane canvas-pdf-pane" id="pdf-pane">
        <div class="pdf-toolbar">
          <div class="pdf-toolbar-left">
            <button class="micro-pill active" id="btn-pdf-lesson" data-pdf-book="lessonBook">Lesson Book</button>
            <button class="micro-pill" id="btn-pdf-workshop" data-pdf-book="bonusWorkshop">Workshop Book</button>
            <button type="button" class="micro-pill" id="btn-pdf-prev" title="Previous Page (&lsaquo;)" aria-label="Previous Page">&lsaquo;</button>
            <div class="pdf-page-group">
              <span>p.</span>
              <input type="number" id="pdf-page-input" class="mono-input" min="1" max="189" value="1" aria-label="PDF Page Number">
              <span class="pdf-page-indicator" id="pdf-page-indicator">/ --</span>
            </div>
            <button type="button" class="micro-pill" id="btn-pdf-next" title="Next Page (&rsaquo;)" aria-label="Next Page">&rsaquo;</button>
            <div class="pdf-nav-zoom-group">
              <button type="button" class="micro-pill" id="btn-pdf-zoom-out" title="Zoom Out (-)" aria-label="Zoom Out">&minus;</button>
              <button type="button" class="micro-pill" id="btn-pdf-zoom-fit" title="Fit Width">Fit</button>
              <button type="button" class="micro-pill" id="btn-pdf-zoom-in" title="Zoom In (+)" aria-label="Zoom In">+</button>
            </div>
            <button class="micro-pill" id="btn-pdf-sync" title="Jump to this exercise's book page">Sync</button>
          </div>
          <div class="pdf-toolbar-right">
            <button type="button" class="micro-pill admin-only-control" id="btn-admin-settings" title="Admin Settings: Gemini OMR API Key &amp; GitHub Live Push PAT">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
              Settings
            </button>
            <button type="button" class="micro-pill pdf-ai-extract-btn admin-only-control" id="btn-extract-pdf-page" title="Extract exercises from current PDF page and replace active lesson (pushes Undo first)">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"></path></svg>
              Extract Page
            </button>
            <button type="button" class="micro-pill admin-only-control" id="btn-append-pdf-page" title="Extract current PDF page and append measures to end of active exercise">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              Append Page
            </button>
            <button type="button" class="micro-pill admin-only-control" id="btn-admin-undo" title="Undo note edit, measure change or extraction (Ctrl+Z)" disabled>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><path d="M3 7v6h6"></path><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"></path></svg>
              Undo
            </button>
            <button type="button" class="micro-pill admin-only-control" id="btn-admin-redo" title="Redo note edit, measure change or extraction (Ctrl+Y)" disabled>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><path d="M21 7v6h-6"></path><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7"></path></svg>
              Redo
            </button>
            <button type="button" class="micro-pill admin-only-control" id="btn-admin-backspace" title="Convert note to Rest of same duration (Backspace)">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"></path><line x1="18" y1="9" x2="12" y2="15"></line><line x1="12" y1="9" x2="18" y2="15"></line></svg>
              Rest
            </button>
            <button type="button" class="micro-pill admin-only-control" id="btn-admin-delete" title="Delete note/rest completely from measure (Delete)">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
            <button type="button" class="micro-pill admin-only-control" id="btn-revert-lesson" title="Restore active lesson to baseline state">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><path d="M1 4v6h6"></path><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
              Revert
            </button>
            <button type="button" class="micro-pill save-live-btn admin-only-control" id="btn-save-live" title="Save changes and commit live to GitHub repo (Ctrl+S)" data-status="saved">
              <span class="save-status-dot is-saved" id="save-status-dot"></span>
              <span class="save-status-text" id="save-status-text">Saved</span>
            </button>
            <button type="button" class="micro-pill admin-only-control" id="btn-admin-add-exercise" title="Add a new interactive exercise card to this page">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              + New Exercise
            </button>
            <label class="micro-pill pdf-upload-label" title="Load a local PDF copy from your computer">
              Open Local PDF
              <input type="file" id="pdf-file-input" accept="application/pdf" style="display:none;">
            </label>
          </div>
        </div>

        <!-- Inline AI Extraction Status / Result Banner -->
        <div class="pdf-ai-status-bar admin-only-control" id="ai-extract-status-bar" hidden>
          <div class="pdf-ai-status-left">
            <img id="ai-extract-thumb" class="pdf-ai-thumb" alt="Captured PDF Page Preview" hidden>
            <span class="pdf-ai-status-text" id="ai-extract-status-text">Ready</span>
          </div>
          <div class="pdf-ai-status-actions">
            <button type="button" class="micro-pill admin-only-control" id="btn-clear-ai-pages" title="Remove saved AI-extracted overrides">Reset AI Data</button>
            <button type="button" class="micro-pill" id="btn-dismiss-ai-status" aria-label="Dismiss">&times;</button>
          </div>
        </div>

        <div class="pdf-frame-wrap" id="pdf-frame-wrap">
          <div class="pdf-scroller-container" id="pdf-scroller-container">
            <div class="pdf-pages-track" id="pdf-pages-track"></div>
            <div class="pdf-loading-indicator" id="pdf-loading-indicator" hidden>
              <div class="pdf-spinner"></div>
              <span id="pdf-loading-text">Loading PDF Book...</span>
            </div>
          </div>
          <!-- Hidden fallback elements preserved for API compatibility -->
          <iframe id="pdf-viewer-frame" title="Course Reference PDF" style="display:none;"></iframe>
          <div class="pdf-mobile-canvas-wrap" id="pdf-mobile-canvas-wrap" style="display:none;">
            <canvas id="pdf-mobile-canvas" style="display:none;"></canvas>
            <div id="pdf-canvas-scroller" style="display:none;"></div>
            <span id="pdf-mobile-page-status" style="display:none;"></span>
            <button id="btn-pdf-prev-page" style="display:none;"></button>
            <button id="btn-pdf-next-page" style="display:none;"></button>
            <div id="pdf-mobile-loading" style="display:none;"></div>
          </div>
          <div class="pdf-fallback-card" id="pdf-fallback-card" style="display:none;">
            <div class="pdf-fallback-inner">
              <div class="pdf-fallback-title">Course PDF not bundled on this server</div>
              <p class="pdf-fallback-desc">
                Large PDF textbooks are excluded from public git hosting. Load your local copy of
                <strong id="pdf-missing-filename">Learn-and-Master-Guitar-Lesson-Book.pdf</strong>
                to inspect it side-by-side here.
              </p>
              <label class="topbar-action-btn" style="cursor:pointer;display:inline-flex;">
                Choose PDF File
                <input type="file" id="pdf-file-input-fallback" accept="application/pdf" style="display:none;">
              </label>
            </div>
          </div>
        </div>
      </section>

    </main>
  </div>

  <!-- ADMIN SETTINGS MODAL -->
  <div class="admin-settings-modal-backdrop admin-only-control" id="admin-settings-modal" hidden>
    <div class="admin-settings-modal-dialog" role="dialog" aria-labelledby="admin-settings-title" aria-modal="true">
      <div class="admin-settings-modal-header">
        <div class="admin-settings-modal-title" id="admin-settings-title">
          <span class="settings-modal-icon">⚙️</span>
          <h3>Admin &amp; Curriculum Cloud Settings</h3>
        </div>
        <button type="button" class="micro-pill admin-settings-modal-close" id="btn-close-settings-modal" aria-label="Close Settings">&times;</button>
      </div>

      <div class="admin-settings-modal-body">
        <section class="admin-settings-section">
          <div class="admin-settings-section-title">
            <span class="section-badge">1</span>
            <h4>Gemini Vision OMR Key &amp; Model</h4>
          </div>
          <p class="admin-settings-hint">Used for high-resolution AI optical music recognition directly from PDF pages.</p>
          <div class="admin-settings-field">
            <label for="modal-gemini-key">Gemini API Key</label>
            <input type="password" id="modal-gemini-key" class="admin-settings-input mono-font" placeholder="AIzaSy..." autocomplete="off">
          </div>
          <div class="admin-settings-field">
            <label for="modal-gemini-model">Vision Model</label>
            <select id="modal-gemini-model" class="admin-settings-select">
              <option value="auto" selected>Auto (Free Tier: gemini-2.5-flash)</option>
              <option value="gemini-2.5-flash">gemini-2.5-flash (Fast &amp; Free Tier Recommended)</option>
              <option value="gemini-3-flash-preview">gemini-3-flash-preview</option>
              <option value="gemini-3.1-pro-preview">gemini-3.1-pro-preview (Requires Billing)</option>
            </select>
          </div>
        </section>

        <section class="admin-settings-section">
          <div class="admin-settings-section-title">
            <span class="section-badge">2</span>
            <h4>GitHub Direct Commit (Live Cloud Sync)</h4>
          </div>
          <p class="admin-settings-hint">Commits curriculum edits directly to your repository so changes go live across all student devices without manual pull requests.</p>
          <div class="admin-settings-grid-2">
            <div class="admin-settings-field">
              <label for="modal-github-pat">Personal Access Token (PAT with repo scope)</label>
              <input type="password" id="modal-github-pat" class="admin-settings-input mono-font" placeholder="ghp_..." autocomplete="off">
            </div>
            <div class="admin-settings-field">
              <label for="modal-github-repo">GitHub Repository (owner/repo)</label>
              <input type="text" id="modal-github-repo" class="admin-settings-input mono-font" value="odin-hash/learn-and-master-guitar-studio" placeholder="owner/repo">
            </div>
            <div class="admin-settings-field">
              <label for="modal-github-branch">Target Branch</label>
              <input type="text" id="modal-github-branch" class="admin-settings-input mono-font" value="main" placeholder="main">
            </div>
            <div class="admin-settings-field">
              <label for="modal-github-path">Curriculum Overrides Path</label>
              <input type="text" id="modal-github-path" class="admin-settings-input mono-font" value="curriculumOverrides.json" placeholder="curriculumOverrides.json">
            </div>
          </div>
        </section>

        <section class="admin-settings-section">
          <div class="admin-settings-section-title">
            <span class="section-badge">3</span>
            <h4>Offline Backups &amp; Reset</h4>
          </div>
          <div class="admin-settings-actions-row">
            <button type="button" class="micro-pill admin-settings-action-btn" id="modal-btn-download-backup" title="Download current curriculum and AI extracts as offline JSON file">
              📥 Download Backup JSON
            </button>
            <button type="button" class="micro-pill admin-settings-action-btn is-danger" id="modal-btn-clear-ai-data" title="Clear all local AI extractions and edits from this browser">
              ⚠️ Clear Local AI Storage
            </button>
          </div>
        </section>
      </div>

      <div class="admin-settings-modal-footer">
        <span class="admin-settings-status" id="admin-settings-status-msg"></span>
        <button type="button" class="micro-pill" id="btn-cancel-settings-modal">Cancel</button>
        <button type="button" class="micro-pill pdf-ai-primary-sm" id="btn-save-settings-modal">Save Settings</button>
      </div>
    </div>
  </div>

  <!-- ZONE 4: FIXED BOTTOM TRANSPORT DOCK (56px) -->
  <footer class="transport-dock" id="transport-dock">
    <div class="transport-left">
      <button class="transport-play-btn" id="btn-play-toggle" title="Play / Pause Exercise (Space)">
        <svg class="icon-play" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
        <svg class="icon-stop" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style="display:none;"><rect x="4" y="4" width="16" height="16" rx="2"></rect></svg>
        <span id="play-btn-label">Play</span>
      </button>

      <div class="dock-metronome-cluster">
        <button type="button" class="dock-pill-btn dock-metronome-btn" id="btn-metronome-toggle" aria-pressed="false" title="Start / Stop Continuous Percussive Metronome Click (1200 Hz Beat 1 / 800 Hz Beats 2-4)">
          <span class="met-dot-status"></span>
          <span id="metronome-btn-label">Metronome</span>
        </button>
        <div class="beat-dots-sequence" id="beat-dots-sequence" title="Visual Beat Indicator (Click any dot to mute/unmute beat)"></div>
      </div>

      <button class="dock-pill-btn active" id="btn-loop-mode" title="Click to switch: Loop All &rarr; Loop Bar &rarr; Play Once">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>
        <span id="loop-mode-label">Loop All</span>
      </button>
    </div>

    <div class="transport-center">
      <div class="bpm-control-cluster">
        <button class="dock-step-btn" id="btn-bpm-minus" title="Decrease BPM (-1)">&minus;</button>
        <div class="bpm-readout-wrap">
          <input type="number" id="bpm-number-input" class="bpm-mono-input" min="30" max="240" value="60" aria-label="Tempo BPM">
          <span class="bpm-unit">BPM</span>
        </div>
        <button class="dock-step-btn" id="btn-bpm-plus" title="Increase BPM (+1)">+</button>
      </div>

      <div class="jam-speed-presets" id="jam-speed-presets">
        <button class="speed-preset-btn" id="btn-speed-slow" data-speed="slow">Slow: 48</button>
        <button class="speed-preset-btn active" id="btn-speed-med" data-speed="med">Med: 60</button>
        <button class="speed-preset-btn" id="btn-speed-fast" data-speed="fast">Goal: 84</button>
      </div>

      <button type="button" class="time-pill-badge" id="time-pill-badge" title="Time Signature (Click in Free Metronome to cycle meter)">4/4</button>

      <button type="button" class="icon-btn dock-mobile-settings-btn" id="btn-dock-mobile-settings" title="Audio &amp; Count-In Settings" aria-label="Audio &amp; Count-In Settings" aria-expanded="false">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
      </button>
    </div>

    <div class="transport-right">
      <label class="dock-select-wrap" title="Percussive Metronome Click Voice">
        <span class="dock-lbl">Click</span>
        <select id="select-sound" class="dock-select">
          <option value="woodblock" selected>Woodblock</option>
          <option value="click">Crisp Click</option>
          <option value="drum">Rim Tick</option>
          <option value="silent">Mute Click</option>
        </select>
      </label>

      <label class="dock-select-wrap" title="Audio Cue on Rests">
        <span class="dock-lbl">Rest</span>
        <select id="select-rest-sound" class="dock-select">
          <option value="click" selected>Click</option>
          <option value="muted-thud">Mute Thud</option>
          <option value="silent">Silent</option>
        </select>
      </label>

      <label class="dock-toggle-pill" title="Synthesize guitar pitch for exercise notation (never used for metronome clicks)">
        <input type="checkbox" id="toggle-guitar-tone" checked>
        <span>Synth</span>
      </label>

      <label class="dock-toggle-pill" title="Play 1-Bar Percussive Count-In before exercise playback starts">
        <input type="checkbox" id="toggle-count-in">
        <span id="label-count-in">Count-In</span>
      </label>
    </div>
  </footer>

  <script>
$vexflowJs
  </script>

  <script>
  (function() {
"@

$htmlFooter = @"

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function() {
        window.guitarApp = new GuitarMasterApp();
      });
    } else {
      window.guitarApp = new GuitarMasterApp();
    }
  })();
  </script>
</body>
</html>
"@

Write-Host "Assembling final bundle..."
$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine($htmlHeader)
[void]$sb.AppendLine($exercisesJs)
[void]$sb.AppendLine($verifiedBundleJs)
[void]$sb.AppendLine($curriculumJs)
[void]$sb.AppendLine($scoreRendererJs)
[void]$sb.AppendLine($audioJs)
[void]$sb.AppendLine($dialJs)
[void]$sb.AppendLine($fretboardJs)
[void]$sb.AppendLine($primerCatalogJs)
[void]$sb.AppendLine($primerJs)
[void]$sb.AppendLine($pdfAiExtractorJs)
[void]$sb.AppendLine($notationEditorJs)
[void]$sb.AppendLine($appJs)
[void]$sb.AppendLine($htmlFooter)

$finalHtml = $sb.ToString()
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

Write-Host "Writing to $(Join-Path $root 'index.html')..."
[System.IO.File]::WriteAllText((Join-Path $root "index.html"), $finalHtml, $utf8NoBom)

if (Test-Path (Split-Path $artifactFile -Parent)) {
    Write-Host "Writing to $artifactFile..."
    [System.IO.File]::WriteAllText($artifactFile, $finalHtml, $utf8NoBom)
}

Write-Host "Successfully generated standalone bundle! Size: $([math]::Round($finalHtml.Length / 1024, 2)) KB" -ForegroundColor Green
