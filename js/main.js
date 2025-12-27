// Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');
        
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });

        // Form Validation for Contact Form
        const contactForm = document.getElementById('contactForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const giftTypeSelect = document.getElementById('giftType');
        const messageInput = document.getElementById('message');

        // Validation patterns
        const patterns = {
            name: /^[а-яА-ЯёЁa-zA-Z\s]+$/,
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            phone: /^(\+7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/
        };

        function validateInput(input, pattern, errorElement) {
            const group = input.parentElement;
            if (pattern.test(input.value)) {
                group.classList.remove('error');
                group.classList.add('success');
                errorElement.style.display = 'none';
                return true;
            } else {
                group.classList.remove('success');
                group.classList.add('error');
                errorElement.style.display = 'block';
                return false;
            }
        }

        function validateSelect(select, errorElement) {
            const group = select.parentElement;
            if (select.value) {
                group.classList.remove('error');
                group.classList.add('success');
                errorElement.style.display = 'none';
                return true;
            } else {
                group.classList.remove('success');
                group.classList.add('error');
                errorElement.style.display = 'block';
                return false;
            }
        }

        function validateTextarea(textarea, errorElement, minLength = 10) {
            const group = textarea.parentElement;
            if (textarea.value.trim().length >= minLength) {
                group.classList.remove('error');
                group.classList.add('success');
                errorElement.style.display = 'none';
                return true;
            } else {
                group.classList.remove('success');
                group.classList.add('error');
                errorElement.textContent = `Сообщение должно содержать минимум ${minLength} символов`;
                errorElement.style.display = 'block';
                return false;
            }
        }

        nameInput.addEventListener('blur', () => {
            validateInput(nameInput, patterns.name, document.getElementById('nameError'));
        });

        emailInput.addEventListener('blur', () => {
            validateInput(emailInput, patterns.email, document.getElementById('emailError'));
        });

        phoneInput.addEventListener('blur', () => {
            validateInput(phoneInput, patterns.phone, document.getElementById('phoneError'));
        });

        giftTypeSelect.addEventListener('change', () => {
            validateSelect(giftTypeSelect, document.getElementById('giftTypeError'));
        });

        messageInput.addEventListener('blur', () => {
            validateTextarea(messageInput, document.getElementById('messageError'));
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const isNameValid = validateInput(nameInput, patterns.name, document.getElementById('nameError'));
            const isEmailValid = validateInput(emailInput, patterns.email, document.getElementById('emailError'));
            const isPhoneValid = validateInput(phoneInput, patterns.phone, document.getElementById('phoneError'));
            const isGiftTypeValid = validateSelect(giftTypeSelect, document.getElementById('giftTypeError'));
            const isMessageValid = validateTextarea(messageInput, document.getElementById('messageError'));

            if (isNameValid && isEmailValid && isPhoneValid && isGiftTypeValid && isMessageValid) {
                // Simulate form submission
                const formData = {
                    name: nameInput.value,
                    email: emailInput.value,
                    phone: phoneInput.value,
                    giftType: giftTypeSelect.options[giftTypeSelect.selectedIndex].text,
                    message: messageInput.value
                };
                
                // Show success message
                alert('Спасибо за вашу заявку! Мы свяжемся с вами в ближайшее время.\n\nВаши данные:\n' + 
                      `Имя: ${formData.name}\n` +
                      `Email: ${formData.email}\n` +
                      `Телефон: ${formData.phone}\n` +
                      `Тип подарка: ${formData.giftType}\n` +
                      `Сообщение: ${formData.message}`);
                
                // Reset form
                contactForm.reset();
                document.querySelectorAll('.form-group').forEach(group => {
                    group.classList.remove('success', 'error');
                });
            }
        });

        // Review Form Validation
        const reviewForm = document.getElementById('reviewForm');
        const reviewNameInput = document.getElementById('reviewName');
        const reviewEmailInput = document.getElementById('reviewEmail');
        const reviewRatingInputs = document.querySelectorAll('input[name="rating"]');
        const reviewTextInput = document.getElementById('reviewText');

        reviewNameInput.addEventListener('blur', () => {
            validateInput(reviewNameInput, patterns.name, document.getElementById('reviewNameError'));
        });

        reviewEmailInput.addEventListener('blur', () => {
            validateInput(reviewEmailInput, patterns.email, document.getElementById('reviewEmailError'));
        });

        reviewTextInput.addEventListener('blur', () => {
            validateTextarea(reviewTextInput, document.getElementById('reviewTextError'), 20);
        });

        // Check rating validation
        function validateRating() {
            const group = document.querySelector('.rating-input').parentElement;
            const errorElement = document.getElementById('reviewRatingError');
            const selected = document.querySelector('input[name="rating"]:checked');
            
            if (selected) {
                group.classList.remove('error');
                group.classList.add('success');
                errorElement.style.display = 'none';
                return true;
            } else {
                group.classList.remove('success');
                group.classList.add('error');
                errorElement.style.display = 'block';
                return false;
            }
        }

        reviewRatingInputs.forEach(radio => {
            radio.addEventListener('change', validateRating);
        });

        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const isReviewNameValid = validateInput(reviewNameInput, patterns.name, document.getElementById('reviewNameError'));
            const isReviewEmailValid = validateInput(reviewEmailInput, patterns.email, document.getElementById('reviewEmailError'));
            const isReviewRatingValid = validateRating();
            const isReviewTextValid = validateTextarea(reviewTextInput, document.getElementById('reviewTextError'), 20);

            if (isReviewNameValid && isReviewEmailValid && isReviewRatingValid && isReviewTextValid) {
                const ratingValue = document.querySelector('input[name="rating"]:checked').value;
                const stars = '★'.repeat(ratingValue) + '☆'.repeat(5 - ratingValue);
                
                alert(`Спасибо за ваш отзыв!\n\nИмя: ${reviewNameInput.value}\nОценка: ${stars}\nОтзыв: ${reviewTextInput.value}`);
                
                reviewForm.reset();
                document.querySelectorAll('.form-group').forEach(group => {
                    group.classList.remove('success', 'error');
                });
            }
        });

        // Function to show order form with pre-filled product
        function showOrderForm(productName) {
            // Scroll to contact form
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            
            // Pre-fill the gift type
            const giftTypeSelect = document.getElementById('giftType');
            for (let option of giftTypeSelect.options) {
                if (option.text === productName) {
                    giftTypeSelect.value = option.value;
                    break;
                }
            }
            
            // Trigger validation for the select
            validateSelect(giftTypeSelect, document.getElementById('giftTypeError'));
        }

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }
        });