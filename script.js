// ===================== DATA =====================
const projects = [
  {
    title: "MindGuard — Suicidal Sentence Detection",
    desc: "NLP lab project (CSE 414): combined 20,000-row dataset with blind annotation verification (kappa 0.53), TF-IDF baselines, LSTM and fine-tuned DistilBERT reaching 96.33% accuracy and 96.65% suicide recall. IEEE-format paper included.",
    stack: "Python · DistilBERT · LSTM · TF-IDF",
    tags: ["nlp", "ml"],
    link: "https://github.com/rakinabsar252/MindGuard-Suicidal-Sentence-Detection",
    repo: "MindGuard-Suicidal-Sentence-Detection",
    image: "assets/mindguard-banner.png"
  },
  {
    title: "FoodSave — Smart Food Expiry & Inventory Management",
    desc: "Operating System Lab project (CSE 402): Linux Bash system for perishable inventory — expiry alerts, EEF scheduling, expiry-based discounts, sales and reports, with login and flat-file storage.",
    stack: "Linux · Bash · Shell Scripting",
    tags: ["os", "systems"],
    link: "https://github.com/rakinabsar252/FoodSave",
    image: "assets/foodsave-card.png", imgFit: "contain", imgPos: "center",
    repo: "FoodSave"
  },
  {
    title: "GreenWorld — Tour & Travel",
    desc: "Full travel booking web app: tour packages and hotel booking, customer accounts and dashboard, and a complete admin panel — all database-driven.",
    stack: "PHP · MySQL · HTML · CSS · JavaScript",
    tags: ["web"],
    link: "https://github.com/rakinabsar252/GreenWorld-Tour-Travel",
    repo: "GreenWorld-Tour-Travel",
    image: "https://raw.githubusercontent.com/rakinabsar252/GreenWorld-Tour-Travel/main/images/i1.jpg"
  },
  {
    title: "Amar Krishi",
    desc: "Flask-based agricultural platform with leaf-disease detection, image validation heuristics, and persistent Supabase-backed uploads.",
    stack: "Flask · Supabase · Python",
    tags: ["web", "ml"],
    link: "#"
  },
  {
    title: "Smart Crop Disease & Yield Prediction",
    desc: "ML app classifying 38 plant disease classes with CNN, XGBoost, LightGBM and Random Forest models, deployed on Streamlit Cloud.",
    stack: "CNN · XGBoost · LightGBM · Streamlit",
    tags: ["ml"],
    link: "https://github.com/rakinabsar252/Smart-Crop-Disease-Yield-Prediction",
    repo: "Smart-Crop-Disease-Yield-Prediction"
  },
  {
    title: "BikeRent",
    desc: "Bicycle rental application with a full Supabase backend — Row Level Security and Realtime subscriptions for live availability.",
    stack: "Supabase · JavaScript",
    tags: ["web"],
    link: "#"
  },
  {
    title: "Pulse Code Modulation",
    desc: "Pulse Code Modulation simulator: sampling, quantization and encoding of an analog signal into digital bits, with noise, spectrum view and WAV export.",
    stack: "HTML · CSS · JavaScript",
    tags: ["systems", "networking"],
    link: "#",
    image: "assets/pcm-banner.png", imgPos: "center top"
  },
  {
    title: "Metro Rail CEP",
    desc: "Wireless communication & safety system design for Dhaka MRT Line-6 — OFDM/DSSS/TDMA schemes and link-budget analysis.",
    stack: "OFDM · DSSS · TDMA",
    tags: ["networking"],
    link: "#"
  },
  {
    title: "Maze Solver",
    desc: "Visual maze-solving app with procedural generation and animated BFS, DFS and A* pathfinding, drawn interactively on canvas.",
    stack: "Python · Tkinter",
    tags: ["algorithms"],
    link: "https://github.com/rakinabsar252/Maze_Solving-in-Python",
    repo: "Maze_Solving-in-Python",
    image: "assets/maze-banner.png"
  },
  {
    title: "MailBox / MailSim",
    desc: "Java email simulation system implementing CRC-32 error detection, AES-128/CBC encryption, and sliding-window flow control.",
    stack: "Java · NetBeans",
    tags: ["networking", "systems"],
    link: "https://github.com/rakinabsar252/Email_Simulation_System_in_java",
    repo: "Email_Simulation_System_in_java"
  },
  {
    title: "Ludo & Smart Traffic Simulation",
    desc: "Socket-programming projects — a multiplayer Ludo game and a traffic simulator using BFS/A* pathfinding over a live Swing UI.",
    stack: "Java Sockets · Swing · BFS/A*",
    tags: ["algorithms", "systems"],
    link: "#"
  },
  {
    title: "Security System",
    desc: "Access-control and alarm logic built at the hardware level — port I/O, interrupt handling and state logic written directly in x86 Assembly.",
    stack: "x86 Assembly · MASM",
    tags: ["systems"],
    link: "#"
  },
  {
    title: "True & Travel System",
    desc: "Travel booking and management platform with a relational schema, server-rendered pages and full CRUD flows over MySQL.",
    stack: "HTML · CSS · MySQL",
    tags: ["web"],
    link: "#"
  }
];

