<<<<<<< HEAD
cat > dft.js << 'EOF'
function dft(samples) {
  const N = samples.length;
  const strengths = new Float32Array(N / 2);   // we only keep the first half (the mirror is a fake)

  for (let k = 0; k < N / 2; k++) {
    let re = 0;   // running total: sample × cosine test wave
    let im = 0;   // running total: sample × sine test wave

    for (let n = 0; n < N; n++) {
      const angle = 2 * Math.PI * k * n / N;
      re += samples[n] * Math.cos(angle); // adding samples[n] * cos(angle) to re
      im += samples[n] * Math.sin(angle); // adding samples[n] * sin(angle) to im
    }

    strengths[k] = Math.sqrt((re**2) + (im**2)); // the strength: square root of (re*re + im*im)
  }
  return strengths;
}
EOF

