const componentStats = {
  mouthpiece: { title: "Flute-Style Mouthpiece", type: "Air input / player interface", latency: "0 ms direct physical input", signal: "Breath pressure chamber", notes: "Can be shaped like a flute embouchure but internally routed to a pressure sensor." },
  breath: { title: "Breath Pressure Sensor", type: "Differential pressure sensor", latency: "< 1 ms sensor read target", signal: "MIDI CC2 Breath / CC11 Expression", notes: "The heart of the instrument. Breath starts notes and controls dynamics." },
  keys: { title: "Finger Key System", type: "Touch pads, switches, or hall sensors", latency: "1–3 ms scan/debounce target", signal: "Note selection / fingering map", notes: "Avoids pitch-detection latency because the controller already knows the intended note." },
  thumb: { title: "Expression Control", type: "Touch strip / IMU / lip sensor", latency: "< 2–8 ms depending on filtering", signal: "Octave, pitch bend, preset select, mod CC", notes: "Useful for octave shifts, filter sweeps, vibrato, or alternate fingerings." },
  imu: { title: "IMU / Tilt Sensor", type: "Gyro + accelerometer", latency: "2–8 ms depending on filtering", signal: "Mod wheel, vibrato, filter CC", notes: "Adds expressive movement control without extra buttons." },
  mcu: { title: "Main Microcontroller", type: "Teensy / RP2040 / ESP32-S3", latency: "Sub-ms processing possible", signal: "USB MIDI or BLE MIDI", notes: "Reads sensors, maps fingering, smooths breath data, and sends MIDI." },
  usb: { title: "Power / MIDI Output", type: "USB, battery, or wireless", latency: "~1 ms wired USB practical target", signal: "MIDI to DAW/VST", notes: "Wired USB is the best first choice for reliable live performance." },
  display: { title: "Display / UI", type: "OLED or touch display", latency: "Not performance critical", signal: "Preset/battery/channel display", notes: "Good for stage use, but should not slow the MIDI loop." },
  battery: { title: "Power System", type: "USB or battery", latency: "No direct latency", signal: "Portable power", notes: "For prototype, USB power is easier and safer." },
  wiring: { title: "Internal Wiring Harness", type: "Sensor bus / power / MIDI", latency: "Minimal if cleanly routed", signal: "I2C/SPI/analog/GPIO", notes: "Keep analog breath sensor lines short and shielded if possible." }
};

const buildOptions = {
  mcu: {
    label: "Main Microcontroller",
    selected: "teensy41",
    options: {
      teensy41: { name: "Teensy 4.1", price: 32, latency: 95, expression: 80, reliability: 90, difficulty: 55, stage: "Excellent wired USB MIDI choice", pros: ["Great USB MIDI support", "Very fast", "Good for live VST control", "Lots of Arduino examples"], cons: ["Costs more than RP2040", "Still needs firmware work"], link: "https://www.pjrc.com/store/teensy41.html" },
      rp2040: { name: "Raspberry Pi Pico / RP2040", price: 6, latency: 82, expression: 70, reliability: 72, difficulty: 72, stage: "Cheap experimental controller", pros: ["Very inexpensive", "Easy to find", "Good enough for proof of concept"], cons: ["USB MIDI setup may take more work", "Less direct than Teensy for this project"], link: "https://www.raspberrypi.com/products/raspberry-pi-pico/" },
      esp32s3: { name: "ESP32-S3", price: 12, latency: 68, expression: 75, reliability: 62, difficulty: 80, stage: "Wireless-capable experimental version", pros: ["Can support wireless ideas", "Can host Wi-Fi config UI", "Good future battery version"], cons: ["Wireless jitter can feel bad live", "More complex firmware", "Not first choice for stage latency"], link: "https://www.espressif.com/en/products/socs/esp32-s3" }
    }
  },
  breath: {
    label: "Breath Sensor",
    selected: "mprls",
    options: {
      analogBasic: { name: "Basic Analog Pressure Sensor", price: 8, latency: 86, expression: 55, reliability: 62, difficulty: 65, stage: "Cheap pressure prototype", pros: ["Low cost", "Simple analog read", "Good for testing breath thresholds"], cons: ["May be noisy", "May not feel sensitive enough", "Needs calibration"], link: "" },
      mprls: { name: "I2C Pressure Sensor Breakout", price: 15, latency: 84, expression: 68, reliability: 76, difficulty: 45, stage: "Easy prototype breath sensor", pros: ["Easy wiring", "Digital I2C output", "Good first working version"], cons: ["Pressure range may be too broad for flute nuance", "Might feel less expressive than final sensor"], link: "https://www.adafruit.com/product/3965" },
      differentialLow: { name: "Low-Pressure Differential Sensor", price: 28, latency: 90, expression: 94, reliability: 84, difficulty: 78, stage: "Best final breath-control feel", pros: ["Most expressive option", "Better flute-like sensitivity", "Better for serious performance"], cons: ["More part selection work", "More calibration", "More enclosure design needed"], link: "" }
    }
  },
  keys: {
    label: "Finger Key System",
    selected: "mpr121",
    options: {
      mpr121: { name: "MPR121 Capacitive Touch Pads", price: 8, latency: 88, expression: 75, reliability: 72, difficulty: 58, stage: "Best flute-hole prototype feel", pros: ["No moving parts", "Flute-like touch layout", "Up to 12 touch inputs", "Great visual prototype"], cons: ["Can be sensitive to grounding", "Humidity and pad design matter", "Needs touch threshold tuning"], link: "https://www.adafruit.com/product/1982" },
      tactile: { name: "Tactile Switches", price: 5, latency: 94, expression: 45, reliability: 80, difficulty: 35, stage: "Easiest debugging option", pros: ["Very simple", "Reliable signal", "Cheap", "Easy to code"], cons: ["Feels less like a flute", "Clicky/mechanical feel", "Less elegant"], link: "" },
      hall: { name: "Hall-Effect Key Sensors", price: 24, latency: 92, expression: 78, reliability: 92, difficulty: 82, stage: "Premium stage-friendly mechanism", pros: ["No direct contact wear", "Good sealed design", "More professional feel", "Better stage reliability"], cons: ["Needs magnets", "Needs mechanical key design", "More assembly work"], link: "" }
    }
  },
  expression: {
    label: "Expression Controls",
    selected: "imu",
    options: {
      none: { name: "No Extra Expression", price: 0, latency: 95, expression: 35, reliability: 95, difficulty: 20, stage: "Simple playable MIDI flute", pros: ["Simplest build", "Lowest complexity", "Good first MIDI test"], cons: ["Less expressive", "No tilt, vibrato, or pitch control"], link: "" },
      imu: { name: "IMU Tilt Sensor", price: 7, latency: 78, expression: 72, reliability: 70, difficulty: 60, stage: "Good modulation upgrade", pros: ["Adds vibrato/filter/mod control", "Cool performance gesture", "Cheap upgrade"], cons: ["Needs smoothing", "Can jitter if over-sensitive"], link: "https://www.adafruit.com/product/3886" },
      lipBite: { name: "Lip/Bite Pressure Sensor", price: 18, latency: 88, expression: 90, reliability: 76, difficulty: 88, stage: "Advanced pitch-bend expression", pros: ["Great for vibrato", "Great for pitch bend", "More like a serious wind controller"], cons: ["Harder mouthpiece design", "Needs comfort testing", "Needs careful calibration"], link: "" }
    }
  },
  display: {
    label: "Display / UI",
    selected: "oled",
    options: {
      none: { name: "No Display", price: 0, latency: 96, expression: 50, reliability: 90, difficulty: 20, stage: "Cleanest first prototype", pros: ["Less wiring", "Less code", "No UI distractions"], cons: ["No preset/status feedback"], link: "" },
      oled: { name: "Small OLED Display", price: 10, latency: 90, expression: 58, reliability: 78, difficulty: 55, stage: "Useful prototype status screen", pros: ["Shows preset", "Shows MIDI channel", "Shows battery/status", "Looks great in demo"], cons: ["More wiring", "Do not update too often during MIDI loop"], link: "" },
      touchDisplay: { name: "Small Touch Display", price: 28, latency: 74, expression: 68, reliability: 62, difficulty: 90, stage: "Advanced onboard configuration UI", pros: ["Preset editor possible", "Fancy live interface", "Could configure fingering maps"], cons: ["Much more code", "More power draw", "Could distract from core instrument"], link: "" }
    }
  },
  power: {
    label: "Power System",
    selected: "usb",
    options: {
      usb: { name: "USB Powered", price: 0, latency: 95, expression: 50, reliability: 88, difficulty: 20, stage: "Best first live version", pros: ["Simple", "Reliable", "One cable for power and MIDI", "Good for DAW/VST use"], cons: ["Tethered by cable"], link: "" },
      batteryUsb: { name: "Battery + USB MIDI", price: 22, latency: 90, expression: 55, reliability: 75, difficulty: 68, stage: "Portable but still wired MIDI", pros: ["Portable electronics", "Can test away from computer power", "Good for future enclosure"], cons: ["Charging safety required", "More wiring", "Still uses USB for MIDI"], link: "" },
      batteryWireless: { name: "Battery + Wireless MIDI", price: 35, latency: 62, expression: 60, reliability: 55, difficulty: 92, stage: "Cool concept, not first live choice", pros: ["No cable", "Very cool demo", "Stage-friendly visually"], cons: ["Latency/jitter risk", "Platform compatibility issues", "Harder debugging"], link: "" }
    }
  }
};

const partMap = { mcu: "mcu", breath: "breath", keys: "keys", thumb: "expression", imu: "expression", display: "display", battery: "power", usb: "power", wiring: "power", mouthpiece: "breath" };

const statsPanel = document.getElementById("statsPanel");
const partModal = document.getElementById("partModal");
const closePartModal = document.getElementById("closePartModal");
const partModalTitle = document.getElementById("partModalTitle");
const partModalIntro = document.getElementById("partModalIntro");
const partOptionList = document.getElementById("partOptionList");
const buildModal = document.getElementById("buildModal");
const openBuildModal = document.getElementById("openBuildModal");
const closeBuildModal = document.getElementById("closeBuildModal");

function getSelectedOption(categoryKey) {
  const category = buildOptions[categoryKey];
  return category.options[category.selected];
}

function showStats(id) {
  const data = componentStats[id];
  if (!data) return;
  statsPanel.innerHTML = `<h2>${data.title}</h2><p><strong>Type:</strong> ${data.type}</p><p><strong>Latency:</strong> ${data.latency}</p><p><strong>Signal:</strong> ${data.signal}</p><p><strong>Design note:</strong> ${data.notes}</p>`;
}

function showStatsForBuildOption(categoryKey) {
  const category = buildOptions[categoryKey];
  const option = getSelectedOption(categoryKey);
  statsPanel.innerHTML = `<h2>${category.label}</h2><p><strong>Selected:</strong> ${option.name}</p><p><strong>Estimated cost:</strong> $${option.price}</p><p><strong>Latency:</strong> ${option.latency}% confidence</p><p><strong>Expression:</strong> ${option.expression}%</p><p><strong>Reliability:</strong> ${option.reliability}%</p><p><strong>Difficulty:</strong> ${option.difficulty}%</p><p><strong>Build note:</strong> ${option.stage}</p>`;
}

function openPartSelector(componentId) {
  const categoryKey = partMap[componentId];
  if (!categoryKey || !buildOptions[categoryKey]) return;
  const category = buildOptions[categoryKey];
  partModalTitle.textContent = category.label;
  partModalIntro.textContent = "Choose one option. This updates estimated price, latency confidence, expression, reliability, and difficulty.";
  partOptionList.innerHTML = "";

  Object.entries(category.options).forEach(([optionKey, option]) => {
    const card = document.createElement("article");
    card.className = "part-option-card" + (category.selected === optionKey ? " selected" : "");
    const linkMarkup = option.link ? `<a href="${option.link}" target="_blank" rel="noopener" onclick="event.stopPropagation()">View part / reference</a>` : "";
    card.innerHTML = `<h3>${option.name}</h3><div class="price">$${option.price}</div><p><strong>Role:</strong> ${option.stage}</p><div class="spec-row"><span>Latency</span><strong>${option.latency}%</strong></div><div class="spec-row"><span>Expression</span><strong>${option.expression}%</strong></div><div class="spec-row"><span>Reliability</span><strong>${option.reliability}%</strong></div><div class="spec-row"><span>Difficulty</span><strong>${option.difficulty}%</strong></div><h4>Pros</h4><ul>${option.pros.map(item => `<li>${item}</li>`).join("")}</ul><h4>Cons</h4><ul>${option.cons.map(item => `<li>${item}</li>`).join("")}</ul>${linkMarkup}`;
    card.addEventListener("click", () => {
      category.selected = optionKey;
      updateCalculator();
      showStatsForBuildOption(categoryKey);
      openPartSelector(componentId);
    });
    partOptionList.appendChild(card);
  });

  partModal.classList.add("active");
  partModal.setAttribute("aria-hidden", "false");
}

