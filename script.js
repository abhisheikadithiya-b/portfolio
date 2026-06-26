// --- State Variables for Canvas Background Physics and Color ---
let currentRGB = { r: 139, g: 92, b: 246 };
let targetRGB = { r: 139, g: 92, b: 246 };
let scrollVelocity = 0;
let lastScrollY = window.scrollY;

// --- Scroll and Navbar Logic ---

const navbar = document.getElementById('navbar');
const progressBar = document.getElementById('scroll-progress-bar');
const collage = document.getElementById('about-collage');

window.addEventListener('scroll', () => {
    // 1. Scroll Velocity calculation for Canvas physics warp
    const currentScrollY = window.scrollY;
    scrollVelocity += Math.abs(currentScrollY - lastScrollY) * 0.15;
    lastScrollY = currentScrollY;

    // 2. Navbar styling
    if (window.scrollY > 50) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.background = 'rgba(10, 10, 20, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.padding = '0';
        navbar.style.background = 'transparent';
        navbar.style.backdropFilter = 'none';
    }

    // 3. Scroll Progress Bar
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    if (progressBar) {
        progressBar.style.width = scrolled + '%';
    }

    // 4. Background Canvas Color Target Interpolation
    const sectionsData = [
        { id: 'home', r: 139, g: 92, b: 246 },     // violet
        { id: 'about', r: 99, g: 102, b: 241 },    // indigo
        { id: 'projects', r: 16, g: 185, b: 129 }, // green
        { id: 'contact', r: 249, g: 115, b: 22 }   // orange
    ];
    let selectedColor = sectionsData[0];
    sectionsData.forEach(sec => {
        const el = document.getElementById(sec.id);
        if (el) {
            const top = el.offsetTop - 350;
            if (window.scrollY >= top) {
                selectedColor = sec;
            }
        }
    });
    targetRGB = { r: selectedColor.r, g: selectedColor.g, b: selectedColor.b };

    // 5. Hero Card Entrance Collapse (assembles as it enters, disperses as it leaves)
    const heroCard = document.querySelector('.profile-card');
    const homeSection = document.getElementById('home');
    if (heroCard && homeSection) {
        const rect = homeSection.getBoundingClientRect();
        const elementTop = rect.top;
        const viewportHeight = window.innerHeight;
        
        let progress = 1;
        if (elementTop > 0) {
            // Assembling as it enters from the bottom
            progress = 1 - (elementTop / viewportHeight);
        } else {
            // Dispersing as it leaves past the top (over 450px scroll range)
            progress = 1 - (Math.abs(elementTop) / 450);
        }
        progress = Math.max(0, Math.min(1, progress));
        heroCard.style.setProperty('--hero-progress', progress);
    }

    // 6. About Collage Progress
    if (collage) {
        const rect = collage.getBoundingClientRect();
        const elementTop = rect.top;
        const viewportHeight = window.innerHeight;
        const startPos = viewportHeight;
        const endPos = viewportHeight * 0.2;
        let progress = (startPos - elementTop) / (startPos - endPos);
        progress = Math.max(0, Math.min(1, progress));
        collage.style.setProperty('--collage-progress', progress);
    }

    // 7. Skills Grid Scattered-to-Aligned Collapse Progress
    const skillsGrid = document.querySelector('.skills-grid');
    if (skillsGrid) {
        const rect = skillsGrid.getBoundingClientRect();
        const elementTop = rect.top;
        const viewportHeight = window.innerHeight;
        const startPos = viewportHeight * 0.95;
        const endPos = viewportHeight * 0.25;
        let progress = (startPos - elementTop) / (startPos - endPos);
        progress = Math.max(0, Math.min(1, progress));
        skillsGrid.style.setProperty('--skills-progress', progress);
    }

    // 8. Projects Grid Collapsing Collapse Progress
    const projectsGrid = document.querySelector('.projects-grid');
    if (projectsGrid) {
        const rect = projectsGrid.getBoundingClientRect();
        const elementTop = rect.top;
        const viewportHeight = window.innerHeight;
        const startPos = viewportHeight * 0.95;
        const endPos = viewportHeight * 0.25;
        let progress = (startPos - elementTop) / (startPos - endPos);
        progress = Math.max(0, Math.min(1, progress));
        projectsGrid.style.setProperty('--projects-progress', progress);
    }

    // 9. Contact Grid Merge Progress
    const contactGrid = document.querySelector('.contact-grid');
    if (contactGrid) {
        const rect = contactGrid.getBoundingClientRect();
        const elementTop = rect.top;
        const viewportHeight = window.innerHeight;
        const startPos = viewportHeight * 0.95;
        const endPos = viewportHeight * 0.35;
        let progress = (startPos - elementTop) / (startPos - endPos);
        progress = Math.max(0, Math.min(1, progress));
        contactGrid.style.setProperty('--contact-progress', progress);
    }

    // 9b. About Info Grid Scattered-to-Aligned Collapse Progress
    const infoGrid = document.querySelector('.about-info-grid');
    if (infoGrid) {
        const rect = infoGrid.getBoundingClientRect();
        const elementTop = rect.top;
        const viewportHeight = window.innerHeight;
        const startPos = viewportHeight * 0.95;
        const endPos = viewportHeight * 0.25;
        let progress = (startPos - elementTop) / (startPos - endPos);
        progress = Math.max(0, Math.min(1, progress));
        infoGrid.style.setProperty('--info-progress', progress);
    }

    // 9c. Education List progress calculation
    const eduList = document.querySelector('.education-list');
    if (eduList) {
        const rect = eduList.getBoundingClientRect();
        const elementTop = rect.top;
        const viewportHeight = window.innerHeight;
        const startPos = viewportHeight * 0.95;
        const endPos = viewportHeight * 0.25;
        let progress = (startPos - elementTop) / (startPos - endPos);
        progress = Math.max(0, Math.min(1, progress));
        eduList.style.setProperty('--edu-progress', progress);
    }

    // 9d. Goals Grid progress calculation
    const goalsGrid = document.querySelector('.goals-grid');
    if (goalsGrid) {
        const rect = goalsGrid.getBoundingClientRect();
        const elementTop = rect.top;
        const viewportHeight = window.innerHeight;
        const startPos = viewportHeight * 0.95;
        const endPos = viewportHeight * 0.25;
        let progress = (startPos - elementTop) / (startPos - endPos);
        progress = Math.max(0, Math.min(1, progress));
        goalsGrid.style.setProperty('--goals-progress', progress);
    }

    // 9e. Languages Grid progress calculation
    const langGrid = document.querySelector('.languages-grid');
    if (langGrid) {
        const rect = langGrid.getBoundingClientRect();
        const elementTop = rect.top;
        const viewportHeight = window.innerHeight;
        const startPos = viewportHeight * 0.95;
        const endPos = viewportHeight * 0.25;
        let progress = (startPos - elementTop) / (startPos - endPos);
        progress = Math.max(0, Math.min(1, progress));
        langGrid.style.setProperty('--lang-progress', progress);
    }


    // 10. Parallax Floating Decor
    const scrollY = window.scrollY;
    document.querySelectorAll('.tech-decor').forEach((el, i) => {
        const speed = 0.05 + (i % 3) * 0.03;
        el.style.transform = `translateY(${scrollY * speed}px) rotate(${(scrollY * 0.02) % 360}deg)`;
    });
});