const skills = [
  { group: "Languages", items: ["C", "Java", "Python", "JavaScript", "Bash / Shell Scripting", "Assembly", "MATLAB"] },
  { group: "Web & Backend", items: ["Flask", "Supabase", "HTML / CSS", "MySQL"] },
  { group: "Machine Learning", items: ["CNN", "XGBoost", "LightGBM", "Random Forest"] },
  { group: "Tools", items: ["Git & GitHub", "NetBeans", "Streamlit", "Google Colab"] }
];

const services = [
  {
    icon: "⬡",
    title: "Networked Systems",
    desc: "Protocol design and simulation — channel coding, link-budget analysis, and wireless scheme modeling (OFDM, DSSS, TDMA).",
    tags: ["Protocols", "DSP", "Link Budget"]
  },
  {
    icon: "◈",
    title: "Applied Machine Learning",
    desc: "End-to-end ML pipelines — from data prep and model training (CNN, XGBoost, LightGBM) to deployment on Streamlit.",
    tags: ["CNN", "XGBoost", "Deployment"]
  },
  {
    icon: "⟨/⟩",
    title: "Full-Stack Web Apps",
    desc: "Flask and Supabase-backed applications with real backends — auth, RLS, realtime subscriptions, persistent storage.",
    tags: ["Flask", "Supabase", "APIs"]
  },
  {
    icon: "✦",
    title: "DSP & Signal Simulation",
    desc: "Browser-based simulators for sampling, quantization, noise injection and spectrum analysis — built for lab and classroom use.",
    tags: ["Sampling", "FFT", "AWGN"]
  },
  {
    icon: "▣",
    title: "Algorithm Visualization",
    desc: "Interactive tools that animate pathfinding and search — BFS, DFS, A* — so the logic is visible, not just implemented.",
    tags: ["BFS/DFS", "A*", "Canvas"]
  },
  {
    icon: "⚡",
    title: "Systems Programming",
    desc: "Lower-level builds — socket programming, encryption, error detection and flow control implemented from scratch.",
    tags: ["Sockets", "AES-128", "CRC-32"]
  }
];

const vision = [
  {
    icon: "📡",
    title: "Networked Systems Research",
    desc: "Going deeper into wireless communication and protocol design — moving from coursework simulations toward original research."
  },
  {
    icon: "🤖",
    title: "ML for Real-World Problems",
    desc: "Applying machine learning to problems with real stakes — like crop-disease detection — not just benchmark datasets."
  },
  {
    icon: "🧩",
    title: "Open-Source Tooling",
    desc: "Publishing the simulators and lab tools built for coursework so other students and engineers can build on them."
  },
  {
    icon: "🚀",
    title: "Full-Stack Product Building",
    desc: "Shipping complete products end to end — from backend architecture to interface — not just isolated proof-of-concepts."
  }
];

