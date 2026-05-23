/**
 * Service Market Pakistan - Main App Logic
 * Handles client-side routing and page rendering
 */

const App = {
    init: () => {
        // Initial render
        App.router();
        window.addEventListener('hashchange', App.router);
        
        // Register GSAP Plugins
        if (window.gsap && window.ScrollTrigger) {
            gsap.registerPlugin(ScrollTrigger);
        }
    },

    initThreeJS: () => {
        const canvas = document.getElementById('hero-canvas');
        if (!canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);

        // Particles
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 1500;
        const posArray = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 10;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.005,
            color: '#22c55e',
            transparent: true,
            opacity: 0.5
        });

        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);
        camera.position.z = 3;

        // Mouse interaction
        let mouseX = 0, mouseY = 0;
        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth) - 0.5;
            mouseY = (e.clientY / window.innerHeight) - 0.5;
        });

        const animate = () => {
            requestAnimationFrame(animate);
            particlesMesh.rotation.y += 0.001;
            particlesMesh.rotation.x += mouseY * 0.05;
            particlesMesh.rotation.y += mouseX * 0.05;
            renderer.render(scene, camera);
        };
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    },

    initScrollAnimations: () => {
        // Navbar scroll effect
        const nav = document.querySelector('nav');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('glass', 'shadow-premium');
            } else {
                nav.classList.remove('glass', 'shadow-premium');
            }
        });

        // GSAP ScrollTrigger Reveals
        gsap.utils.toArray('.reveal').forEach((elem) => {
            gsap.fromTo(elem, 
                { opacity: 0, y: 50 }, 
                { 
                    opacity: 1, 
                    y: 0, 
                    duration: 1.2, 
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: elem,
                        start: "top 85%",
                        toggleActions: "play none none none"
                    }
                }
            );
        });

        // Hero Content Animation
        gsap.from('.hero-content > *', {
            y: 100,
            opacity: 0,
            duration: 1.5,
            stagger: 0.2,
            ease: "power4.out"
        });

        // Progress Line Animation
        const progressLine = document.getElementById('progress-line');
        if (progressLine) {
            gsap.to(progressLine, {
                width: "100%",
                ease: "none",
                scrollTrigger: {
                    trigger: "#progress-line",
                    start: "top center",
                    end: "bottom center",
                    scrub: 1
                }
            });
        }
    },

    router: () => {
        const hash = window.location.hash || '#';
        const appElement = document.getElementById('app');
        
        appElement.innerHTML = `
            <div class="flex items-center justify-center h-[calc(100vh-64px)]">
                <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
            </div>
        `;

        window.scrollTo(0, 0);

        setTimeout(() => {
            if (hash === '#' || hash === '') {
                appElement.innerHTML = HomePage.render();
                App.initThreeJS();
            } 
            else if (hash.startsWith('#category/')) {
                const categoryId = hash.split('/')[1];
                appElement.innerHTML = CategoryPage.render(categoryId);
            } 
            else if (hash.startsWith('#worker/')) {
                const workerId = hash.split('/')[1];
                appElement.innerHTML = ProfilePage.render(workerId);
            }
            else if (hash === '#register') {
                appElement.innerHTML = RegisterPage.render();
            }
            else if (hash === '#admin') {
                appElement.innerHTML = AdminPage.render();
            }

            // Re-init icons and scroll animations
            if (window.lucide) window.lucide.createIcons();
            App.initScrollAnimations();
        }, 100);
    }
};

document.addEventListener('DOMContentLoaded', App.init);
