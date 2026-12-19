function findPeak(spectrum) {
 let peak = 0;
 for ( let k = 1 ; k < spectrum.length; k++) {
   if (spectrum[k] > spectrum[peak]) {
    peak = k; 
   }
 }
return peak;
}

function drawSpectrum(spectrum) {
  const w = specCanvas.width;
  const h = specCanvas.height;
  const barW = w / spectrum.length;     // 800 / 512 = 1.5625 px per bin
  const maxStrength = N / 2;            // 512 = strength of a full-size sine

  specCtx.clearRect(0, 0, w, h);
  specCtx.fillStyle = "lime";

  for (let k = 0; k < spectrum.length; k++) {
     const barH = spectrum[k] / maxStrength * h;
     specCtx.fillRect(k*barW, h-barH, barW, barH);
    //         x-axis = k * barW      y(top edge)= h - barH      width = barW      height = barH
  }
}



