// ============================================
// ROMANTIC VALENTINE APP - JAVASCRIPT
// ============================================

// Letter text (exactly as specified)
const LETTER_TEXT = `Mi Vida,

From the moment you entered my life on 06/08/2019,
everything changed.

You became my peace,
my laughter,
my safe place.

Loving you feels like coming home.

This isn't just about today…
it's about every day I choose you.

Always.`;

// Memories text
const MEMORIES_TEXT = `Every moment with you is a treasure...

The way you laugh,
The way you care,
The way you make everything better.

I remember our first date,
Our first "I love you,"
Every adventure we've shared.

You've filled my life with colors
I never knew existed.

Together, we've created
a story I never want to end.`;

// Reasons text
const REASONS_TEXT = `You are my everything because...

💕 You see the best in me, even when I don't
💕 Your smile can light up my darkest days
💕 You make me want to be a better person
💕 You're my best friend and my greatest love
💕 You understand me in ways no one else does
💕 You make ordinary moments feel magical
💕 You're my home, my peace, my everything

And so much more...`;

// Screen elements
const introScreen = document.getElementById('intro-screen');
const letterScreen = document.getElementById('letter-screen');
const memoriesScreen = document.getElementById('memories-screen');
const reasonsScreen = document.getElementById('reasons-screen');
const anticipationScreen = document.getElementById('anticipation-screen');
const questionScreen = document.getElementById('question-screen');
const yesScreen = document.getElementById('yes-screen');

// Buttons
const introContinueBtn = document.getElementById('intro-continue');
const letterContinueBtn = document.getElementById('letter-continue');
const memoriesContinueBtn = document.getElementById('memories-continue');
const reasonsContinueBtn = document.getElementById('reasons-continue');
const anticipationContinueBtn = document.getElementById('anticipation-continue');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');

// Text containers
const letterTextContainer = document.getElementById('letter-text');
const memoriesTextContainer = document.getElementById('memories-text');
const reasonsTextContainer = document.getElementById('reasons-text');
const memoriesHeartsContainer = document.getElementById('memories-hearts');

// Audio element
const backgroundAudio = document.getElementById('background-audio');
const audioToggleBtn = document.getElementById('audio-toggle');
const audioIcon = document.getElementById('audio-icon');
const audioText = document.getElementById('audio-text');

// Hearts container
const heartsContainer = document.getElementById('hearts-container');
const confettiContainer = document.getElementById('confetti-container');
const certificate = document.querySelector('.certificate');

// Sparkles container
const sparklesContainer = document.getElementById('sparkles-container');

// Track if user has interacted (for audio)
let userHasInteracted = false;

// Track NO button clicks
let noButtonClicks = 0;

// ============================================
// DATE FORMATTING
// ============================================

/**
 * Set certificate date to today's date
 */
function setCertificateDate() {
    const certificateDateElement = document.getElementById('certificate-date');
    if (!certificateDateElement) return;
    
    const today = new Date();
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                   'July', 'August', 'September', 'October', 'November', 'December'];
    
    const month = months[today.getMonth()];
    const day = today.getDate();
    const year = today.getFullYear();
    
    // Format: "February 14, 2024"
    certificateDateElement.textContent = `${month} ${day}, ${year}`;
}

// ============================================
// SCREEN TRANSITIONS
// ============================================

/**
 * Smoothly transition from one screen to another
 */
function transitionToScreen(targetScreen, delay = 200) {
    // Find currently active screen
    const activeScreen = document.querySelector('.screen.active');
    
    if (activeScreen) {
        activeScreen.classList.remove('active');
    }
    
    // Longer delay for smoother, slower transition
    setTimeout(() => {
        targetScreen.classList.add('active');
    }, delay);
}

// ============================================
// TYPEWRITER EFFECT
// ============================================

/**
 * Typewriter effect - slowly types out the letter
 * @param {string} text - The text to type
 * @param {HTMLElement} element - The element to type into
 * @param {number} speed - Typing speed in milliseconds per character
 * @param {Function} callback - Function to call when typing is complete
 */
