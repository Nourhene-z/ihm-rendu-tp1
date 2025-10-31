// Register form validation and interaction
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    const nomInput = document.getElementById('nom');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const userTypeSelect = document.getElementById('userType');

    // Form submission handling
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nom = nomInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const userType = userTypeSelect.value;

        // Validation
        if (nom.length < 2) {
            showNotification('Le nom doit contenir au moins 2 caractères', 'error');
            nomInput.focus();
            return;
        }

        if (!validateEmail(email)) {
            showNotification('Veuillez entrer une adresse email valide', 'error');
            emailInput.focus();
            return;
        }

        if (password.length < 6) {
            showNotification('Le mot de passe doit contenir au moins 6 caractères', 'error');
            passwordInput.focus();
            return;
        }

        if (password !== confirmPassword) {
            showNotification('Les mots de passe ne correspondent pas', 'error');
            confirmPasswordInput.focus();
            return;
        }

        if (!userType) {
            showNotification('Veuillez sélectionner votre type de compte', 'error');
            userTypeSelect.focus();
            return;
        }

        // If validation passes
        showNotification('Création du compte en cours...', 'success');
        
        // Simulate registration (replace with actual API call)
        setTimeout(() => {
            console.log('Registration:', { nom, email, userType, password: '***' });
            showNotification('Compte créé avec succès!', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }, 1000);
    });

    // Email validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Notification system
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            background: ${type === 'success' ? '#2ecc71' : '#e74c3c'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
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

    // Add input focus effects
    const inputs = document.querySelectorAll('.input-group input, .input-group select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.borderColor = '#4a90e2';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.borderColor = 'transparent';
        });
    });
});

