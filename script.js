document.addEventListener('DOMContentLoaded', function() {
    const card = document.getElementById('personalCard');
    const themeToggle = document.getElementById('themeToggle');
    const toggleInterests = document.getElementById('toggleInterests');
    const interestsSection = document.getElementById('interestsSection');
    const avatar = document.querySelector('.avatar');
    const name = document.querySelector('.name');
    const interestsList = document.querySelectorAll('.interests-list li');

    let interestsVisible = true;
    let clickCount = 0;

    name.addEventListener('dblclick', function(e) {
        const colors = ['#2c5364', '#6EA7BF', '#203a43', '#0f2027'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        name.style.transition = 'color 0.5s ease';
        name.style.color = randomColor;
        
        for (let i = 0; i < 5; i++) {
            createParticle(e.clientX, e.clientY, randomColor);
        }
        
        showTemporaryMessage('Color personalizado!', randomColor);
        
        setTimeout(() => {
            name.style.color = '';
        }, 2000);
    });

    function createParticle(x, y, color) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 8px;
            height: 8px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: particleFly 1s ease-out forwards;
        `;
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 1000);
    }

    interestsList.forEach(interest => {
        interest.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        interest.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    avatar.addEventListener('click', function() {
        clickCount++;
        
        avatar.style.transform = 'scale(1.2) rotate(5deg)';
        setTimeout(() => {
            avatar.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
        
        if (clickCount === 5) {
            showTemporaryMessage('¡Modo experto activado!', '#6EA7BF');
            avatar.style.animation = 'spin 2s linear infinite';
            setTimeout(() => {
                avatar.style.animation = '';
            }, 2000);
            clickCount = 0;
        } else {
            showTemporaryMessage(`¡Click #${clickCount}!`, '#2c5364');
        }
    });

    themeToggle.addEventListener('click', function() {
        card.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        card.classList.toggle('dark-theme');
    });

    toggleInterests.addEventListener('click', function() {
        if (interestsVisible) {
            interestsSection.style.opacity = '0';
            interestsSection.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                interestsSection.classList.add('hidden');
            }, 300);
            toggleInterests.innerHTML = 'Mostrar intereses';
        } else {
            interestsSection.classList.remove('hidden');
            setTimeout(() => {
                interestsSection.style.opacity = '1';
                interestsSection.style.transform = 'translateY(0)';
            }, 10);
            toggleInterests.innerHTML = 'Ocultar intereses';
        }
        interestsVisible = !interestsVisible;
    });

    function showTemporaryMessage(message, color = '#0f2027') {
        let messageEl = document.querySelector('.temp-message');
        
        if (!messageEl) {
            messageEl = document.createElement('div');
            messageEl.className = 'temp-message';
            document.body.appendChild(messageEl);
        }
        
        messageEl.textContent = message;
        messageEl.style.background = `linear-gradient(135deg, ${color}, ${color}dd)`;
        messageEl.style.display = 'block';
        
        setTimeout(() => {
            messageEl.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => {
                messageEl.style.display = 'none';
                messageEl.style.animation = 'slideIn 0.3s ease';
            }, 280);
        }, 2000);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFly {
            0% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(var(--x), var(--y)) scale(0);
                opacity: 0;
            }
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(100%) translateY(-50%);
                opacity: 0;
            }
            to {
                transform: translateX(0) translateY(-50%);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0) translateY(-50%);
                opacity: 1;
            }
            to {
                transform: translateX(100%) translateY(-50%);
                opacity: 0;
            }
        }
        
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
});