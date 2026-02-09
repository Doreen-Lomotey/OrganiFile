// Modal Functions
        function openContactModal() {
            document.getElementById('contactModal').classList.add('active');
        }

        function closeContactModal() {
            document.getElementById('contactModal').classList.remove('active');
        }

        function submitContactForm(e) {
            e.preventDefault();
            document.getElementById('successMessage').style.display = 'block';
            showToast('Thank you for reaching out! We\'ll respond within 24 hours.');
            setTimeout(() => {
                closeContactModal();
                document.getElementById('successMessage').style.display = 'none';
                e.target.reset();
            }, 3000);
        }

        // Tab Switching
        function switchTab(index) {
            const tabs = document.querySelectorAll('.tab-button');
            const contents = document.querySelectorAll('.tab-content');
            
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            tabs[index].classList.add('active');
            document.getElementById(`tab-${index}`).classList.add('active');
        }

        // Testimonial Slider
        // let currentTestimonial = 0;
        
        // function showTestimonial(index) {
        //     const testimonials = document.querySelectorAll('.testimonial-card');
        //     const dots = document.querySelectorAll('.slider-dot');
            
        //     testimonials.forEach(t => t.classList.remove('active'));
        //     dots.forEach(d => d.classList.remove('active'));
            
        //     testimonials[index].classList.add('active');
        //     dots[index].classList.add('active');
        //     currentTestimonial = index;
        // }

        // // Auto-rotate testimonials
        // setInterval(() => {
        //     currentTestimonial = (currentTestimonial + 1) % 3;
        //     showTestimonial(currentTestimonial);
        // }, 5000);

        // FAQ Toggle
        function toggleFAQ(element) {
            element.classList.toggle('active');
        }

        // Email Capture
        function captureEmail(e) {
            e.preventDefault();
            const email = document.getElementById('emailInput').value;
            showToast(`Thanks for subscribing! Check ${email} for updates.`);
            document.getElementById('emailInput').value = '';
        }

        // Toast Notification
        function showToast(message) {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        // Smooth Scroll
        function scrollTo(target) {
            const element = document.querySelector(target);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        // Smooth Scroll for Navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Close modal on outside click
        window.onclick = function(event) {
            const modal = document.getElementById('contactModal');
            if (event.target === modal) {
                closeContactModal();
            }
        }

        // Add scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements for scroll animation
        document.querySelectorAll('.benefit-card, .faq-item').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s, transform 0.6s';
            observer.observe(el);
        });