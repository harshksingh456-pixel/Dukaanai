// The moving picture at the top: a kolam, the dot-and-line pattern drawn outside homes in India.
// Each dot has one loop around it. Neighbouring loops join or part, always in mirror symmetry.
{
  const canvas = document.getElementById("kolam");
  const ctx = canvas.getContext("2d");
  const hero = canvas.parentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cols, rows, pitch, across, down, running = !calm, visible = true, last = 0, next = 0, clock = 0;

  const pick = () => (Math.random() < 0.62 ? 1 : 0);
  const grid = (w, h) => Array.from({ length: h }, () => Array.from({ length: w }, () => { const v = pick(); return { now: v, to: v, wait: 0 }; }));

  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = innerWidth, h = hero.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pitch = w < 700 ? 46 : 68;
    cols = Math.ceil(w / pitch / 2) + 1; rows = Math.ceil(h / pitch / 2) + 1;
    across = grid(cols, rows); down = grid(cols, rows);
    draw();
  }

  // Joins are stored for one quarter and mirrored to the other three.
  const join = (g, i, j) => g[Math.min(Math.abs(j), rows - 1)][Math.min(Math.abs(i), cols - 1)];

  function change() {
    [across, down].forEach((g) => g.forEach((r, j) => r.forEach((c, i) => {
      if (Math.random() < 0.34) { c.to = 1 - c.to; c.wait = Math.hypot(i, j) * 0.07; }
    })));
  }

  function draw() {
    const w = innerWidth, h = hero.clientHeight, side = pitch / Math.SQRT2;
    ctx.fillStyle = "#131312";
    ctx.fillRect(0, 0, w, h);
    for (let j = -rows + 1; j < rows; j++) for (let i = -cols + 1; i < cols; i++) {
      const x = w / 2 + i * pitch, y = h / 2 + j * pitch;
      const right = join(across, i >= 0 ? i : i + 1, j).now, left = join(across, i > 0 ? i - 1 : i, j).now;
      const below = join(down, i, j >= 0 ? j : j + 1).now, above = join(down, i, j > 0 ? j - 1 : j).now;
      const r = (v) => (1 - v) * side / 2;
      // A slow band of light passes outward from the middle.
      const d = Math.hypot(x - w / 2, y - h / 2);
      const glow = Math.pow(0.5 + 0.5 * Math.sin(d / 130 - clock * 0.9), 3);
      ctx.save();
      ctx.translate(x, y); ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.roundRect(-side / 2, -side / 2, side, side, [r(above), r(right), r(below), r(left)]);
      ctx.strokeStyle = `rgba(250, 249, 245, ${0.16 + glow * 0.62})`;
      ctx.lineWidth = 1.3 + glow * 0.9;
      ctx.stroke();
      ctx.restore();
      ctx.beginPath();
      ctx.arc(x, y, 1.8 + glow * 2, 0, 7);
      ctx.fillStyle = `rgba(224, 122, 92, ${0.4 + glow * 0.6})`;
      ctx.fill();
    }
  }

  function frame(t) {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    if (!running || !visible) return;
    clock += dt;
    if (clock > next) { change(); next = clock + 3.2; }
    [across, down].forEach((g) => g.forEach((r) => r.forEach((c) => {
      if (c.wait > 0) c.wait -= dt; else c.now += (c.to - c.now) * Math.min(1, dt * 3.4);
    })));
    draw();
    requestAnimationFrame(frame);
  }
  const go = () => requestAnimationFrame((t) => { last = t; frame(t); });

  const button = document.getElementById("pause");
  const label = () => {
    button.classList.toggle("paused", !running);
    button.setAttribute("aria-label", running ? "Pause the moving picture" : "Play the moving picture");
  };
  button.addEventListener("click", () => { running = !running; label(); if (running) go(); });
  const watch = new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was && running) go(); });
  watch.observe(hero);
  let wide = 0;
  const resized = () => { if (innerWidth !== wide) { wide = innerWidth; size(); } };
  addEventListener("resize", resized);
  resized(); label();
  if (running) go();
}
