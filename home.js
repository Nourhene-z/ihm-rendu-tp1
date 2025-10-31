// Home page functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    const bookCards = document.querySelectorAll('.book-card');
    const borrowButtons = document.querySelectorAll('.btn-borrow');
    const readButtons = document.querySelectorAll('.btn-read');
    const disconnectBtn = document.querySelector('.btn-disconnect');

    // Search functionality
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    function performSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        
        if (searchTerm === '') {
            showNotification('Veuillez entrer un terme de recherche', 'error');
            return;
        }

        let foundCount = 0;
        bookCards.forEach(card => {
            const title = card.querySelector('.book-title').textContent.toLowerCase();
            const author = card.querySelector('.book-author').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || author.includes(searchTerm)) {
                card.style.display = 'flex';
                foundCount++;
                // Highlight effect
                card.style.animation = 'highlight 0.6s ease';
                setTimeout(() => {
                    card.style.animation = '';
                }, 600);
            } else {
                card.style.display = 'none';
            }
        });

        if (foundCount === 0) {
            showNotification('Aucun livre trouvé', 'error');
            // Show all books again after 2 seconds
            setTimeout(() => {
                bookCards.forEach(card => {
                    card.style.display = 'flex';
                });
            }, 2000);
        } else {
            showNotification(`${foundCount} livre(s) trouvé(s)`, 'success');
        }
    }

    // Clear search - show all books
    searchInput.addEventListener('input', function() {
        if (this.value === '') {
            bookCards.forEach(card => {
                card.style.display = 'flex';
            });
        }
    });

    // Borrow button functionality
    borrowButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            const bookCard = this.closest('.book-card');
            const bookTitle = bookCard.querySelector('.book-title').textContent;
            showNotification(`"${bookTitle}" a été emprunté avec succès!`, 'success');
            
            // Disable button temporarily
            this.disabled = true;
            this.textContent = 'Emprunté';
            this.style.opacity = '0.6';
            
            setTimeout(() => {
                this.disabled = false;
                this.textContent = 'Emprunter';
                this.style.opacity = '1';
            }, 3000);
        });
    });

    // Read button functionality
    readButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            const bookCard = this.closest('.book-card');
            const bookTitle = bookCard.querySelector('.book-title').textContent;
            showNotification(`Ouverture de "${bookTitle}"...`, 'success');
            
            // Simulate opening the book
            setTimeout(() => {
                console.log('Opening book:', bookTitle);
                // Here you would typically open a reader view or PDF
            }, 500);
        });
    });

    // Disconnect button functionality
    disconnectBtn.addEventListener('click', function() {
        showNotification('Déconnexion en cours...', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });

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
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-weight: 600;
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Add animation styles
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

        @keyframes highlight {
            0%, 100% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.05);
                box-shadow: 0 15px 40px rgba(74, 144, 226, 0.3);
            }
        }
    `;
    document.head.appendChild(style);

    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Lazy loading animation for book cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    bookCards.forEach(card => {
        observer.observe(card);
    });
});

