document.addEventListener('DOMContentLoaded', function() {
    // --- Loader Logic ---
    const loader = document.getElementById('loader');
    if (loader) {
        document.body.classList.add('loaded');
    }

    // --- Typing Effect ---
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const ctaButton = document.getElementById('cta-button');

    const titleText = "Discover the Next Wave";
    const subtitleText = "A stunning showcase of modern design and fluid animation to captivate your audience.";

    
    function typewriter(element, text, speed, callback) {
        let i = 0;
        element.innerHTML = "";
        element.classList.add('typing-cursor'); // Add cursor at the start

        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                element.classList.remove('typing-cursor'); // Remove cursor at the end
                if (callback) {
                    callback();
                }
            }
        }
        type();
    }

 
    setTimeout(() => {
        ctaButton.style.opacity = 0; // Hide button initially
        // Start typing the title
        typewriter(heroTitle, titleText, 100, () => {
            // After title is typed, wait a bit then type the subtitle
            setTimeout(() => {
                typewriter(heroSubtitle, subtitleText, 40, () => {
                    // After subtitle is typed, fade in the button
                    ctaButton.style.transition = 'opacity 0.5s';
                    ctaButton.style.opacity = 1;
                });
            }, 300);
        });
    }, 1600); // Start slightly after fade-in completes

    // --- Button Interactivity ---
    const infoSection = document.getElementById('info-section');

    if (ctaButton && infoSection) {
        ctaButton.addEventListener('click', function() {
            // Apply click animation class
            this.classList.add('clicked');

            // Listen for the animation to end, then remove the class
            this.addEventListener('animationend', () => {
                this.classList.remove('clicked');
            }, { once: true }); // 'once: true' automatically removes the listener

            // Toggle the 'visible' class to show/hide the section
            infoSection.classList.toggle('visible');

            if (infoSection.classList.contains('visible')) {
                infoSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
});

