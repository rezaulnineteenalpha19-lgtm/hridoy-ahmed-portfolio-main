const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '×' : '☰';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Add your uploaded files to the matching folders, then add their details here.
const galleryItems = [
  { title: 'My Profile', category: 'Personal', image: 'profile-photo.jpeg' }
];

const projectItems = [
  // Example: { title: 'Social Media Poster', description: 'A poster design made by me.', image: 'assets/projects/poster.jpg', link: '' }
];

const videoItems = [
  // Example: { title: 'My Editing Reel', description: 'A short video edited by me.', url: 'assets/videos/my-reel.mp4' }
];

const certificateItems = [
  // Example: { title: 'Course Certificate', description: 'Certificate PDF', file: 'assets/certificates/course-certificate.pdf' }
];

function renderCards(containerId, items, type) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (!items.length) {
    container.innerHTML = '<div class="empty-state"><span>＋</span><p>Coming soon — I will add my work here.</p></div>';
    return;
  }

  items.forEach(item => {
    const card = document.createElement('article');
    card.className = 'portfolio-card';

    if (type === 'gallery' || (type === 'project' && item.image)) {
      const image = document.createElement('img');
      image.src = item.image;
      image.alt = item.title;
      image.loading = 'lazy';
      card.appendChild(image);
    } else if (type === 'video') {
      const media = document.createElement('video');
      media.src = item.url;
      media.controls = true;
      media.preload = 'metadata';
      card.appendChild(media);
    } else {
      const icon = document.createElement('div');
      icon.className = 'file-preview';
      icon.textContent = type === 'certificate' ? 'PDF' : '✦';
      card.appendChild(icon);
    }

    const details = document.createElement('div');
    details.className = 'portfolio-card-content';
    const heading = document.createElement('h3');
    heading.textContent = item.title;
    details.appendChild(heading);
    if (item.description) {
      const description = document.createElement('p');
      description.textContent = item.description;
      details.appendChild(description);
    }
    if (type === 'certificate' && item.file) {
      const link = document.createElement('a');
      link.className = 'text-link';
      link.href = item.file;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'View certificate →';
      details.appendChild(link);
    }
    if (type === 'project' && item.link) {
      const link = document.createElement('a');
      link.className = 'text-link';
      link.href = item.link;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'View project →';
      details.appendChild(link);
    }
    card.appendChild(details);
    container.appendChild(card);
  });
}

renderCards('galleryGrid', galleryItems, 'gallery');
renderCards('projectGrid', projectItems, 'project');
renderCards('videoGrid', videoItems, 'video');
renderCards('certificateGrid', certificateItems, 'certificate');

// Show the CV download button only after the PDF has been added to the repository.
const cvLink = document.getElementById('cvDownload');
if (cvLink) {
  fetch(cvLink.href, { method: 'HEAD' })
    .then(response => { if (response.ok) cvLink.hidden = false; })
    .catch(() => {});
}
