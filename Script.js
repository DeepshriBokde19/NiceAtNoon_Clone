
gsap.registerPlugin(ScrollTrigger);

window.addEventListener("load", () => {
  const mm = gsap.matchMedia();

  // Navbar animation
  // Navbar animation
gsap.from("nav", {
  y: -50,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

gsap.set(".part3 h4", {
  display: "block",
  visibility: "visible"
});

gsap.fromTo(".part3 h4",
  {
    y: -20,
    autoAlpha: 0
  },
  {
    y: 0,
    autoAlpha: 1,
    duration: 0.7,
    stagger: 0.15,
    delay: 0.3,
    clearProps: "all"
  }
);

  // Hero heading animation
  const heroTimeline = gsap.timeline({
    defaults: { ease: "power4.out" }
  });

  heroTimeline
    .from(".hero-title span", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.15
    })
    .from(".hero-title svg", {
      scale: 0,
      rotation: -180,
      duration: 0.8,
      ease: "back.out(1.7)"
    }, "-=0.5")
    .from(".hero-2 p, .hero-2 button", {
      y: 35,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2
    }, "-=0.5");

  // Continuous infinite image animation
const track = document.querySelector(".image-track");

if (track) {
    const originalImages = Array.from(track.children);

    originalImages.forEach((image) => {
        const clone = image.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
    });

    const startMarquee = () => {
        const totalWidth = track.scrollWidth / 2;

        gsap.killTweensOf(track);
        gsap.set(track, { x: 0 });

        gsap.to(track, {
            x: -totalWidth,
            duration: 25,
            ease: "none",
            repeat: -1
        });
    };

    const images = Array.from(track.querySelectorAll("img"));

    Promise.all(
        images.map((img) => {
            if (img.complete) return Promise.resolve();

            return new Promise((resolve) => {
                img.addEventListener("load", resolve, { once: true });
                img.addEventListener("error", resolve, { once: true });
            });
        })
    ).then(startMarquee);
}

  // Section 2 text reveal
  gsap.from(".section2-para p", {
    y: 45,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".section2-para",
      start: "top 85%"
    }
  });

  gsap.from(".section2 > h1", {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".section2 > h1",
      start: "top 85%"
    }
  });

  // Main project image reveal
  gsap.from(".section2-image-container img", {
    clipPath: "inset(100% 0 0 0)",
    scale: 1.15,
    duration: 1.3,
    ease: "power3.inOut",
    scrollTrigger: {
      trigger: ".section2-image-container",
      start: "top 80%"
    }
  });

  // Project title
  gsap.from(".section2 > h3, .section2 > h2, .section2 .buttonclass", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    scrollTrigger: {
      trigger: ".section2 > h3",
      start: "top 90%"
    }
  });

  // Left and right images
  gsap.from(".both-side .left", {
    x: -120,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".both-side",
      start: "top 80%"
    }
  });

  gsap.from(".both-side .right", {
    x: 120,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".both-side",
      start: "top 80%"
    }
  });

  // Image zoom on scroll
  gsap.utils.toArray(".both-side img").forEach((img) => {
    gsap.fromTo(img,
      { scale: 1.2 },
      {
        scale: 1,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: img,
          start: "top 85%"
        }
      }
    );
  });

  // Project information
  gsap.from(".info1", {
    x: -70,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".info",
      start: "top 85%"
    }
  });

  gsap.from(".info2", {
    x: 70,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".info",
      start: "top 85%"
    }
  });

  // Cards stagger animation
  gsap.from(".section3 .card", {
    y: 100,
    opacity: 0,
    scale: 0.9,
    duration: 0.9,
    stagger: 0.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".section3",
      start: "top 80%"
    }
  });

  // Card image zoom on hover
  document.querySelectorAll(".section3 .card").forEach((card) => {
    const img = card.querySelector("img");

    if (!img) return;

    card.addEventListener("mouseenter", () => {
      gsap.to(img, {
        scale: 1.08,
        duration: 0.5,
        ease: "power2.out"
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(img, {
        scale: 1,
        duration: 0.5,
        ease: "power2.out"
      });
    });
  });

  // Contact section
  gsap.from(".ptag p", {
    y: 35,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    scrollTrigger: {
      trigger: ".ptag",
      start: "top 85%"
    }
  });

  gsap.from(".ptag button", {
    scale: 0.7,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(1.7)",
    scrollTrigger: {
      trigger: ".ptag",
      start: "top 80%"
    }
  });

  // Brands heading
  gsap.from(".Brands h1", {
    y: 120,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out",
    scrollTrigger: {
      trigger: ".Brands",
      start: "top 80%"
    }
  });

  // Footer animation
  gsap.from("footer > div > div", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    scrollTrigger: {
      trigger: "footer",
      start: "top 85%"
    }
  });

  // Refresh ScrollTrigger after images load
  ScrollTrigger.refresh();
});
