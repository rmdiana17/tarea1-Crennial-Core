// ==========================================
// LOAD DATA FROM JSON FILES
// ==========================================

async function loadProducts() {
    try {
        const response = await fetch('./data/products.json');
        const products = await response.json();
        renderProducts(products);
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

async function loadTestimonials() {
    try {
        const response = await fetch('./data/testimonials.json');
        const testimonials = await response.json();
        renderTestimonials(testimonials);
    } catch (error) {
        console.error('Error loading testimonials:', error);
    }
}

// ==========================================
// RENDER PRODUCTS
// ==========================================

function renderProducts(products) {
    const container = document.getElementById('productsContainer');
    if (!container) return;

    container.innerHTML = products.map(product => `
        <div class="col-lg-4 col-md-6">
            <div class="card product-card">
                <img src="${product.imageUrl}" alt="${product.name}" class="card-img-top" loading="lazy">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.description}</p>
                    <div class="price">${product.price}</div>
                    <button class="btn btn-custom w-100" data-bs-toggle="modal" data-bs-target="#bookModal">
                        ${product.button}
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ==========================================
// RENDER TESTIMONIALS
// ==========================================

function renderTestimonials(testimonials) {
    const container = document.getElementById('testimonialsContainer');
    if (!container) return;

    container.innerHTML = testimonials.map(testimonial => `
        <div class="col-lg-6">
            <div class="testimonial-card">
                <img src="${testimonial.photoUrl}" alt="${testimonial.name}" class="testimonial-avatar" loading="lazy">
                <div class="stars">
                    ${Array(testimonial.rating).fill('<i class="fas fa-star"></i>').join('')}
                </div>
                <p class="mb-3">${testimonial.text}</p>
                <p class="name mb-0">– ${testimonial.name}</p>
            </div>
        </div>
    `).join('');
}

// ==========================================
// FORM VALIDATION
// ==========================================

function setupFormValidation() {
    const forms = document.querySelectorAll('.needs-validation');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (!form.checkValidity()) {
                e.stopPropagation();
            } else {
                handleFormSubmit(form);
            }
            
            form.classList.add('was-validated');
        }, false);
    });
}

function handleFormSubmit(form) {
    const formData = new FormData(form);
    
    // Get form type (contact or booking)
    const isContactForm = form.id === 'contactForm';
    const isBookingForm = form.id === 'bookingForm';
    
    if (isContactForm) {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        console.log('Contact Form Submitted:', { name, email, message });
        showSuccessMessage('Thank you for your message! We will be in touch soon.');
        form.reset();
        form.classList.remove('was-validated');
    } else if (isBookingForm) {
        const bookName = document.getElementById('bookName').value;
        const bookEmail = document.getElementById('bookEmail').value;
        const bookPhone = document.getElementById('bookPhone').value;
        const bookDate = document.getElementById('bookDate').value;
        
        console.log('Booking Form Submitted:', { bookName, bookEmail, bookPhone, bookDate });
        showSuccessMessage('Booking confirmed! Check your email for details.');
        form.reset();
        form.classList.remove('was-validated');
        
        // Close modal after submission
        const modal = bootstrap.Modal.getInstance(document.getElementById('bookModal'));
        if (modal) modal.hide();
    }
}

// ==========================================
// SUCCESS MESSAGE
// ==========================================

function showSuccessMessage(message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show';
    alertDiv.setAttribute('role', 'alert');
    alertDiv.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    // Insert at top of body
    document.body.insertBefore(alertDiv, document.body.firstChild);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// ==========================================
// SMOOTH SCROLL TO SECTION
// ==========================================

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#" or does not start with valid id
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            if (!target) return;
            
            e.preventDefault();
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const navbarToggler = document.querySelector('.navbar-toggler');
                navbarToggler.click();
            }
            
            // Scroll to target
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        });
    });
}

// ==========================================
// NAVBAR ACTIVE STATE ON SCROLL
// ==========================================

function setupNavbarActiveState() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ==========================================
// LAZY LOADING IMAGES
// ==========================================

function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src; // Force reload if needed
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// ==========================================
// INITIALIZE ALL ON DOM READY
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('CrenialCore page loaded successfully!');
    
    // Load dynamic content
    loadProducts();
    loadTestimonials();
    
    // Setup interactions
    setupFormValidation();
    setupSmoothScroll();
    setupNavbarActiveState();
    setupLazyLoading();
    
    // Log page info
    console.log('All features initialized');
});

// ==========================================
// UTILITY: SCROLL TO TOP BUTTON
// ==========================================

function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-chevron-up"></i>';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: #8B5A3C;
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 999;
        transition: all 0.3s ease;
        font-size: 1.2rem;
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'flex';
        } else {
            button.style.display = 'none';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    button.addEventListener('mouseover', () => {
        button.style.backgroundColor = '#A0644E';
        button.style.transform = 'scale(1.1)';
    });
    
    button.addEventListener('mouseout', () => {
        button.style.backgroundColor = '#8B5A3C';
        button.style.transform = 'scale(1)';
    });
}

// Initialize scroll to top button after DOM ready
document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// ==========================================
// ANALYTICS & TRACKING (Optional)
// ==========================================

function trackPageEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);
    // You can integrate with Google Analytics or other tracking services here
}

// Track page load
document.addEventListener('DOMContentLoaded', () => {
    trackPageEvent('page_load', { url: window.location.href });
});

// Track button clicks
document.addEventListener('click', (e) => {
    if (e.target.closest('.btn-custom')) {
        trackPageEvent('button_click', { buttonText: e.target.textContent });
    }
});
