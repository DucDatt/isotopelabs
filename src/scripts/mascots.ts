/** Mắt của các bạn đồng vị nhìn theo con trỏ; dừng quỹ đạo khi người xem muốn giảm chuyển động. */
const still = matchMedia('(prefers-reduced-motion: reduce)');
const all = [...document.querySelectorAll<SVGSVGElement>('svg[data-isotope]')];
const onScreen = new Set<SVGSVGElement>();

const seen = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const svg = e.target as SVGSVGElement;
    if (e.isIntersecting) onScreen.add(svg);
    else onScreen.delete(svg);
    if (e.isIntersecting && !still.matches) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }
});
all.forEach((svg) => seen.observe(svg));
still.addEventListener('change', () => {
  for (const svg of onScreen) still.matches ? svg.pauseAnimations() : svg.unpauseAnimations();
});

let queued = false;
addEventListener(
  'pointermove',
  (e) => {
    if (queued || still.matches || e.pointerType === 'touch') return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      for (const svg of onScreen) {
        const r = svg.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const reach = Math.min(1, Math.hypot(dx, dy) / 160) * 4.5;
        const a = Math.atan2(dy, dx);
        svg.style.setProperty('--lx', `${Math.cos(a) * reach}px`);
        svg.style.setProperty('--ly', `${Math.sin(a) * reach}px`);
      }
    });
  },
  { passive: true },
);

export {};
