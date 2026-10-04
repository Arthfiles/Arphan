const content = {
  support: {
    title: "Support Arphan",
    text: "In the real platform, supporters could explore approved programs, contribute through secure channels, and receive transparent impact reporting. Funding would never influence child placement or safeguarding decisions.",
    button: "Partnership form"
  },
  program: {
    title: "Arphan Future",
    text: "A future program could connect children with education, technology, sports, arts, mentors, scholarships and career exploration — always age-appropriate and professionally supervised.",
    button: "View program map"
  },
  family: {
    title: "Family Portal",
    text: "A family portal can support identity verification, eligibility checks, safeguarding processes and compliance with applicable adoption and child-protection law while protecting sensitive child information.",
    button: "Understand the process"
  },
  safety: {
    title: "Safeguarding workflow",
    text: "Private concern → safety assessment → authorized professional review → escalation where required → action → documented resolution. AI may assist administration, but critical safeguarding decisions remain under qualified human oversight.",
    button: "Open safeguarding guide"
  },
  education: {
    title: "Learning dashboard",
    text: "The future dashboard could track learning goals, quiz results, skills, resources, attendance and opportunities while minimizing sensitive data exposure.",
    button: "Explore learning"
  }
};

const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
const dustLayer = document.getElementById('dust-layer');
const heroVisual = document.getElementById('hero-visual');
const heroPhoto = document.getElementById('hero-photo');
const navbar = document.querySelector('.navbar');
const brandLink = document.querySelector('.brand[href="#home"]');

if (navbar) {
  const updateNavState = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  updateNavState();
  window.addEventListener('scroll', updateNavState, { passive: true });
}

if (brandLink) {
  brandLink.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (history.pushState) {
      history.pushState(null, '', '#home');
    }
  });
}

if (heroPhoto) {
  heroPhoto.src = 'image/eb7f1cab10964a4f9d22daec1e06697e.jpg';
}

const supportTriggers = document.querySelectorAll('.nav-btn, .secondary[href="Supportarphan.html"], .primary[href="Supportarphan.html"], button[onclick*="support"], a[href="Supportarphan.html"]');
supportTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    if (trigger.tagName === 'BUTTON') {
      event.preventDefault();
    }
    window.location.href = 'Supportarphan.html';
  });
});

if (heroVisual) {
  heroVisual.addEventListener('pointermove', (event) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 18;
    const rotateX = (0.5 - y) * 18;

    heroVisual.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    heroVisual.querySelector('.photo-shell').style.transform = `translateZ(36px) scale(1.02)`;
    heroVisual.querySelector('.photo-shell img').style.transform = `scale(1.18) translate(${(x - 0.5) * 20}px, ${(y - 0.5) * 16}px)`;
  });

  heroVisual.addEventListener('pointerleave', () => {
    heroVisual.style.transform = 'rotateX(0deg) rotateY(0deg)';
    heroVisual.querySelector('.photo-shell').style.transform = 'translateZ(30px)';
    heroVisual.querySelector('.photo-shell img').style.transform = 'scale(1.12)';
  });
}

if (window.matchMedia('(pointer: fine)').matches) {
  const textElements = 'h1, h2, h3, p, span, strong, em, .eyebrow, .section-label';
  const buttonElements = 'a, button, .primary, .secondary, .nav-btn, .close';

  const resetCursorState = () => {
    ring.classList.remove('hover', 'text-hover', 'button-hover');
  };

  document.addEventListener('pointermove', (event) => {
    const { clientX, clientY } = event;
    dot.style.left = `${clientX}px`;
    dot.style.top = `${clientY}px`;
    ring.style.left = `${clientX}px`;
    ring.style.top = `${clientY}px`;

    if (dustLayer) {
      const particles = dustLayer.querySelectorAll('.dust-particle');
      particles.forEach((particle) => {
        const rect = particle.getBoundingClientRect();
        const dx = clientX - (rect.left + rect.width / 2);
        const dy = clientY - (rect.top + rect.height / 2);
        const distance = Math.hypot(dx, dy);

        if (distance < 160) {
          particle.style.opacity = '1';
          particle.style.filter = 'blur(0.2px)';
          const pushX = (dx / distance) * 12;
          const pushY = (dy / distance) * 12;
          particle.style.transform = `translate(${pushX}px, ${pushY}px)`;
        } else {
          particle.style.opacity = '.45';
          particle.style.filter = 'blur(0)';
          particle.style.transform = 'translate(0, 0)';
        }
      });
    }
  });

  if (dustLayer) {
    const particleCount = 26;
    for (let i = 0; i < particleCount; i += 1) {
      const particle = document.createElement('span');
      particle.className = 'dust-particle';
      const size = Math.random() * 5 + 2;
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const dx = (Math.random() - 0.5) * 28;
      const dy = (Math.random() - 0.5) * 28;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${left}%`;
      particle.style.top = `${top}%`;
      particle.style.setProperty('--dx', `${dx}px`);
      particle.style.setProperty('--dy', `${dy}px`);
      particle.style.animationDelay = `${Math.random() * 4}s`;
      particle.style.animationDuration = `${Math.random() * 5 + 6}s`;
      dustLayer.appendChild(particle);
    }
  }

  document.querySelectorAll(textElements).forEach((element) => {
    element.addEventListener('pointerenter', () => {
      ring.classList.remove('hover', 'button-hover');
      ring.classList.add('text-hover');
    });

    element.addEventListener('pointerleave', () => {
      resetCursorState();
    });
  });

  document.querySelectorAll(buttonElements).forEach((element) => {
    element.addEventListener('pointerenter', () => {
      ring.classList.remove('hover', 'text-hover');
      ring.classList.add('button-hover');
    });

    element.addEventListener('pointerleave', () => {
      resetCursorState();
    });
  });

  document.addEventListener('pointerleave', () => {
    resetCursorState();
  });
}

function openModal(type){
  const x = content[type] || content.support;
  document.getElementById('modal-content').innerHTML =
    `<p class="eyebrow">ARPHAN</p><h2>${x.title}</h2><p>${x.text}</p><button class="primary" onclick="closeModal()">Continue →</button>`;
  document.getElementById('modal').classList.add('open');
}
function closeModal(e){
  if(!e || e.target.id === 'modal' || e.target.classList.contains('close')) {
    document.getElementById('modal').classList.remove('open');
  }
}
function scrollToSection(id){ document.getElementById(id).scrollIntoView({behavior:'smooth'}); }
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });
