gsap.registerPlugin(ScrollTrigger);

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
    scrollToSection(href);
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
    if (lenis) lenis.start();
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

// Minimum loader duration: 5 seconds
const minLoadTimer = setTimeout(() => {
  dismissLoader();
}, 5000);

// Wait for page load, but never dismiss before 5 seconds
window.addEventListener("load", () => {
  clearTimeout(minLoadTimer);
  setTimeout(dismissLoader, Math.max(0, 5000 - (Date.now() - startTime)));
});

// Fallback
setTimeout(dismissLoader, 5000);

// -----------------Page 1 Center Section------------------------

let image = document.querySelector(".videos2 video");
let videos = document.querySelector(".videos video");
let player = document.querySelector(".player video");
let flag = 0;

image.addEventListener("click", function () {
  if (flag == 0) {
    image.style.display = "none";

    setTimeout(() => {
      image.src = "./videos/hero-cut-3.mp4";
      image.style.display = "block";
    }, 1000);

    videos.src = "./videos/hero-cut-2.mp4";

    setTimeout(() => {
      // player.pause();
      player.src = "./videos/hero-cut-2.mp4";
    }, 1000);

    videos.style.opacity = 1;

    gsap.to(".videos video", {
      height: "225px",
      width: "225px",
      duration: 0,
    });

    gsap.to(".videos video", {
      height: "100%",
      width: "100%",
      duration: 1,
    });

    flag++;
  } else if (flag == 1) {
    image.style.display = "none";

    setTimeout(() => {
      image.src = "./videos/hero-cut-4.mp4";
      image.style.display = "block";
    }, 1000);

    videos.src = "./videos/hero-cut-3.mp4";

    setTimeout(() => {
      // player.pause();
      player.src = "./videos/hero-cut-3.mp4";
    }, 1000);
    videos.style.opacity = 1;

    gsap.to(".videos video", {
      height: "225px",
      width: "225px",
      duration: 0,
    });

    gsap.to(".videos video", {
      height: "100%",
      width: "100%",
      duration: 1,
    });

    flag++;
  } else if (flag == 2) {
    image.style.display = "none";

    setTimeout(() => {
      image.src = "./videos/hero-cut-1.mp4";
      image.style.display = "block";
    }, 1000);

    videos.src = "./videos/hero-cut-4.mp4";

    setTimeout(() => {
      // player.pause();
      player.src = "./videos/hero-cut-4.mp4";
    }, 1000);
    videos.style.opacity = 1;

    gsap.to(".videos video", {
      height: "225px",
      width: "225px",
      duration: 0,
    });

    gsap.to(".videos video", {
      height: "100%",
      width: "100%",
      duration: 1,
    });

    flag++;
  } else {
    image.style.display = "none";

    setTimeout(() => {
      image.src = "./videos/hero-cut-2.mp4";
      image.style.display = "block";
    }, 1000);

    videos.src = "./videos/hero-cut-1.mp4";

    setTimeout(() => {
      // player.pause();
      player.src = "./videos/hero-cut-1.mp4";
    }, 1000);
    videos.style.opacity = 1;

    gsap.to(".videos video", {
      height: "225px",
      width: "225px",
      duration: 0,
    });

    gsap.to(".videos video", {
      height: "100%",
      width: "100%",
      duration: 1,
    });

    flag = 0;
  }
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

gsap.to(".videos video", {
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

/* ---------------- BENTO VIDEO PLAYBACK ---------------- */
// const cardVideos = document.querySelectorAll(".cards");

// cardVideos.forEach((video) => {
//   const card = video.closest(".bento-card") || video;
//   card.addEventListener("mouseenter", () => {
//     video.play().catch(() => {});
//   });
//   card.addEventListener("mouseleave", () => {
//     video.pause();
//   });
// });
