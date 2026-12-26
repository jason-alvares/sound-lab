const gainSlider = document.getElementById("gain");
const gainLabel = document.getElementById("gainLabel");
let gain = 1;

gainSlider.addEventListener("input", () => {
 gain = Number(gainSlider.value);
 gainLabel.textContent = "x" + gain;
});

const micCanvas = document.getElementById("mic");
const micCtx = micCanvas.getContext("2d");
const micLabel = document.getElementById("micLabel");
const micBtn = document.getElementById("micBtn");
const stopBtn = document.getElementById("stopBtn");   // NEW

let audioCtx = null;
let analyser = null;
let stream = null;     // NEW: the live mic connection, kept so we can stop it
let frameId = null;    // NEW: id of the next scheduled frame, kept so we can cancel it
const micBuffer = new Float32Array(N);

function loudest(samples) {
  let best = 0;
  for (let i = 0; i < samples.length; i++) {
    const size = Math.abs(samples[i]);
    if (size > best) {
      best = size;
    }
  }
  return best;
}

async function startMic() {
  stream = await navigator.mediaDevices.getUserMedia({      // CHANGED: saved in stream
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
  });
  audioCtx = new AudioContext();
  const source = audioCtx.createMediaStreamSource(stream);
  analyser = audioCtx.createAnalyser();
  analyser.fftSize = N;
  source.connect(analyser);
  frameId = requestAnimationFrame(micLoop);                 // CHANGED: id saved
}

// NEW
function stopMic() {
  cancelAnimationFrame(frameId);                  // 1. stop the loop
  stream.getTracks().forEach((t) => t.stop());    // 2. release the mic
  audioCtx.close();                               // 3. shut the audio engine

  stream = null;
  audioCtx = null;
  analyser = null;
  frameId = null;

  micCtx.clearRect(0, 0, micCanvas.width, micCanvas.height);
  micLabel.textContent = "Stopped.";

  micBtn.disabled = false;
  micBtn.textContent = "Start Microphone";
  stopBtn.disabled = true;
}

function drawMicWave(samples) {
  micCtx.clearRect(0, 0, micCanvas.width, micCanvas.height);
  micCtx.strokeStyle = "lime";
  micCtx.beginPath();
  for (let i = 0; i < samples.length; i++) {
    const x = (i / (samples.length - 1)) * micCanvas.width;
    const boosted = Math.max(-1, Math.min(1, samples[i]* gain));
    const y = micCanvas.height / 2 - boosted * (micCanvas.height / 2 - 10);
    if (i === 0) micCtx.moveTo(x, y); else micCtx.lineTo(x, y);
  }
  micCtx.stroke();
}

function micLoop() {
  analyser.getFloatTimeDomainData(micBuffer);
  drawMicWave(micBuffer);
  const level = loudest(micBuffer);
  const windowMs = N / audioCtx.sampleRate * 1000;
  micLabel.textContent =
    `sample rate ${audioCtx.sampleRate} Hz · window ${windowMs.toFixed(1)} ms · bin width ${(audioCtx.sampleRate / N).toFixed(2)} Hz · level ${level.toFixed(3)}`;
  frameId = requestAnimationFrame(micLoop);                 // CHANGED: id saved
}

micBtn.addEventListener("click", async () => {
  try {
    await startMic();
    micBtn.textContent = "Listening...";
    micBtn.disabled = true;
    stopBtn.disabled = false;                               // NEW
  } catch (e) {
    micLabel.textContent = "Mic error: " + e.message;
  }
});

stopBtn.addEventListener("click", stopMic);                 // NEW
