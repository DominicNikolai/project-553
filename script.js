const projects = [
  {
    id: 1,
    title: 'Silence',
    year: '2021',
    image: 'assets/1.avif'
  },
  {
    id: 2,
    title: 'Resonance',
    year: '2022',
    image: 'assets/2.avif'
  },
  {
    id: 3,
    title: 'Essence',
    year: '2022',
    image: 'assets/3.avif'
  },
  {
    id: 4,
    title: 'Void',
    year: '2023',
    image: 'assets/4.avif'
  },
  {
    id: 5,
    title: 'Presence',
    year: '2023',
    image: 'assets/5.avif'
  },
  {
    id: 6,
    title: 'Flow',
    year: '2024',
    image: 'assets/6.avif'
  },
  {
    id: 7,
    title: 'Clarity',
    year: '2024',
    image: 'assets/7.avif'
  },
  {
    id: 8,
    title: 'Breath',
    year: '2024',
    image: 'assets/8.avif'
  },
  {
    id: 9,
    title: 'Stillness',
    year: '2025',
    image: 'assets/9.avif'
  },
  {
    id: 10,
    title: 'Surrender',
    year: '2025',
    image: 'assets/10.avif'
  }
];

document.addEventListener('DOMContentLoaded', function () {
  const projectsContainer = document.querySelector('.projects-container');
  const backgroundImage = document.getElementById('background-image');

  renderProjects(projectsContainer);
  initialAnimation();
  preloadImages();
  setupHoverEvents(backgroundImage, projectsContainer);
});

function renderProjects(container) {
  projects.forEach(project => {
    const projectItem = document.createElement('div');
    projectItem.classList.add('project-item');
    projectItem.dataset.id = project.id;
    projectItem.dataset.image = project.image;

    projectItem.innerHTML = `
      <div class="project-title">${project.title}</div>
      <div class="project-year">${project.year}</div>
    `;

    container.appendChild(projectItem);
  });
}

function initialAnimation() {
  const projectItems = document.querySelectorAll('.project-item');

  projectItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';

    setTimeout(() => {
      item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, index * 60);
  });
}

function setupHoverEvents(backgroundImage, projectsContainer) {
  const projectItems = document.querySelectorAll('.project-item');
  let currentImage = null;
  let zoomTimeout = null;

  const preloadedImages = {};
  projects.forEach(project => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = project.image;
    preloadedImages[project.id] = img;
  });

  projectItems.forEach(item => {
    item.addEventListener('mouseenter', function () {
      const imageUrl = this.dataset.image;

      if (zoomTimeout) {
        clearTimeout(zoomTimeout);
      }

      backgroundImage.style.transition = 'none';
      backgroundImage.style.transform = 'scale(1.2)';

      backgroundImage.src = imageUrl;
      backgroundImage.style.opacity = '1';

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          backgroundImage.style.transition =
            'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
          backgroundImage.style.transform = 'scale(1.0)';
        });
      });

      currentImage = imageUrl;
    });
  });

  projectsContainer.addEventListener('mouseleave', function () {
    backgroundImage.style.opacity = '0';
    currentImage = null;
  });
}

function preloadImages() {
  projects.forEach(project => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = project.image;
  });
}
