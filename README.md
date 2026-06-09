# Cyber Flute MIDI Controller Blueprint

Cyber Flute is an interactive single-page GitHub Pages concept tool for designing a flute-style MIDI wind controller. It combines old-school blueprint views, a simple 3D mockup, clickable component details, and an estimated cost/capability calculator.

The long-term idea is a low-latency electronic flute controller that can drive VST instruments live. Fingering selects notes, breath controls expression, and optional sensors such as tilt, lip pressure, and touch controls add performance nuance.

## Live Demo

If this repo is published with GitHub Pages, the site will be available at:

```text
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

For the current project:

```text
https://cptnope.github.io/Cyber-Flute/
```

## Project Structure

```text
Cyber-Flute/
├── index.html      # Main page markup and blueprint panels
├── styles.css      # Blueprint theme, layout, modal, and responsive styles
├── app.js          # Component data, calculator, modals, and Three.js scene
├── README.md       # Project overview and usage instructions
├── ROADMAP.md      # Long-term hardware/software/product roadmap
└── CHANGELOG.md    # Version history
```

## Current Features

- Four-view blueprint layout:
  - Top view
  - Front view
  - Side view
  - 3D view
- Interactive 3D flute mockup using Three.js.
- Touch/mouse orbit controls.
- Pinch/wheel zoom support.
- Responsive layout for desktop, tablet, and phone.
- Clickable component zones.
- Component stats panel.
- Interactive cost calculator.
- Component option selector modal.
- Build options modal with parts, pros, cons, and firmware notes.
- Hardware links for common prototyping components.

## How to Run Locally

Because this is plain HTML/CSS/JS, you can open `index.html` directly in a browser.

For a cleaner local test server, from the project folder run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## How to Deploy on GitHub Pages

1. Create a GitHub repository.
2. Upload these files to the root of the repo.
3. Go to **Settings → Pages**.
4. Set source to **Deploy from a branch**.
5. Select the `main` branch and `/root` folder.
6. Save.
7. Wait for GitHub Pages to publish the site.

## Main Build Concept

The recommended first hardware prototype is:

- Teensy 4.1 as the USB MIDI microcontroller.
- MPR121 capacitive touch controller for finger holes.
- I2C pressure sensor for the first breath prototype.
- Optional IMU for tilt/modulation.
- Wired USB MIDI for low-latency live VST control.

The first goal is not to make the final commercial instrument. The first goal is to make a working prototype that proves:

1. Fingering maps can trigger notes reliably.
2. Breath can start/stop notes naturally.
3. Breath CC can control expression in a VST.
4. Latency feels good enough for live use.
5. The form factor is comfortable enough to keep developing.

## Suggested MIDI Behavior

Basic MIDI output:

| Player Action | MIDI Output |
|---|---|
| Finger note | Note selection |
| Breath starts | Note On |
| Breath changes | CC2 Breath and/or CC11 Expression |
| Breath stops | Note Off |
| Tilt | CC1 Mod Wheel, CC74 Filter, or custom CC |
| Lip/bite sensor | Pitch Bend or vibrato control |
| Thumb control | Octave, preset, hold, bend, or alt fingering |

## Live Latency Target

A realistic live target is:

```text
Controller latency: 2–5 ms
Audio interface / DAW / VST latency: 3–10 ms
Total feel: about 6–15 ms
```

The controller should avoid audio pitch detection for note selection. Sensor-based fingering is faster and more reliable for live use.

## Editing Prices and Capabilities

The calculator values live in `app.js` inside the `buildOptions` object.

Each option has values like:

```js
price: 32,
latency: 95,
expression: 80,
reliability: 90,
difficulty: 55
```

These are prototype estimates, not live prices. Update them as you research parts or test hardware.

## Development Notes

This project currently uses a Three.js CDN link:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
```

That keeps the repo simple for GitHub Pages. A future version could vendor Three.js locally or move to a small build system.

## License

Choose a license before sharing widely. Recommended options:

- MIT License for the web app code.
- CERN Open Hardware License or TAPR Open Hardware License if you publish hardware files.
- Creative Commons license for design documents and drawings.

