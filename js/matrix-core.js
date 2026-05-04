(function initRain() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンАБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЭЮЯ0123456789ABCDEF<>{}[]|/\\*#@!?';
  const SIZE = 13;
  let cols, drops, speeds, brightens;
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    cols = Math.floor(canvas.width / SIZE) + 2;
    drops = Array.from({ length: cols }, () => Math.random() * -(canvas.height / SIZE));
    speeds = Array.from({ length: cols }, () => 0.4 + Math.random() * 1.2);
    brightens = Array.from({ length: cols }, () => Math.random() < 0.12);
  }
  function draw() {
    ctx.fillStyle = 'rgba(0,0,0,0.045)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < cols; i++) {
      const ch = CHARS[Math.floor(Math.random() * CHARS.length)];
      const x = i * SIZE;
      const y = drops[i] * SIZE;
      const bright = brightens[i];
      ctx.font = (bright ? 'bold ' : '') + SIZE + 'px "Share Tech Mono", monospace';
      ctx.fillStyle = bright ? '#EEFFEE' : '#AAFFBB';
      ctx.shadowBlur = bright ? 18 : 10;
      ctx.shadowColor = '#00FF41';
      ctx.fillText(ch, x, y);
      ctx.fillStyle = bright ? '#00FF41' : '#00EE38';
      ctx.shadowBlur = 8;
      ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], x, y - SIZE);
      ctx.fillStyle = '#00CC33';
      ctx.shadowBlur = 4;
      ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], x, y - SIZE * 2);
      ctx.fillStyle = '#008818';
      ctx.shadowBlur = 0;
      ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], x, y - SIZE * 3);
      ctx.shadowBlur = 0;
      if (drops[i] * SIZE > canvas.height && Math.random() > 0.96) {
        drops[i] = -Math.random() * 20;
        speeds[i] = 0.4 + Math.random() * 1.2;
        brightens[i] = Math.random() < 0.12;
      }
      drops[i] += speeds[i];
    }
  }
  resize();
  window.addEventListener('resize', resize);
  setInterval(draw, 38);
})();

