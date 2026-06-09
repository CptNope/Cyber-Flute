# Cyber Flute Roadmap

This roadmap is intentionally ambitious. The goal is to evolve Cyber Flute from an interactive concept page into a real, robust, easy-to-use, broadly compatible MIDI wind controller platform.

## Roadmap Priorities

1. Make the web concept tool useful for planning and budgeting.
2. Build a wired USB MIDI proof of concept.
3. Make the controller feel expressive and low-latency.
4. Add robust calibration and configuration tools.
5. Maximize compatibility with DAWs, VSTs, operating systems, and hardware synths.
6. Build toward a clean, stage-ready instrument.

---

# Phase 1 — Web Blueprint Tool

## 1.1 Current Foundation

- Four-view blueprint page.
- Interactive 3D mockup.
- Clickable parts.
- Stats panel.
- Build options modal.
- Cost and capability calculator.
- Responsive/touch-friendly layout.

## 1.2 Near-Term Web App Improvements

- Add saved presets for build configurations:
  - Cheap prototype
  - Best live USB build
  - Wireless concept
  - Premium stage build
  - Educational classroom build
- Add localStorage persistence so selected parts remain selected after refresh.
- Add export/import JSON for build configurations.
- Add downloadable BOM export as CSV.
- Add printable blueprint/BOM view.
- Add total weight estimate.
- Add power draw estimate.
- Add estimated battery life calculator.
- Add build risk score.
- Add latency risk breakdown by subsystem.
- Add difficulty breakdown by electronics, firmware, enclosure, and calibration.
- Add compatibility badges:
  - USB MIDI
  - DIN MIDI
  - BLE MIDI
  - MPE
  - Windows
  - macOS
  - Linux
  - iOS
  - Android
  - Hardware synths
- Add warnings when selections conflict, such as:
  - Wireless selected with stage reliability target.
  - Touch display selected with minimal firmware target.
  - BLE MIDI selected with Windows low-latency goal.
  - Battery selected without charging/protection module.
- Add recommended next upgrade based on selected build.
- Add advanced mode for editing component scores and prices directly in the browser.
- Add versioned component database in JSON.

## 1.3 Visual Improvements

- Replace placeholder 3D flute with more accurate body geometry.
- Add optional exploded view.
- Add selectable layers:
  - Body shell
  - Electronics
  - Breath channel
  - Key sensors
  - Wiring harness
  - Battery/power
- Add hover highlights in 3D view that match 2D blueprint components.
- Add measurement annotations.
- Add full-screen 3D mode.
- Add accessible high-contrast mode.
- Add mobile-first simplified view.

---

# Phase 2 — First Hardware Prototype

## 2.1 Prototype A: Fastest Working Build

Recommended first build:

- Teensy 4.1.
- MPR121 capacitive touch breakout.
- I2C pressure sensor breakout.
- Copper tape or metal touch pads.
- USB cable.
- Simple 3D-printed or PVC body.
- Optional OLED.

Goals:

- Send USB MIDI notes.
- Send CC2 Breath.
- Send CC11 Expression.
- Breath-gated Note On/Off.
- Simple fingering map.
- One octave shift control.
- Stable behavior in a DAW.

Success criteria:

- Computer recognizes it as a MIDI device.
- VST responds to note and breath data.
- No obvious missed notes.
- No stuck notes during normal testing.
- Breath threshold feels controllable.
- Round-trip feel is playable at low DAW buffer size.

## 2.2 Basic Firmware Requirements

- Non-blocking main loop.
- Fast sensor polling.
- Debounced or filtered key readings.
- Breath smoothing with minimal delay.
- Breath Note On threshold.
- Lower Note Off threshold for hysteresis.
- Panic/all-notes-off function.
- USB MIDI output.
- MIDI channel selection.
- Basic calibration values stored in EEPROM or flash.

## 2.3 First Firmware Modes

- Classic monophonic wind mode.
- Legato mode.
- Re-articulation mode.
- Debug mode that prints sensor values over serial.
- MIDI test mode that sends a fixed note.
- Breath-only mode for testing VST expression mapping.

---

# Phase 3 — Compatibility First

Compatibility should be a core design goal, not an afterthought.

## 3.1 MIDI Compatibility Targets

Support these output modes:

- USB MIDI class-compliant mode.
- DIN MIDI using a TRS/DIN adapter circuit.
- BLE MIDI as an optional later mode.
- MIDI 1.0 CC mode.
- Optional MPE mode.
- Optional OSC over USB/network in advanced versions.

## 3.2 DAW Compatibility Targets

Test with:

- Reaper.
- Ableton Live.
- FL Studio.
- Bitwig.
- Logic Pro.
- GarageBand.
- Cubase.
- Studio One.
- Cakewalk / Sonar.
- MainStage.
- VCV Rack.

## 3.3 Operating System Targets

Test with:

