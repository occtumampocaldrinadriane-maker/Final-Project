// Smooth Scrolling for Navigation Links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Lightbox for Gallery Images
const galleryItems = document.querySelectorAll('.g-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

if (lightbox) {
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const bgImage = item.style.backgroundImage;
      const imgSrc = bgImage.slice(5, -2); // Remove 'url("' and '")'
      lightboxImg.src = imgSrc;
      lightbox.classList.remove('hidden');
    });
  });

  lightbox.addEventListener('click', () => {
    lightbox.classList.add('hidden');
  });
}

// Scroll-to-Top Button
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    scrollTopBtn.style.display = window.scrollY > 200 ? 'block' : 'none';
  });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Hover Effects for Skills Cards
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.05)';
    card.style.transition = 'transform 0.3s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1)';
  });
});

// Form Handling for Contact Page
const submitBtn = document.querySelector('.submit-btn');
if (submitBtn) {
  submitBtn.addEventListener('click', () => {
    alert('Form submitted!'); // Debug alert
    // Clear all inputs
    const nameInput = document.querySelector('input[type="text"]');
    const emailInput = document.querySelector('input[type="email"]');
    const commentInput = document.querySelector('textarea');

    if (nameInput) nameInput.value = '';
    if (emailInput) emailInput.value = '';
    if (commentInput) commentInput.value = '';
  });
}