export function countUp(element: HTMLSpanElement | null) {
  if (!element || !window.IntersectionObserver) return;
  const target = Number(element.textContent);
  let frame = 0;
  let started = false;
  const finish = () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    element.textContent = String(target);
  };
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      if (started) finish();
      return;
    }
    if (started) return;
    started = true;
    const start = performance.now();
    function tick(now: number) {
      if (!element || now >= start + 900) return finish();
      const progress = Math.max(0, (now - start) / 900);
      element.textContent = String(Math.floor(target * (1 - (1 - progress) ** 3)));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  });
  observer.observe(element);
  return finish;
}