function typewriterEffect(text, element, speed = 120, callback) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            const char = text.charAt(index);
            // Add next character
            element.textContent += char;
            index++;
            
            // Slower for punctuation and line breaks
            let charSpeed = speed;
            if (char === '.' || char === '!' || char === '?') {
                charSpeed = speed * 3; // Pause longer after sentences
            } else if (char === ',' || char === ';') {
                charSpeed = speed * 2;
            } else if (char === '\n') {
                charSpeed = speed * 2.5; // Pause on new lines
            }
            
            // Continue typing
            setTimeout(type, charSpeed);
        } else {
            // Typing complete - show continue button
            if (callback) {
                setTimeout(callback, 500); // Small delay before showing button
            }
        }
    }
    
    // Start typing
    type();
}

/**
 * Typewriter effect for reasons (appears one by one)
 */
function typewriterReasons(text, element, callback) {
    const lines = text.split('\n').filter(line => line.trim());
    let lineIndex = 0;
    element.innerHTML = '';
    
    function typeLine() {
        if (lineIndex < lines.length) {
            const line = lines[lineIndex];
            const reasonDiv = document.createElement('div');
            reasonDiv.className = 'reason-item';
            reasonDiv.style.opacity = '0';
            reasonDiv.style.animationDelay = `${lineIndex * 0.2}s`;
            element.appendChild(reasonDiv);
            
            // Type out the line
            let charIndex = 0;
            function typeChar() {
                if (charIndex < line.length) {
                    reasonDiv.textContent += line.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeChar, 80);
                } else {
                    reasonDiv.style.opacity = '1';
                    lineIndex++;
                    setTimeout(typeLine, 600); // Pause between lines
                }
            }
            typeChar();
        } else {
            if (callback) {
                setTimeout(callback, 800);
            }
        }
    }
    
    typeLine();
}

// ============================================
// SPARKLES ANIMATION
// ============================================

/**
 * Create sparkles on the letter screen
 */
function createSparkles() {
    if (!sparklesContainer) return;
    
    const numSparkles = 15;
    
    for (let i = 0; i < numSparkles; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            
            // Random position
            sparkle.style.left = `${Math.random() * 100}%`;
            sparkle.style.top = `${Math.random() * 100}%`;
            
            // Random delay
            sparkle.style.animationDelay = `${Math.random() * 2}s`;
            sparkle.style.animationDuration = `${1.5 + Math.random()}s`;
            
            sparklesContainer.appendChild(sparkle);
        }, i * 100);
    }
}

/**
 * Create floating hearts for memories screen
 */
function createFloatingHearts(container) {
    if (!container) return;
    
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞'];
    const numHearts = 8;
    
    for (let i = 0; i < numHearts; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'memory-heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            
            // Random position
            heart.style.left = `${10 + Math.random() * 80}%`;
            heart.style.top = `${10 + Math.random() * 80}%`;
            
            // Random animation delay
            heart.style.animationDelay = `${Math.random() * 2}s`;
            
            container.appendChild(heart);
        }, i * 300);
    }
}

// ============================================
// CLICK HEART EFFECT
// ============================================

/**
 * Create a heart at click position
 */
function createClickHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'click-heart';
    heart.textContent = ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)];
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 1000);
}

// ============================================
// FALLING HEARTS ANIMATION
// ============================================

/**
 * Create confetti explosion
 */
function createConfetti() {
    if (!confettiContainer) return;
    
    const colors = ['#ff6b9d', '#ffb3d9', '#ffcccc', '#ff7ba8', '#c44569'];
    const numConfetti = 100;
    
    for (let i = 0; i < numConfetti; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = `${5 + Math.random() * 10}px`;
            confetti.style.height = `${5 + Math.random() * 10}px`;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            
            const duration = 3 + Math.random() * 2;
            confetti.style.animationDuration = `${duration}s`;
            confetti.style.animationDelay = `${Math.random() * 0.5}s`;
            
            confettiContainer.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, (duration + 0.5) * 1000);
        }, i * 20);
    }
}

/**
 * Create falling hearts animation
 */
function createFallingHearts() {
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝'];
    const numHearts = 30;
    
    // Clear any existing hearts
    heartsContainer.innerHTML = '';
    
    for (let i = 0; i < numHearts; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            
            // Random horizontal position
            const leftPosition = Math.random() * 100;
            heart.style.left = `${leftPosition}%`;
            
            // Random animation duration (slower = more romantic)
            const duration = 8 + Math.random() * 7; // 8-15 seconds
            heart.style.animationDuration = `${duration}s`;
            
            // Random delay
            heart.style.animationDelay = `${Math.random() * 2}s`;
            
            // Random size
            const size = 15 + Math.random() * 15; // 15-30px
            heart.style.fontSize = `${size}px`;
            
            heartsContainer.appendChild(heart);
            
            // Remove heart after animation completes
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, (duration + 2) * 1000);
        }, i * 200); // Stagger heart creation
    }
    
    // Continuously create new hearts
    setInterval(() => {
        if (heartsContainer.children.length < numHearts) {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            
            const leftPosition = Math.random() * 100;
            heart.style.left = `${leftPosition}%`;
            
            const duration = 8 + Math.random() * 7;
            heart.style.animationDuration = `${duration}s`;
            heart.style.animationDelay = '0s';
            
            const size = 15 + Math.random() * 15;
            heart.style.fontSize = `${size}px`;
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, (duration + 2) * 1000);
        }
    }, 3000);
}

// ============================================
// AUDIO HANDLING
// ============================================

/**
 * Play background audio (only after user interaction)
 */
function playBackgroundAudio() {
    if (userHasInteracted && backgroundAudio) {
        backgroundAudio.play().then(() => {
            updateAudioButton(true);
        }).catch(error => {
            console.log('Audio play failed:', error);
            // Some browsers may block autoplay - that's okay
        });
    }
}

/**
 * Toggle audio play/pause
 */
function toggleAudio() {
    if (!backgroundAudio) return;
    
    if (backgroundAudio.paused) {
        backgroundAudio.play().then(() => {
            updateAudioButton(true);
        }).catch(error => {
            console.log('Audio play failed:', error);
        });
    } else {
        backgroundAudio.pause();
        updateAudioButton(false);
    }
}

/**
 * Update audio button appearance
 */
function updateAudioButton(isPlaying) {
    if (isPlaying) {
        audioIcon.textContent = '🎵';
        audioText.textContent = 'Pause Song';
        audioToggleBtn.classList.add('playing');
    } else {
        audioIcon.textContent = '🎵';
        audioText.textContent = 'Play Our Song';
        audioToggleBtn.classList.remove('playing');
    }
}

// Mark user interaction when they click any button
function markUserInteraction() {
    if (!userHasInteracted) {
        userHasInteracted = true;
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

// Intro screen - Continue button
introContinueBtn.addEventListener('click', () => {
    markUserInteraction();
    transitionToScreen(letterScreen, 300);
    
    // Start typewriter effect after screen transition
    setTimeout(() => {
        createSparkles();
        typewriterEffect(LETTER_TEXT, letterTextContainer, 120, () => {
            // Show continue button when typing is complete
            letterContinueBtn.style.display = 'block';
            letterContinueBtn.classList.add('fade-in');
        });
    }, 800);
});

// Letter screen - Continue button
letterContinueBtn.addEventListener('click', () => {
    transitionToScreen(memoriesScreen, 300);
    
    setTimeout(() => {
        createFloatingHearts(memoriesHeartsContainer);
        typewriterEffect(MEMORIES_TEXT, memoriesTextContainer, 120, () => {
            memoriesContinueBtn.style.display = 'block';
            memoriesContinueBtn.classList.add('fade-in');
        });
    }, 800);
});

// Memories screen - Continue button
memoriesContinueBtn.addEventListener('click', () => {
    transitionToScreen(reasonsScreen, 300);
    
    setTimeout(() => {
        typewriterReasons(REASONS_TEXT, reasonsTextContainer, () => {
            reasonsContinueBtn.style.display = 'block';
            reasonsContinueBtn.classList.add('fade-in');
        });
    }, 800);
});

// Reasons screen - Continue button
reasonsContinueBtn.addEventListener('click', () => {
    transitionToScreen(anticipationScreen, 300);
    
    // Show loading dots, then reveal button after delay
    setTimeout(() => {
        anticipationContinueBtn.style.display = 'block';
        anticipationContinueBtn.classList.add('fade-in');
    }, 3000); // Make them wait 3 seconds
});

// Anticipation screen - Continue button
anticipationContinueBtn.addEventListener('click', () => {
    transitionToScreen(questionScreen, 400);
});

// Question screen - YES button
yesBtn.addEventListener('click', () => {
    markUserInteraction();
    transitionToScreen(yesScreen, 400);
    
    // Start animations and audio after screen transition
    setTimeout(() => {
        createFallingHearts();
        createConfetti();
        playBackgroundAudio();
        
        // Make certificate dance
        if (certificate) {
            certificate.classList.add('dancing');
            setTimeout(() => {
                certificate.classList.remove('dancing');
            }, 2000);
        }
    }, 800);
});

// Audio toggle button
if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => {
        markUserInteraction();
        toggleAudio();
    });
}

// Certificate interactive elements
const certificateName = document.querySelector('.certificate-name');
const certificateText = document.querySelector('.certificate-text');
const certificateHeader = document.querySelector('.certificate-header h3');

if (certificateName) {
    certificateName.addEventListener('click', () => {
        createClickHeart(
            certificateName.getBoundingClientRect().left + certificateName.offsetWidth / 2,
            certificateName.getBoundingClientRect().top + certificateName.offsetHeight / 2
        );
        certificateName.style.animation = 'none';
        setTimeout(() => {
            certificateName.style.animation = 'pulse 0.6s ease-in-out';
        }, 10);
    });
}

if (certificateText) {
    certificateText.addEventListener('click', () => {
        createClickHeart(
            certificateText.getBoundingClientRect().left + certificateText.offsetWidth / 2,
            certificateText.getBoundingClientRect().top + certificateText.offsetHeight / 2
        );
    });
}

if (certificateHeader) {
    certificateHeader.addEventListener('click', () => {
        // Create multiple hearts
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createClickHeart(
                    certificateHeader.getBoundingClientRect().left + certificateHeader.offsetWidth / 2 + (Math.random() - 0.5) * 100,
                    certificateHeader.getBoundingClientRect().top + certificateHeader.offsetHeight / 2 + (Math.random() - 0.5) * 100
                );
            }, i * 100);
        }
    });
}

// Question screen - NO button hover effect
noBtn.addEventListener('mouseenter', () => {
    // Add slight rotation for more playful movement
    noBtn.style.transform += ' rotate(10deg)';
});

noBtn.addEventListener('mouseleave', () => {
    noBtn.style.transform = '';
});

// NO button click - make it more fun!
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    noButtonClicks++;
    
    // Create heart at click position
    createClickHeart(e.clientX, e.clientY);
    
    // Move button to random position
    const randomX = Math.random() * (window.innerWidth - 200);
    const randomY = Math.random() * (window.innerHeight - 100);
    noBtn.style.position = 'absolute';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    noBtn.style.transform = `rotate(${360 * noButtonClicks}deg) scale(${1 - noButtonClicks * 0.1})`;
    noBtn.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    
    // Fun messages based on click count
    const messages = [
        'Are you sure? 😊',
        'Really? 💕',
        'Think again! ❤️',
        'Come on... 💖',
        'Last chance! 💗',
        'Okay, I give up! You win! 😄'
    ];
    
    setTimeout(() => {
        if (noButtonClicks <= messages.length) {
            alert(messages[noButtonClicks - 1]);
        }
        
        // After 5 clicks, make YES button bigger and more prominent
        if (noButtonClicks >= 5) {
            yesBtn.style.transform = 'scale(1.3)';
            yesBtn.style.animation = 'pulse 0.8s ease-in-out infinite';
            yesBtn.textContent = 'YES ❤️ (Please?)';
        }
    }, 600);
});

// ============================================
// INTERACTIVE FEATURES
// ============================================

/**
 * Add click-to-create-hearts feature on question and yes screens
 */
function enableClickHearts() {
    document.addEventListener('click', (e) => {
        // Only on question and yes screens
        if (questionScreen.classList.contains('active') || yesScreen.classList.contains('active')) {
            // Don't create hearts on button clicks
            if (!e.target.closest('button') && !e.target.closest('.certificate')) {
                createClickHeart(e.clientX, e.clientY);
            }
        }
        
        // On certificate screen, create hearts anywhere
        if (yesScreen.classList.contains('active') && !e.target.closest('.certificate') && !e.target.closest('button')) {
            createClickHeart(e.clientX, e.clientY);
        }
    });
}