- Windows 10/11.
- macOS.
- Linux.
- iPadOS with USB adapter.
- Android with USB OTG where possible.

## 3.4 Plugin / Instrument Targets

Create presets for:

- SWAM woodwinds/brass.
- Kontakt expressive wind patches.
- Vital.
- Surge XT.
- Pigments.
- Serum.
- Phase Plant.
- Decent Sampler.
- VCV Rack.
- Hardware synths that respond to CC2/CC11.

## 3.5 MIDI Mapping Profiles

Add onboard/app-selectable profiles:

- General MIDI wind controller.
- SWAM profile.
- Kontakt profile.
- Synth lead profile.
- MPE synth profile.
- Hardware synth profile.
- Game/audio experiment profile.
- Accessibility/custom input profile.

Each profile should define:

- Note channel.
- Breath CC number.
- Expression CC number.
- Mod CC number.
- Pitch bend range.
- Velocity behavior.
- Legato behavior.
- Aftertouch behavior if used.

---

# Phase 4 — Better Sensors and Expressive Control

## 4.1 Breath Sensor Improvements

Prototype breath sensor options:

- Easy I2C pressure breakout.
- Analog pressure sensor.
- Low-pressure differential sensor.

Final goal:

- Low-pressure differential sensor with excellent sensitivity.
- Stable zero calibration.
- Fast response.
- Moisture-safe breath path.
- Replaceable or cleanable mouthpiece.
- Spit/moisture drain or filter.

Firmware features:

- Auto-zero on startup.
- Manual breath calibration.
- Breath curve presets:
  - Linear
  - Soft
  - Hard
  - Exponential
  - Compressor-like
- Minimum breath gate.
- Breath smoothing control.
- Breath response visualizer.

## 4.2 Key System Options

Capacitive touch:

- Best for first flute-hole feeling.
- Needs grounding and threshold tuning.

Tactile switches:

- Best for early debugging.
- Less flute-like.

Hall-effect sensors:

- Best long-term premium design.
- Requires magnets and mechanical design.

Optical sensors:

- Contactless and fast.
- More assembly complexity.

Future key features:

- Alternate fingering support.
- Half-hole simulation.
- Trill key support.
- Thumb octave controls.
- Split keyboard mode.
- Chord mode.
- Scale lock mode.
- Transpose mode.

## 4.3 Expression Sensor Options

Add optional modules:

- IMU for tilt and motion.
- Lip/bite pressure sensor.
- Thumb touch strip.
- Ribbon controller.
- Force-sensitive resistor.
- Optical lip distance sensor.
- Capacitive embouchure sensor.

Mappings:

- Pitch bend.
- Vibrato depth.
- Vibrato rate.
- Filter cutoff.
- Harmonic brightness.
- Growl/noise amount.
- Portamento.
- Reverb/delay send.
- MPE timbre.

---

# Phase 5 — Configuration and Calibration App

## 5.1 Web MIDI Configuration Tool

Build a browser-based configuration app using Web MIDI where supported.

Features:

- Detect connected Cyber Flute.
- Show live breath value.
- Show touched keys.
- Show active note.
- Show MIDI messages.
- Edit fingering maps.
- Edit breath curves.
- Edit thresholds.
- Edit MIDI CC mappings.
- Save presets to device.
- Export/import preset JSON.
- Run stuck-note panic command.
- Firmware version display.

## 5.2 Onboard Configuration

Without computer editor:

- OLED status screen.
- Button combos for calibration.
- Preset select.
- MIDI channel select.
- Transpose select.
- Breath sensitivity select.
- Panic/all-notes-off button.

## 5.3 Accessibility / Ease of Use

Make it easy for non-engineers:

- Setup wizard.
- Beginner presets.
- Clear labels.
- Safe defaults.
- One-click DAW mapping guides.
- Troubleshooting assistant.
- Printable quick-start sheet.
- Colorblind-friendly UI.
- Large touch targets on mobile.

---

# Phase 6 — Robust Firmware Architecture

## 6.1 Firmware Modules

Split firmware into clear modules:

- SensorManager.
- BreathProcessor.
- KeyScanner.
- FingeringMap.
- MidiOutput.
- ExpressionMapper.
- CalibrationStore.
- DisplayManager.
- PowerManager.
- Diagnostics.

## 6.2 Reliability Features

- Watchdog timer.
- Panic/all-notes-off.
- Stuck note prevention.
- Sensor disconnect detection.
- I2C recovery.
- Brownout handling.
- Safe boot mode.
- Factory reset.
- Firmware version reporting.
- Error codes on OLED.
- USB reconnect recovery.

## 6.3 Performance Features

- Non-blocking sensor reads where possible.
- Separate display update rate from MIDI update rate.
- Limit CC message rate to avoid flooding DAW.
- Send MIDI only when values change enough.
- Prioritize note on/off events over display/UI work.
- Optional high-performance mode with OLED disabled.

## 6.4 Testing

- Unit tests for fingering maps.
- Sensor simulation mode.
- MIDI message logging.
- Latency testing harness.
- Long-play stability test.
- Randomized fingering stress test.
- Breath threshold chatter test.
- USB reconnect test.

---

# Phase 7 — Hardware Design and Enclosure

## 7.1 Prototype Body

Early options:

- PVC tube.
- 3D printed tube.
- Modified practice flute body.
- Laser-cut layered body.

## 7.2 Enclosure Goals

- Comfortable hand placement.
- Replaceable mouthpiece.
- Moisture-safe breath path.
- Easy electronics access.
- Strain relief for USB cable.
- Secure sensor mounting.
- Serviceable key pads.
- Durable stage-friendly shell.

## 7.3 Manufacturing Files

Potential future files:

- STL files.
- STEP files.
- PCB design.
- Wiring diagrams.
- Assembly instructions.
- Exploded diagrams.
- Printable drill templates.
- BOM with vendor links.

## 7.4 PCB Roadmap

Prototype:

- Breadboard/perma-proto.

Intermediate:

- Custom carrier board for Teensy.

Advanced:

- Custom MCU board.
- USB-C.
- ESD protection.
- Battery charging.
- Sensor connectors.
- Debug header.
- DIN/TRS MIDI output.
- Test points.

---

# Phase 8 — Latency, Audio, and Live Performance

## 8.1 Latency Measurement

Measure:

- Sensor read latency.
- Firmware processing latency.
- USB MIDI latency.
- DAW MIDI input latency.
- VST response latency.
- Audio interface output latency.

## 8.2 Live Performance Recommendations

- Wired USB MIDI first.
- Audio interface with native ASIO on Windows.
- 48 kHz sample rate.
- 64-sample buffer when stable.
- 128-sample buffer if crackling.
- Avoid lookahead limiters while performing.
- Avoid heavy convolution reverbs while tracking.
- Use a separate live-performance DAW template.

## 8.3 Stage Features

- Panic button.
- Preset up/down buttons.
- Bright status display.
- Lock mode to prevent accidental setting changes.
- Cable strain relief.
- Backup USB cable.
- Backup profile stored onboard.
- Low-power warning if battery is used.

---

# Phase 9 — Advanced Musical Features

## 9.1 Fingering Systems

Support:

- Simple recorder-style map.
- Flute-inspired map.
- Sax/EWI-inspired map.
- Whistle mode.
- Custom maps.
- Scale-constrained mode.
- Microtonal maps.
- Alternate tunings.

## 9.2 Articulation

Add:

- Tonguing detection from breath attack slope.
- Legato vs re-trigger options.
- Slur detection.
- Breath accent velocity.
- Flutter/tremolo mode.
- Growl/noise CC.
- Portamento/glide control.

## 9.3 MPE and MIDI 2.0 Future

Potential support:

- MPE zone configuration.
- Per-note pitch bend.
- Per-note timbre.
- Per-note pressure if polyphonic modes are added.
- MIDI 2.0 exploration when tooling matures.

---

# Phase 10 — Documentation and Community

## 10.1 Documentation

Create:

- Quick start guide.
- Hardware build guide.
- Firmware flashing guide.
- DAW setup guides.
- VST mapping guides.
- Troubleshooting guide.
- Calibration guide.
- Safety/power guide.
- Parts sourcing guide.
- FAQ.

## 10.2 Community / Open Source

- Add issue templates.
- Add feature request template.
- Add hardware test report template.
- Add contribution guide.
- Add code of conduct if the project becomes public/community-driven.
- Add gallery of builds.
- Add compatibility database.

---

# Phase 11 — Productization Possibilities

If the project becomes serious:

- Prototype batch of 5–10 units.
- Test with musicians.
- Gather latency and usability feedback.
- Refine mouthpiece.
- Refine key layout.
- Decide open-source vs commercial path.
- Explore kit version.
- Explore assembled version.
- Explore companion app.
- Explore plugin presets.
- Explore educational version.

## Possible Product Versions

- Cyber Flute Lite: USB MIDI only, capacitive keys.
- Cyber Flute Live: better breath sensor, OLED, robust enclosure.
- Cyber Flute Pro: Hall keys, lip sensor, MPE, DIN/TRS MIDI.
- Cyber Flute Wireless: battery + BLE MIDI, clearly marked as less latency-critical.
- Cyber Flute EDU: classroom kit with simplified parts and lessons.

---

# Highest-Value Next Steps

1. Add localStorage save/load to the calculator.
2. Add export BOM to CSV.
3. Add firmware skeleton repo.
4. Build the Teensy + MPR121 + pressure sensor bench test.
5. Verify VST control in Reaper or Ableton.
6. Test breath thresholds and note gating.
7. Create the first physical mouthpiece/body mockup.
8. Record a short demo video.
9. Add actual measured latency data back into the web calculator.
10. Replace estimated component scores with real test results.
