// ====================================
// MOBILE MENU TOGGLE
// ====================================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-menu a');

// Toggle mobile menu
mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navbar.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navbar.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        mobileMenuToggle.classList.remove('active');
        navbar.classList.remove('active');
    }
});

// ====================================
// CAROUSEL FUNCTIONALITY
// ====================================
const carouselTrack = document.querySelector('.carousel-track');
const carouselSlides = Array.from(document.querySelectorAll('.carousel-slide'));
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');
const indicatorsContainer = document.querySelector('.carousel-indicators');

let currentSlideIndex = 0;
let carouselInterval;

// Create indicators
carouselSlides.forEach((slide, index) => {
    const indicator = document.createElement('div');
    indicator.classList.add('carousel-indicator');
    if (index === 0) indicator.classList.add('active');
    indicator.addEventListener('click', () => goToSlide(index));
    indicatorsContainer.appendChild(indicator);
});

const indicators = Array.from(document.querySelectorAll('.carousel-indicator'));

// Move to specific slide
function goToSlide(index) {
    currentSlideIndex = index;
    const slideWidth = carouselSlides[0].getBoundingClientRect().width;
    carouselTrack.style.transform = `translateX(-${slideWidth * currentSlideIndex}px)`;
    
    // Update indicators
    indicators.forEach(indicator => indicator.classList.remove('active'));
    indicators[currentSlideIndex].classList.add('active');
}

// Next slide
function nextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % carouselSlides.length;
    goToSlide(currentSlideIndex);
}

// Previous slide
function prevSlide() {
    currentSlideIndex = (currentSlideIndex - 1 + carouselSlides.length) % carouselSlides.length;
    goToSlide(currentSlideIndex);
}

// Event listeners for carousel buttons
nextBtn.addEventListener('click', () => {
    nextSlide();
    resetCarouselInterval();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetCarouselInterval();
});

// Auto-play carousel
function startCarousel() {
    carouselInterval = setInterval(nextSlide, 5000);
}

function resetCarouselInterval() {
    clearInterval(carouselInterval);
    startCarousel();
}

// Start carousel on page load
startCarousel();

// Pause carousel on hover
const carouselContainer = document.querySelector('.carousel-container');
carouselContainer.addEventListener('mouseenter', () => {
    clearInterval(carouselInterval);
});

carouselContainer.addEventListener('mouseleave', () => {
    startCarousel();
});

// ====================================
// LIGHTBOX FUNCTIONALITY
// ====================================
const galleryImages = [
    "1st.jpeg",
    "2nd.jpeg",
    "3rd.jpeg",
    "4th.jpeg",
    "5th.jpeg",
    "6th.jpeg",
    "7th.jpeg",
    "8th.jpeg",
    "9th.jpeg",
    "10th.jpeg",
];

let currentLightboxIndex = 0;
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

// Open lightbox
function openLightbox(index) {
    currentLightboxIndex = index;
    lightbox.classList.add('active');
    lightboxImg.src = galleryImages[currentLightboxIndex];
    document.body.style.overflow = 'hidden';
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Change lightbox image
function changeLightboxImage(direction) {
    currentLightboxIndex += direction;
    if (currentLightboxIndex < 0) currentLightboxIndex = galleryImages.length - 1;
    if (currentLightboxIndex >= galleryImages.length) currentLightboxIndex = 0;
    lightboxImg.src = galleryImages[currentLightboxIndex];
}

// Add click events to gallery items
document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
});

// Lightbox button events
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => changeLightboxImage(-1));
lightboxNext.addEventListener('click', () => changeLightboxImage(1));

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', function (e) {
    if (e.target === this) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') changeLightboxImage(-1);
    if (e.key === 'ArrowRight') changeLightboxImage(1);
});

// ====================================
// RENTAL APPLICATION FORM FUNCTIONALITY
// ====================================
const bookingForm = document.getElementById('bookingForm');
const bookingRoomSelect = document.getElementById('booking-room');

// Pre-fill unit type when coming from room cards
document.querySelectorAll('.room-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const roomType = e.target.getAttribute('data-room');
        if (roomType) {
            setTimeout(() => {
                bookingRoomSelect.value = roomType;
            }, 100);
        }
    });
});

// Set minimum date to today
const movedateInput = document.getElementById('booking-movedate');
const today = new Date().toISOString().split('T')[0];
movedateInput.setAttribute('min', today);

// Handle rental application form submission
bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(bookingForm);
    const applicationData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        room: formData.get('room'),
        movedate: formData.get('movedate'),
        employment: formData.get('employment'),
        occupants: formData.get('occupants'),
        idnumber: formData.get('idnumber'),
        message: formData.get('message')
    };
    
    // Format the rental application for WhatsApp
    const whatsappMessage = `*New Rental Application*%0A%0A` +
        `Name: ${applicationData.name}%0A` +
        `Email: ${applicationData.email}%0A` +
        `Phone: ${applicationData.phone}%0A` +
        `Unit Type: ${applicationData.room}%0A` +
        `Preferred Move-in Date: ${applicationData.movedate}%0A` +
        `Employment Status: ${applicationData.employment}%0A` +
        `Number of Occupants: ${applicationData.occupants}%0A` +
        `ID Number: ${applicationData.idnumber}%0A` +
        (applicationData.message ? `Additional Info: ${applicationData.message}` : '');
    
    // Send to WhatsApp
    const whatsappUrl = `https://wa.me/27722796088?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');
    
    // Show success modal
    showModal('Thank you for your rental application! We\'ll review your information and contact you within 24-48 hours to discuss next steps and arrange a viewing.');
    
    // Reset form
    bookingForm.reset();
});

// ====================================
// CONTACT FORM FUNCTIONALITY
// ====================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        message: formData.get('message')
    };
    
    // Format the message for WhatsApp
    const whatsappMessage = `*New Contact Message*%0A%0A` +
        `Name: ${contactData.name}%0A` +
        `Email: ${contactData.email}%0A` +
        (contactData.phone ? `Phone: ${contactData.phone}%0A` : '') +
        `Message: ${contactData.message}`;
    
    // Send to WhatsApp
    const whatsappUrl = `https://wa.me/27722796088?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');
    
    // Show success modal
    showModal('Thank you for contacting us! We\'ll get back to you as soon as possible.');
    
    // Reset form
    contactForm.reset();
});

// ====================================
// SUCCESS MODAL FUNCTIONALITY
// ====================================
const modal = document.getElementById('successModal');
const modalClose = document.querySelector('.modal-close');
const modalMessage = document.getElementById('modalMessage');

function showModal(message) {
    modalMessage.textContent = message;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);

// Close modal when clicking outside
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ====================================
// SMOOTH SCROLL WITH OFFSET FOR FIXED NAVBAR
// ====================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetPosition = target.offsetTop - 100;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ====================================
// RESPONSIVE CAROUSEL RESIZE HANDLER
// ====================================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        goToSlide(currentSlideIndex);
    }, 250);
});

// ====================================
// LAZY LOADING IMAGES (Optional Enhancement)
// ====================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ====================================
// PAGE LOAD ANIMATIONS
// ====================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ====================================
// CONSOLE MESSAGE (Optional)
// ====================================
console.log('%c🏠 AMBROZIA Flats', 'color: #FFD700; font-size: 24px; font-weight: bold;');
console.log('%cWebsite loaded successfully!', 'color: #FFD700; font-size: 14px;');