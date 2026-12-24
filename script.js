// A tiny old-web flourish: local clock only; no tracking.
const clock = document.querySelector('#clock');
function tick(){ if(clock) clock.textContent = new Date().toLocaleTimeString([], {hour12:false}); }
tick(); setInterval(tick, 1000);
