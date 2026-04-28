document.addEventListener("DOMContentLoaded", () => {
  /* ================= 1. Cursor Personalizado ================= */
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorOutline = document.querySelector(".cursor-outline");
  const linksAndButtons = document.querySelectorAll("a, button, .card-3d");

  window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Ponto segue exatamente o mouse
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Contorno segue com efeito de atraso suave
    cursorOutline.animate(
      { left: `${posX}px`, top: `${posY}px` },
      { duration: 500, fill: "forwards" },
    );
  });

  // Efeito hover para o cursor em links e cards
  linksAndButtons.forEach((el) => {
    el.addEventListener("mouseenter", () =>
      cursorOutline.classList.add("hover"),
    );
    el.addEventListener("mouseleave", () =>
      cursorOutline.classList.remove("hover"),
    );
  });

  /* ================= 2. Navbar com Blur ao Rolar ================= */
  const header = document.querySelector("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  /* ================= 3. Efeito de Digitação (Typewriter) ================= */
  const textToType = "Sobre Mim";
  const typingElement = document.getElementById("typewriter");
  if (typingElement) {
    let charIndex = 0;
    function typeWriter() {
      if (charIndex < textToType.length) {
        typingElement.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 150);
      }
    }
    setTimeout(typeWriter, 500); // Aguarda meio segundo antes de iniciar
  }

  /* ================= 4. Fundo de Partículas (Canvas) ================= */
  const canvas = document.getElementById("hero-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let particlesArray = [];

    function setCanvasSize() {
      const section = canvas.parentElement;
      canvas.width = section.offsetWidth;
      canvas.height = section.offsetHeight;
    }
    setCanvasSize();
    window.addEventListener("resize", () => {
      setCanvasSize();
      initParticles();
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.fillStyle = "rgba(79, 142, 247, 0.6)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      const numberOfParticles = (canvas.width * canvas.height) / 8000;
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
        // Conecta partículas próximas com uma linha
        for (let j = i; j < particlesArray.length; j++) {
          const dx = particlesArray[i].x - particlesArray[j].x;
          const dy = particlesArray[i].y - particlesArray[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(79, 142, 247, ${0.1 - distance / 1200})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
            ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateParticles);
    }
    initParticles();
    animateParticles();
  }

  /* ================= 5. Cards com efeito 3D Hover ================= */
  const cards3d = document.querySelectorAll(".card-3d");
  cards3d.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -15; // Intensidade Eixo X
      const rotateY = ((x - centerX) / centerX) * 15; // Intensidade Eixo Y

      card.style.transform = `perspective(1000px) scale(1.03) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(1000px) scale(1) rotateX(0) rotateY(0)";
    });
  });

  /* ================= 6. Scroll Reveal Observer ================= */
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  /* ================= 7. Contador de Números Animado ================= */
  const counters = document.querySelectorAll(".counter");
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = +entry.target.getAttribute("data-target");
          animateCounter(entry.target, target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );
  counters.forEach((counter) => counterObserver.observe(counter));

  function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.innerText = target.toLocaleString("pt-BR") + "+";
        clearInterval(timer);
      } else {
        element.innerText = Math.ceil(current).toLocaleString("pt-BR");
      }
    }, 20);
  }
});
