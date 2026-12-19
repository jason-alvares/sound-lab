function dft(samples) {
  const N = samples.length;
  const strengths = new Float32Array(N / 2);

  for (let k = 0; k < N / 2; k++) {
    let re = 0;
    let im = 0;

    for (let n = 0; n < N; n++) {
      const angle = 2 * Math.PI * k * n / N;
      re += samples[n] * Math.cos(angle);
      im += samples[n] * Math.sin(angle);
    }

    strengths[k] = Math.sqrt(re * re + im * im);
  }
  return strengths;
}
