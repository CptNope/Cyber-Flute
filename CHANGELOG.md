# Changelog

All notable changes to Cyber Flute will be documented here.

This project follows a simple human-readable changelog style. Version numbers are currently informal until the project has stable releases.

## [Unreleased]

### Planned

- Add localStorage support for selected calculator options.
- Add export/import build configuration JSON.
- Add BOM export as CSV.
- Add print-friendly blueprint and parts report.
- Add component conflict warnings.
- Add compatibility badges for DAWs, OSes, MIDI modes, and VST types.
- Add measured latency fields once hardware tests exist.
- Add more accurate 3D model.
- Add real firmware starter sketch.
- Add Web MIDI configuration tool concept.

## [0.3.0] — Interactive Calculator Build

### Added

- Interactive build cost calculator.
- Component option selector modal.
- Component categories for:
  - Main microcontroller
  - Breath sensor
  - Key system
  - Expression controls
  - Display/UI
  - Power system
- Estimated cost totals.
- Capability scores for:
  - Latency confidence
  - Expression
  - Reliability
  - Difficulty
- Build grade text based on selected components.
- Pros and cons for individual component options.
- Hardware reference links in option cards.
- Part mapping from clickable blueprint components to calculator categories.

### Changed

- Clickable components now open a selector instead of only showing static stats.
- Stats panel now reflects selected build options.

### Notes

- Prices and scores are estimates and should be updated with real part research and hardware testing.

## [0.2.0] — Build Details and Hardware Modal

### Added

- Build details modal.
- Hardware parts list.
- Prototype build flow.
- Firmware pseudocode.
- Starter Teensy USB MIDI sketch concept.
- Live latency setup notes.
- Version 2 upgrade ideas.

### Changed

- Removed decorative rings from 3D view for a cleaner blueprint look.
- Improved 3D view centering.

## [0.1.0] — Responsive Blueprint Prototype

### Added

- Four-panel blueprint layout.
- Top view, front view, side view, and 3D view.
- Three.js 3D flute mockup.
- Touch/mouse orbit controls.
- Pinch and wheel zoom.
- Double-click reset.
- Responsive single-column layout for smaller screens.
- Component stats panel.
- Clickable/hoverable SVG component labels.

### Fixed

- Improved 3D canvas sizing.
- Improved 3D object centering around stats panel.
- Improved mobile touch behavior with pointer events.

## [0.0.1] — Initial Single-File Concept

### Added

- Single-page HTML blueprint mockup.
- Old-school blueprint visual style.
- Initial component labels and stats.
- Basic Three.js 3D model.

