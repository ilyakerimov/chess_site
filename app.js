
let scrollTimeout;

window.addEventListener("scroll", e => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        document.body.style.cssText += `--scrollTop: ${window.scrollY}px`;
    }, 10);
});

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const smoother = ScrollSmoother.create({
    wrapper: ".wrapper",
    content: ".content",
    smooth: 0.7,
    effects: true,
    normalizeScroll: true,
    ignoreMobileResize: true,
});


gsap.to(".hero", {
    x: 500,
    scrollTrigger: {
        trigger: ".main-header",
        start: "top -3%",
        end: "bottom top",
        scrub: 0.1
    }
});

gsap.to(".img__front1", {
    y: 200,
    ease: "none",
    scrollTrigger: {
        trigger: ".main-header",
        start: "top top",
        end: "+=500",
        scrub: 0.1
    }
});

gsap.to(".img__front2", {
    y: 1100,
    ease: "none",
    scrollTrigger: {
        trigger: ".main-header",
        start: "top top",
        end: "+=1000",
        scrub: 0.1
    }
});

// Анимация описания короля - ВЫЛЕТ СЛЕВА
gsap.to(".king-description", {
    left: "10%",
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".main-article",
        start: "top 60%",
        end: "bottom 40%",
        scrub: 0.5,
        markers: false 
    }
});




