const SAMPLE_RATE = 44100;
const N = 1024;
const MIN_F = 20;
const MAX_F = 2000;
const SHOW_BINS = 64; //how many bins to draw: 64 x 43.07 = 2756 hertz
const canvas = document.getElementById("wave");
const ctx = canvas.getContext("2d");
const specCanvas = document.getElementById("spec");      // NEW: the second canvas
const specCtx = specCanvas.getContext("2d");             // NEW
const slider = document.getElementById("freq");
const numBox = document.getElementById("freqNum");
const label = document.getElementById("label");

let currentF = 440;

function makeSine(freq, n) {
  const samples = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    samples[i] = Math.sin(2 * Math.PI * freq * i / SAMPLE_RATE);
  }
  return samples;
}

function drawWave(samples) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "lime";
  ctx.beginPath();
  for (let i = 0; i < samples.length; i++) {
    const x = (i / (samples.length - 1)) * canvas.width;
    const y = canvas.height / 2 - samples[i] * (canvas.height / 2 - 10);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function setFrequency(value) {
  if (value === "" || Number.isNaN(Number(value))) return;

  let f = Number(value);
  f = Math.min(MAX_F, Math.max(MIN_F, f));
  f = Math.round(f * 100) / 100;

  currentF = f;
  slider.value = f;
  if (document.activeElement !== numBox) numBox.value = f;

  const cycles = (f * N) / SAMPLE_RATE;
  const samples = makeSine(f, N);
  const spectrum = dft(samples);          // your DFT
  const peak = findPeak(spectrum);        // NEW: your findPeak
  const peakHz = peak * SAMPLE_RATE / N;

  label.textContent =
    `${f} Hz → ${cycles.toFixed(1)} cycles · peak at bin ${peak} (${peakHz.toFixed(1)} Hz), strength ${spectrum[peak].toFixed(0)}`;
  drawWave(samples);
  drawSpectrum(spectrum);                 // NEW: your drawSpectrum
}

slider.addEventListener("input", () => setFrequency(slider.value));
numBox.addEventListener("input", () => setFrequency(numBox.value));
numBox.addEventListener("change", () => { numBox.value = currentF; });
numBox.addEventListener("keydown", (e) => { if (e.key === "Enter") numBox.blur(); });

document.querySelectorAll(".step").forEach((btn) => {
  btn.addEventListener("click", () => setFrequency(currentF + Number(btn.dataset.step)));
});
document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => setFrequency(btn.dataset.f));
});

setFrequency(440);