function closePartSelector() {
  partModal.classList.remove("active");
  partModal.setAttribute("aria-hidden", "true");
}

function average(values) {
  return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0;
}

function updateBar(id, value) {
  const bar = document.getElementById(id);
  if (bar) bar.style.width = `${Math.max(0, Math.min(100, value))}%`;
}

function getBuildTotals() {
  const selected = Object.keys(buildOptions).map(categoryKey => getSelectedOption(categoryKey));
  return {
    totalCost: selected.reduce((sum, option) => sum + option.price, 0),
    latency: average(selected.map(option => option.latency)),
    expression: average(selected.map(option => option.expression)),
    reliability: average(selected.map(option => option.reliability)),
    difficulty: average(selected.map(option => option.difficulty))
  };
}

function getBuildGrade(totals) {
  if (totals.latency >= 85 && totals.reliability >= 80 && totals.difficulty <= 65) return "Strong live prototype. Realistic for wired USB MIDI and VST testing.";
  if (totals.expression >= 85 && totals.difficulty >= 75) return "High-expression advanced build. Powerful, but expect more calibration and enclosure work.";
  if (totals.difficulty >= 85) return "Advanced build. Cool design, but this may slow down the first working prototype.";
  if (totals.latency < 70 || totals.reliability < 65) return "Experimental build. Good concept demo, but not my first choice for live performance.";
  return "Balanced prototype. Good for testing the core idea before upgrading sensors and enclosure.";
}

function updateCalculator() {
  const totals = getBuildTotals();
  document.getElementById("totalCost").textContent = `$${totals.totalCost}`;
  document.getElementById("latencyScore").textContent = `${totals.latency}%`;
  document.getElementById("expressionScore").textContent = `${totals.expression}%`;
  document.getElementById("reliabilityScore").textContent = `${totals.reliability}%`;
  document.getElementById("difficultyScore").textContent = `${totals.difficulty}%`;
  updateBar("latencyBar", totals.latency);
  updateBar("expressionBar", totals.expression);
  updateBar("reliabilityBar", totals.reliability);
  updateBar("difficultyBar", totals.difficulty);
  document.getElementById("buildGrade").textContent = getBuildGrade(totals);
}

function wireUi() {
  document.querySelectorAll(".component").forEach(el => {
    el.addEventListener("mouseenter", () => {
      const categoryKey = partMap[el.dataset.id];
      if (categoryKey) showStatsForBuildOption(categoryKey); else showStats(el.dataset.id);
    });
    el.addEventListener("click", () => openPartSelector(el.dataset.id));
    el.addEventListener("touchstart", () => {
      const categoryKey = partMap[el.dataset.id];
      if (categoryKey) showStatsForBuildOption(categoryKey);
    }, { passive: true });
  });

  closePartModal.addEventListener("click", closePartSelector);
  partModal.addEventListener("click", e => { if (e.target === partModal) closePartSelector(); });
  openBuildModal.addEventListener("click", () => { buildModal.classList.add("active"); buildModal.setAttribute("aria-hidden", "false"); });
  closeBuildModal.addEventListener("click", () => { buildModal.classList.remove("active"); buildModal.setAttribute("aria-hidden", "true"); });
  buildModal.addEventListener("click", e => { if (e.target === buildModal) { buildModal.classList.remove("active"); buildModal.setAttribute("aria-hidden", "true"); } });
  window.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closePartSelector();
      buildModal.classList.remove("active");
      buildModal.setAttribute("aria-hidden", "true");
    }
  });
}

