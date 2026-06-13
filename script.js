// ========== NAVBAR SCROLL & HAMBURGER ==========
const navbar = document.querySelector('.navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = '12px 0';
        navbar.style.background = 'rgba(10, 10, 26, 0.98)';
    } else {
        navbar.style.padding = '16px 0';
        navbar.style.background = 'rgba(10, 10, 26, 0.95)';
    }
});

hamburger?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ========== ACTIVE NAV LINK ON SCROLL ==========
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========== COUNTER ANIMATION ==========
const counters = document.querySelectorAll('.stat-number');
let counted = false;

function startCounters() {
    if (counted) return;
    counted = true;
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        updateCounter();
    });
}

const heroStats = document.querySelector('.hero-stats');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounters();
            observer.disconnect();
        }
    });
}, { threshold: 0.3 });

if (heroStats) observer.observe(heroStats);

// ========== COURSES DATA ==========
const courses = [
    { icon: '🎹', title: 'Pianino', desc: 'Klassik va zamonaviy pianino darslari', duration: '3 oy', price: '850 000 sum' },
    { icon: '🎸', title: 'Gitara', desc: 'Akustik va elektro gitara chalishni o‘rganing', duration: '3 oy', price: '750 000 sum' },
    { icon: '🥁', title: 'Baraban', desc: 'Ritm hissini rivojlantirish va baraban chalish', duration: '4 oy', price: '900 000 sum' },
    { icon: '🎤', title: 'Vokal', desc: 'Ovozni to‘g‘ri qo‘yish va nafas mashqlari', duration: '3 oy', price: '800 000 sum' },
    { icon: '🎻', title: 'Skripka', desc: 'Klassik musiqa asoslari va texnika', duration: '4 oy', price: '950 000 sum' },
    { icon: '🎷', title: 'Saksafon', desc: 'Jazz va estrada yo‘nalishlari', duration: '4 oy', price: '1 000 000 sum' }
];

const coursesGrid = document.getElementById('coursesGrid');
if (coursesGrid) {
    courses.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <div class="course-image">${course.icon}</div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-desc">${course.desc}</p>
                <div class="course-meta">
                    <span><i class="far fa-clock"></i> ${course.duration}</span>
                    <span><i class="fas fa-tag"></i> ${course.price}</span>
                </div>
                <a href="#contact" class="course-btn">Bog‘lanish <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
        coursesGrid.appendChild(card);
    });
}

// ========== TEACHERS DATA ==========
const teachers = [
    { name: 'Alisher Karimov', specialty: 'Pianino ustazi', desc: '10 yillik tajriba, konservatoriya bitiruvchisi', icon:}]