/* Intro do samurai: toca só na primeira visita. Palco de referência: 1440x900 (frames do Figma).
   Uso: <script src="samurai-intro.js"></script> na Home.
   ?intro na URL força a repetição; ?t=1.5 congela no segundo 1.5 (para ajustes). */
(() => {
  const W = 1440, H = 900, KEY = 'samuraiIntroVista';
  const BASE = new URL('sprites/', document.currentScript.src).href;
  const FINAL = { x: 1214, y: 760, s: 0.527 };   // espelha o botão "Ver projetos"
  const START = { x: 720, y: 870, s: 1.45 };     // grande, perto da câmera
  const q = new URLSearchParams(location.search);
  const frozen = q.has('t') ? Number(q.get('t')) : null;
  let seen = false;
  try { seen = !!localStorage.getItem(KEY); } catch {}
  const skip = frozen === null && !q.has('intro') &&
    (seen || matchMedia('(prefers-reduced-motion: reduce)').matches);

  const el = (css, parent) => {
    const d = document.createElement('div');
    d.style.cssText = css;
    parent.appendChild(d);
    return d;
  };
  const root = el('position:fixed;inset:0;overflow:hidden;z-index:9999;pointer-events:none', document.body);
  root.setAttribute('aria-hidden', 'true');
  const stage = el(`position:absolute;left:50%;top:50%;width:${W}px;height:${H}px;transform-origin:center`, root);
  const fit = () => {
    const k = Math.min(innerWidth / W, innerHeight / H);
    stage.style.transform = `translate(-50%,-50%) scale(${k})`;
  };
  addEventListener('resize', fit); fit();

  // duas metades da tela preta, separadas pela linha do corte (canto sup. direito -> inf. esquerdo)
  const half = poly => el(`position:absolute;inset:-2px;background:#0b0b0b;clip-path:polygon(${poly})`, root);
  const top = half('0 0,100% 0,100% 18.3%,0 82.3%');
  const bottom = half('100% 18%,100% 100%,0 100%,0 82%');
  root.insertBefore(stage, top);   // o samurai fica atrás da tela preta até o corte abrir

  const shadow = el('position:absolute;width:300px;height:36px;margin:-18px 0 0 -150px;border-radius:50%;background:radial-gradient(#0007,#0000 70%)', stage);
  const actor = el('position:absolute;left:0;top:0;width:600px;height:500px', stage);
  const poses = [1, 2, 3, 4, 5, 6].map(n => {
    const i = new Image();
    i.src = `${BASE}p${n}.png`;
    i.style.cssText = 'position:absolute;inset:0;opacity:0';
    actor.appendChild(i);
    return i;
  });
  const slash = el('position:absolute;left:50%;top:50%;height:10px;border-radius:50%;background:#fff;box-shadow:0 0 30px 8px #fff,0 0 70px 20px #d01515', root);
  const flash = el('position:absolute;inset:0;background:#fff', root);

  const clamp = v => Math.max(0, Math.min(1, v));
  const prog = (t, a, b) => clamp((t - a) / (b - a));
  const lerp = (a, b, p) => a + (b - a) * p;
  const inOut = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const out = p => 1 - Math.pow(1 - p, 3);

  function render(t) {
    // pose atual (sempre em preto: golpe até 2.3 s, corte até 3.1 s)
    const pose = t < 2.3 ? 0 : t < 3.1 ? 1 : t < 3.95 ? 2 : t < 4.25 ? 3 : t < 4.5 ? 4 : 5;
    poses.forEach((p, i) => p.style.opacity = i === pose ? 1 : 0);

    // corte
    const cut = prog(t, .6, 1);
    const ang = Math.atan2(innerHeight * .64, -innerWidth) * 180 / Math.PI;
    const len = Math.hypot(innerWidth, innerHeight * .64) * 1.1;
    slash.style.width = `${len}px`;
    slash.style.opacity = t < .6 ? 0 : 1 - prog(t, 1.1, 1.45);
    slash.style.transform = `translate(-50%,-50%) rotate(${ang}deg) scaleX(${out(cut)})`;
    flash.style.opacity = 0;
    const open = inOut(prog(t, 1.1, 2.1));
    top.style.transform = `translate(${-8 * open}%,${-100 * open}%)`;
    bottom.style.transform = `translate(${8 * open}%,${100 * open}%)`;

    // mortal: arco em direção ao canto, encolhendo para dar profundidade
    const jump = prog(t, 3.1, 3.95), j = inOut(jump);
    const air = Math.sin(Math.PI * jump);
    let x = lerp(START.x, FINAL.x, j);
    const ground = lerp(START.y, FINAL.y, j);
    let y = ground - 430 * air;
    const s = lerp(START.s, FINAL.s, out(jump));
    let sx = s, sy = s, rot = 0, ox = 300, oy = 480;
    if (pose === 0) x += 30 * inOut(prog(t, 2.05, 2.3));   // impulso antes do golpe
    if (pose === 1) {                       // avanço do golpe e agachamento antes do salto
      const lunge = out(prog(t, 2.3, 2.5)), crouch = inOut(prog(t, 2.85, 3.1));
      x -= 70 * lunge * (1 - crouch);
      sy *= 1 - .1 * crouch;
      sx *= 1 + .06 * crouch;
    }
    if (pose === 2) {                       // gira em torno do centro do corpo e desce até o chão
      ox = 300; oy = 250;
      y -= 230 * s - (230 * s - 110 * s) * jump * jump * jump;
      rot = -180 + 360 * inOut(jump);
    }
    if (pose >= 3) {                        // impacto, levanta e respira
      const hit = 1 - out(prog(t, 3.95, 4.25));
      sy *= 1 - .14 * hit;
      sx *= 1 + .1 * hit;
      if (t > 4.75) { const b = (1 - Math.cos((t - 4.75) * 2 * Math.PI / 2.45)) / 2; sy *= 1 + .02 * b; sx *= 1 + .007 * b; }   // respiração
    }
    actor.style.transformOrigin = `${ox}px ${oy}px`;
    actor.style.transform = `translate(${x - ox}px,${y - oy}px) rotate(${rot}deg) scale(${sx},${sy})`;
    // textos marcados com data-intro="segundo de início" surgem aos poucos
    document.querySelectorAll('[data-intro]').forEach(n =>
      n.style.opacity = inOut(prog(t, +n.dataset.intro, +n.dataset.intro + .9)));

    shadow.style.left = `${x}px`;
    shadow.style.top = `${ground}px`;
    shadow.style.transform = `scale(${s * (1 - .5 * air)})`;
    shadow.style.opacity = prog(t, 2.0, 2.3);
  }

  let start = null;
  const finish = () => {
    try { localStorage.setItem(KEY, '1'); } catch {}
  };
  function loop(now) {
    start ??= now;
    const t = (now - start) / 1000;
    render(t);
    if (t > 4.5) finish();
    requestAnimationFrame(loop);
  }

  Promise.all(poses.map(p => p.decode().catch(() => {}))).then(() => {
    if (frozen !== null) return render(frozen);
    if (skip) start = performance.now() - 10000;   // visitas seguintes: já parado no canto
    else addEventListener('pointerdown', () => { start = performance.now() - 7200; }, { once: true });
    requestAnimationFrame(loop);
  });
})();
