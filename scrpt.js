document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link-container a');

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${id}`) {
        link.classList.add('active');
      }
    });
  };


  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -30% 0px',
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href').substring(1);
      setActiveLink(targetId);
    });
  });
});

const projects = [
  {
    title: 'Grammarly Email Template',
    label: 'Grammarly',
    img: '/assets/Grammarly 2.png',
    tech: 'Table-based HTML, Inline CSS, Responsive Design',
    description: 'Responsive email layout tested across major email clients.',
    live: 'https://oteikwu1.github.io/gramarly/',
    repo: 'https://github.com/oteikwu1/gramarly',
    rendering: '/projects/grammarly.html',
  },
  {
    title: 'E-commerce Amp Email',
    label: 'Amp Email',
    img: '/assets/Amp (1).png',
    tech: 'Table-based HTML, Inline CSS, AmpScript',
    description:
      'Responsive email layout tested on on AMP playground across major email clients.',
    live: 'https://oteikwu1.github.io/amp-email/amp.html',
    repo: 'https://github.com/oteikwu1/amp-email',
    rendering: '/projects/amp.html',
  },
  {
    title: 'E-commerce promotional Email',
    label: 'Promotional Email',
    img: '/assets/E-commerce.png',
    tech: 'Table-based HTML, & Inline CSS',
    description: 'Responsive email layout tested across major email clients.',
    live: 'https://oteikwu1.github.io/e-commerce-email/',
    repo: 'https://github.com/oteikwu1/e-commerce-email',
    rendering: 'https://oteikwu1.github.io/e-commerce-email/rendering.html',
  },
  {
    title: 'Order Confirmation Email',
    label: 'Order Confirmation',
    img: '/assets/order-confirmation.png',
    tech: 'Table-based HTML, Inline CSS',
    description: 'Responsive email layout tested across major email clients.',
    live: 'https://oteikwu1.github.io/order-confirmation/',
    repo: ' https://oteikwu1.github.io/order-confirmation/',
    rendering: 'https://oteikwu1.github.io/order-confirmation/rendering.html',
  },
  {
    title: 'E-commerce abandoned cart Email',
    label: 'Abandoned Cart',
    img: '/assets/abandone-cart-flow.png',
    tech: 'Table-based HTML, Inline CSS & Klaviyo',
    description: 'Responsive email layout tested across major email clients.',
    live: 'https://oteikwu1.github.io/abandoned-cart3/',
    repo: 'https://github.com/oteikwu1/abandoned-cart3',
    rendering: '/projects/abadone-cart.html',
  },
];

const grid = document.getElementById('projects-grid');
const modal = document.getElementById('project-modal');
const closeModalBtn = document.getElementById('close-modal');

const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalTech = document.getElementById('modal-tech');
const modalDesc = document.getElementById('modal-description');
const modalLive = document.getElementById('modal-live');
const modalRepo = document.getElementById('modal-repo');
const renderingModal = document.getElementById('modal-rendering');
const modalLabel = document.getElementById('modal-label');

const label = document.createElement('p');
label.className = 'card-label';

function openProjectModal(project) {
  modalImg.src = project.img;
  modalImg.alt = `${project.title} preview`;
  modalTitle.textContent = project.title;
  modalTech.textContent = `Built with: ${project.tech}`;
  modalDesc.textContent = project.description;
  modalLive.href = project.live;
  modalRepo.href = project.repo;
  renderingModal.href = project.rendering
  modal.showModal();
}

projects.forEach((project) => {
  const card = document.createElement('div');
  card.className = 'email-img';
  card.tabIndex = 0;

  const img = document.createElement('img');
  img.src = project.img;
  img.alt = project.label;

  const label = document.createElement('p');
  label.textContent = project.label;

  const viewBtn = document.createElement('button');
  viewBtn.type = 'button';
  viewBtn.className = 'view-btn';
  viewBtn.textContent = 'View';

  card.append(img, label, viewBtn);
  card.addEventListener('click', () => openProjectModal(project));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProjectModal(project);
    }
  });

  grid.appendChild(card);
});

closeModalBtn.addEventListener('click', () => modal.close());

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

const text = 'oteikwu godfrey';

const letterDelay = 110;
const pauseDuration = 2000;

const container = document.getElementById('name-display');

function runLoop() {
  container.innerHTML = '';

  const spans = [...text].map((char) => {
    const span = document.createElement('span');

    span.textContent = char;
    span.className = 'char';

    container.appendChild(span);

    return span;
  });

  spans.forEach((span, index) => {
    setTimeout(() => {
      span.classList.add('visible');
    }, index * letterDelay);
  });

  const revealDuration = spans.length * letterDelay + 300;

  setTimeout(() => {
    spans.forEach((span) => {
      span.classList.remove('visible');
    });

    setTimeout(runLoop, 550);
  }, revealDuration + pauseDuration);
}

runLoop();