// Initial trigger to configure page-load states
window.dispatchEvent(new Event('scroll'));

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
        });
        this.classList.add('active');

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active link switching based on scroll position
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// --- Text Splitting for Reveal Animations ---
document.querySelectorAll('.reveal-text').forEach(textEl => {
    const splitTextToSpans = (element) => {
        const nodes = Array.from(element.childNodes);
        let wordIndex = 0;
        element.innerHTML = '';
        
        nodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
                const words = node.textContent.split(/(\s+)/);
                words.forEach(word => {
                    if (word.trim() === '') {
                        element.appendChild(document.createTextNode(word));
                    } else {
                        const span = document.createElement('span');
                        span.classList.add('reveal-word');
                        span.textContent = word;
                        span.style.transitionDelay = `${wordIndex * 45}ms`;
                        element.appendChild(span);
                        wordIndex++;
                    }
                });
            } else if (node.nodeType === Node.ELEMENT_NODE) {
                const clone = node.cloneNode(true);
                splitTextToSpans(clone);
                element.appendChild(clone);
                wordIndex += clone.querySelectorAll('.reveal-word').length;
            }
        });
    };
    splitTextToSpans(textEl);
});

// --- Floating Tech Decor Backgrounds ---
function createTechDecor() {
    const decorSections = ['#about', '#projects', '#contact'];
    const snippets = [
        '01101001', 'const ai = new Agent();', 'import { neural } from "network";',
        'console.log("hello world");', '[ { id: 1 } ]', '<html>',
        '&lt;div class="glow"&gt;', 'await response.json();', 'function init() {}',
        'Object.assign({}, state)'
    ];
    
    decorSections.forEach((secSelector, index) => {
        const sec = document.querySelector(secSelector);
        if (!sec) return;
        
        sec.style.position = 'relative';
        
        for (let i = 0; i < 3; i++) {
            const el = document.createElement('div');
            el.className = 'tech-decor';
            el.innerHTML = snippets[(index * 3 + i) % snippets.length];
            el.style.top = `${20 + Math.random() * 60}%`;
            el.style.left = `${10 + Math.random() * 80}%`;
            el.style.transform = `rotate(${Math.random() * 40 - 20}deg)`;
            sec.appendChild(el);
        }
    });
}
createTechDecor();

