// Fill these in. Leave a value empty until you have it.
const CONFIG = {
  cv: "cv.pdf",
  email: "contact.kareem.safwat@gmail.com",
  formspree: "mjkwlqyl", // the form ID from formspree.io
  instagram: "https://www.instagram.com/kareem._safwat/",
  tryhackme: "https://tryhackme.com/p/Kareem.Safwat",
};
const $ = (s) => document.querySelector(s);

for (const [key, [label, icon]] of Object.entries({
  instagram: ["Instagram", '<i class="fa-brands fa-instagram ic"></i>'],
  tryhackme: ["TryHackMe", '<i class="fa-regular fa-flag ic"></i>'],
  hackthebox: ["Hack The Box", '<i class="fa-solid fa-cube ic"></i>'],
})) {
  if (!CONFIG[key]) continue;
  const a = document.createElement("a");
  a.className = "btn";
  a.href = CONFIG[key];
  a.target = "_blank";
  a.rel = "noopener";
  a.innerHTML = icon + " " + label;
  $("#socials").append(a);
  if (key === "hackthebox") $("#htb").remove();
}

if (CONFIG.cv) {
  const a = document.createElement("a");
  a.className = "btn";
  a.href = CONFIG.cv;
  a.download = "";
  a.textContent = "Download CV";
  $("#cv").replaceWith(a);
}
if (CONFIG.email) {
  $("#email").href = "mailto:" + CONFIG.email;
  $("#email").hidden = false;
}

$("#form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target,
    status = $("#status"),
    button = form.querySelector("button");
  if (!CONFIG.formspree) {
    status.textContent =
      "This form is not connected yet. Please reach me on LinkedIn.";
    return;
  }
  button.disabled = true;
  status.textContent = "Sending…";
  try {
    const res = await fetch(
      "https://formspree.io/f/" + CONFIG.formspree,
      {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      },
    );
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = "Message sent. Thank you.";
  } catch {
    status.textContent =
      "The message was not sent. Please try again or use LinkedIn.";
  }
  button.disabled = false;
});

// Pixel buddy
const map = [
  "...hhhhhh...",
  "..hhhhhhhh..",
  "..hhhhhhsh..",
  "..hssssssh..",
  "..ssessess..",
  "..ssssssss..",
  "...ssllss...",
  "..jjdssdjj..",
  ".jgjjddjjgj.",
  ".jjgjddjgjj.",
  ".s.jgddgj.s.",
  "...jjjjjj...",
  "...pppppp...",
  "...pp..pp...",
  "..kkk..kkk..",
];
const col = {
  h: "#241a16",
  s: "#d9a279",
  e: "#17181B",
  l: "#b5705c",
  j: "#6f7f93",
  g: "#c4cdd8",
  d: "#2b2f39",
  p: "#4a4f60",
  k: "#ECEDEF",
};
$("#px").innerHTML = map
  .map((r, y) =>
    [...r]
      .map((c, x) =>
        col[c]
          ? `<rect x="${x}" y="${y + 1}" width="1" height="1" fill="${col[c]}"/>`
          : "",
      )
      .join(""),
  )
  .join("");
