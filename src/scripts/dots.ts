/**
 * Lưới chấm động. Mỗi chấm là một lò xo: bị con trỏ đẩy ra, nảy khi có sóng từ cú chạm,
 * và phình lên khi "electron" bay qua.
 */
interface Ripple { x: number; y: number; t: number }

const still = matchMedia('(prefers-reduced-motion: reduce)');

class DotField {
  private ctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  private cols = 0;
  private count = 0;
  private hx = new Float32Array(0);
  private hy = new Float32Array(0);
  private ox = new Float32Array(0);
  private oy = new Float32Array(0);
  private vx = new Float32Array(0);
  private vy = new Float32Array(0);
  private pointer = { x: -9999, y: -9999 };
  private ripples: Ripple[] = [];
  private visible = true;
  private raf = 0;
  private busyUntil = 0;
  private last = 0;
  private base: string;
  private hot: string;
  private gap: number;
  private size: number;
  private electrons: number;
  private electronX: number;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
    const d = canvas.dataset;
    this.base = d.base ?? '#c9d5f7';
    this.hot = d.hot ?? '#0e43ca';
    this.gap = Number(d.gap ?? 28);
    this.size = Number(d.size ?? 1.5);
    this.electrons = Number(d.electrons ?? 0);
    this.electronX = Number(d.electronX ?? 0.5);

    new ResizeObserver(() => this.resize()).observe(canvas);
    new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      this.wake();
    }).observe(canvas);
    addEventListener('pointermove', (e) => this.move(e), { passive: true });
    addEventListener('pointerdown', (e) => this.tap(e), { passive: true });
    document.documentElement.addEventListener('pointerleave', () => {
      this.pointer.x = this.pointer.y = -9999;
      this.busy();
    });
    document.addEventListener('visibilitychange', () => this.wake());
    still.addEventListener('change', () => this.wake());
    this.resize();
  }

  private local(e: PointerEvent) {
    const r = this.canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  private busy() {
    this.busyUntil = performance.now() + 1500;
  }
  private move(e: PointerEvent) {
    if (e.pointerType === 'touch') return;
    this.pointer = this.local(e);
    this.busy();
  }
  private tap(e: PointerEvent) {
    if (still.matches) return;
    this.ripples.push({ ...this.local(e), t: performance.now() });
    if (this.ripples.length > 4) this.ripples.shift();
    this.busy();
  }

  private resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h || (w === this.w && h === this.h)) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    this.w = w;
    this.h = h;
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.cols = Math.ceil(w / this.gap) + 1;
    const rows = Math.ceil(h / this.gap) + 1;
    this.count = this.cols * rows;
    this.hx = new Float32Array(this.count);
    this.hy = new Float32Array(this.count);
    this.ox = new Float32Array(this.count);
    this.oy = new Float32Array(this.count);
    this.vx = new Float32Array(this.count);
    this.vy = new Float32Array(this.count);
    for (let i = 0; i < this.count; i++) {
      this.hx[i] = (i % this.cols) * this.gap;
      this.hy[i] = Math.floor(i / this.cols) * this.gap;
    }
    this.draw(0);
    this.wake();
  }

  private wake() {
    cancelAnimationFrame(this.raf);
    if (still.matches) {
      this.ox.fill(0);
      this.oy.fill(0);
      this.draw(0);
      return;
    }
    if (this.visible && !document.hidden) this.raf = requestAnimationFrame((t) => this.frame(t));
  }

  private frame(t: number) {
    this.raf = requestAnimationFrame((n) => this.frame(n));
    // Không có tương tác thì chỉ vẽ khoảng 30 khung hình/giây.
    if (t > this.busyUntil && t - this.last < 30) return;
    this.last = t;
    this.draw(t);
  }

  private draw(t: number) {
    const { ctx, hx, hy, ox, oy, vx, vy, pointer } = this;
    const s = t / 1000;
    ctx.clearRect(0, 0, this.w, this.h);
    this.ripples = this.ripples.filter((r) => t - r.t < 1400);

    // Màn hình hẹp: nhân vật nằm dưới phần chữ, nên quỹ đạo cũng chuyển xuống dưới.
    const narrow = this.w < 800;
    const cx = this.w * (narrow ? 0.5 : this.electronX);
    const cy = this.h * (narrow ? 0.76 : 0.5);
    const el: { x: number; y: number }[] = [];
    for (let k = 0; k < this.electrons; k++) {
      const a = s * (0.42 + k * 0.13) + k * 2.4;
      const u = Math.cos(a) * this.w * (narrow ? 0.45 : 0.25);
      const v = Math.sin(a) * this.h * (narrow ? 0.14 : 0.34);
      const tilt = k % 2 ? 0.35 : -0.3;
      el.push({
        x: cx + u * Math.cos(tilt) - v * Math.sin(tilt),
        y: cy + u * Math.sin(tilt) + v * Math.cos(tilt),
      });
    }

    const cold = new Path2D();
    const warm = new Path2D();
    for (let i = 0; i < this.count; i++) {
      let heat = 0;
      let dx = hx[i] - pointer.x;
      let dy = hy[i] - pointer.y;
      let d2 = dx * dx + dy * dy;
      if (d2 < 19600) {
        const d = Math.sqrt(d2) || 1;
        const f = 1 - d / 140;
        vx[i] += (dx / d) * f * 2.1;
        vy[i] += (dy / d) * f * 2.1;
        heat = f;
      }
      for (const r of this.ripples) {
        dx = hx[i] - r.x;
        dy = hy[i] - r.y;
        const d = Math.hypot(dx, dy) || 1;
        const age = (t - r.t) / 1400;
        const near = Math.max(0, 1 - Math.abs(d - age * 520) / 60) * (1 - age);
        if (near > 0) {
          vx[i] += (dx / d) * near * 1.8;
          vy[i] += (dy / d) * near * 1.8;
          heat = Math.max(heat, near);
        }
      }
      for (const e of el) {
        dx = hx[i] - e.x;
        dy = hy[i] - e.y;
        d2 = dx * dx + dy * dy;
        if (d2 < 12100) heat = Math.max(heat, 1 - Math.sqrt(d2) / 110);
      }
      vx[i] = (vx[i] - ox[i] * 0.09) * 0.82;
      vy[i] = (vy[i] - oy[i] * 0.09) * 0.82;
      ox[i] += vx[i];
      oy[i] += vy[i];

      const wave = Math.sin(hx[i] * 0.011 + s * 0.9) * Math.cos(hy[i] * 0.013 - s * 0.6);
      const radius = this.size * (1 + wave * 0.35) + heat * this.size * 1.9;
      const x = hx[i] + ox[i];
      const y = hy[i] + oy[i];
      const path = heat > 0.18 ? warm : cold;
      path.moveTo(x + radius, y);
      path.arc(x, y, radius, 0, Math.PI * 2);
    }
    ctx.fillStyle = this.base;
    ctx.fill(cold);
    ctx.fillStyle = this.hot;
    ctx.fill(warm);
  }
}

document.querySelectorAll<HTMLCanvasElement>('canvas[data-dots]').forEach((c) => new DotField(c));

export {};