(function initNoise() {
  let nc = document.getElementById('noise-canvas');
  if (!nc) {
    nc = document.createElement('canvas');
    nc.id = 'noise-canvas';
    nc.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:1;pointer-events:none;opacity:0;mix-blend-mode:screen;';
    document.body.appendChild(nc);
  }
  const nctx = nc.getContext('2d');
  function resizeNoise() { nc.width = window.innerWidth; nc.height = window.innerHeight; }
  resizeNoise();
  window.addEventListener('resize', resizeNoise);
  function staticBurst(dur) {
    const t0 = Date.now(); nc.style.opacity = '1';
    (function frame() {
      if (Date.now() - t0 > dur) { nctx.clearRect(0,0,nc.width,nc.height); nc.style.opacity='0'; return; }
      const id = nctx.createImageData(nc.width, nc.height), d = id.data;
      for (let p = 0; p < d.length; p += 4) {
        const v = Math.random() < 0.28 ? Math.floor(Math.random() * 70) : 0;
        d[p+1] = v; d[p+3] = v ? 200 : 0;
      }
      nctx.putImageData(id, 0, 0);
      requestAnimationFrame(frame);
    })();
  }
  function scanGlitch(dur) {
    const t0 = Date.now(); nc.style.opacity = '0.9';
    (function frame() {
      if (Date.now() - t0 > dur) { nctx.clearRect(0,0,nc.width,nc.height); nc.style.opacity='0'; return; }
      nctx.clearRect(0, 0, nc.width, nc.height);
      for (let i = 0; i < 5 + Math.floor(Math.random()*10); i++) {
        const y = Math.floor(Math.random() * nc.height);
        const h = 1 + Math.floor(Math.random() * 5);
        nctx.fillStyle = `rgba(0,${30+Math.floor(Math.random()*100)},0,0.7)`;
        nctx.fillRect(0, y, nc.width, h);
      }
      requestAnimationFrame(frame);
    })();
  }
  function blockGlitch(dur) {
    const t0 = Date.now(); nc.style.opacity = '1';
    const bh = 8 + Math.floor(Math.random() * 35);
    const by = Math.floor(Math.random() * (nc.height - bh));
    (function frame() {
      if (Date.now() - t0 > dur) { nctx.clearRect(0,0,nc.width,nc.height); nc.style.opacity='0'; return; }
      nctx.clearRect(0, 0, nc.width, nc.height);
      const id = nctx.createImageData(nc.width, bh), d = id.data;
      for (let p = 0; p < d.length; p += 4) {
        if (Math.random() < 0.45) { d[p+1] = 80 + Math.floor(Math.random()*175); d[p+3] = 190; }
      }
      nctx.putImageData(id, 0, by);
      requestAnimationFrame(frame);
    })();
  }
  function flashGlitch() {
    nc.style.opacity = '0.18';
    nctx.fillStyle = '#001800';
    nctx.fillRect(0, 0, nc.width, nc.height);
    setTimeout(() => { nctx.clearRect(0,0,nc.width,nc.height); nc.style.opacity='0'; }, 55);
  }
  const CORRUPT = ['ERROR: AGENT DETECTED','BREACH IN SECTOR 7G','SYSTEM ANOMALY 0x4E454F','INITIATING REBOOT...','MATRIX CORE DUMP','ГЛITCH_ПРОТОКОЛ_СБОЙ','> ПЕРЕЗАПУСК РЕАЛЬНОСТИ','SIGNAL LOST: 101.0FM','TRACE_ROUTE: UNKNOWN','[ WARNING: ANOMALY ]'];
  function textCorruption(dur) {
    const t0 = Date.now(); nc.style.opacity = '1';
    const str = CORRUPT[Math.floor(Math.random() * CORRUPT.length)];
    const y = 30 + Math.floor(Math.random() * (nc.height - 60));
    const sz = 11 + Math.floor(Math.random() * 16);
    (function frame() {
      if (Date.now() - t0 > dur) { nctx.clearRect(0,0,nc.width,nc.height); nc.style.opacity='0'; return; }
      nctx.clearRect(0, 0, nc.width, nc.height);
      nctx.font = `${sz}px "Share Tech Mono", monospace`;
      nctx.fillStyle = '#00FF41';
      nctx.shadowBlur = 14; nctx.shadowColor = '#00FF41';
      nctx.fillText(str, 20 + Math.floor(Math.random()*6-3), y);
      nctx.shadowBlur = 0;
      requestAnimationFrame(frame);
    })();
  }
  function vertTear(dur) {
    const t0 = Date.now(); nc.style.opacity = '0.8';
    const x = Math.floor(Math.random() * nc.width);
    (function frame() {
      if (Date.now() - t0 > dur) { nctx.clearRect(0,0,nc.width,nc.height); nc.style.opacity='0'; return; }
      nctx.clearRect(0, 0, nc.width, nc.height);
      nctx.fillStyle = `rgba(0,${40+Math.floor(Math.random()*80)},0,0.6)`;
      nctx.fillRect(x + Math.floor(Math.random()*4-2), 0, 1+Math.floor(Math.random()*3), nc.height);
      requestAnimationFrame(frame);
    })();
  }
  const EFFECTS = [()=>staticBurst(80+Math.random()*130), ()=>scanGlitch(140+Math.random()*200), ()=>blockGlitch(100+Math.random()*160), ()=>flashGlitch(), ()=>textCorruption(500+Math.random()*900), ()=>vertTear(120+Math.random()*150)];
  const WEIGHTS = [0.25,0.48,0.65,0.74,0.88,1.00];
  function pick() { const r = Math.random(); for(let i=0;i<WEIGHTS.length;i++) if(r<WEIGHTS[i]) return EFFECTS[i]; return EFFECTS[0]; }
  (function schedule() { setTimeout(() => { pick()(); schedule(); }, 2000 + Math.random() * 4000); })();
  (function burst() { setTimeout(() => { pick()(); setTimeout(()=>pick()(),300+Math.random()*400); if(Math.random()<0.3) setTimeout(()=>pick()(),700+Math.random()*500); burst(); }, 8000+Math.random()*7000); })();
})();

function showFeedback(el, type, html) { el.className = 'feedback show ' + type; el.innerHTML = html; el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
function goToStage(stage) {
  const map = ['', 'init.html', 'mirror.html', 'construct.html', 'oracle.html', 'ring.html', 'sixth.html', 'rabbit.html', 'final.html'];
  if (stage >= 1 && stage <= 8) setTimeout(() => { window.location.href = map[stage]; }, 1800);
}
function markDone(stage) { const done = JSON.parse(localStorage.getItem('mq_done') || '[]'); if (!done.includes(stage)) done.push(stage); localStorage.setItem('mq_done', JSON.stringify(done)); }
function norm(s) { return s.trim().toUpperCase().replace(/\s+/g, ''); }
const ERR_MSGS = ['СИСТЕМА: СБОЙ. ПОПРОБУЙ ЕЩЁ РАЗ.','АГЕНТЫ БЛИЗКО. БЫСТРЕЕ.','ОШИБКА ИДЕНТИФИКАЦИИ.','НЕВЕРНЫЙ ОТВЕТ.','ПОПЫТКА ПРОВАЛЕНА.'];
function randErr() { return ERR_MSGS[Math.floor(Math.random() * ERR_MSGS.length)]; }