/**
 * Add double-click easter egg
 */
function enableEasterEggs() {
    let clickCount = 0;
    let clickTimer;
    
    document.addEventListener('click', (e) => {
        if (yesScreen.classList.contains('active')) {
            clickCount++;
            
            clearTimeout(clickTimer);
            clickTimer = setTimeout(() => {
                clickCount = 0;
            }, 500);
            
            if (clickCount === 7) {
                // Easter egg: 7 clicks creates confetti explosion
                createConfetti();
                for (let i = 0; i < 20; i++) {
                    setTimeout(() => {
                        createClickHeart(
                            e.clientX + (Math.random() - 0.5) * 200,
                            e.clientY + (Math.random() - 0.5) * 200
                        );
                    }, i * 50);
                }
                clickCount = 0;
            }
        }
    });
}

/**
 * Add keyboard navigation
 */
function enableKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Enter or Space to continue
        if (e.key === 'Enter' || e.key === ' ') {
            const activeScreen = document.querySelector('.screen.active');
            
            if (activeScreen === introScreen && introContinueBtn) {
                introContinueBtn.click();
            } else if (activeScreen === letterScreen && letterContinueBtn && letterContinueBtn.style.display !== 'none') {
                letterContinueBtn.click();
            } else if (activeScreen === memoriesScreen && memoriesContinueBtn && memoriesContinueBtn.style.display !== 'none') {
                memoriesContinueBtn.click();
            } else if (activeScreen === reasonsScreen && reasonsContinueBtn && reasonsContinueBtn.style.display !== 'none') {
                reasonsContinueBtn.click();
            } else if (activeScreen === anticipationScreen && anticipationContinueBtn && anticipationContinueBtn.style.display !== 'none') {
                anticipationContinueBtn.click();
            } else if (activeScreen === questionScreen) {
                // Y for yes, N for no
                if (e.key.toLowerCase() === 'y') {
                    yesBtn.click();
                } else if (e.key.toLowerCase() === 'n') {
                    noBtn.click();
                }
            }
        }
        
        // Escape to go back (optional)
        if (e.key === 'Escape' && questionScreen.classList.contains('active')) {
            // Could add back navigation if desired
        }
    });
}

// ============================================
// INITIALIZATION
// ============================================

// Ensure intro screen is visible on load
document.addEventListener('DOMContentLoaded', () => {
    introScreen.classList.add('active');
    
    // Set certificate date to today
    setCertificateDate();
    
    // Preload audio (but don't play until user interaction)
    if (backgroundAudio) {
        backgroundAudio.load();
    }
    
    // Enable interactive features
    enableClickHearts();
    enableKeyboardNavigation();
    enableEasterEggs();
    
    // Add touch feedback for mobile
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
    
    // Add mouse move sparkles on certificate screen
    document.addEventListener('mousemove', (e) => {
        if (yesScreen.classList.contains('active') && Math.random() > 0.95) {
            createClickHeart(e.clientX, e.clientY);
        }
    });
});

// Handle page visibility - pause audio when tab is hidden
document.addEventListener('visibilitychange', () => {
    if (backgroundAudio) {
        if (document.hidden) {
            backgroundAudio.pause();
            updateAudioButton(false);
        } else if (userHasInteracted && yesScreen.classList.contains('active')) {
            backgroundAudio.play().then(() => {
                updateAudioButton(true);
            }).catch(() => {
                // Ignore autoplay errors
            });
        }
    }
});

// Update audio button when audio ends
if (backgroundAudio) {
    backgroundAudio.addEventListener('ended', () => {
        updateAudioButton(false);
    });
    
    backgroundAudio.addEventListener('play', () => {
        updateAudioButton(true);
    });
    
    backgroundAudio.addEventListener('pause', () => {
        updateAudioButton(false);
    });
}

// Add smooth scroll behavior for letter container on mobile
if (letterTextContainer) {
    letterTextContainer.addEventListener('touchstart', () => {
        letterTextContainer.style.overflowY = 'auto';
    });
}