const reviews = [
  {
    quote: "Add a testimonial here from a course instructor, project supervisor, or teammate who's worked with you.",
    name: "Your Reviewer",
    role: "Role, Organization"
  },
  {
    quote: "Add a testimonial here — quotes about your reliability, technical depth, or how you handled a specific project.",
    name: "Your Reviewer",
    role: "Role, Organization"
  },
  {
    quote: "Add a testimonial here from a hackathon partner, lab group member, or open-source collaborator.",
    name: "Your Reviewer",
    role: "Role, Organization"
  }
];

// ===================== RENDER PROJECTS =====================
const categoryMeta = {
  web:         { color: "var(--blue)",   dim: "var(--blue-dim)",   glyph: "⟨/⟩" },
  ml:          { color: "var(--violet)", dim: "var(--violet-dim)", glyph: "◈" },
  systems:     { color: "var(--copper)", dim: "var(--copper-dim)", glyph: "⚡" },
  networking:  { color: "var(--teal)",   dim: "var(--teal-dim)",   glyph: "⬡" },
  algorithms:  { color: "var(--green)",  dim: "var(--green-dim)",  glyph: "▣" },
  nlp:         { color: "var(--violet)", dim: "var(--violet-dim)", glyph: "◈" },
  os:          { color: "var(--copper)", dim: "var(--copper-dim)", glyph: "⚙" }
};

const grid = document.getElementById("projectGrid");

function renderProjects(list) {
grid.innerHTML = list.map(p => {
  const cat = categoryMeta[p.tags[0]] || categoryMeta.web;
  return `
  <article class="project-card reveal" data-tags="${p.tags.join(' ')}" style="--cat:${cat.color};--cat-dim:${cat.dim}">
    <div class="project-thumb${p.image ? " has-image" : ""}">${p.image ? `<img src="${p.image}" alt="${p.title}" style="width:100%;height:100%;object-fit:${p.imgFit || "cover"};object-position:${p.imgPos || "center"};background:#fff;display:block">` : `<span class="project-thumb-glyph">${cat.glyph}</span>`}</div>
    <div class="project-head">
      <h3 class="project-title">${p.title}</h3>
      <a href="${p.link}" class="project-link" aria-label="Open ${p.title} repository">↗</a>
    </div>
    <p class="project-desc">${p.desc}</p>
    <p class="project-stack mono">${p.stack}</p>
    <div class="project-tags">
      ${p.tags.map(t => `<span class="project-tag" style="--cat:${(categoryMeta[t]||cat).color};--cat-dim:${(categoryMeta[t]||cat).dim}">${t}</span>`).join('')}
    </div>
  </article>
`;
}).join('');
}

renderProjects(projects);

// ===================== AUTO-SYNC FROM GITHUB =====================
// Any new public repository added on GitHub appears here automatically
// on the next page load — no code change needed.
fetch("https://api.github.com/users/rakinabsar252/repos?per_page=100&sort=updated")
  .then(r => r.ok ? r.json() : Promise.reject(r.status))
  .then(repos => {
    const known = new Set(projects.map(p => (p.repo || "").toLowerCase()));
    const extra = repos
      .filter(r => !r.fork && r.name !== "rakin-portfolio" && !known.has(r.name.toLowerCase()))
      .map(r => ({
        title: r.name.replace(/[-_]+/g, " "),
        desc: r.description || "Public project on GitHub — open the repository to see the code and details.",
        stack: r.language || "GitHub",
        tags: ["web"],
        link: r.html_url,
        repo: r.name
      }));
    if (extra.length) {
      renderProjects([...projects, ...extra]);
      grid.querySelectorAll(".project-card").forEach(c => c.classList.add("is-visible"));
    }
  })
  .catch(() => { /* offline or rate-limited: curated projects stay visible */ });

