const SAMPLE_RATE = 44100;
const N = 1024;

const canvas = document.getElementById("wave");
const ctx = canvas.getContext("2d");
const slider = document.getElementById("freq");
const label = document.getElementById("label");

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

function refresh() {
  const f = Number(slider.value);
  const cycles = (f * N) / SAMPLE_RATE;
  label.textContent = `${f} Hz → ${cycles.toFixed(1)} cycles in ${N} samples`;
  drawWave(makeSine(f, N));
}

slider.addEventListener("input", refresh);
refresh();