// --- Intersection Observer for Fade-in Animations ---

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-section, .reveal-text').forEach(el => {
    observer.observe(el);
});

// --- AI / Tech Canvas Background Animation (Interactive Neural Network) ---

const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
let mouse = { x: null, y: null, radius: 150 };

function initCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}

window.addEventListener('resize', () => {
    initCanvas();
    createParticles();
});

window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
});

window.addEventListener('mouseout', () => {
    mouse.x = undefined;
    mouse.y = undefined;
});

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1;
        this.vy = (Math.random() - 0.5) * 1;
        this.radius = Math.random() * 2 + 1;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
    }

    update() {
        // Apply scrollVelocity speed multiplier capped to prevent particles shooting away
        const speedMultiplier = 1 + Math.min(12, scrollVelocity) * 0.12;
        this.x += this.vx * speedMultiplier;
        this.y += this.vy * speedMultiplier;

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;

        // Interactive mouse repel
        if (mouse.x != null && mouse.y != null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius) {
                let forceDirectionX = dx / distance;
                let forceDirectionY = dy / distance;
                let force = (mouse.radius - distance) / mouse.radius;
                let directionX = forceDirectionX * force * this.density * 0.6;
                let directionY = forceDirectionY * force * this.density * 0.6;
                
                this.x -= directionX;
                this.y -= directionY;
            }
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${Math.round(currentRGB.r)}, ${Math.round(currentRGB.g)}, ${Math.round(currentRGB.b)}, 0.7)`;
        ctx.fill();
    }
}

function createParticles() {
    particles = [];
    const particleCount = Math.floor((width * height) / 10000); 
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);

    // Decay scroll speed velocity
    scrollVelocity *= 0.93;

    // Linear interpolate colors towards active target section colors
    currentRGB.r += (targetRGB.r - currentRGB.r) * 0.04;
    currentRGB.g += (targetRGB.g - currentRGB.g) * 0.04;
    currentRGB.b += (targetRGB.b - currentRGB.b) * 0.04;

    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Connective bounds stretch based on scroll speed
            const maxConnectDistance = 120 + Math.min(12, scrollVelocity) * 3;
            if (distance < maxConnectDistance) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(${Math.round(currentRGB.r)}, ${Math.round(currentRGB.g)}, ${Math.round(currentRGB.b)}, ${0.15 - distance / (maxConnectDistance * 6)})`; 
                ctx.lineWidth = 1;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(animate);
}

// Initialize
initCanvas();
createParticles();
animate();

// Form Submissions
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    // If the page is loaded locally using the file:// protocol,
    // let it submit normally using standard HTML POST redirect to bypass CORS restrictions.
    if (window.location.protocol === 'file:') {
        return;
    }

    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Sending...';

    const nameVal = document.getElementById('contact-name').value;
    const emailVal = document.getElementById('contact-email').value;
    const messageVal = document.getElementById('contact-message').value;

    fetch("https://formsubmit.co/ajax/abhisheikadithiya.pro@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: nameVal,
            gmail: emailVal,
            message: messageVal
        })
    })
    .then(response => response.json())
    .then(data => {
        btn.innerHTML = 'Message Sent!';
        e.target.reset();
        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 3000);
    })
    .catch(error => {
        btn.innerHTML = 'Error! Try Again';
        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 3000);
        console.error('Error submitting form:', error);
    });
});

// --- Interactive 3D Mouse Parallax Tilt for Welcome Section ---
const welcome = document.getElementById('welcome');
const welcomeContent = welcome ? welcome.querySelector('.welcome-content') : null;

if (welcome && welcomeContent) {
    welcome.addEventListener('mousemove', (e) => {
        const rect = welcome.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        const tiltX = (y / (rect.height / 2)) * -10; // Max 10 deg tilt
        const tiltY = (x / (rect.width / 2)) * 10;
        
        welcomeContent.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(10px)`;
    });
    
    welcome.addEventListener('mouseleave', () => {
        welcomeContent.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
}

// --- Dynamic Age Calculation ---
function updateDynamicAge() {
    const birthDate = new Date(2008, 1, 9); // Feb 9, 2008 (month index is 0-indexed, so 1 is February)
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    const ageElement = document.getElementById('dynamic-age');
    if (ageElement) {
        ageElement.textContent = age;
    }
}
updateDynamicAge();

// --- Mobile Navigation Hamburger Menu Toggle ---
const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');

if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    // Automatically close the menu when a link is clicked
    navLinksContainer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });
}
