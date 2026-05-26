const whatsappNumber = '573118253267';
const whatsappBase = `https://wa.me/${whatsappNumber}`;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      } else {
        entry.target.classList.remove('in-view');
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll('.animate-on-scroll').forEach((section) => {
  observer.observe(section);
});

const heroImages = Array.from(document.querySelectorAll('.product-card'))
  .map((card) => card.dataset.img)
  .filter(Boolean);
const heroSlide = document.getElementById('heroSlide');
let heroIndex = 0;

function showHeroImage(index) {
  if (!heroSlide) return;
  heroSlide.style.backgroundImage = `url('${heroImages[index]}')`;
  heroSlide.classList.add('active');
}

function cycleHeroImages() {
  if (!heroImages.length || !heroSlide) return;
  heroSlide.classList.remove('active');
  setTimeout(() => {
    heroIndex = (heroIndex + 1) % heroImages.length;
    showHeroImage(heroIndex);
  }, 450);
}

if (heroImages.length && heroSlide) {
  showHeroImage(heroIndex);
  setInterval(cycleHeroImages, 3000);
}

const filterButtons = document.querySelectorAll('.filter-button');
const categoryBlocks = document.querySelectorAll('.category[data-category]');

function setCatalogFilter(filter) {
  filterButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === filter);
  });

  categoryBlocks.forEach((block) => {
    const category = block.dataset.category;
    const cards = Array.from(block.querySelectorAll('.product-card'));

    block.classList.toggle('hidden', filter !== 'preview' && category !== filter);

    if (filter === 'preview') {
      cards.forEach((card, index) => {
        card.classList.toggle('preview-hidden', index >= 2);
      });
    } else {
      cards.forEach((card) => {
        card.classList.remove('preview-hidden');
      });
    }
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setCatalogFilter(button.dataset.filter);
  });
});

setCatalogFilter('preview');

const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialSlides = testimonialTrack ? Array.from(testimonialTrack.children) : [];
let testimonialOffset = 0;
let testimonialScrollWidth = 0;
let testimonialAnimationId;

function initTestimonialCarousel() {
  if (!testimonialTrack || !testimonialSlides.length) return;
  const computedGap = parseFloat(getComputedStyle(testimonialTrack).gap) || 0;
  const slideWidth = testimonialSlides[0].getBoundingClientRect().width + computedGap;
  testimonialSlides.forEach((slide) => {
    testimonialTrack.appendChild(slide.cloneNode(true));
  });
  testimonialScrollWidth = slideWidth * testimonialSlides.length;
  testimonialTrack.style.transform = 'translateX(0)';

  let lastTimestamp;
  const speed = 0.03;

  const step = (timestamp) => {
    if (lastTimestamp === undefined) lastTimestamp = timestamp;
    const delta = timestamp - lastTimestamp;
    lastTimestamp = timestamp;
    testimonialOffset = (testimonialOffset + delta * speed) % testimonialScrollWidth;
    testimonialTrack.style.transform = `translateX(-${testimonialOffset}px)`;
    testimonialAnimationId = requestAnimationFrame(step);
  };

  testimonialAnimationId = requestAnimationFrame(step);
}

window.addEventListener('load', initTestimonialCarousel);

document.querySelectorAll('.product-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      return;
    }
    openProductModal(card);
  });
});

const modal = document.getElementById('productModal');
const modalImage = document.querySelector('.modal-image');
const modalTitle = document.querySelector('.modal-title');
const modalDesc = document.querySelector('.modal-desc');
const modalPrice = document.querySelector('.modal-price');
const modalBuy = document.querySelector('.modal-buy');
const modalClose = document.querySelector('.modal-close');

function openProductModal(card) {
  const title = card.dataset.title || 'Producto Kiwi';
  const description = card.dataset.description || 'Detalles del producto.';
  const price = card.dataset.price || '';
  const src = card.dataset.img || card.querySelector('img')?.src;
  const message = `Hola Kiwi, quiero la ${encodeURIComponent(title)}`;

  modalImage.src = src;
  modalImage.alt = title;
  modalTitle.textContent = title;
  modalDesc.textContent = description;
  modalPrice.textContent = price;
  modalBuy.href = `${whatsappBase}?text=${message}`;
  modalBuy.textContent = 'Comprar ahora por WhatsApp';

  modal.classList.add('open');
  document.body.classList.add('modal-open');
}

function closeProductModal() {
  modal.classList.remove('open');
  document.body.classList.remove('modal-open');
}

modalClose.addEventListener('click', closeProductModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeProductModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('open')) {
    closeProductModal();
  }
});

const backToTopButton = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
  if (!backToTopButton) return;
  if (window.scrollY > 320) {
    backToTopButton.classList.add('visible');
  } else {
    backToTopButton.classList.remove('visible');
  }
});

if (backToTopButton) {
  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
