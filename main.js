// Custom Cursor Logic
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.custom-cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`;
    follower.style.transform = `translate3d(${e.clientX - 20}px, ${e.clientY - 20}px, 0)`;
});

document.addEventListener('mousedown', () => {
    cursor.style.transform += ' scale(0.8)';
    follower.style.transform += ' scale(1.5)';
});

document.addEventListener('mouseup', () => {
    cursor.style.transform = cursor.style.transform.replace(' scale(0.8)', '');
    follower.style.transform = follower.style.transform.replace(' scale(1.5)', '');
});

const interactiveElements = document.querySelectorAll('a, button, .glass-card, .terrain-btn');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        follower.style.width = '80px';
        follower.style.height = '80px';
        follower.style.background = 'rgba(0, 242, 255, 0.1)';
        cursor.style.opacity = '0.5';
    });
    el.addEventListener('mouseleave', () => {
        follower.style.width = '40px';
        follower.style.height = '40px';
        follower.style.background = 'transparent';
        cursor.style.opacity = '1';
    });
});

// Initializing Lucide Icons
if (window.lucide) {
    window.lucide.createIcons();
}

// "Slow Sliding" Product Slider Logic
const slider = document.getElementById('slider');
let isDown = false;
let startX;
let scrollLeft;

// Auto-sliding logic
let scrollAmount = 0;
const step = 0.5; // Controls the "Slow" speed

function autoSlide() {
    if (!isDown) { // Only auto-slide when user is not interacting
        slider.scrollLeft += step;

        // Wrap around logic for infinite feel
        if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
            slider.scrollLeft = 0;
        }
    }
    requestAnimationFrame(autoSlide);
}

// Start auto-sliding
autoSlide();

// Interaction Logic
slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
    isDown = false;
    slider.classList.remove('active');
});

slider.addEventListener('mouseup', () => {
    isDown = false;
    slider.classList.remove('active');
});

slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2; // scroll-fast
    slider.scrollLeft = scrollLeft - walk;
});

// Parallax effect for Hero Image
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth / 2) * 0.05;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.05;

    const heroImage = document.querySelector('.hero-visual img');
    if (heroImage) {
        heroImage.style.transform = `rotate(-25deg) translate(${moveX}px, ${moveY}px)`;
    }
});

// Step-Sync Logic
const terrainBtns = document.querySelectorAll('.terrain-btn');
const terrainBg = document.getElementById('terrain-bg');
const terrainShoe = document.getElementById('terrain-shoe');

const terrainData = {
    cyber: {
        bg: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f',
        shoe: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'
    },
    volcanic: {
        bg: 'https://images.unsplash.com/photo-1501854140801-50d01698950b',
        shoe: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa'
    },
    lunar: {
        bg: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa',
        shoe: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86'
    }
};

terrainBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class
        terrainBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const terrain = btn.dataset.terrain;

        // Change Body Theme
        document.body.className = `terrain-${terrain}`;

        // Change Visuals
        terrainBg.style.opacity = '0';
        setTimeout(() => {
            terrainBg.style.backgroundImage = `url('${terrainData[terrain].bg}')`;
            terrainShoe.src = terrainData[terrain].shoe;
            terrainBg.style.opacity = '0.3';
        }, 500);
    });
});

// Scroll Reveal Observer
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 1s ease-out';
    observer.observe(section);
});
