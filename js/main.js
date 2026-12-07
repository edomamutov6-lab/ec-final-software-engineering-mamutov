document.documentElement.classList.remove("no-js");

// Контакты для отправки заявки — см. docs/SRS.md
const WHATSAPP = "996755990550";
const EMAIL = "lightacademy.college@gmail.com";

/* ===== Шапка: тень при прокрутке ===== */
const header = document.querySelector(".header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ===== Бургер-меню ===== */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
}
burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

/* ===== Заставка первого экрана ===== */
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const loader = document.querySelector(".intro-loader");
const introEnabled = document.documentElement.classList.contains("intro-pending");
const heroLayers = Array.from(document.querySelectorAll(
  ".intro-loader__seal img, .hero__art, .hero__student-body, .hero__cloud--near, .hero__aircraft"
));

if (introEnabled && !reducedMotion.matches && !location.hash && window.scrollY === 0) {
  loader.hidden = false;
  const started = performance.now();
  const limit = window.setTimeout(finishIntro, 5600);
  let ready = false;
  let startTransition;

  function finishIntro() {
    if (loader.classList.contains("is-leaving")) return;
    window.clearTimeout(limit);
    window.clearTimeout(startTransition);
    document.removeEventListener("pointerdown", skipHold);
    document.removeEventListener("keydown", skipHold);
    if (ready && !location.hash && window.scrollY < 8 && !reducedMotion.matches) {
      flyLogoIntoHeader();
      document.documentElement.classList.add("hero-entered");
      animateStudentWalk();
    }
    loader.classList.add("is-leaving");

    function hide() {
      loader.hidden = true;
      document.documentElement.classList.remove("intro-pending");
    }
    const fallback = window.setTimeout(hide, 2400);
    loader.addEventListener("animationend", (event) => {
      if (event.target !== loader) return;
      window.clearTimeout(fallback);
      hide();
    });
  }

  function skipHold() {
    if (ready) finishIntro();
  }

  document.addEventListener("pointerdown", skipHold, { passive: true });
  document.addEventListener("keydown", skipHold);
  Promise.allSettled(heroLayers.map((layer) => layer.decode())).then(() => {
    ready = true;
    if (!loader.classList.contains("is-leaving")) {
      startTransition = window.setTimeout(finishIntro, Math.max(0, 1950 - (performance.now() - started)));
    }
  });
} else {
  document.documentElement.classList.remove("intro-pending");
}

function flyLogoIntoHeader() {
  const source = loader.querySelector(".intro-loader__seal img");
  const target = document.querySelector(".header--hero .brand__logo");
  const showHeader = () => document.documentElement.classList.add("hero-logo-landed");
  if (reducedMotion.matches || typeof source.animate !== "function") {
    showHeader();
    return;
  }

  const origin = source.getBoundingClientRect();
  const destination = target.getBoundingClientRect();
  if (!origin.width || !destination.width) {
    showHeader();
    return;
  }

  const logo = source.cloneNode();
  logo.className = "intro-logo-flight";
  logo.setAttribute("aria-hidden", "true");
  Object.assign(logo.style, {
    left: `${origin.left}px`,
    top: `${origin.top}px`,
    width: `${origin.width}px`,
    height: `${origin.height}px`,
  });
  document.body.append(logo);
  const initialOpacity = getComputedStyle(loader.querySelector(".intro-loader__brand")).opacity;
  source.classList.add("is-in-flight");
  target.classList.add("is-in-flight");

  const x = destination.left - origin.left;
  const y = destination.top - origin.top;
  const scale = destination.width / origin.width;
  const path = Array.from({ length: 25 }, (_, index) => {
    const t = index / 24;
    const progress = t * t * (3 - 2 * t);
    const arc = Math.sin(Math.PI * progress);
    const shrink = 1 + (scale - 1) * progress;
    return {
      transform: `translate(${x * progress}px, ${y * progress - 24 * arc}px) scale(${shrink})`,
      opacity: Math.min(1, Number(initialOpacity) + progress * 4),
    };
  });
  const flight = logo.animate(path, { duration: 1730, fill: "both" });

  function land() {
    if (!logo.isConnected) return;
    window.removeEventListener("resize", land);
    reducedMotion.removeEventListener("change", land);
    source.classList.remove("is-in-flight");
    target.classList.remove("is-in-flight");
    showHeader();
    logo.remove();
    flight.cancel();
  }

  window.addEventListener("resize", land);
  reducedMotion.addEventListener("change", land);
  flight.finished.then(land, land);
}

