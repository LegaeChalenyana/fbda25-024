// js/forms.js
document.addEventListener('DOMContentLoaded', () => {
    // Form submission handling
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Processing...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you! Your request has been received.');
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Reset stars if it's the feedback form
                const activeStars = form.querySelectorAll('.star-rating span.active');
                activeStars.forEach(star => {
                    star.classList.remove('active');
                    star.style.color = '#334155';
                });
            }, 800);
        });
    });

    // Star rating functionality
    const stars = document.querySelectorAll('.star-rating span');
    if (stars.length > 0) {
        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                stars.forEach((s, i) => {
                    if (i <= index) {
                        s.classList.add('active');
                        s.style.color = 'var(--primary-color)';
                    } else {
                        s.classList.remove('active');
                        s.style.color = '#334155';
                    }
                });
            });
        });
    }
});
