document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const successMessage = document.getElementById('success-message');
    const submitBtn = document.querySelector('.submit-btn');
    
    // Add focus and blur event listeners for input animation
    const inputs = [nameInput, emailInput, messageInput];
    
    inputs.forEach(input => {
        // Add floating effect on focus
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        // Remove floating effect if input is empty
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Check if input has value on page load
        if (input.value.trim() !== '') {
            input.parentElement.classList.add('focused');
        }
    });

    // Function to validate email format using regex
    function isValidEmail(email) {
        // More comprehensive email validation regex
        const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return emailRegex.test(email);
    }
    
    // Function to show error with animation
    function showError(inputElement, errorElement, message) {
        errorElement.textContent = message;
        inputElement.parentElement.classList.add('error');
        
        // Shake animation for error feedback
        inputElement.parentElement.classList.add('shake');
        setTimeout(() => {
            inputElement.parentElement.classList.remove('shake');
        }, 500);
    }
    
    // Function to clear error
    function clearError(inputElement, errorElement) {
        errorElement.textContent = '';
        inputElement.parentElement.classList.remove('error');
    }

    // Function to validate form inputs
    function validateForm() {
        let isValid = true;
        
        // Clear previous error messages
        clearError(nameInput, nameError);
        clearError(emailInput, emailError);
        clearError(messageInput, messageError);
        
        // Validate name
        if (nameInput.value.trim() === '') {
            showError(nameInput, nameError, 'Name is required');
            isValid = false;
        } else if (nameInput.value.trim().length < 2) {
            showError(nameInput, nameError, 'Name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate email
        if (emailInput.value.trim() === '') {
            showError(emailInput, emailError, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate message
        if (messageInput.value.trim() === '') {
            showError(messageInput, messageError, 'Message is required');
            isValid = false;
        } else if (messageInput.value.trim().length < 10) {
            showError(messageInput, messageError, 'Message must be at least 10 characters');
            isValid = false;
        }
        
        return isValid;
    }

    // Add input event listeners to clear error messages when user types
    nameInput.addEventListener('input', function() {
        clearError(nameInput, nameError);
    });
    
    emailInput.addEventListener('input', function() {
        clearError(emailInput, emailError);
    });
    
    messageInput.addEventListener('input', function() {
        clearError(messageInput, messageError);
    });
    
    // Add real-time validation for better UX
    nameInput.addEventListener('blur', function() {
        if (this.value.trim() !== '' && this.value.trim().length < 2) {
            showError(nameInput, nameError, 'Name must be at least 2 characters');
        }
    });
    
    emailInput.addEventListener('blur', function() {
        if (this.value.trim() !== '' && !isValidEmail(this.value.trim())) {
            showError(emailInput, emailError, 'Please enter a valid email address');
        }
    });
    
    messageInput.addEventListener('blur', function() {
        if (this.value.trim() !== '' && this.value.trim().length < 10) {
            showError(messageInput, messageError, 'Message must be at least 10 characters');
        }
    });
    
    // Add loading animation to submit button
    function setSubmitButtonLoading(isLoading) {
        if (isLoading) {
            submitBtn.classList.add('loading');
            submitBtn.innerHTML = '<div class="spinner"></div><span>Sending...</span>';
            submitBtn.disabled = true;
        } else {
            submitBtn.classList.remove('loading');
            submitBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
            submitBtn.disabled = false;
        }
    }

    // Form submission handler
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission
        
        if (validateForm()) {
            // Simulate sending data to server
            setSubmitButtonLoading(true);
            
            // Simulate server response delay
            setTimeout(function() {
                setSubmitButtonLoading(false);
                
                // Show success message with animation
                successMessage.classList.remove('hidden');
                
                // Reset form and input states
                contactForm.reset();
                inputs.forEach(input => {
                    input.parentElement.classList.remove('focused');
                });
                
                // Scroll to top of form to see success message
                window.scrollTo({
                    top: successMessage.offsetTop - 20,
                    behavior: 'smooth'
                });
                
                // Hide success message after 5 seconds
                setTimeout(function() {
                    successMessage.classList.add('hidden');
                }, 5000);
            }, 1500);
        }
    });
    
    // Add CSS for additional animations
    const style = document.createElement('style');
    style.textContent = `
        .input-icon.focused i {
            color: #6c63ff;
            transform: translateY(-50%) scale(1.1);
        }
        
        .textarea-icon.focused i {
            transform: scale(1.1);
        }
        
        .input-icon.error input, .input-icon.error textarea {
            border-color: #ff4757;
            box-shadow: 0 5px 15px rgba(255, 71, 87, 0.2);
        }
        
        .input-icon.error i {
            color: #ff4757;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-5px); }
            40%, 80% { transform: translateX(5px); }
        }
        
        .shake {
            animation: shake 0.5s ease-in-out;
        }
        
        .spinner {
            width: 20px;
            height: 20px;
            border: 3px solid rgba(255,255,255,0.3);
            border-radius: 50%;
            border-top-color: #fff;
            animation: spin 1s ease-in-out infinite;
            margin-right: 10px;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        .submit-btn.loading {
            background: linear-gradient(135deg, #5a4fdc 0%, #6c63ff 100%);
            pointer-events: none;
        }
    `;
    document.head.appendChild(style);
});