/* Координаты шага заданы в системе исходного портрета 661 × 1120. */
function animateStudentWalk() {
  const scene = document.querySelector(".hero__scene");
  const student = scene.querySelector(".hero__student");
  const arm = student.querySelector(".hero__student-arm");
  const backLeg = student.querySelector(".hero__student-leg--back");
  const frontLeg = student.querySelector(".hero__student-leg--front");
  const hip = { x: 291, y: 661 };
  const backFoot = { x: 103, y: 1110 };
  const frontFoot = { x: 547, y: 1101 };
  const distance = 350;
  const timing = { duration: 3900, delay: 820, fill: "both" };
  const strides = [
    { start: .02, end: .33, foot: backFoot, from: backFoot.x - distance, to: 26, lift: 25 },
    { start: .33, end: .70, foot: frontFoot, from: frontFoot.x - distance, to: frontFoot.x, lift: 32 },
    { start: .70, end: .95, foot: backFoot, from: 26, to: backFoot.x, lift: 12 },
  ];
  if (reducedMotion.matches || typeof student.animate !== "function") {
    document.documentElement.classList.add("hero-settled");
    return;
  }

  const tracks = { student: [], arm: [], backLeg: [], frontLeg: [] };

  function legTransform(foot, targetX, lift, bodyX, bodyY) {
    const baseX = foot.x - hip.x;
    const baseY = foot.y - hip.y;
    const plantedX = targetX - hip.x - bodyX;
    const plantedY = foot.y - hip.y - bodyY - lift;
    const angle = Math.atan2(plantedY, plantedX) - Math.atan2(baseY, baseX);
    const scale = Math.hypot(plantedX, plantedY) / Math.hypot(baseX, baseY);
    return `rotate(${angle}rad) scale(${scale})`;
  }

  // Заранее рассчитываем позы, чтобы браузер воспроизводил их без JS на каждом кадре.
  const frameCount = 120;
  for (let frame = 0; frame <= frameCount; frame += 1) {
    const progress = frame / frameCount;
    let backX = backFoot.x - distance;
    let frontX = frontFoot.x - distance;
    let backLift = 0;
    let frontLift = 0;
    let armSwing = 0;
    let bodyY = 0;

    strides.forEach((stride, index) => {
      const phase = Math.min(1, Math.max(0, (progress - stride.start) / (stride.end - stride.start)));
      const blend = phase ** 3 * (10 + phase * (-15 + 6 * phase));
      const x = stride.from + (stride.to - stride.from) * blend;
      const arc = Math.sin(Math.PI * phase) ** 2;
      const lift = stride.lift * arc;

      if (stride.foot === backFoot) {
        if (progress >= stride.start || index === 0) {
          backX = x;
          backLift = lift;
        }
      } else {
        frontX = x;
        frontLift = lift;
      }
      armSwing += arc * (index === 1 ? 8 : -6) * (1 - .65 * progress);
      bodyY -= arc * (6 - index * 2);
    });

    // Плавный старт и остановка с нулевой горизонтальной скоростью.
    const bodyX = -distance * (1 - progress ** 1.2) ** 1.65;
    tracks.student.push({
      transform: `translate(${bodyX / 661 * 100 - 50}%, ${bodyY / 1120 * 100}%)`,
    });
    tracks.arm.push({ transform: `rotate(${armSwing}deg)` });
    tracks.backLeg.push({ transform: legTransform(backFoot, backX, backLift, bodyX, bodyY) });
    tracks.frontLeg.push({ transform: legTransform(frontFoot, frontX, frontLift, bodyX, bodyY) });
  }

  const animations = [
    student.animate(tracks.student, timing),
    arm.animate(tracks.arm, timing),
    backLeg.animate(tracks.backLeg, timing),
    frontLeg.animate(tracks.frontLeg, timing),
  ];

  function settle() {
    reducedMotion.removeEventListener("change", settle);
    document.documentElement.classList.add("hero-settled");
    animations.forEach((animation) => animation.cancel());
  }

  reducedMotion.addEventListener("change", settle);
  Promise.all(animations.map((animation) => animation.finished)).then(settle, settle);
}

