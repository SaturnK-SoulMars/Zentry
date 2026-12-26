gsap.registerPlugin(ScrollTrigger);

// Always start at the top: stop the browser restoring an old scroll position
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
ScrollTrigger.clearScrollMemory("manual");
window.scrollTo(0, 0);
const startTime = Date.now();

const lenis = new Lenis({
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 1.5,
});

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

/* ---------------- NAVBAR & MOBILE DRAWER ---------------- */
const navbar = document.getElementById("navbar");
const navBurger = document.getElementById("navBurger");
const mobileMenu = document.getElementById("mobileMenu");
let lastScrollY = window.scrollY;

function setMobileMenu(open) {
  if (!navBurger || !mobileMenu) return;
  navBurger.classList.toggle("is-open", open);
  navBurger.setAttribute("aria-expanded", String(open));
  mobileMenu.classList.toggle("is-open", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("menu-open", open);

  if (lenis) {
    if (open) lenis.stop();
    else lenis.start();
  }
}

if (navBurger) {
  navBurger.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("is-open");
    setMobileMenu(!isOpen);
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mobileMenu?.classList.contains("is-open")) {
    setMobileMenu(false);
  }
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    e.preventDefault();
    if (mobileMenu?.classList.contains("is-open")) {
      setMobileMenu(false);
    }
    const target = document.querySelector(href);
    if (target) lenis.scrollTo(target);
  });
});

window.addEventListener(
  "scroll",
  () => {
    if (!navbar) return;
    const currentY = window.scrollY;
    navbar.classList.toggle("navbar--scrolled", currentY > 40);

    if (currentY > 180 && currentY > lastScrollY + 6) {
      navbar.classList.add("navbar--hidden");
    } else if (currentY < lastScrollY - 6 || currentY <= 180) {
      navbar.classList.remove("navbar--hidden");
    }
    lastScrollY = currentY;
  },
  { passive: true },
);

// Loader ------------------

const loaderEl = document.querySelector(".loader");
document.body.classList.add("is-loading");
if (lenis) lenis.stop();

let loaderDismissed = false;
function dismissLoader() {
  if (loaderDismissed) return;
  loaderDismissed = true;

  const finishLoad = () => {
    if (loaderEl) loaderEl.style.display = "none";
    document.body.classList.remove("is-loading");
    window.scrollTo(0, 0);
    if (lenis) {
      lenis.start();
      lenis.resize();
      lenis.scrollTo(0, { immediate: true, force: true });
    }
    ScrollTrigger.refresh();
  };

  if (!loaderEl) {
    finishLoad();
    return;
  }

  // const tlIntro = gsap.timeline({ onComplete: finishLoad });
  const tlIntro = gsap.timeline({
    onComplete: finishLoad,
  });

  tlIntro
    .to(".loader-inner", {
      y: -20,
      opacity: 0,
      duration: 0.45,
      ease: "power2.in",
    })
    .to(
      ".loader",
      {
        yPercent: -100,
        duration: 0.75,
        ease: "power4.inOut",
      },
      "-=0.15",
    )
    // Page 1 center reveal
    .fromTo(
      ".page1",
      {
        clipPath: "inset(50% 50% 50% 50%)",
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 2,
        ease: "expo.inOut",
      },
      "-=0.3",
    );
}

// Dismiss after page load, but not before 5 seconds
window.addEventListener("load", () => {
  setTimeout(dismissLoader, Math.max(0, 5000 - (Date.now() - startTime)));
});

// Fallback if "load" is very slow
setTimeout(dismissLoader, 8000);

// -----------------Page 1 Center Section------------------------

const preview = document.querySelector(".videos2 img");
const expander = document.querySelector(".videos img");
const player = document.querySelector(".player img");

const heroImages = [1, 2, 3, 4].map((n) => `./images/hero-${n}.webp`);
// Preload so swaps don't flicker
heroImages.forEach((src) => (new Image().src = src));

let next = 1; // image currently shown in the preview
let busy = false;

preview.addEventListener("click", () => {
  if (busy) return;
  busy = true;

  const expanding = heroImages[next];
  next = (next + 1) % heroImages.length;

  // The expanding copy starts exactly where the preview is
  expander.src = expanding;
  gsap.set(expander, {
    opacity: 1,
    width: preview.offsetWidth,
    height: preview.offsetHeight,
    borderRadius: 20,
  });

  // The preview stays on top, same size, now showing the following image
  preview.src = heroImages[next];
  gsap.set(preview, { opacity: 1, borderRadius: 20 });

  gsap.to(expander, {
    width: "100%",
    height: "100%",
    borderRadius: 0,
    duration: 1,
    ease: "power2.inOut",
    onComplete: async () => {
      player.src = expanding;
      await player.decode().catch(() => {});
      gsap.set(expander, { opacity: 0 });
      gsap.set(preview, { clearProps: "opacity,borderRadius" }); // back to hover-only
      busy = false;
    },
  });
});

// -------------------------------------------------
gsap.set(".page1", {
  clipPath: "polygon(10% 9%, 79% 16%, 91% 86%, 2% 98%)",
  borderRadius: "0 0 20% 10%",
});

gsap.from(".page1", {
  clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  borderRadius: "0 0 0 0",
  ease: "none",
  scrollTrigger: {
    trigger: ".page1",
    start: "center center",
    end: "bottom center",
    scrub: 0.75,
  },
});

gsap.to(".player", {
  borderBottomLeftRadius: "7vw",
  ease: "none",
  scrollTrigger: {
    trigger: ".page1",
    start: "center center",
    end: "bottom center",
    scrub: 0.75,
  },
});

gsap.to(".videos img", {
  borderBottomLeftRadius: "7vw",
  ease: "none",
  scrollTrigger: {
    trigger: ".page1",
    start: "center center",
    end: "bottom center",
    scrub: 0.75,
  },
});

gsap
  .timeline({
    scrollTrigger: {
      trigger: ".page2",
      start: "top 78%",
      once: true,
    },
  })
  .from(".page2 .heading h2", {
    y: 35,
    opacity: 0,
    duration: 0.65,
    ease: "power3.out",
  })
  .from(
    ".page2 .heading2 h1, .page2 .heading3 h1",
    {
      y: 50,
      opacity: 0,
      rotateX: 25,
      rotateY: -12,
      transformOrigin: "center bottom",
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
    },
    "-=0.4",
  );

// Page 2 portal expansion (responsive across all viewports)
gsap.to(".page2 .container", {
  width: "100%",
  height: "100%",
  borderRadius: "14px",
  rotate: 0,
  skewX: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".page2-stage",
    start: "top 75%",
    end: "center 35%",
    scrub: 1,
  },
});
