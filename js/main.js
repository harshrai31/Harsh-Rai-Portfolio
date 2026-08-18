document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Project Card Filtering
    const filterLinks = document.querySelectorAll('.nav-filters .nav-link');
    const projectCards = document.querySelectorAll('.project-item');
    const featuredCard = document.querySelector('.featured-project-card');

    filterLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all filter links and add to clicked link
            filterLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const filterValue = link.getAttribute('data-filter');

            // Hide/Show Featured Project Card (Only for 'all' and 'nextjs')
            if (featuredCard) {
                if (filterValue === 'all' || filterValue === 'nextjs') {
                    featuredCard.classList.remove('d-none');
                    featuredCard.style.opacity = '1';
                } else {
                    featuredCard.classList.add('d-none');
                }
            }

            projectCards.forEach(card => {
                // If it is 'all', show everything
                if (filterValue === 'all') {
                    fadeIn(card);
                } else {
                    // Check if card contains the class of filterValue
                    if (card.classList.contains(filterValue)) {
                        fadeIn(card);
                    } else {
                        fadeOut(card);
                    }
                }
            });
        });
    });

    // Simple Animation Helpers
    function fadeOut(element) {
        element.style.opacity = '1';
        element.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        element.style.transform = 'scale(0.95)';
        setTimeout(() => {
            element.style.opacity = '0';
            element.classList.add('d-none');
        }, 10);
    }

    // Simple Animation Helpers
    function fadeIn(element) {
        element.classList.remove('d-none');
        element.style.opacity = '0';
        element.style.transform = 'scale(0.95)';
        element.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'scale(1)';
        }, 50);
    }

    // 3. Smooth Scroll to Sections
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .btn-outline-custom[href^="#"], .btn-custom[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#') && targetId.length > 1) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    // Get navbar height
                    const offset = navbar.offsetHeight;
                    const bodyRect = document.body.getBoundingClientRect().top;
                    const elementRect = targetElement.getBoundingClientRect().top;
                    const elementPosition = elementRect - bodyRect;
                    const offsetPosition = elementPosition - offset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile navbar menu if open
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse.classList.contains('show')) {
                        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                        if (bsCollapse) {
                            bsCollapse.hide();
                        }
                    }
                }
            }
        });
    });

    // 4. Form submission handler (Mocking contact submit)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';

            setTimeout(() => {
                alert('Thank you! Your message has been sent successfully. (Demo Only)');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }, 1500);
        });
    }
});
