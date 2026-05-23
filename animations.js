// Initialize GSAP and ScrollTrigger
document.addEventListener("DOMContentLoaded", () => {
    // 1. Remove Loader
    const loader = document.getElementById('loader');
    if (loader) {
        gsap.to(loader, {
            opacity: 0,
            duration: 0.8,
            ease: "power2.inOut",
            onComplete: () => {
                loader.style.display = 'none';
                initAnimations();
            }
        });
    } else {
        initAnimations();
    }

    function initAnimations() {
        // Register ScrollTrigger if available
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);

            // General Reveals
            gsap.utils.toArray('.gsap-reveal').forEach(elem => {
                gsap.fromTo(elem, 
                    { y: 50, opacity: 0, autoAlpha: 0 },
                    {
                        scrollTrigger: {
                            trigger: elem,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        },
                        duration: 1,
                        y: 0,
                        opacity: 1,
                        autoAlpha: 1,
                        ease: "power3.out"
                    }
                );
            });

            // Staggered lists (Service Cards)
            const staggerContainers = document.querySelectorAll('.gsap-stagger-container');
            staggerContainers.forEach(container => {
                const items = container.querySelectorAll('.gsap-stagger-item');
                gsap.fromTo(items,
                    { y: 40, opacity: 0 },
                    {
                        scrollTrigger: {
                            trigger: container,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        },
                        duration: 0.8,
                        y: 0,
                        opacity: 1,
                        stagger: 0.1,
                        ease: "power2.out"
                    }
                );
            });

            // Parallax / Floating elements on scroll
            gsap.utils.toArray('.parallax-elem').forEach(elem => {
                const speed = elem.getAttribute('data-speed') || 1;
                gsap.to(elem, {
                    y: () => -50 * speed,
                    ease: "none",
                    scrollTrigger: {
                        trigger: elem,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true
                    }
                });
            });
        }

        // 3D Tilt Effect on Desktop/Touch
        initTiltEffect();
    }

    function initTiltEffect() {
        const tiltCards = document.querySelectorAll('.tilt-card');
        
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
                const rotateY = ((x - centerX) / centerX) * 10;
                
                gsap.to(card, {
                    duration: 0.5,
                    rotateX: rotateX,
                    rotateY: rotateY,
                    transformPerspective: 1000,
                    ease: "power2.out"
                });
                
                const glow = card.querySelector('.tilt-glow');
                if (glow) {
                    gsap.to(glow, {
                        duration: 0.5,
                        x: x,
                        y: y,
                        opacity: 1
                    });
                }
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    duration: 0.8,
                    rotateX: 0,
                    rotateY: 0,
                    ease: "elastic.out(1, 0.5)"
                });
                
                const glow = card.querySelector('.tilt-glow');
                if (glow) {
                    gsap.to(glow, { opacity: 0, duration: 0.5 });
                }
            });
        });
    }
});
