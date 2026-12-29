// All the movement on the page. Everything still works with animations turned off.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pins = [...document.querySelectorAll("[data-pin]")], onPin = {};
{
  const rise = "main h2, .item, .two > *, #board li, tbody tr";
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.12 });
  const watch = () => document.querySelectorAll(rise).forEach((el) => {
    if (el.closest("[data-pin]") || (el.matches("h2") && el.closest(".two"))) return;
    el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 4);
    el.classList.add("rise"); seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  // Each [data-pin] section gets --p, from 0 to 1 as you scroll through it
  const scrolled = () => pins.forEach((el) => {
    const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    el.style.setProperty("--p", p.toFixed(4)); onPin[el.id]?.(p);
  });
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); addEventListener("load", scrolled);

  const hero = document.querySelector(".hero");
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3)); hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // Items fly to the basket
  document.addEventListener("added", ({ detail: img }) => {
    const open = document.getElementById("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
{
  const room = document.getElementById("torch"), hero = document.querySelector(".hero");
  const light = (x, y) => { room.style.setProperty("--x", x + "px"); room.style.setProperty("--y", y + "px"); };
  let used = false;
  const point = (e) => { used = true; const r = room.getBoundingClientRect(); light(e.clientX - r.left, e.clientY - r.top); };
  room.addEventListener("pointermove", point); room.addEventListener("pointerdown", point);
  if (still) room.querySelector(".black").style.background = "#0c041680";
  else {
    // Until someone takes the torch, it wanders by itself
    let vis = false;
    new IntersectionObserver(([e]) => (vis = e.isIntersecting)).observe(room);
    requestAnimationFrame(function go(t) {
      if (used) return;
      if (vis) light(room.offsetWidth * (0.5 + 0.38 * Math.sin(t / 1500)), room.offsetHeight * (0.56 + 0.24 * Math.sin(t / 950)));
      requestAnimationFrame(go);
    });
    for (let i = 0; i < 5; i++) hero.insertAdjacentHTML("beforeend", `<i class="bat" aria-hidden="true" style="--t:${18 + i * 9}%;--s:${9 + i * 2.3}s;--w:${i * 1.7}s"></i>`);
  }
}
