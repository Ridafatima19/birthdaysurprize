// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const mainContent = document.getElementById('main-content');
const heroTitle = document.getElementById('hero-title');
const heroSubtitle = document.getElementById('hero-subtitle');
const typingText = document.getElementById('typing-text');
const playButton = document.getElementById('play-video');
const mainVideo = document.getElementById('main-video');
const modal = document.getElementById('surprise-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close');

// Surprise content
const surprises = {
    'surprise-1': {
        title: '🌟 Special Memory',
        content: `
            <div style="text-align: center;">
                <i class="fas fa-star" style="font-size: 3rem; color: #ffd700; margin-bottom: 20px;"></i>
                <h3>Remember this amazing day?</h3>
                <p>That time when we laughed so hard we couldn't breathe...</p>
                <p>Those are the moments that make our friendship so special!</p>
                <div style="margin-top: 20px;">
                    <button onclick="createConfetti()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer;">Celebrate! 🎉</button>
                </div>
            </div>
        `
    },
    'surprise-2': {
        title: '❤️ Heartfelt Message',
        content: `
            <div style="text-align: center;">
                <i class="fas fa-heart" style="font-size: 3rem; color: #ff6b6b; margin-bottom: 20px;"></i>
                <h3>You're Amazing!</h3>
                <p>Thank you for being the best friend anyone could ask for.</p>
                <p>Your friendship has made my life so much better.</p>
                <p>I'm grateful for every moment we've shared together.</p>
                <div style="margin-top: 20px;">
                    <div class="heart-animation" style="font-size: 2rem; color: #ff6b6b;">❤️</div>
                </div>
            </div>
        `
    },
    'surprise-3': {
        title: '🎁 Future Adventures',
        content: `
            <div style="text-align: center;">
                <i class="fas fa-gift" style="font-size: 3rem; color: #4ecdc4; margin-bottom: 20px;"></i>
                <h3>More Adventures Await!</h3>
                <p>I can't wait for all the amazing things we'll do together.</p>
                <p>New places to explore, new memories to create.</p>
                <p>Here's to many more years of friendship!</p>
                <div style="margin-top: 20px;">
                    <button onclick="startFireworks()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer;">Fireworks! 🎆</button>
                </div>
            </div>
        `
    }
};

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Show loading screen for 3 seconds
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            startAnimations();
        }, 500);
    }, 3000);
});

// Start all animations
function startAnimations() {
    // Start typing effect
    startTypingEffect();

    // Initialize scroll animations
    initScrollAnimations();

    // Add event listeners
    addEventListeners();

    // Start floating hearts animation
    createFloatingHearts();
}

// Typing effect for the message
function startTypingEffect() {
    const message = "Hey best friend! I wanted to create something special just for you. You've been there for me through everything - the good times, the bad times, and all the crazy adventures in between. Your friendship means the world to me, and I'm so grateful to have you in my life. Here's to many more years of laughter, memories, and amazing moments together! You're not just my friend, you're family. ❤️";

    let index = 0;
    const speed = 50; // typing speed in milliseconds

    function typeWriter() {
        if (index < message.length) {
            typingText.textContent += message.charAt(index);
            index++;
            setTimeout(typeWriter, speed);
        }
    }

    // Start typing after a delay
    setTimeout(typeWriter, 2000);
}

// Initialize scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);

    // Observe all elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
}

// Add event listeners
function addEventListeners() {
    // Video play button
    if (playButton) {
        playButton.addEventListener('click', () => {
            mainVideo.play();
            playButton.style.display = 'none';
        });
    }

    // Interactive surprise items
    document.querySelectorAll('.interactive-item').forEach(item => {
        item.addEventListener('click', () => {
            const surpriseId = item.id;
            showSurprise(surpriseId);
        });
    });

    // Modal close button
    if (closeModal) {
        closeModal.addEventListener('click', closeSurpriseModal);
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeSurpriseModal();
        }
    });

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function showSurprise(surpriseId) {
    const surprise = surprises[surpriseId];
    if (surprise) {
        modalBody.innerHTML = surprise.content;
        modal.classList.add('active');

        // Reset styles
        modalBody.style.opacity = '0';
        modalBody.style.transform = 'translateY(-20px)';

        // Add animation to modal content
        setTimeout(() => {
            modalBody.style.opacity = '1';
            modalBody.style.transform = 'translateY(0)';
        }, 100);
    }
}

