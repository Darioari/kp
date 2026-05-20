const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.addEventListener("DOMContentLoaded", () => {
    if (reduceMotion) return;

    document.body.classList.add("motion-ready");

    const heroItems = document.querySelectorAll(
        ".hero-lilac .inline-flex, .hero-lilac p, .hero-lilac .grid, .hero-lilac .btn-gradient, .hero-lilac .hero-product-frame"
    );

    document.querySelectorAll(".h1-word").forEach((word, index) => {
        word.style.setProperty("--word-index", index);
    });

    heroItems.forEach((item, index) => {
        item.classList.add("motion-hero-item");
        item.style.animationDelay = `${index * 0.08}s`;
    });

    const revealItems = document.querySelectorAll("section:not(.hero-lilac), footer");
    revealItems.forEach((item) => item.classList.add("motion-reveal"));

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.16,
            rootMargin: "0px 0px -10% 0px"
        }
    );

    revealItems.forEach((item) => observer.observe(item));

    document.querySelectorAll(".btn-gradient").forEach((button) => {
        button.classList.add("motion-button");
    });

    document
        .querySelectorAll("#solucoes .group, #diferenciais .rounded-xl, #processo .rounded-xl, #prova .aspect-square, .flow-card")
        .forEach((card) => card.classList.add("motion-card"));

    const leftOrb = document.querySelector(".effect-orb-left");
    const rightOrb = document.querySelector(".effect-orb-right");
    const flowSection = document.querySelector("[data-flowline]");
    const flowCanvas = flowSection ? flowSection.querySelector(".flow-canvas") : null;
    const flowPaths = flowSection ? flowSection.querySelectorAll(".flow-path") : [];
    const scrollVisual = document.querySelector("[data-scroll-visual]");
    const scrollImage = scrollVisual ? scrollVisual.querySelector(".hero-product-image") : null;
    const scrollFrame = scrollVisual ? scrollVisual.querySelector(".hero-product-frame") : null;
    let ticking = false;

    if (flowSection) {
        const flowObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    flowSection.classList.toggle("is-flow-active", entry.isIntersecting);
                });
            },
            { threshold: 0.28 }
        );

        flowObserver.observe(flowSection);
    }

    function updateFlowline() {
        if (!flowSection || !flowCanvas || !flowPaths.length) return;

        const rect = flowSection.getBoundingClientRect();
        const viewport = window.innerHeight || document.documentElement.clientHeight;
        const raw = (viewport * 0.82 - rect.top) / (rect.height * 0.82);
        const progress = Math.max(0, Math.min(1, raw));

        flowCanvas.style.setProperty("--flow-progress", progress.toFixed(3));

        flowPaths.forEach((path, index) => {
            const segmentStart = index * 0.13;
            const segmentProgress = Math.max(0, Math.min(1, (progress - segmentStart) / 0.46));
            path.style.strokeDashoffset = (1 - segmentProgress).toFixed(3);
        });
    }

    function updateHeroVisual() {
        if (!scrollVisual || !scrollImage || !scrollFrame) return;

        const rect = scrollVisual.getBoundingClientRect();
        const viewport = window.innerHeight || document.documentElement.clientHeight;
        const progress = Math.max(-1, Math.min(1, (viewport * 0.5 - rect.top) / viewport));
        const imageY = progress * -30;
        const imageRotate = -1.5 + progress * 5;
        const frameRotate = progress * -1.8;

        scrollImage.style.transform = `translate3d(0, ${imageY}px, 0) rotate(${imageRotate}deg) scale(${1 + Math.abs(progress) * 0.018})`;
        scrollFrame.style.transform = `perspective(900px) rotateX(${progress * 2.2}deg) rotateY(${frameRotate}deg)`;
    }

    window.addEventListener(
        "scroll",
        () => {
            if (ticking) return;
            ticking = true;

            requestAnimationFrame(() => {
                const y = window.scrollY;
                if (leftOrb) leftOrb.style.translate = `${y * 0.015}px ${y * -0.02}px`;
                if (rightOrb) rightOrb.style.translate = `${y * -0.018}px ${y * 0.012}px`;
                updateFlowline();
                updateHeroVisual();
                ticking = false;
            });
        },
        { passive: true }
    );

    updateFlowline();
    updateHeroVisual();
});
