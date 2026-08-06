document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  const progressBar = document.getElementById('scroll-progress');
  const toggleTheme = document.getElementById('theme-toggle');
  const scrollTopBtn = document.getElementById('scroll-top');
  const heroSection = document.querySelector('.hero-section');
  const heroVisual = document.querySelector('.hero-visual');
  const profileCard = document.querySelector('.profile-card');
  const typewriterEl = document.getElementById('typewriter');
  const counters = document.querySelectorAll('.counter');
  const particles = document.getElementById('particles');

  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 800);
  });

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${percent}%`;
    scrollTopBtn.classList.toggle('show', scrollTop > 400);

    if (heroSection && heroVisual) {
      const start = heroSection.offsetTop;
      const end = start + heroSection.offsetHeight;
      const rawProgress = (scrollTop - start) / Math.max(end - start, 1);
      const progress = Math.min(Math.max(rawProgress, 0), 1);
      const isMobile = window.innerWidth <= 768;
      const easedProgress = 1 - Math.pow(1 - progress, 2);
      const mobileFactor = isMobile ? 0.45 : 1;
      const moveX = easedProgress * 28 * mobileFactor;
      const moveY = -easedProgress * 50 * mobileFactor;
      const scale = 1 - easedProgress * (isMobile ? 0.04 : 0.06);
      heroVisual.style.position = isMobile ? 'relative' : progress > 0.08 ? 'fixed' : 'relative';
      if (isMobile) {
        heroVisual.style.top = '';
        heroVisual.style.right = '';
        heroVisual.style.left = '';
      } else {
        heroVisual.style.top = progress > 0.08 ? '150px' : '';
        heroVisual.style.right = progress > 0.08 ? '24px' : '';
        heroVisual.style.left = progress > 0.08 ? 'auto' : '';
      }
      heroVisual.style.zIndex = '10';
      heroVisual.style.opacity = '1';
      heroVisual.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(${scale})`;
    }

    if (profileCard && heroSection) {
      const progress = Math.min(Math.max((window.scrollY - heroSection.offsetTop) / Math.max(heroSection.offsetHeight, 1), 0), 1);
      profileCard.classList.toggle('is-mini', progress > 0.25);
    }
  }

  window.addEventListener('scroll', updateScrollProgress);
  updateScrollProgress();

  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    toggleTheme.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }

  toggleTheme.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    toggleTheme.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  });

  const words = ['Tecnólogo en Desarrollo de Software', 'Estudiante Universitario', 'Aventurero en Montaña'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const word = words[wordIndex];
    if (!isDeleting) {
      charIndex++;
      typewriterEl.textContent = word.slice(0, charIndex);
      if (charIndex === word.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1200);
        return;
      }
    } else {
      charIndex--;
      typewriterEl.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(typeLoop, isDeleting ? 45 : 90);
  }

  typeLoop();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        let start = 0;
        const frame = () => {
          start += Math.ceil(target / 40);
          if (start >= target) {
            el.textContent = target;
            return;
          }
          el.textContent = start;
          requestAnimationFrame(frame);
        };
        frame();
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((counter) => observer.observe(counter));

  for (let i = 0; i < 24; i++) {
    const dot = document.createElement('span');
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.animationDelay = `${Math.random() * 8}s`;
    dot.style.opacity = Math.random() * 0.7;
    particles.appendChild(dot);
  }

  const card3D = document.querySelectorAll('.card-3d, .profile-card');
  card3D.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 10;
      const rotateX = ((y / rect.height) - 0.5) * -10;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  AOS.init({ duration: 800, once: true, offset: 80 });

  new Swiper('.projects-slider', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    breakpoints: {
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }
  });
});
