gsap.registerPlugin(ScrollTrigger);

// Horizontal image gallery animation
const imageSection = document.querySelector(".image-section");

if (imageSection) {
    const getScrollDistance = () => Math.max(
        0,
        imageSection.scrollWidth - window.innerWidth
    );

    gsap.to(imageSection, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
            trigger: imageSection,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true
        }
    });
}

// Section 2 paragraph animation
const section2Paragraphs = document.querySelectorAll(".section2-para p");

if (section2Paragraphs.length) {
    gsap.from(section2Paragraphs, {
        y: 200,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        delay: 2,
        ease: "power2.out"
    });
}

// Contact paragraph animation on scroll
if (document.querySelector(".ptag")) {
    gsap.from(".ptag p", {
        x: -100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".ptag",
            start: "top 80%",
            toggleActions: "play none none none"
        }
    });
}
