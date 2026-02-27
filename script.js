document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       Mobile Navigation Menu
       ========================================== */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    /* ==========================================
       Hero Section Typewriter Effect
       ========================================== */
    const typewriterElement = document.getElementById('typewriter');
    const words = [
        'Cybersecurity Student.',
        'SOC Analyst Trainee.',
        'SIEM Enthusiast.',
        'Network Defender.'
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster deleting
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150; // Normal typing
        }

        // If word is completely typed
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end of word
        }
        // If word is completely deleted
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before new word
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing effect after initial delay
    setTimeout(type, 1000);

    /* ==========================================
       Scroll Reveal Animation
       ========================================== */
    // Add reveal class to sections
    const hiddenElements = document.querySelectorAll('.section .container > *, .timeline-item, .project-card, .skill-category');
    hiddenElements.forEach(el => el.classList.add('reveal'));

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    hiddenElements.forEach(el => observer.observe(el));

    /* ==========================================
       Matrix Rain Canvas Background
       ========================================== */
    const canvas = document.getElementById('matrix-bg');
    const ctx = canvas.getContext('2d');

    // Make canvas full screen
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters - katakana + latin + nums
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ';
    const charArray = chars.split('');

    const fontSize = 14;
    let columns = canvas.width / fontSize;
    // Array of drops - one per column
    let drops = [];

    function initDrops() {
        columns = canvas.width / fontSize;
        drops = [];
        for (let x = 0; x < columns; x++) {
            drops[x] = 1; // 1 = y coordinate of the drop
        }
    }

    initDrops();

    function drawMatrix() {
        // Black BG for the canvas
        // Translucent BG to show trail
        ctx.fillStyle = 'rgba(5, 7, 10, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#0F0'; // Green text
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            // Random character to print
            const text = charArray[Math.floor(Math.random() * charArray.length)];

            // Randomly make some characters brighter
            if (Math.random() > 0.95) {
                ctx.fillStyle = '#FFF';
            } else {
                ctx.fillStyle = 'rgba(0, 255, 65, 0.5)';
            }

            // x = i * fontSize, y = value of drops[i] * fontSize
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            // Sending the drop back to the top randomly after it has crossed the screen
            // Adding a randomness to the reset to make the drops scattered on the Y axis
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }

            // Incrementing Y coordinate
            drops[i]++;
        }
    }

    // Run the animation loop
    setInterval(drawMatrix, 50);

});
