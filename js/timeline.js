// Our Story milestones: the gold line draws down the timeline as you scroll,
// each year lights up as the line reaches it, and the photo beside it swaps
// to match the latest year reached. Scrolling back up runs it in reverse.
(() => {
  const sec = document.querySelector(".milestones");
  if (!sec) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const list = sec.querySelector(".ms-list");
  const items = Array.from(list.children);
  const frame = sec.querySelector(".ms-frame");
  const yearTag = sec.querySelector(".ms-year");
  let reach = [], raf = 0, on = false, current = -1;
  const clamp = (v) => Math.max(0, Math.min(1, v));

  // One image per milestone, stacked in the frame and cross-faded
  const imgs = items.map((li, i) => {
    let img = i === items.length - 1 ? frame.querySelector(".ms-img") : null;
    if (!img) {
      img = document.createElement("img");
      img.className = "ms-img"; img.alt = ""; img.loading = "lazy";
      img.src = li.dataset.img;
      frame.insertBefore(img, yearTag);
    }
    if (li.dataset.pos) img.style.objectPosition = li.dataset.pos;
    return img;
  });

  const show = (i) => {
    if (i === current) return;
    current = i;
    imgs.forEach((img, k) => img.classList.toggle("is-shown", k === i));
    yearTag.textContent = items[i].querySelector("b").textContent;
  };

  const measure = () => {
    const len = list.offsetHeight;
    reach = items.map((li) => Math.max(0.001, (li.offsetTop + 10) / len));
  };

  const paint = () => {
    if (!on) return;
    const vh = window.innerHeight;
    const r = list.getBoundingClientRect();
    // The line's tip follows a point 60% of the way down the screen
    const p = clamp((vh * 0.6 - r.top) / r.height);
    list.style.setProperty("--ms-p", p.toFixed(4));
    let last = 0;
    items.forEach((li, i) => { const lit = p >= reach[i]; li.classList.toggle("is-on", lit); if (lit) last = i; });
    show(last);
  };

  const setup = () => {
    on = !reduce.matches;
    sec.classList.toggle("is-live", on);
    if (!on) { items.forEach((li) => li.classList.add("is-on")); show(items.length - 1); return; }
    measure();
    paint();
  };

  window.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); }, { passive: true });
  window.addEventListener("resize", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(setup); });
  reduce.addEventListener("change", setup);
  window.addEventListener("load", setup);
  setup();
})();
