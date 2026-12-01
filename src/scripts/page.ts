// Page behaviour (progressive enhancement; everything works and is visible without it):
// header hairline on scroll, phone menu closing, course accordions on phones, bottom call bar.
const desktop = window.matchMedia("(min-width: 1024px)");

// 1. Header: 1px line once the page is scrolled.
const header = document.querySelector<HTMLElement>("[data-header]");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// 2. Phone menu (<details>): close on anchor, Esc and outside click.
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  const close = (focus = false) => {
    if (!menu.open) return;
    menu.open = false;
    if (focus) menu.querySelector("summary")?.focus();
  };
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close(true);
  });
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target as Node)) close();
  });
  desktop.addEventListener("change", () => close());
}

// 3. Course accordions: only on phones; on desktop everything is open (CSS).
document.querySelectorAll<HTMLElement>("[data-acc]").forEach((acc) => {
  const btn = acc.querySelector<HTMLButtonElement>(".acc__toggle");
  if (!btn) return;
  btn.hidden = false;
  btn.addEventListener("click", () => {
    btn.setAttribute("aria-expanded", String(btn.getAttribute("aria-expanded") !== "true"));
  });
});

// A hash link to a course row on a phone opens its accordion («Вже маєте права? Разові уроки»).
const openRow = (hash: string) => {
  if (!hash || hash.length < 2) return;
  const row = document.getElementById(decodeURIComponent(hash.slice(1)));
  row?.querySelector<HTMLButtonElement>(".acc__toggle")?.setAttribute("aria-expanded", "true");
};
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
  a.addEventListener("click", () => openRow(a.getAttribute("href") || "")),
);
openRow(location.hash);

// 4. Bottom call bar on phones: after the hero has left the screen, hidden while #contacts is visible.
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("contacts");
if (bar && hero && contacts && "IntersectionObserver" in window) {
  let heroVisible = true;
  let contactsVisible = false;
  const update = () => { bar.inert = heroVisible || contactsVisible; };
  // Park the bar without a slide on first paint, then let later changes animate.
  bar.style.transition = "none";
  update();
  requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = ""; }));
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }, { rootMargin: "-40% 0px 0px 0px" }).observe(hero);
  new IntersectionObserver(([e]) => { contactsVisible = e.isIntersecting; update(); }).observe(contacts);
}