/* ===== Появление блоков ===== */
if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    const delays = new Map();
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      const element = entry.target;
      const group = element.parentElement;
      const delay = delays.get(group) ?? 0;
      element.style.setProperty("--reveal-delay", `${delay}ms`);
      element.classList.add("is-visible");
      delays.set(group, Math.min(delay + 80, 240));
      observer.unobserve(element);
    }
  }, { threshold: 0, rootMargin: "0px 0px -12px 0px" });

  for (const element of reveals) {
    element.classList.add("reveal-pending");
    observer.observe(element);
  }
}

/* ===== Программа: ноутбук студента ===== */
const lab = document.querySelector("[data-lab]");
if (lab && !reducedMotion.matches) initLab(lab);

function initLab(root) {
  const sticky = root.querySelector(".lab__sticky");
  const stage = root.querySelector(".lab__stage");
  const body = root.querySelector(".laptop__body");
  const lid = root.querySelector(".laptop__lid");
  const cmd = root.querySelector("[data-lab-cmd]");
  const wins = Array.from(root.querySelectorAll(".subj"));
  const wide = window.matchMedia("(min-width: 1024px) and (min-height: 640px)");

  // Финальные места окон вокруг ноутбука (от центра сцены 1200×760)
  const slots = [
    { x: -415, y: -250, ry: 16 },
    { x: 415, y: -250, ry: -16 },
    { x: -455, y: 12, ry: 22 },
    { x: 455, y: 12, ry: -22 },
    { x: -430, y: 250, ry: 16 },
    { x: 430, y: 250, ry: -16 },
  ];
  const origin = { x: 0, y: -110 }; // центр экрана ноутбука

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let pinned = false;
  let mouse = { x: 0, y: 0 };
  let smooth = { x: 0, y: 0 };
  let frame = 0;
  let visible = false;
  let lastCmd = "";

  root.classList.add("lab--js");

  // --- Обычный режим: открыть крышку и перевернуть окна при появлении ---
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (entry.target.classList.contains("laptop")) root.classList.add("is-open");
      else entry.target.classList.add("is-in");
      io.unobserve(entry.target);
    }
  }, { threshold: .35 });
  io.observe(root.querySelector(".laptop"));
  wins.forEach((win) => io.observe(win));

  function layout() {
    pinned = wide.matches;
    root.classList.toggle("lab--pinned", pinned);
    if (!pinned) {
      for (const el of [body, lid, ...wins]) el.removeAttribute("style");
      wins.forEach((win) => win.classList.remove("is-current"));
      return;
    }
    const scale = Math.min(1, sticky.clientWidth / 1220, sticky.clientHeight / 780);
    stage.style.setProperty("--lab-scale", scale.toFixed(3));
    render();
  }

  function render() {
    if (!pinned) return;
    const rect = root.getBoundingClientRect();
    const total = root.offsetHeight - sticky.offsetHeight;
    const top = parseFloat(getComputedStyle(sticky).top) || 0;
    const p = clamp((top - rect.top) / total);

    smooth.x += (mouse.x - smooth.x) * .08;
    smooth.y += (mouse.y - smooth.y) * .08;

    // Крышка и камера
    const open = easeInOut(clamp(p / .17));
    lid.style.setProperty("--lid", `${-88 + 98 * open}deg`);
    body.style.setProperty("--cam", `${-34 + 12 * open + smooth.y * 4}deg`);
    body.style.setProperty("--tilt", `${smooth.x * 9}deg`);
    body.style.setProperty("--zoom", (.88 + .12 * open).toFixed(3));
    lid.style.setProperty("--screen-on", clamp((open - .6) / .4).toFixed(2));
    stage.style.setProperty("--hint", clamp(1 - p * 10).toFixed(2));

    // Окна
    let current = -1;
    wins.forEach((win, i) => {
      const start = .2 + i * .11;
      const k = clamp((p - start) / .16);
      const e = easeOut(k);
      const s = slots[i];
      const arc = Math.sin(Math.PI * e) * -70;
      const x = origin.x + (s.x - origin.x) * e + smooth.x * 14 * e;
      const y = origin.y + (s.y - origin.y) * e + arc + smooth.y * 10 * e;
      const z = 40 - 40 * e;
      const ry = s.ry * e + smooth.x * 6;
      const rx = (1 - e) * 25 - smooth.y * 4;
      const sc = .16 + .84 * e;
      win.style.opacity = clamp(k * 5).toFixed(2);
      win.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      win.style.visibility = k > 0 ? "visible" : "hidden";
      if (k > .05) current = i;
    });
    wins.forEach((win, i) => win.classList.toggle("is-current", i === current && p < .97));

    const name = current < 0 ? "course-1" : wins[current].dataset.cmd;
    if (name !== lastCmd) { cmd.textContent = name; lastCmd = name; }
  }

  function loop() {
    render();
    frame = visible && pinned ? requestAnimationFrame(loop) : 0;
  }
  function start() { if (!frame && visible && pinned) frame = requestAnimationFrame(loop); }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    start();
  }).observe(root);

  sticky.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const r = sticky.getBoundingClientRect();
    mouse.x = ((event.clientX - r.left) / r.width) * 2 - 1;
    mouse.y = ((event.clientY - r.top) / r.height) * 2 - 1;
  });
  sticky.addEventListener("pointerleave", () => { mouse = { x: 0, y: 0 }; });

  wide.addEventListener("change", () => { layout(); start(); });
  window.addEventListener("resize", layout);
  layout();
}

