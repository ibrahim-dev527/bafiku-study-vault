/* ===================================
   ATU PAST QUESTIONS - MAIN JAVASCRIPT
   Mr. Bafiku for SRC President
   =================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    /* ===================================
       MOBILE MENU FUNCTIONALITY
       =================================== */
    const hamburger = document.querySelector('.hamburger');
    const sideMenu = document.querySelector('.side-menu');
    const closeMenu = document.querySelector('.close-menu');
    const body = document.body;
    
    // Open side menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            sideMenu.classList.add('active');
            hamburger.classList.add('active'); // Add active class for animation
            
            // Add overlay to body
            const overlay = document.createElement('div');
            overlay.className = 'menu-overlay';
            overlay.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1999;';
            body.appendChild(overlay);
            
            // Close menu when clicking overlay
            overlay.addEventListener('click', function() {
                sideMenu.classList.remove('active');
                hamburger.classList.remove('active'); // Remove active class
                overlay.remove();
            });
        });
    }
    
    // Close side menu
    if (closeMenu) {
        closeMenu.addEventListener('click', function() {
            sideMenu.classList.remove('active');
            hamburger.classList.remove('active'); // Remove active class
            const overlay = document.querySelector('.menu-overlay');
            if (overlay) overlay.remove();
        });
    }
    
    /* ===================================
       SETTINGS TOGGLE IN SIDE MENU
       =================================== */
    const settingsToggle = document.querySelector('.settings-toggle');
    const settingsContent = document.querySelector('.settings-content');
    
    if (settingsToggle) {
        settingsToggle.addEventListener('click', function() {
            settingsContent.classList.toggle('active');
            const arrow = settingsToggle.querySelector('.arrow');
            if (arrow) {
                arrow.style.transform = settingsContent.classList.contains('active') 
                    ? 'rotate(180deg)' 
                    : 'rotate(0deg)';
            }
        });
    }
    
    /* ===================================
       DARK MODE FUNCTIONALITY
       =================================== */
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    // Check if dark mode preference is saved
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
        if (darkModeToggle) darkModeToggle.checked = true;
    }
    
    // Toggle dark mode
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', function() {
            if (this.checked) {
                body.classList.add('dark-mode');
                localStorage.setItem('darkMode', 'enabled');
            } else {
                body.classList.remove('dark-mode');
                localStorage.setItem('darkMode', 'disabled');
            }
        });
    }
    
    /* ===================================
       HERO SLIDER FUNCTIONALITY
       =================================== */
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.slider-control.prev');
    const nextBtn = document.querySelector('.slider-control.next');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    let slideInterval;
    
    // Function to show a specific slide
    function showSlide(n) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Handle slide wrapping
        if (n >= slides.length) currentSlide = 0;
        if (n < 0) currentSlide = slides.length - 1;
        
        // Add active class to current slide and indicator
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }
    
    // Next slide
    function nextSlide() {
        currentSlide++;
        showSlide(currentSlide);
    }
    
    // Previous slide
    function prevSlide() {
        currentSlide--;
        showSlide(currentSlide);
    }
    
    // Auto slide every 5 seconds
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    // Stop auto slide
    function stopSlideShow() {
        clearInterval(slideInterval);
    }
    
    // Event listeners for slider controls
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopSlideShow();
            nextSlide();
            startSlideShow();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopSlideShow();
            prevSlide();
            startSlideShow();
        });
    }
    
    // Indicator click events
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            stopSlideShow();
            currentSlide = index;
            showSlide(currentSlide);
            startSlideShow();
        });
    });
    
    // Start the slideshow if slides exist
    if (slides.length > 0) {
        startSlideShow();
    }
    
    // Pause slideshow on hover
    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
        heroSlider.addEventListener('mouseenter', stopSlideShow);
        heroSlider.addEventListener('mouseleave', startSlideShow);
    }
    
    /* ===================================
       SMOOTH SCROLLING FOR NAVIGATION
       =================================== */
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only prevent default for anchor links on the same page
            if (href.startsWith('#') && href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const offsetTop = target.offsetTop - 70; // Account for fixed navbar
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (sideMenu) {
                        sideMenu.classList.remove('active');
                        const overlay = document.querySelector('.menu-overlay');
                        if (overlay) overlay.remove();
                    }
                }
            }
        });
    });
    
    /* ===================================
       ANIMATED COUNTER FOR STATS
       =================================== */
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;
    
    function animateCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    stat.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target;
                }
            };
            
            updateCounter();
        });
    }
    
    /* ===================================
       SCROLL ANIMATIONS
       =================================== */
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.feature-card, .dept-card, .about-grid');
        
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
        
        // Trigger counter animation when stats section is visible
        const statsSection = document.querySelector('.stats');
        if (statsSection && !countersAnimated) {
            const statsTop = statsSection.getBoundingClientRect().top;
            if (statsTop < window.innerHeight - 150) {
                animateCounters();
                countersAnimated = true;
            }
        }
    }
    
    // Initial styles for scroll animations
    document.querySelectorAll('.feature-card, .dept-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
    
    // Add scroll event listener
    window.addEventListener('scroll', revealOnScroll);
    
    // Trigger on page load
    revealOnScroll();
    
    /* ===================================
       NAVBAR SCROLL EFFECT
       =================================== */
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add shadow to navbar on scroll
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
    
    /* ===================================
       SCROLL TO TOP BUTTON
       =================================== */
    // Create scroll to top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-top';
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(scrollTopBtn);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            scrollTopBtn.classList.add('active');
        } else {
            scrollTopBtn.classList.remove('active');
        }
    });
    
    // Scroll to top on button click
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    /* ===================================
       FORM VALIDATION (For Contact, Login, Upload pages)
       =================================== */
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get all required inputs
            const inputs = form.querySelectorAll('[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                // Remove previous error states
                input.style.borderColor = '';
                
                // Check if empty
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';
                    
                    // Add error message if doesn't exist
                    if (!input.nextElementSibling || !input.nextElementSibling.classList.contains('error-message')) {
                        const errorMsg = document.createElement('span');
                        errorMsg.className = 'error-message';
                        errorMsg.style.color = 'red';
                        errorMsg.style.fontSize = '0.9rem';
                        errorMsg.textContent = 'This field is required';
                        input.parentNode.insertBefore(errorMsg, input.nextSibling);
                    }
                } else {
                    // Remove error message if exists
                    const errorMsg = input.nextElementSibling;
                    if (errorMsg && errorMsg.classList.contains('error-message')) {
                        errorMsg.remove();
                    }
                    
                    // Email validation
                    if (input.type === 'email') {
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailRegex.test(input.value)) {
                            isValid = false;
                            input.style.borderColor = 'red';
                            
                            const errorMsg = document.createElement('span');
                            errorMsg.className = 'error-message';
                            errorMsg.style.color = 'red';
                            errorMsg.style.fontSize = '0.9rem';
                            errorMsg.textContent = 'Please enter a valid email';
                            input.parentNode.insertBefore(errorMsg, input.nextSibling);
                        }
                    }
                    
                    // Phone validation (Ghanaian format)
                    if (input.type === 'tel') {
                        const phoneRegex = /^0[0-9]{9}$/;
                        if (!phoneRegex.test(input.value.replace(/\s/g, ''))) {
                            isValid = false;
                            input.style.borderColor = 'red';
                            
                            const errorMsg = document.createElement('span');
                            errorMsg.className = 'error-message';
                            errorMsg.style.color = 'red';
                            errorMsg.style.fontSize = '0.9rem';
                            errorMsg.textContent = 'Please enter a valid phone number (10 digits)';
                            input.parentNode.insertBefore(errorMsg, input.nextSibling);
                        }
                    }
                }
            });
            
            // If form is valid, show success message
            if (isValid) {
                // Create success message
                const successMsg = document.createElement('div');
                successMsg.className = 'success-message';
                successMsg.style.cssText = 'background: #10b981; color: white; padding: 15px; border-radius: 8px; margin-top: 20px; text-align: center;';
                successMsg.textContent = 'Form submitted successfully! We will get back to you soon.';
                
                form.appendChild(successMsg);
                
                // Reset form after 2 seconds
                setTimeout(() => {
                    form.reset();
                    successMsg.remove();
                }, 3000);
            }
        });
    });
    
    /* ===================================
       DEPARTMENT FILTER FUNCTIONALITY
       (For departments.html page)
       =================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const courseCards = document.querySelectorAll('.course-card');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Filter course cards
                courseCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.5s ease';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
    
    /* ===================================
       SEARCH FUNCTIONALITY
       (For departments page)
       =================================== */
    const searchInput = document.getElementById('searchCourse');
    
    if (searchInput) {
        searchInput.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            
            courseCards.forEach(card => {
                const courseName = card.querySelector('h3').textContent.toLowerCase();
                const courseDesc = card.querySelector('p').textContent.toLowerCase();
                
                if (courseName.includes(searchTerm) || courseDesc.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    /* ===================================
       PDF PREVIEW FUNCTIONALITY
       =================================== */
    const previewButtons = document.querySelectorAll('.preview-btn');
    
    previewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const pdfUrl = this.getAttribute('data-pdf');
            
            // Create modal for PDF preview
            const modal = document.createElement('div');
            modal.className = 'pdf-modal';
            modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); z-index: 9999; display: flex; align-items: center; justify-content: center;';
            
            const modalContent = document.createElement('div');
            modalContent.style.cssText = 'width: 90%; max-width: 900px; height: 90%; background: white; border-radius: 10px; padding: 20px; position: relative;';
            
            const closeBtn = document.createElement('button');
            closeBtn.textContent = '×';
            closeBtn.style.cssText = 'position: absolute; top: 10px; right: 20px; background: red; color: white; border: none; font-size: 2rem; cursor: pointer; width: 40px; height: 40px; border-radius: 50%;';
            
            const iframe = document.createElement('iframe');
            iframe.src = pdfUrl;
            iframe.style.cssText = 'width: 100%; height: calc(100% - 60px); border: none; border-radius: 5px;';
            
            closeBtn.addEventListener('click', () => modal.remove());
            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.remove();
            });
            
            modalContent.appendChild(closeBtn);
            modalContent.appendChild(iframe);
            modal.appendChild(modalContent);
            document.body.appendChild(modal);
        });
    });
    
    /* ===================================
       FILE UPLOAD PREVIEW
       (For upload.html page)
       =================================== */
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const fileName = this.files[0]?.name || 'No file chosen';
            
            // Create or update file name display
            let fileNameDisplay = this.nextElementSibling;
            if (!fileNameDisplay || !fileNameDisplay.classList.contains('file-name')) {
                fileNameDisplay = document.createElement('span');
                fileNameDisplay.className = 'file-name';
                fileNameDisplay.style.cssText = 'margin-left: 10px; color: #10b981; font-weight: 500;';
                this.parentNode.appendChild(fileNameDisplay);
            }
            
            fileNameDisplay.textContent = fileName;
        });
    });
    
    /* ===================================
       LOGIN/REGISTER TOGGLE
       (For login.html page)
       =================================== */
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginTab && registerTab) {
        loginTab.addEventListener('click', function() {
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            if (loginForm) loginForm.style.display = 'block';
            if (registerForm) registerForm.style.display = 'none';
        });
        
        registerTab.addEventListener('click', function() {
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
            if (registerForm) registerForm.style.display = 'block';
            if (loginForm) loginForm.style.display = 'none';
        });
    }
    
    /* ===================================
       ACTIVE PAGE HIGHLIGHT
       =================================== */
    const currentPage = window.location.pathname.split('/').pop();
    const navMenuLinks = document.querySelectorAll('.nav-menu a, .side-menu-links a');
    
    navMenuLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    /* ===================================
       CONSOLE MESSAGE
       =================================== */
    console.log('%c🎓 ATU Past Questions Platform', 'color: #2563eb; font-size: 24px; font-weight: bold;');
    console.log('%cVote Mr. Bafiku for SRC President!', 'color: #10b981; font-size: 16px;');
    console.log('%cBuilding a better future for ATU students together.', 'color: #f59e0b; font-size: 14px;');
    
    /* ===================================
       CHATBOT AUTO-GREETING
       =================================== */
    // Show chatbot notification after 5 seconds
    setTimeout(() => {
        const notification = document.querySelector('.chat-notification');
        if (notification) {
            notification.style.display = 'flex';
            // Pulse animation
            setInterval(() => {
                notification.style.animation = 'none';
                setTimeout(() => {
                    notification.style.animation = 'bounce 1s infinite';
                }, 10);
            }, 10000);
        }
    }, 5000);
    
    // Auto-open chatbot on first visit (optional)
    if (!localStorage.getItem('chatbotOpened')) {
        setTimeout(() => {
            const chatbotToggle = document.getElementById('chatbotToggle');
            const chatbotContainer = document.getElementById('chatbotContainer');
            if (chatbotToggle && chatbotContainer) {
                chatbotContainer.classList.add('active');
                chatbotToggle.style.display = 'none';
                localStorage.setItem('chatbotOpened', 'true');
            }
        }, 3000); // Open after 3 seconds on first visit
    }
    
});

/* ===================================
   EXTERNAL FUNCTIONS (Can be called from HTML)
   =================================== */

// Download PDF function (can be attached to download buttons)
function downloadPDF(pdfUrl, fileName) {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Show notification function
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        padding: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideInRight 0.5s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Add CSS for notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);