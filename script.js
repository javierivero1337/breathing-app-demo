document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Feature Steps Scroll-Driven Functionality
    const section = document.querySelector('.feature-steps-section');
    const stepItems = document.querySelectorAll('.feature-step-item');
    const stepImages = document.querySelectorAll('.feature-step-image');
    const visualCaption = document.getElementById('visual-caption');
    const visualCounter = document.getElementById('visual-counter');
    const totalSteps = stepItems.length;

    function updateSteps(stepIndex) {
        // Update step items
        stepItems.forEach((item, index) => {
            if (index === stepIndex) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Update images/videos
        stepImages.forEach((image, index) => {
            const video = image.querySelector('video');
            
            if (index === stepIndex) {
                image.classList.add('active');
                if (video) video.play().catch(err => console.log('Video play failed:', err));
            } else {
                image.classList.remove('active');
                if (video) {
                    video.pause();
                    video.currentTime = 0; // Reset video
                }
            }
        });
        
        // Update Caption & Counter
        if (stepItems[stepIndex]) {
            const currentTitle = stepItems[stepIndex].querySelector('h3').textContent;
            if (visualCaption) visualCaption.textContent = currentTitle;
            if (visualCounter) visualCounter.textContent = `0${stepIndex + 1} / 0${totalSteps}`;
        }
    }

    function handleScroll() {
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const sectionHeight = rect.height;
        
        // Calculate progress
        // When rect.top is 0, progress is 0.
        // When rect.bottom is windowHeight, progress is 1.
        // rect.top goes from 0 to -(sectionHeight - windowHeight)
        
        const scrollDistance = sectionHeight - windowHeight;
        if (scrollDistance <= 0) return;

        let progress = -rect.top / scrollDistance;
        
        // Clamp progress
        progress = Math.max(0, Math.min(1, progress));
        
        // Determine active step
        let activeStep = Math.floor(progress * totalSteps);
        
        // Ensure we don't go out of bounds
        if (activeStep >= totalSteps) activeStep = totalSteps - 1;
        
        updateSteps(activeStep);
    }

    // Initialize
    updateSteps(0);
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position

    // Optional: Add simple intersection observer for fade-in animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate
    const animatedElements = document.querySelectorAll('.cta-section h2, .cta-section p');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});