/* ===== Форма заявки ===== */
const form = document.getElementById("form");
const success = document.getElementById("success");

// Маска телефона: +996 XXX XXX XXX
const phone = form.phone;
phone.addEventListener("focus", () => { if (!phone.value) phone.value = "+996 "; });
phone.addEventListener("input", () => {
  let d = phone.value.replace(/\D/g, "");
  if (d.startsWith("0")) d = "996" + d.slice(1);
  if (!d.startsWith("996")) d = "996" + d;
  d = d.slice(0, 12);
  const p = d.slice(3);
  phone.value = "+996" + (p ? " " + [p.slice(0, 3), p.slice(3, 6), p.slice(6, 9)].filter(Boolean).join(" ") : " ");
});
phone.addEventListener("blur", () => { if (phone.value.trim() === "+996") phone.value = ""; });

function setError(name, msg) {
  const field = form[name].closest(".field");
  field.classList.toggle("is-invalid", Boolean(msg));
  form[name].setAttribute("aria-invalid", msg ? "true" : "false");
  document.getElementById("e-" + name).textContent = msg || "";
}

function validate() {
  const errors = {};
  if (form.name.value.trim().length < 2) errors.name = "Напиши имя — минимум 2 буквы.";
  if (phone.value.replace(/\D/g, "").length !== 12) errors.phone = "Введи номер полностью: +996 и 9 цифр.";
  if (!form.agree.checked) errors.agree = "Нужно согласие на обработку данных.";
  ["name", "phone", "agree"].forEach((n) => setError(n, errors[n]));
  return errors;
}

["name", "phone"].forEach((n) => form[n].addEventListener("input", () => {
  if (form[n].closest(".field").classList.contains("is-invalid")) validate();
}));
form.agree.addEventListener("change", () => { if (form.agree.checked) setError("agree", ""); });

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const errors = validate();
  const first = Object.keys(errors)[0];
  if (first) { form[first].focus(); return; }

  const text = [
    "Заявка с сайта Software Engineering",
    `Имя: ${form.name.value.trim()}`,
    `Телефон: ${phone.value.trim()}`,
    `Класс: ${form.grade.value}`,
    `Направление: ${form.major.value}`,
    form.message.value.trim() ? `Вопрос: ${form.message.value.trim()}` : "",
  ].filter(Boolean).join("\n");

  document.getElementById("send-wa").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  document.getElementById("send-mail").href =
    `mailto:${EMAIL}?subject=${encodeURIComponent("Заявка: " + form.major.value)}&body=${encodeURIComponent(text)}`;

  form.hidden = true;
  success.hidden = false;
  success.focus();
});

document.getElementById("again").addEventListener("click", () => {
  form.reset();
  ["name", "phone", "agree"].forEach((n) => setError(n, ""));
  success.hidden = true;
  form.hidden = false;
  form.name.focus();
});

/* ===== Год в подвале ===== */
document.getElementById("year").textContent = new Date().getFullYear();
