(function () {
  // Mobile menu
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  function closeMobileMenu() {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.add("hidden");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  mobileMenuBtn?.addEventListener("click", () => {
    mobileMenu?.classList.toggle("hidden");
    const expanded = !(mobileMenu?.classList.contains("hidden") ?? true);
    mobileMenuBtn.setAttribute("aria-expanded", String(expanded));
  });

  mobileMenu?.querySelectorAll("a[href^='#']").forEach((a) => {
    a.addEventListener("click", closeMobileMenu);
  });

  // Scroll reveal
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("is-visible");
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));

  // Flavor selector
  const flavorData = {
    classic: {
      title: "Classic Blend",
      desc: "A balanced, layered sip: sweet depth, warm spice, bright sparkle.",
      top: "bright",
      mid: "sweet",
      fin: "crisp",
      chipClass: "bg-maroon-600/60",
    },
    cherry: {
      title: "Cherry Spark",
      desc: "Bright cherry lift over a warm, spiced base—like neon in a vintage diner.",
      top: "cherry",
      mid: "warm",
      fin: "sparkle",
      chipClass: "bg-rose-500/60",
    },
    vanilla: {
      title: "Vanilla Drift",
      desc: "Smooth and mellow with a creamy glide—soft sweetness, clean finish.",
      top: "soft",
      mid: "vanilla",
      fin: "clean",
      chipClass: "bg-amber-200/40",
    },
    spiced: {
      title: "Pepper Punch",
      desc: "Extra warm bite up front, balanced by sweet depth and a snappy finish.",
      top: "spice",
      mid: "deep",
      fin: "snap",
      chipClass: "bg-orange-400/50",
    },
  };

  const flavorTitle = document.getElementById("flavorTitle");
  const flavorDesc = document.getElementById("flavorDesc");
  const noteTop = document.getElementById("noteTop");
  const noteMid = document.getElementById("noteMid");
  const noteFin = document.getElementById("noteFin");
  const accentChip = document.getElementById("accentChip");
  const flavorBtns = Array.from(document.querySelectorAll(".flavor-btn"));

  function setFlavor(key) {
    const f = flavorData[key] ?? flavorData.classic;
    if (flavorTitle) flavorTitle.textContent = f.title;
    if (flavorDesc) flavorDesc.textContent = f.desc;
    if (noteTop) noteTop.textContent = f.top;
    if (noteMid) noteMid.textContent = f.mid;
    if (noteFin) noteFin.textContent = f.fin;

    if (accentChip) {
      accentChip.className =
        "mt-1 h-12 w-12 rounded-2xl ring-1 ring-white/10 shadow-soft transition " +
        f.chipClass;
    }

    flavorBtns.forEach((btn) => {
      const isActive = btn.dataset.flavor === key;
      btn.setAttribute("aria-pressed", String(isActive));
      btn.classList.toggle("bg-white/10", isActive);
    });

    const panel = document.getElementById("flavorPanel");
    panel?.classList.remove("animate-popIn");
    void panel?.offsetWidth; // re-trigger animation
    panel?.classList.add("animate-popIn");
  }

  flavorBtns.forEach((btn) => {
    btn.addEventListener("click", () => setFlavor(btn.dataset.flavor));
  });

  // Bubble generator (subtle, CPU-friendly)
  const bubbleLayer = document.getElementById("bubbleLayer");
  let bubbleRateMs = 700;
  let bubbleTimer = null;

  function spawnBubble(count = 1) {
    if (!bubbleLayer) return;
    for (let i = 0; i < count; i++) {
      const b = document.createElement("div");
      const size = 6 + Math.random() * 22;
      const left = Math.random() * 100;
      const top = 64 + Math.random() * 60; // keep bubbles in hero region
      const opacity = 0.18 + Math.random() * 0.25;

      b.style.left = left + "%";
      b.style.top = top + "%";
      b.style.width = size + "px";
      b.style.height = size + "px";
      b.style.opacity = String(opacity);
      b.style.position = "absolute";
      b.style.borderRadius = "9999px";
      b.style.border = "1px solid rgba(255,250,240,.35)";
      b.style.background =
        "radial-gradient(circle at 30% 30%, rgba(255,250,240,.22), rgba(255,250,240,.06) 55%, rgba(255,250,240,0) 70%)";
      b.style.filter = "drop-shadow(0 10px 18px rgba(0,0,0,.18))";

      b.className = "animate-bubbleUp";
      bubbleLayer.appendChild(b);
      b.addEventListener("animationend", () => b.remove(), { once: true });
    }
  }

  function startBubbles() {
    if (bubbleTimer) clearInterval(bubbleTimer);
    bubbleTimer = setInterval(() => spawnBubble(1), bubbleRateMs);
  }

  document.addEventListener("pointermove", () => {
    bubbleRateMs = 420;
    startBubbles();
    window.clearTimeout(window.__bubbleSlowTimeout);
    window.__bubbleSlowTimeout = window.setTimeout(() => {
      bubbleRateMs = 700;
      startBubbles();
    }, 1200);
  });

  document.getElementById("burstBtn")?.addEventListener("click", () => {
    spawnBubble(10);
  });

  startBubbles();

  // Footer helpers
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  document.getElementById("signupBtn")?.addEventListener("click", () => {
    const msg = document.getElementById("signupMsg");
    if (!msg) return;
    msg.textContent = "Signed up! (Demo only—no email was sent anywhere.)";
    msg.classList.remove("hidden");
    msg.classList.add("animate-popIn");
  });
})();

