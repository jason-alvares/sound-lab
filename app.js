const SAMPLE_RATE = 44100;
const N = 1024;
const MIN_F = 20;
const MAX_F = 2000;

const canvas = document.getElementById("wave");
const ctx = canvas.getContext("2d");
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

// The ONE place that changes the frequency. Every control calls this.
function setFrequency(value) {
  if (value === "" || Number.isNaN(Number(value))) return;   // ignore empty or junk input

  let f = Number(value);
  f = Math.min(MAX_F, Math.max(MIN_F, f));                   // clamp into the allowed range
  f = Math.round(f * 100) / 100;                             // avoid 262.63000000000005

  currentF = f;
  slider.value = f;
  if (document.activeElement !== numBox) numBox.value = f;   // don't fight the person typing

  const cycles = (f * N) / SAMPLE_RATE;
  label.textContent = `${f} Hz → ${cycles.toFixed(1)} cycles in ${N} samples`;
  drawWave(makeSine(f, N));
}

slider.addEventListener("input", () => setFrequency(slider.value));
numBox.addEventListener("input", () => setFrequency(numBox.value));      // live while typing
numBox.addEventListener("change", () => { numBox.value = currentF; });   // tidy up on Enter / click away
numBox.addEventListener("keydown", (e) => { if (e.key === "Enter") numBox.blur(); });

document.querySelectorAll(".step").forEach((btn) => {
  btn.addEventListener("click", () => setFrequency(currentF + Number(btn.dataset.step)));
});
document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => setFrequency(btn.dataset.f));
});

setFrequency(440);