function closeSurpriseModal() {
    modal.classList.remove('active');
    modalBody.style.opacity = '0';
    modalBody.style.transform = 'translateY(-20px)';
}

// Create floating hearts
function createFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '❤️';
        heart.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}vw;
            top: 100vh;
            font-size: ${Math.random() * 20 + 10}px;
            color: #ff6b6b;
            pointer-events: none;
            z-index: 1000;
            animation: floatUp 6s linear forwards;
        `;

        document.body.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 6000);
    }, 2000);
}

// Create confetti effect
function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}vw;
            top: -10px;
            width: 10px;
            height: 10px;
            background: ${['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'][Math.floor(Math.random() * 5)]};
            pointer-events: none;
            z-index: 1000;
            animation: confettiFall 3s linear forwards;
        `;

        document.body.appendChild(confetti);

        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 3000);
    }
}

// Start fireworks effect
function startFireworks() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFirework();
        }, i * 300);
    }
}

// Create firework effect
function createFirework() {
    const firework = document.createElement('div');
    firework.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        top: ${Math.random() * 50 + 50}vh;
        width: 4px;
        height: 4px;
        background: ${['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'][Math.floor(Math.random() * 5)]};
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
        animation: fireworkExplode 2s ease-out forwards;
    `;

    document.body.appendChild(firework);

    setTimeout(() => {
        if (firework.parentNode) {
            firework.parentNode.removeChild(firework);
        }
    }, 2000);
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes fireworkExplode {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        50% {
            transform: scale(20);
            opacity: 0.8;
        }
        100% {
            transform: scale(40);
            opacity: 0;
        }
    }
    
    .heart-animation {
        animation: heartbeat 1s ease-in-out infinite;
    }
    
    .modal-content {
        opacity: 0;
        transform: translateY(-20px);
        transition: all 0.3s ease;
    }
    
    .modal-content.show {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-section');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effects to interactive items
    document.querySelectorAll('.interactive-item').forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

// Add a special effect when the page loads completely
window.addEventListener('load', () => {
    // Create a special welcome animation
    const welcomeDiv = document.createElement('div');
    welcomeDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 30px 50px;
        border-radius: 20px;
        font-size: 1.5rem;
        font-family: 'Dancing Script', cursive;
        z-index: 10000;
        animation: welcomeFade 3s ease-out forwards;
    `;
    welcomeDiv.textContent = 'Welcome, Best Friend! ❤️';

    document.body.appendChild(welcomeDiv);

    setTimeout(() => {
        if (welcomeDiv.parentNode) {
            welcomeDiv.parentNode.removeChild(welcomeDiv);
        }
    }, 3000);
});

// Add the welcome animation CSS
const welcomeStyle = document.createElement('style');
welcomeStyle.textContent = `
    @keyframes welcomeFade {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        20% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.1);
        }
        80% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
`;
document.head.appendChild(welcomeStyle);

// Add keyboard shortcuts for fun
document.addEventListener('keydown', (e) => {
    // Press 'C' for confetti
    if (e.key.toLowerCase() === 'c') {
        createConfetti();
    }

    // Press 'F' for fireworks
    if (e.key.toLowerCase() === 'f') {
        startFireworks();
    }

    // Press 'H' for hearts
    if (e.key.toLowerCase() === 'h') {
        createFloatingHearts();
    }
});

// Add a fun Easter egg - click on the title
if (heroTitle) {
    heroTitle.addEventListener('click', () => {
        heroTitle.style.animation = 'none';
        heroTitle.offsetHeight; // Trigger reflow
        heroTitle.style.animation = 'fadeInUp 1s ease-out, rainbow 2s linear infinite';

        // Add rainbow animation
        const rainbowStyle = document.createElement('style');
        rainbowStyle.textContent = `
            @keyframes rainbow {
                0% { color: #ff6b6b; }
                16% { color: #ffa726; }
                33% { color: #ffeb3b; }
                50% { color: #4caf50; }
                66% { color: #2196f3; }
                83% { color: #9c27b0; }
                100% { color: #ff6b6b; }
            }
        `;
        document.head.appendChild(rainbowStyle);

        setTimeout(() => {
            heroTitle.style.animation = 'fadeInUp 1s ease-out';
        }, 5000);
    });
}