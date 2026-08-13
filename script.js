/* ============================================================
   DevWright Labs — 3D Immersive Interactions
   Stack: Three.js (interactive WebGL scene, mouse + scroll reactive)
          GSAP + ScrollTrigger (scroll scrub)
          Vanilla for nav, reveal, tilt, carousel, counters, form
   ============================================================ */
(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document;

  /* ---------- footer year ---------- */
  const yearEl = doc.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ============================================================
     NAV: scrolled state + mobile menu + smooth close
     ============================================================ */
  const nav = doc.getElementById("nav");
  const menuBtn = doc.getElementById("menuBtn");
  const mobileMenu = doc.getElementById("mobileMenu");

  const onScrollNav = () => {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 24);
  };
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  if (menuBtn && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    };
    menuBtn.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  }

  /* ============================================================
     REVEAL on scroll
     ============================================================ */
  const revealEls = Array.from(doc.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !prefersReduced) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ============================================================
     3D TILT on .tilt cards (+ spotlight for .svc-card)
     ============================================================ */
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  if (isFinePointer && !prefersReduced) {
    doc.querySelectorAll(".tilt").forEach((card) => {
      const MAX = 9; // deg
      card.addEventListener("pointermove", (ev) => {
        const r = card.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width;
        const py = (ev.clientY - r.top) / r.height;
        const rx = (0.5 - py) * MAX * 2;
        const ry = (px - 0.5) * MAX * 2;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        card.style.setProperty("--mx", `${px * 100}%`);
        card.style.setProperty("--my", `${py * 100}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ============================================================
     ANIMATED COUNTERS
     ============================================================ */
  const counters = Array.from(doc.querySelectorAll(".num[data-count]"));
  const runCounter = (el) => {
    const target = parseFloat(el.getAttribute("data-count")) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    const decimals = String(target).includes(".") ? 1 : 0;
    if (prefersReduced) {
      el.textContent = target.toFixed(decimals) + suffix;
      return;
    }
    const dur = 1500;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals) + suffix;
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            runCounter(e.target);
            cio.unobserve(e.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((c) => cio.observe(c));
  } else {
    counters.forEach(runCounter);
  }

  /* ============================================================
     TESTIMONIALS carousel (auto + dots)
     ============================================================ */
  const carousel = doc.querySelector("[data-carousel]");
  if (carousel) {
    const cards = Array.from(carousel.querySelectorAll(".quote-card"));
    const dotsWrap = carousel.querySelector("[data-dots]");
    let idx = 0;
    let timer = null;

    cards.forEach((_, i) => {
      const b = doc.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Testimonial ${i + 1}`);
      if (i === 0) b.classList.add("active");
      b.addEventListener("click", () => {
        show(i);
        restart();
      });
      dotsWrap && dotsWrap.appendChild(b);
    });
    const dots = dotsWrap ? Array.from(dotsWrap.children) : [];

    const show = (n) => {
      idx = (n + cards.length) % cards.length;
      cards.forEach((c, i) => c.classList.toggle("active", i === idx));
      dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    };
    const next = () => show(idx + 1);
    const restart = () => {
      if (prefersReduced) return;
      clearInterval(timer);
      timer = setInterval(next, 5200);
    };
    restart();
    carousel.addEventListener("mouseenter", () => clearInterval(timer));
    carousel.addEventListener("mouseleave", restart);
  }

  /* ============================================================
     CONTACT form — live, full-stack submission to /api/contact.php
     States: idle → submitting (disabled + spinner text) → success | error.
     Field-level errors surface under the status line. Honeypot: #hpWebsite.
     ============================================================ */
  const form = doc.getElementById("contactForm");
  if (form) {
    const status = form.querySelector("[data-form-status]");
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnLabel = submitBtn ? submitBtn.innerHTML : "";
    // Resolve the API path relative to site root so it works from / and /contact.html
    const apiPath = new URL("api/contact.php", location.origin + "/").href;

    const setStatus = (msg, kind) => {
      if (!status) return;
      status.textContent = msg;
      status.style.color = kind === "error" ? "#ff8f8f" : kind === "ok" ? "" : "var(--muted)";
    };
    const setBusy = (busy) => {
      if (!submitBtn) return;
      submitBtn.disabled = busy;
      submitBtn.style.opacity = busy ? "0.7" : "";
      submitBtn.style.pointerEvents = busy ? "none" : "";
      submitBtn.innerHTML = busy ? "Sending\u2026" : btnLabel;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Support both id conventions (cName/name) across pages.
      const get = (a, b) => form.querySelector(a) || form.querySelector(b);
      const nameEl = get("#cName", "#name");
      const emailEl = get("#cEmail", "#email");
      const companyEl = get("#cCompany", "#company");
      const msgEl = get("#cMessage", "#message");
      const honey = form.querySelector("#hpWebsite");

      const payload = {
        name: nameEl ? nameEl.value.trim() : "",
        email: emailEl ? emailEl.value.trim() : "",
        company: companyEl ? companyEl.value.trim() : "",
        message: msgEl ? msgEl.value.trim() : "",
        website: honey ? honey.value : "", // honeypot (should be empty)
      };

      // Lightweight client-side pre-check (server is authoritative).
      if (!payload.name || !payload.email || !payload.message) {
        setStatus("Please fill in your name, email, and message.", "error");
        return;
      }

      setBusy(true);
      setStatus("Sending your message\u2026", "idle");

      try {
        const ctrl = new AbortController();
        const timeout = setTimeout(() => ctrl.abort(), 15000);
        const res = await fetch(apiPath, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
          signal: ctrl.signal,
        });
        clearTimeout(timeout);

        let data = {};
        try { data = await res.json(); } catch (_) {}

        if (res.ok && data.ok) {
          setStatus(data.message || "Thanks \u2014 we'll be in touch within one business day.", "ok");
          form.reset();
        } else if (res.status === 422 && data.fields) {
          const first = Object.values(data.fields)[0];
          setStatus(first || "Please check the form and try again.", "error");
        } else if (res.status === 429) {
          setStatus(data.message || "Too many messages right now \u2014 please try again shortly.", "error");
        } else {
          setStatus(data.message || "Something went wrong. Email hello@devwrightlabs.in and we'll fix it.", "error");
        }
      } catch (err) {
        const msg = err && err.name === "AbortError"
          ? "That took too long \u2014 check your connection and try again."
          : "Network error \u2014 please try again, or email hello@devwrightlabs.in.";
        setStatus(msg, "error");
      } finally {
        setBusy(false);
      }
    });
  }

  /* ============================================================
     THREE.JS — interactive cross-chain 3D scene
     ============================================================ */
  const canvas = doc.getElementById("scene");
  const hasThree = typeof window.THREE !== "undefined";
  if (!canvas || !hasThree) return;

  const THREE = window.THREE;
  let renderer, scene, camera, world, nodesGroup, particles;
  const nodeMeshes = [];
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scrollN = 0; // 0..1 normalized scroll
  let raf = null;

  const COLORS = { node: 0x22d3ee, node2: 0x13c08a, line: 0x1bd39a };

  function init() {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04060d, 0.06);

    camera = new THREE.PerspectiveCamera(58, 1, 0.1, 200);
    camera.position.set(0, 0, 13);

    world = new THREE.Group();
    scene.add(world);

    buildNetwork();
    buildParticles();
    resize();
    window.addEventListener("resize", resize, { passive: true });
    animate();
  }

  function buildNetwork() {
    nodesGroup = new THREE.Group();
    world.add(nodesGroup);

    const COUNT = 58;
    const radius = 5.4;
    const geo = new THREE.SphereGeometry(0.09, 16, 16);

    for (let i = 0; i < COUNT; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? COLORS.node2 : COLORS.node,
        transparent: true,
        opacity: 0.95,
      });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.userData = { base: new THREE.Vector3(x, y, z), off: Math.random() * Math.PI * 2 };
      nodesGroup.add(m);
      nodeMeshes.push(m);
    }

    // connect near neighbors with additive glowing lines
    const positions = [];
    const maxDist = 3.1;
    for (let i = 0; i < nodeMeshes.length; i++) {
      for (let j = i + 1; j < nodeMeshes.length; j++) {
        const a = nodeMeshes[i].userData.base;
        const b = nodeMeshes[j].userData.base;
        if (a.distanceTo(b) < maxDist) {
          positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: COLORS.line,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
    });
    nodesGroup.add(new THREE.LineSegments(lineGeo, lineMat));

    // soft inner core glow
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(2.4, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x0fa866, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending })
    );
    nodesGroup.add(glow);
  }

  function buildParticles() {
    const N = 900;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 14 + Math.random() * 26;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t);
      pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      pos[i * 3 + 2] = r * Math.cos(p);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({
      color: 0x2effc0,
      size: 0.05,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    particles = new THREE.Points(g, m);
    world.add(particles);
  }

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  // pointer parallax
  if (!prefersReduced) {
    window.addEventListener(
      "pointermove",
      (e) => {
        pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );
  }

  // scroll progress
  const updateScroll = () => {
    const max = doc.documentElement.scrollHeight - window.innerHeight;
    scrollN = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  };
  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });

  const clock = new THREE.Clock();
  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // ease pointer
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    if (nodesGroup) {
      nodesGroup.rotation.y = t * 0.06 + scrollN * Math.PI * 1.2 + pointer.x * 0.4;
      nodesGroup.rotation.x = Math.sin(t * 0.15) * 0.12 + pointer.y * 0.25 + scrollN * 0.5;
      // node pulse
      for (let i = 0; i < nodeMeshes.length; i++) {
        const m = nodeMeshes[i];
        const s = 1 + Math.sin(t * 1.6 + m.userData.off) * 0.28;
        m.scale.setScalar(s);
      }
    }
    if (particles) {
      particles.rotation.y = -t * 0.02;
      particles.rotation.x = t * 0.01;
    }

    // scroll-driven dolly: fly toward the network as you scroll
    const targetZ = 13 - scrollN * 6.5;
    camera.position.z += (targetZ - camera.position.z) * 0.06;
    camera.position.x += (pointer.x * 1.1 - camera.position.x) * 0.04;
    camera.position.y += (-pointer.y * 0.9 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  // pause rendering when tab hidden (save battery)
  doc.addEventListener("visibilitychange", () => {
    if (doc.hidden) {
      cancelAnimationFrame(raf);
    } else if (renderer) {
      animate();
    }
  });

  try {
    init();
  } catch (err) {
    // graceful fallback: hide canvas, keep gradient background
    canvas.style.display = "none";
    // eslint-disable-next-line no-console
    console.warn("WebGL scene disabled:", err);
  }
})();
