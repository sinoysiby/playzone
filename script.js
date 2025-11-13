const pageLoader = document.getElementById('pageLoader');
if (pageLoader) {
    document.body.classList.add('overflow-hidden');
    window.addEventListener('load', () => {
        setTimeout(() => {
            pageLoader.classList.add('opacity-0', 'pointer-events-none');
            document.body.classList.remove('overflow-hidden');
            setTimeout(() => pageLoader.remove(), 500);
        }, 2000);
    });
}

// Mobile navigation menu
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuIcon = mobileMenuToggle ? mobileMenuToggle.querySelector('i') : null;

const setMobileMenuState = (open) => {
    if (!mobileMenu || !mobileMenuToggle) return;
    if (open) {
        mobileMenu.classList.remove('hidden', 'opacity-0', 'scale-y-95');
        requestAnimationFrame(() => {
            mobileMenu.classList.add('opacity-100', 'scale-y-100');
        });
    } else {
        mobileMenu.classList.remove('opacity-100', 'scale-y-100');
        mobileMenu.classList.add('opacity-0', 'scale-y-95');
        setTimeout(() => {
            if (mobileMenu.classList.contains('opacity-0')) {
                mobileMenu.classList.add('hidden');
            }
        }, 200);
    }
    mobileMenuToggle.setAttribute('aria-expanded', open.toString());
    if (mobileMenuIcon) {
        mobileMenuIcon.classList.toggle('fa-bars', !open);
        mobileMenuIcon.classList.toggle('fa-xmark', open);
    }
};

if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        const shouldOpen = mobileMenu.classList.contains('hidden') || mobileMenu.classList.contains('opacity-0');
        setMobileMenuState(shouldOpen);
    });

    mobileMenu.querySelectorAll('a').forEach(link =>
        link.addEventListener('click', () => setMobileMenuState(false))
    );

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            setMobileMenuState(false);
        }
    });
}

// Ticket modal controls
const ticketModal = document.getElementById('ticketModal');
const exploreBtn = document.getElementById('exploreBtn');
const modalCloseBtn = document.getElementById('modalClose');

const openTicketModal = () => {
    if (!ticketModal) return;
    ticketModal.classList.remove('hidden');
    ticketModal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
};

const closeTicketModal = () => {
    if (!ticketModal) return;
    ticketModal.classList.add('hidden');
    ticketModal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
};

if (exploreBtn) {
    exploreBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openTicketModal();
    });
}

if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeTicketModal);
}

if (ticketModal) {
    ticketModal.addEventListener('click', (e) => {
        if (e.target === ticketModal) {
            closeTicketModal();
        }
    });
}

const navbar = document.getElementById('navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-opacity-80', 'backdrop-blur-md', 'border-opacity-20');
            navbar.classList.remove('bg-opacity-0', 'backdrop-blur-0', 'border-opacity-0');
        } else {
            navbar.classList.remove('bg-opacity-80', 'backdrop-blur-md', 'border-opacity-20');
            navbar.classList.add('bg-opacity-0', 'backdrop-blur-0', 'border-opacity-0');
        }
    });
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phoneInput = document.getElementById('phone');
        const phone = phoneInput ? phoneInput.value : '';
        const message = document.getElementById('message').value;
        
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.className = 'fixed top-20 right-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg shadow-xl z-50 animate-pulse';
        successMsg.innerHTML = `<i class="fas fa-check-circle mr-3"></i>Thanks ${name}! We'll reach out to ${email} soon.`;
        document.body.appendChild(successMsg);
        
        setTimeout(() => {
            successMsg.remove();
        }, 4000);
        
        contactForm.reset();
    });
}

// Past events carousel
const setupGalleryCarousel = () => {
    const track = document.getElementById('galleryTrack');
    const viewport = document.getElementById('galleryViewport');
    const prevBtn = document.getElementById('galleryPrev');
    const nextBtn = document.getElementById('galleryNext');

    if (!track || !viewport || !prevBtn || !nextBtn) return;

    const items = Array.from(track.querySelectorAll('.gallery-item'));
    if (!items.length) return;

    let index = 0;

    const updateCarousel = () => {
        const itemWidth = items[0].getBoundingClientRect().width;
        const styles = window.getComputedStyle(track);
        const gap = parseFloat(styles.columnGap || styles.gap || 0);
        const viewportWidth = viewport.getBoundingClientRect().width;
        const visibleCount = Math.max(1, Math.round((viewportWidth + gap) / (itemWidth + gap)));
        const maxIndex = Math.max(0, items.length - visibleCount);

        if (index > maxIndex) index = maxIndex;
        if (index < 0) index = 0;

        const translateX = (itemWidth + gap) * index;
        track.style.transform = `translateX(-${translateX}px)`;

        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === maxIndex;
    };

    prevBtn.addEventListener('click', () => {
        index -= 1;
        updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
        index += 1;
        updateCarousel();
    });

    window.addEventListener('resize', () => {
        window.requestAnimationFrame(updateCarousel);
    });

    updateCarousel();
};

setupGalleryCarousel();

// Ticket form submission
const ticketForm = document.getElementById('ticketForm');
if (ticketForm) {
    ticketForm.addEventListener('submit', (e) => {
        e.preventDefault();
        closeTicketModal();

        const successMsg = document.createElement('div');
        successMsg.className = 'fixed top-20 right-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg shadow-xl z-50 animate-pulse';
        successMsg.textContent = 'Thanks! Our concierge will reach out shortly.';
        document.body.appendChild(successMsg);

        setTimeout(() => successMsg.remove(), 3500);
        ticketForm.reset();
    });
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