function initThree() {
  const container = document.getElementById("threeView");
  if (!container || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0x7fd6ff, 0.75));
  const light1 = new THREE.DirectionalLight(0xffffff, 1.1);
  light1.position.set(4, 5, 6);
  scene.add(light1);

  const group = new THREE.Group();
  scene.add(group);

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x8fd6ff, metalness: 0.25, roughness: 0.32, transparent: true, opacity: 0.72 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x7fffd4, metalness: 0.15, roughness: 0.25 });
  const warnMat = new THREE.MeshStandardMaterial({ color: 0xffd166, metalness: 0.1, roughness: 0.35 });
  const lineMat = new THREE.LineBasicMaterial({ color: 0x8fd6ff, transparent: true, opacity: 0.45 });

  const bodyGeo = new THREE.CylinderGeometry(0.34, 0.34, 5.8, 48);
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.rotation.z = Math.PI / 2;
  group.add(body);

  const wire = new THREE.LineSegments(new THREE.WireframeGeometry(bodyGeo), lineMat);
  wire.rotation.z = Math.PI / 2;
  group.add(wire);

  const mouth = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.28, 0.85, 48), warnMat);
  mouth.rotation.z = Math.PI / 2;
  mouth.position.x = -3.25;
  group.add(mouth);

  const usb = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 0.48), warnMat);
  usb.position.x = 3.22;
  group.add(usb);

  for (let i = 0; i < 6; i++) {
    const key = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 32), accentMat);
    key.rotation.x = Math.PI / 2;
    key.position.set(-1.75 + i * 0.58, 0.38, 0);
    group.add(key);
  }

  const breathBox = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.38, 0.42), accentMat);
  breathBox.position.set(-2.45, -0.45, 0);
  group.add(breathBox);

  const mcuBox = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.28, 0.52), warnMat);
  mcuBox.position.set(-0.75, -0.52, 0);
  group.add(mcuBox);

  const oled = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 0.32), warnMat);
  oled.position.set(2.05, 0.38, 0);
  group.add(oled);

  const thumbRail = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 0.24), accentMat);
  thumbRail.position.set(0.45, -0.5, 0);
  group.add(thumbRail);

  group.rotation.x = -0.18;
  group.rotation.y = -0.55;

  let dragging = false;
  let pointerId = null;
  let prevX = 0;
  let prevY = 0;
  let autoRotate = true;
  let lastTouchDistance = null;

  function startDrag(x, y, id = null) { dragging = true; pointerId = id; prevX = x; prevY = y; autoRotate = false; }
  function moveDrag(x, y) {
    if (!dragging) return;
    const dx = x - prevX;
    const dy = y - prevY;
    group.rotation.y += dx * 0.01;
    group.rotation.x = Math.max(-1.1, Math.min(1.1, group.rotation.x + dy * 0.01));
    prevX = x;
    prevY = y;
  }
  function endDrag() { dragging = false; pointerId = null; setTimeout(() => { autoRotate = true; }, 1800); }

  container.addEventListener("pointerdown", e => { container.setPointerCapture(e.pointerId); startDrag(e.clientX, e.clientY, e.pointerId); });
  container.addEventListener("pointermove", e => { if (pointerId !== null && e.pointerId !== pointerId) return; moveDrag(e.clientX, e.clientY); });
  container.addEventListener("pointerup", endDrag);
  container.addEventListener("pointercancel", endDrag);
  container.addEventListener("pointerleave", () => { if (dragging) endDrag(); });
  container.addEventListener("dblclick", () => { group.rotation.x = -0.18; group.rotation.y = -0.55; autoRotate = true; });
  container.addEventListener("touchmove", e => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (lastTouchDistance !== null) {
        const delta = dist - lastTouchDistance;
        camera.position.z = Math.max(5.2, Math.min(10.5, camera.position.z - delta * 0.01));
      }
      lastTouchDistance = dist;
    }
  }, { passive: false });
  container.addEventListener("touchend", () => { lastTouchDistance = null; });
  container.addEventListener("wheel", e => { e.preventDefault(); camera.position.z = Math.max(5.2, Math.min(10.5, camera.position.z + e.deltaY * 0.005)); }, { passive: false });

  function updateCameraAndRenderer() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const isSingleColumn = window.innerWidth <= 1100;
    const isPhone = window.innerWidth <= 600;
    camera.position.z = isPhone ? 8.4 : 7.2;
    camera.position.x = isSingleColumn ? 0 : -0.45;
    camera.position.y = isPhone ? 0.18 : 0.05;
    camera.lookAt(0, 0, 0);
  }

  const resizeObserver = new ResizeObserver(updateCameraAndRenderer);
  resizeObserver.observe(container);
  window.addEventListener("resize", updateCameraAndRenderer);
  updateCameraAndRenderer();

  function animate() {
    requestAnimationFrame(animate);
    if (autoRotate && !dragging) group.rotation.y += 0.003;
    renderer.render(scene, camera);
  }
  animate();
}

wireUi();
updateCalculator();
initThree();