// ===================== RENDER SKILLS =====================
const skillsGrid = document.getElementById("skillsGrid");
skillsGrid.innerHTML = skills.map(s => `
  <div class="skill-group">
    <h3>${s.group}</h3>
    <ul>${s.items.map(i => `<li>${i}</li>`).join('')}</ul>
  </div>
`).join('');

// ===================== RENDER SERVICES =====================
const servicesGrid = document.getElementById("servicesGrid");
servicesGrid.innerHTML = services.map(s => `
  <div class="service-card reveal">
    <span class="service-icon">${s.icon}</span>
    <h3 class="service-title">${s.title}</h3>
    <p class="service-desc">${s.desc}</p>
    <div class="service-tags">
      ${s.tags.map(t => `<span class="service-tag">${t}</span>`).join('')}
    </div>
  </div>
`).join('');

// ===================== RENDER VISION =====================
const visionGrid = document.getElementById("visionGrid");
visionGrid.innerHTML = vision.map(v => `
  <div class="vision-item reveal">
    <span class="vision-icon">${v.icon}</span>
    <div>
      <h3>${v.title}</h3>
      <p>${v.desc}</p>
    </div>
  </div>
`).join('');

// ===================== RENDER REVIEWS =====================
const reviewsGrid = document.getElementById("reviewsGrid");
reviewsGrid.innerHTML = reviews.map(r => `
  <div class="review-card reveal">
    <span class="review-stars">★★★★★</span>
    <p class="review-quote">${r.quote}</p>
    <div class="review-person">
      <span class="review-avatar">${r.name.split(' ').map(n => n[0]).join('')}</span>
      <div>
        <div class="review-name">${r.name}</div>
        <div class="review-role">${r.role}</div>
      </div>
    </div>
  </div>
`).join('');

// ===================== FILTERING =====================
const filterBar = document.getElementById("filterBar");
const cards = () => document.querySelectorAll(".project-card");

filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("is-active"));
  btn.classList.add("is-active");
  const filter = btn.dataset.filter;
  cards().forEach(card => {
    const tags = card.dataset.tags.split(" ");
    const show = filter === "all" || tags.includes(filter);
    card.classList.toggle("is-hidden", !show);
  });
});

// ===================== NAV: scroll state + active link + mobile toggle =====================
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 20);
}, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a[data-nav]");
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => navObserver.observe(s));

// ===================== REVEAL ON SCROLL =====================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// ===================== FOOTER YEAR =====================
document.getElementById("year").textContent = new Date().getFullYear();

// ===================== HERO SIGNAL NETWORK =====================
const canvas = document.getElementById("signal");
const ctx = canvas.getContext("2d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let w, h, dpr;

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = canvas.offsetWidth;
  h = canvas.offsetHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  initNodes();
}

// -- pointer tracking (mouse + touch), eased toward actual position --
const pointer = { x: -9999, y: -9999, active: false };
const pointerEased = { x: -9999, y: -9999 };
canvas.addEventListener("pointermove", (e) => {
  const rect = canvas.getBoundingClientRect();
  pointer.x = e.clientX - rect.left;
  pointer.y = e.clientY - rect.top;
  pointer.active = true;
});
canvas.addEventListener("pointerleave", () => { pointer.active = false; });

// -- node field --
let nodes = [];
const LINK_DIST = 150;
const MOUSE_RADIUS = 170;

function initNodes() {
  const density = reduceMotion ? 0 : Math.min(70, Math.max(28, Math.round((w * h) / 18000)));
  nodes = Array.from({ length: density }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    r: Math.random() * 1.6 + 0.8,
    pulse: Math.random() * Math.PI * 2,
    hue: Math.random() < 0.72 ? "44,110,142" : "30,140,130" // mostly blue, some teal
  }));
}

