// Navbar scroll opacity
const navEl = document.querySelector("nav");
const updateNavOpacity = () => navEl.classList.toggle("nav-scrolled", window.scrollY > 20);
window.addEventListener("scroll", updateNavOpacity, { passive: true });
updateNavOpacity();

// Active nav link based on scroll position
const navLinks = document.querySelectorAll(".nav-link");
const scrollSections = [...document.querySelectorAll("section[id]")];
const updateActiveLink = () => {
    // Find the last section whose top has passed 40% down the viewport
    const scrollMid = window.scrollY + window.innerHeight * 0.4;
    let active = scrollSections[0];
    for (const sec of scrollSections) {
        if (sec.offsetTop <= scrollMid) active = sec;
    }
    navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === `#${active.id}`));
};
window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();

// Theme Toggle - Three-state (dark → light → auto)
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// SVG paths for icons
const icons = {
    sun: 'M12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6C15.3137 6 18 8.68629 18 12C18 15.3137 15.3137 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16ZM11 1H13V4H11V1ZM11 20H13V23H11V20ZM3.51472 4.92893L4.92893 3.51472L7.05025 5.63604L5.63604 7.05025L3.51472 4.92893ZM16.9497 18.364L18.364 16.9497L20.4853 19.0711L19.0711 20.4853L16.9497 18.364ZM19.0711 3.51472L20.4853 4.92893L18.364 7.05025L16.9497 5.63604L19.0711 3.51472ZM5.63604 16.9497L7.05025 18.364L4.92893 20.4853L3.51472 19.0711L5.63604 16.9497ZM23 11V13H20V11H23ZM4 11V13H1V11H4Z',
    moon: 'M10 7C10 10.866 13.134 14 17 14C18.9584 14 20.729 13.1957 21.9995 11.8995C22 11.933 22 11.9665 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C12.0335 2 12.067 2 12.1005 2.00049C10.8043 3.27098 10 5.04157 10 7ZM4 12C4 16.4183 7.58172 20 12 20C15.0583 20 17.7158 18.2839 19.062 15.7621C18.3945 15.9187 17.7035 16 17 16C12.0294 16 8 11.9706 8 7C8 6.29648 8.08133 5.60547 8.2379 4.938C5.71611 6.28423 4 8.9417 4 12Z',
    auto: 'M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20V4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z'
};

const tooltips = {
    dark: 'Switch to light mode',
    light: 'Switch to auto mode',
    auto: 'Switch to dark mode'
};

const getSystemTheme = () => prefersDark.matches ? 'dark' : 'light';

const setTheme = (mode, skipAnimation = false) => {
    // Add switching animation unless reduced motion
    if (!skipAnimation && !prefersReducedMotion.matches) {
        themeToggle.classList.add('switching');
        setTimeout(() => themeToggle.classList.remove('switching'), 400);
    }

    localStorage.setItem('themeMode', mode);

    let actualTheme;
    if (mode === 'auto') {
        actualTheme = getSystemTheme();
        document.body.className = actualTheme + ' auto';
    } else {
        actualTheme = mode;
        document.body.className = mode;
    }

    // Update icon
    const iconKey = mode === 'auto' ? 'auto' : (mode === 'light' ? 'sun' : 'moon');
    themeIcon.innerHTML = `<path d="${icons[iconKey]}"/>`;

    // Update ARIA
    themeToggle.setAttribute('aria-checked', actualTheme === 'light' ? 'true' : 'false');
    themeToggle.setAttribute('aria-label', `Theme: ${mode}${mode === 'auto' ? ' (currently ' + actualTheme + ')' : ''}`);
    themeToggle.setAttribute('data-tooltip', tooltips[mode]);

    // Update meta color-scheme
    document.documentElement.style.colorScheme = actualTheme;
};

const cycleTheme = () => {
    const currentMode = localStorage.getItem('themeMode') || 'dark';
    const nextMode = currentMode === 'dark' ? 'light' : (currentMode === 'light' ? 'auto' : 'dark');
    setTheme(nextMode);
};

// Initialize theme
const savedMode = localStorage.getItem('themeMode');
const initialMode = savedMode || (prefersDark.matches ? 'dark' : 'light');
setTheme(initialMode, true);

// Click handler
themeToggle.addEventListener('click', cycleTheme);

// Keyboard shortcut: Ctrl+Shift+T
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        cycleTheme();
    }
});

// Listen to system theme changes when in auto mode
prefersDark.addEventListener('change', () => {
    const currentMode = localStorage.getItem('themeMode');
    if (currentMode === 'auto') {
        setTheme('auto', true);
    }
});

// Scroll progress bar
const bar = document.getElementById('scrollbar');
const prog = () => { const s = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight; bar.style.width = `${(s / h) * 100}%`; };
addEventListener('scroll', prog); addEventListener('load', prog);

// Footer year
document.getElementById('footerYear').textContent = new Date().getFullYear();

// Mobile menu toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-open');
        const isOpen = navMenu.classList.contains('mobile-open');
        mobileMenuToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('mobile-open');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            navMenu.classList.remove('mobile-open');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// Contact Form Handler
// ============================================================================
// SETUP INSTRUCTIONS:
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Add an email service (Gmail, Outlook, etc.)
// 3. Create an email template with variables: {{from_name}}, {{from_email}}, {{message}}
// 4. Get your credentials and replace below (publicKey, serviceId, templateId)
// 5. IMPORTANT: In EmailJS Dashboard, enable security:
//    - Restrict to your domain only
//    - Enable reCAPTCHA (optional)
//    - Set rate limits
// ============================================================================

(function () {
    const contactForm = document.querySelector('.contact-form');

    if (!contactForm) return;

    // EmailJS configuration - replace with your credentials
    const EMAILJS_CONFIG = {
        publicKey: 'r2AePUGGm7nheYfl3',      // From Account → API Keys
        serviceId: 'service_0yib5am',       // From Email Services
        templateId: 'template_dibbdzv'      // From Email Templates
    };

    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;

        // Get form data
        const formData = {
            from_name: contactForm.querySelector('input[name="name"]').value,
            from_email: contactForm.querySelector('input[name="email"]').value,
            message: contactForm.querySelector('textarea[name="message"]').value
        };

        // Validate
        if (!formData.from_name || !formData.from_email || !formData.message) {
            showMessage('Please fill in all fields', 'error');
            return;
        }

        // Disable button and show loading
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        showMessage('');

        try {
            // Check if EmailJS is configured
            if (EMAILJS_CONFIG.publicKey === 'YOUR_PUBLIC_KEY') {
                throw new Error('EmailJS not configured. Please follow setup instructions in script.js');
            }

            // Initialize EmailJS if not already done
            if (typeof emailjs === 'undefined') {
                throw new Error('EmailJS library not loaded. Add the script tag to your HTML.');
            }

            // Send email using EmailJS
            const response = await emailjs.send(
                EMAILJS_CONFIG.serviceId,
                EMAILJS_CONFIG.templateId,
                formData,
                EMAILJS_CONFIG.publicKey
            );

            if (response.status === 200) {
                showMessage('Your message was sent. I\'ll reply by email.', 'success');
                contactForm.reset();
            } else {
                throw new Error('Failed to send message');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            showMessage('Your message was not sent. Try again, or email me at supratik1992@gmail.com.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });

    // Show the result under the button. It stays until the next attempt.
    function showMessage(text, type = '') {
        const status = contactForm.querySelector('.form-status');
        status.textContent = text;
        status.className = `form-status ${type}`.trim();
    }
})();