const lines = [
  "scroll down",
  "I’m learning pentesting",
  "nice to meet you",
  "hi, I’m Kareem",
];
let n = 0;
$("#buddy").onclick = () => ($("#say").textContent = lines[n++ % lines.length]);

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm) {
  // Scroll reveals
  const rv = new IntersectionObserver(
    (es) =>
      es.forEach((x) => {
        if (!x.isIntersecting) return;
        const el = x.target;
        rv.unobserve(el);
        el.classList.add("in");
        setTimeout(() => {
          el.classList.remove("rv", "in", "left", "right");
          el.style.transitionDelay = "";
        }, 1600);
      }),
    { threshold: 0.15 },
  );
  document
    .querySelectorAll("section h2,section .card,section li")
    .forEach((el) => {
      const i = [...el.parentElement.children].indexOf(el);
      el.classList.add("rv");
      if (el.parentElement.classList.contains("two"))
        el.classList.add(i ? "right" : "left");
      el.style.transitionDelay = i * 120 + "ms";
      rv.observe(el);
    });
  intro();
}
// Particle name intro: move to disturb it, click or press a key to enter
async function intro() {
  const c = document.createElement("canvas");
  c.id = "intro";
  c.setAttribute("aria-hidden", "true");
  document.body.append(c);
  await Promise.race([
    document.fonts.load("600 80px Sora"),
    new Promise((r) => setTimeout(r, 800)),
  ]).catch(() => {});
  const W = innerWidth,
    H = innerHeight,
    D = Math.min(2, devicePixelRatio || 1),
    g = c.getContext("2d"),
    R = Math.random;
  c.width = W * D;
  c.height = H * D;
  g.scale(D, D);
  const o = document.createElement("canvas");
  o.width = W;
  o.height = H;
  const q = o.getContext("2d", { willReadFrequently: true }),
    size = Math.min(128, W / 9);
  q.font = `600 ${size}px Sora, sans-serif`;
  q.textAlign = "center";
  q.textBaseline = "middle";
  q.fillText("Kareem Safwat", W / 2, H / 2);
  const a = q.getImageData(0, 0, W, H).data,
    pts = [];
  for (let y = 0; y < o.height; y += 3)
    for (let x = 0; x < o.width; x += 3)
      if (a[(y * o.width + x) * 4 + 3] > 128) {
        const r = Math.sqrt(-2 * Math.log(R() || 1e-6)),
          th = R() * 6.28;
        pts.push({
          tx: x + R() * 3 - 1.5,
          ty: y + R() * 3 - 1.5,
          x: W / 2 + r * Math.cos(th) * W * 0.18,
          y: H / 2 + r * Math.sin(th) * H * 0.14,
          vx: 0,
          vy: 0,
          z: R() * 2 - 1,
          s: R() * 1.6 + 0.6,
          p: R() * 6.28,
          c: R() < 0.25 ? "#7EF0B8" : R() < 0.5 ? "#ffffff" : "#b9c4d6",
        });
      }
  const dust = Array.from({ length: 160 }, () => ({
    x: R() * W,
    y: R() * H,
    s: R() * 1.4,
    v: R() * 0.2 + 0.04,
  }));
  const glow = document.createElement("canvas");
  glow.width = glow.height = 32;
  const gg = glow.getContext("2d"),
    gr = gg.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, "rgba(126,240,184,.2)");
  gr.addColorStop(1, "rgba(126,240,184,0)");
  gg.fillStyle = gr;
  gg.fillRect(0, 0, 32, 32);
  let mx = -999,
    my = -999,
    out = false,
    comet = null;
  const t0 = performance.now();
  const move = (e) => {
    mx = e.clientX;
    my = e.clientY;
  };
  const end = () => {
    if (out) return;
    out = true;
    c.style.opacity = 0;
    c.style.pointerEvents = "none";
    document.body.classList.add("go");
    for (const p of pts) {
      const dx = p.x - W / 2,
        dy = p.y - H / 2,
        d = Math.hypot(dx, dy) || 1,
        f = R() * 14 + 2;
      p.vx += (dx / d) * f;
      p.vy += (dy / d) * f;
    }
    setTimeout(() => {
      c.remove();
      removeEventListener("pointermove", move);
    }, 950);
  };
  addEventListener("pointermove", move);
  c.onclick = end;
  addEventListener("keydown", end, { once: true });
  setTimeout(end, 7000);
  function draw(now) {
    const t = now - t0,
      pull = out ? 0 : Math.min(0.035, Math.max(0, t - 300) * 0.000018),
      px = mx < 0 ? 0 : (mx - W / 2) * 0.025,
      py = my < 0 ? 0 : (my - H / 2) * 0.025;
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1;
    g.fillStyle = "rgba(11,12,14,.32)";
    g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "lighter";
    g.globalAlpha = 0.3;
    g.fillStyle = "#8b93a7";
    for (const d of dust) {
      d.y = (d.y - d.v + H) % H;
      g.fillRect(d.x, d.y, d.s, d.s);
    }
    pts.forEach((p, i) => {
      p.vx += (p.tx - p.x) * pull + (R() - 0.5) * 0.25;
      p.vy += (p.ty - p.y) * pull + (R() - 0.5) * 0.25;
      const dx = p.x - mx,
        dy = p.y - my,
        d = Math.hypot(dx, dy);
      if (d < 90 && d > 0) {
        const f = (90 - d) / 30;
        p.vx += (dx / d) * f;
        p.vy += (dy / d) * f;
      }
      const k = out ? 0.96 : 0.86;
      p.vx *= k;
      p.vy *= k;
      p.x += p.vx;
      p.y += p.vy;
      const X = p.x + px * p.z,
        Y = p.y + py * p.z,
        s = p.s * (1 + p.z * 0.3);
      g.globalAlpha = Math.max(
        0.08,
        0.25 + 0.15 * Math.sin(t * 0.003 + p.p) + p.z * 0.08,
      );
      g.fillStyle = p.c;
      g.fillRect(X, Y, s, s);
      if (i % 14 === 0) {
        g.globalAlpha = 0.35;
        g.drawImage(glow, X - 16, Y - 16);
      }
    });
    if (!comet && R() < 0.012)
      comet = { x: -60, y: R() * H * 0.7, vx: 12 + R() * 8, vy: 2 + R() * 3 };
    if (comet) {
      comet.x += comet.vx;
      comet.y += comet.vy;
      g.globalAlpha = 0.5;
      g.strokeStyle = "#dff";
      g.beginPath();
      g.moveTo(comet.x, comet.y);
      g.lineTo(comet.x - comet.vx * 5, comet.y - comet.vy * 5);
      g.stroke();
      if (comet.x > W + 80) comet = null;
    }
    if (t > 1800) {
      g.globalCompositeOperation = "source-over";
      g.globalAlpha = Math.min(1, (t - 1800) / 900);
      g.fillStyle = "#9C9FA6";
      g.textAlign = "center";
      g.font = "14px Sora, sans-serif";
      g.fillText("Cyber security student", W / 2, H / 2 + size * 0.85);
      g.fillText("Click or tap to enter", W / 2, H - 48);
    }
    if (c.isConnected) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
// Custom cursor, mouse only
if (matchMedia("(pointer: fine)").matches && !calm) {
  const dot = document.createElement("div"),
    ring = document.createElement("div");
  dot.id = "dot";
  ring.id = "ring";
  document.body.append(dot, ring);
  document.documentElement.classList.add("cur");
  let x = -99,
    y = -99,
    rx = -99,
    ry = -99;
  addEventListener("pointermove", (e) => {
    x = e.clientX;
    y = e.clientY;
    ring.classList.toggle("big", !!e.target.closest("a,button"));
  });
  (function follow() {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    dot.style.transform = `translate(${x}px,${y}px)`;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(follow);
  })();
}

// Menu highlight, progress bar and scroll-linked animation
const links = [...document.querySelectorAll("nav a")],
  pill = $("#pill"),
  bar = $("#bar"),
  tag = $(".tag"),
  words = [...tag.querySelectorAll("span")],
  hero = $(".hero");
let queued = false;
function onScroll() {
  queued = false;
  const vh = innerHeight,
    max = document.documentElement.scrollHeight - vh;
  let id = "top";
  document.querySelectorAll("section[id]").forEach((s) => {
    if (s.getBoundingClientRect().top <= vh * 0.4) id = s.id;
  });
  if (max > 0 && scrollY >= max - 4) id = "contact";
  links.forEach((a) => {
    if (a.hash !== "#" + id) return a.removeAttribute("aria-current");
    a.setAttribute("aria-current", "true");
    pill.style.width = a.offsetWidth + "px";
    pill.style.translate = a.offsetLeft + "px";
  });
  bar.style.scale = (max > 0 ? scrollY / max : 0) + " 1";
  if (calm) return;
  const lit =
    Math.min(
      1,
      Math.max(0, (vh * 0.9 - tag.getBoundingClientRect().top) / (vh * 0.5)),
    ) * words.length;
  words.forEach((w, i) => {
    w.style.opacity = i < lit ? 1 : 0.2;
    w.style.translate = i < lit ? "none" : "0 8px";
  });
  const left = Math.min(
    1,
    Math.max(0, hero.getBoundingClientRect().bottom / (vh * 0.6)),
  );
  hero.style.opacity = 0.2 + 0.8 * left;
  hero.style.scale = 0.94 + 0.06 * left;
}
const queue = () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(onScroll);
  }
};
addEventListener("scroll", queue, { passive: true });
addEventListener("resize", queue);
document.fonts.ready.then(queue);
onScroll();