window.addEventListener("resize", resize);
resize();

let t = 0;

function drawWave(offsetY, amplitude, freq, speed, color, lineWidth) {
  ctx.beginPath();
  for (let x = 0; x <= w; x += 6) {
    const y = offsetY
      + Math.sin((x * freq) + t * speed) * amplitude
      + Math.sin((x * freq * 2.3) + t * speed * 1.4) * (amplitude * 0.25);
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
}

function stepNodes() {
  pointerEased.x += (pointer.x - pointerEased.x) * 0.12;
  pointerEased.y += (pointer.y - pointerEased.y) * 0.12;

  for (const n of nodes) {
    // gentle drift
    n.x += n.vx;
    n.y += n.vy;
    n.pulse += 0.02;

    // wrap around edges
    if (n.x < -20) n.x = w + 20;
    if (n.x > w + 20) n.x = -20;
    if (n.y < -20) n.y = h + 20;
    if (n.y > h + 20) n.y = -20;

    // pointer repulsion — nodes drift away from the cursor
    if (pointer.active) {
      const dx = n.x - pointerEased.x;
      const dy = n.y - pointerEased.y;
      const dist = Math.hypot(dx, dy);
      if (dist < MOUSE_RADIUS && dist > 0.01) {
        const force = (1 - dist / MOUSE_RADIUS) * 0.6;
        n.vx += (dx / dist) * force * 0.05;
        n.vy += (dy / dist) * force * 0.05;
      }
    }

    // gentle damping so drift speed stays calm
    n.vx *= 0.98;
    n.vy *= 0.98;
  }
}

function drawNodes() {
  // links between nearby nodes
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const dist = Math.hypot(dx, dy);
      if (dist < LINK_DIST) {
        const alpha = (1 - dist / LINK_DIST) * 0.35;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(${a.hue},${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    // link to pointer for a "signal reaching toward you" feel
    if (pointer.active) {
      const a = nodes[i];
      const dx = a.x - pointerEased.x, dy = a.y - pointerEased.y;
      const dist = Math.hypot(dx, dy);
      if (dist < MOUSE_RADIUS) {
        const alpha = (1 - dist / MOUSE_RADIUS) * 0.5;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(pointerEased.x, pointerEased.y);
        ctx.strokeStyle = `rgba(181,96,42,${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
  // nodes themselves, with a soft pulse
  for (const n of nodes) {
    const glow = 0.55 + Math.sin(n.pulse) * 0.35;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r + Math.sin(n.pulse) * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${n.hue},${glow})`;
    ctx.fill();
  }
}

function animate() {
  ctx.clearRect(0, 0, w, h);
  const midY = h * 0.72;
  drawWave(midY, 22, 0.006, 0.018, "rgba(44,110,142,0.28)", 1.2);
  drawWave(midY + 44, 12, 0.009, -0.013, "rgba(181,96,42,0.2)", 1);
  if (!reduceMotion) {
    stepNodes();
    drawNodes();
  }
  t += 1;
  if (!reduceMotion) requestAnimationFrame(animate);
}
animate();

// ===================== HERO: entrance + magnetic buttons =====================
if (!reduceMotion) {
  const heroEls = document.querySelectorAll(
    ".hero-avatar, .status-badge, .hero-name, .eyebrow, .hero-title, .hero-sub, .hero-actions, .hero-scroll"
  );
  heroEls.forEach((el, i) => {
    el.classList.add("hero-enter");
    el.style.transitionDelay = `${i * 90}ms`;
  });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      heroEls.forEach(el => el.classList.add("hero-enter-in"));
    });
  });

  document.querySelectorAll(".hero-actions .btn").forEach(btn => {
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const mx = e.clientX - rect.left - rect.width / 2;
      const my = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${mx * 0.18}px, ${my * 0.3 - 2}px)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
}
