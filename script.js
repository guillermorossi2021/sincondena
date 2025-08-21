// Espera a que el DOM esté completamente cargado y la página lista
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    preloader.classList.add("hidden");
    // Elimina el preloader del DOM después de la animación
    setTimeout(() => {
        preloader.style.display = "none";
    }, 500);

    // Navbar scroll effect y menú móvil
    const nav = document.getElementById("nav");
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            nav.classList.add("scrolled");
        } else {
            nav.classList.remove("scrolled");
        }
    });

    navToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        const icon = navToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    document.querySelectorAll('.links a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
                navToggle.querySelector('i').classList.remove('fa-times');
                navToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // Animación de entrada de secciones al hacer scroll (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // Efecto Parallax para el HERO
    const hero = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        hero.style.backgroundPositionY = `-${scrollPosition * 0.5}px`;
    });

    // Dynamic shows
    const shows = [
        { fecha: "30 Ago 2025", lugar: "Teatro Rock Sur, Buenos Aires" },
        { fecha: "15 Sep 2025", lugar: "Sala Fuego, Córdoba" },
        { fecha: "12 Oct 2025", lugar: "Festival Metal, Rosario" }
    ];
    const showsDiv = document.getElementById("shows");
    if (showsDiv) {
        shows.forEach(s => {
            const div = document.createElement("div");
            div.className = "show";
            div.innerHTML = `<div><strong>${s.fecha}</strong></div><div>${s.lugar}</div>`;
            showsDiv.appendChild(div);
        });
    }

    // Footer year
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Contact form (fake submit)
    const form = document.getElementById("form");
    if (form) {
        form.addEventListener("submit", e => {
            e.preventDefault();
            alert("Gracias por tu mensaje. ¡Nos pondremos en contacto pronto!");
            form.reset();
        });
    }

    // Sparks animation
    const canvas = document.getElementById("sparks");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        class Spark {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 2;
                this.vy = (Math.random() - 0.5) * 2;
                this.size = Math.random() * 2 + 1;
                this.alpha = Math.random();
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(209,31,47,${this.alpha})`;
                ctx.fill();
            }
        }

        const sparks = Array.from({ length: 100 }, () => new Spark());
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            sparks.forEach(s => { s.update(); s.draw(); });
            requestAnimationFrame(animate);
        }
        animate();
        window.addEventListener("resize", () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    // Lightbox para la galería
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-btn');

    galleryItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            lightbox.style.display = 'block';
            lightboxImg.src = item.dataset.src;
        });
    });

    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });

});