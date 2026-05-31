document.addEventListener('DOMContentLoaded', () => {
    // Navigation Toggle for Mobile
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
                burger.classList.remove('toggle');
            }
        });
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');

            // Basic validation
            if (!name || !email) {
                alert('Please fill in all required fields.');
                return;
            }

            // Success message (Mock submission)
            alert(`Thank you, ${name}! Your inquiry for the Hawaii Yoga Retreat has been received. We will contact you at ${email} shortly.`);
            contactForm.reset();
        });
    }

    // Scroll reveal (Optional but nice)
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const triggerBottom = window.innerHeight / 5 * 4;

        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop < triggerBottom) {
                section.classList.add('show');
            }
        });
    });
});

/* CSS for reveal if needed, though not strictly required by task */
// Add this to style.css if you want reveal animations
// section { opacity: 0; transform: translateY(20px); transition: all 0.6s ease-out; }
// section.show { opacity: 1; transform: translateY(0); }
