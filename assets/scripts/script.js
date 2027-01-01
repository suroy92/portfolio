// Mark the nav link for the section on screen
const navLinks = document.querySelectorAll(".nav-link");
// Sections without a nav link, such as the timeline, keep the previous link active
const linkedSections = [...navLinks].map(link => document.querySelector(link.getAttribute("href")));
const updateActiveLink = () => {
    // Find the last section whose top has passed 40% down the viewport
    const line = window.innerHeight * 0.4;
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let active = linkedSections.filter(section => section.getBoundingClientRect().top <= line).pop();
    if (atEnd) active = linkedSections[linkedSections.length - 1];
    navLinks.forEach((link, index) => {
        if (linkedSections[index] === active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
    });
};
window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();

// Theme button. The first theme is set by the inline script in index.html's head.
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

const readSavedTheme = () => {
    try { return localStorage.getItem("theme"); } catch { return null; }
};

const applyTheme = (theme) => {
    root.dataset.theme = theme;
    const label = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
};
applyTheme(root.dataset.theme || "light");

themeToggle.addEventListener("click", () => {
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    try { localStorage.setItem("theme", theme); } catch { /* Storage is blocked: the choice lasts for this visit */ }
});

// Follow the device until the visitor picks a theme
prefersDark.addEventListener("change", () => {
    if (!readSavedTheme()) applyTheme(prefersDark.matches ? "dark" : "light");
});

// Footer year
document.getElementById("footerYear").textContent = new Date().getFullYear();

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