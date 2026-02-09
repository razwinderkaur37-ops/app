// ==========================================
// TELEGRAM BOT CONFIGURATION
// ==========================================
const TELEGRAM_BOT_TOKEN = '8402810862:AAH1q-hAjOaI-i-VPS-plMhLGpjwlcb_EuU';
const TELEGRAM_CHAT_ID = '7118127282';

// ==========================================
// WINDOW LOAD EVENT
// ==========================================
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500);
    }

    initNavigation();
    initScrollEffects();
    initForms();
    initAnimations();
    initPopup();
});

// ==========================================
// NAVIGATION
// ==========================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navbar) return;

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const target = document.getElementById(targetId);
                if (target) {
                    const offset = 80;
                    const targetTop = target.offsetTop - offset;
                    window.scrollTo({
                        top: targetTop,
                        behavior: 'smooth'
                    });
                }

                // Close mobile menu
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    if (mobileMenuBtn) {
                        const icon = mobileMenuBtn.querySelector('i');
                        icon.classList.add('fa-bars');
                        icon.classList.remove('fa-times');
                    }
                }
            }
        });
    });

    // Set active link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage === 'index.html' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ==========================================
// SCROLL EFFECTS
// ==========================================
function initScrollEffects() {
    const scrollTopBtn = document.getElementById('scrollTop');

    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ==========================================
// FORM HANDLING
// ==========================================
function initForms() {
    const forms = document.querySelectorAll('form[data-telegram]');

    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await handleFormSubmit(form);
        });
    });
}

async function handleFormSubmit(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    // Collect form data
    const formData = {};
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        if (input.name) {
            formData[input.name] = input.value;
        }
    });

    const success = await sendToTelegram(formData, form.dataset.formtype || 'Contact Form');

    if (success) {
        // Show success message
        form.style.display = 'none';
        const successMsg = form.parentElement.querySelector('.success-message');
        if (successMsg) {
            successMsg.classList.add('visible');
        } else {
            alert('Thank you! Your enquiry has been submitted successfully. Our counsellor will contact you shortly.');
            form.reset();
            form.style.display = 'block';
        }
    } else {
        alert('There was an error submitting your enquiry. Please try again or contact us directly.');
    }

    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
}

// ==========================================
// TELEGRAM BOT INTEGRATION
// ==========================================
async function sendToTelegram(formData, formType) {
    try {
        let message = `🎓 *New Lead from Global Wings Co Website*\n\n`;
        message += `📋 *Form Type:* ${formType}\n\n`;

        for (const [key, value] of Object.entries(formData)) {
            if (value) {
                const label = key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ');
                message += `*${label}:* ${value}\n`;
            }
        }

        message += `\n⏰ *Submitted:* ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`;

        const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

        const response = await fetch(telegramUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: TELEGRAM_CHAT_ID,
                text: message,
                parse_mode: 'Markdown'
            })
        });

        const result = await response.json();

        if (result.ok) {
            console.log('Message sent to Telegram successfully');
            return true;
        } else {
            console.error('Telegram API error:', result);
            return false;
        }
    } catch (error) {
        console.error('Error sending to Telegram:', error);
        return false;
    }
}

// ==========================================
// ANIMATIONS ON SCROLL
// ==========================================
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.card, .stat-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}


// ==========================================
// POPUP MODAL
// ==========================================
function initPopup() {
    const popup = document.getElementById('leadPopup');
    const popupClose = document.getElementById('popupClose');

    if (!popup) return;

    // Show popup after 5 seconds
    setTimeout(() => {
        // Check if user has already seen the popup in this session
        const popupShown = sessionStorage.getItem('popupShown');

        if (!popupShown) {
            popup.classList.add('active');
            sessionStorage.setItem('popupShown', 'true');
        }
    }, 5000);

    // Close popup on button click
    if (popupClose) {
        popupClose.addEventListener('click', () => {
            popup.classList.remove('active');
        });
    }

    // Close popup on outside click
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            popup.classList.remove('active');
        }
    });

    // Close popup on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popup.classList.contains('active')) {
            popup.classList.remove('active');
        }
    });
}