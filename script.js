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

// ========== COURSES DATA (Kengaytirilgan) ==========
const courses = [
    {
        id: 1,
        title: "Fortepiano",
        category: "Klassik",
        icon: "🎹",
        image: "https://images.unsplash.com/photo-1552422535-c45813c61732?w=400&h=250&fit=crop",
        desc: "Klassik va zamonaviy pianino darslari. Nota o'qish, texnika va ijro mahorati.",
        duration: "3 oy",
        lessons: "24 dars",
        price: "850 000 so'm",
        level: "Boshlang'ich - Yuqori",
        age: "7 yoshdan",
        students: "45+ o'quvchi"
    },
    {
        id: 2,
        title: "Akustik Gitara",
        category: "String",
        icon: "🎸",
        image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=400&h=250&fit=crop",
        desc: "Akustik gitara chalishni o'rganing. Akkordlar, arpejjio va qo'shiqlar.",
        duration: "3 oy",
        lessons: "24 dars",
        price: "750 000 so'm",
        level: "Boshlang'ich",
        age: "10 yoshdan",
        students: "60+ o'quvchi"
    },
    {
        id: 3,
        title: "Elektro Gitara",
        category: "String",
        icon: "🎸⚡",
        image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=400&h=250&fit=crop",
        desc: "Elektro gitara texnikasi, solo, riff va rock musiqasi asoslari.",
        duration: "4 oy",
        lessons: "32 dars",
        price: "850 000 so'm",
        level: "O'rta",
        age: "12 yoshdan",
        students: "35+ o'quvchi"
    },
    {
        id: 4,
        title: "Baraban",
        category: "Percussion",
        icon: "🥁",
        image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=400&h=250&fit=crop",
        desc: "Ritm hissini rivojlantirish va baraban chalish texnikasi.",
        duration: "4 oy",
        lessons: "32 dars",
        price: "900 000 so'm",
        level: "Boshlang'ich - Yuqori",
        age: "8 yoshdan",
        students: "30+ o'quvchi"
    },
    {
        id: 5,
        title: "Vokal",
        category: "Vokal",
        icon: "🎤",
        image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=250&fit=crop",
        desc: "Ovozni to'g'ri qo'yish, nafas mashqlari va sahna mahorati.",
        duration: "3 oy",
        lessons: "24 dars",
        price: "800 000 so'm",
        level: "Boshlang'ich",
        age: "12 yoshdan",
        students: "50+ o'quvchi"
    },
    {
        id: 6,
        title: "Skripka",
        category: "String",
        icon: "🎻",
        image: "https://images.unsplash.com/photo-1465821185615-20b3c2fbf41b?w=400&h=250&fit=crop",
        desc: "Klassik musiqa asoslari va skripka chalish texnikasi.",
        duration: "4 oy",
        lessons: "32 dars",
        price: "950 000 so'm",
        level: "Boshlang'ich",
        age: "6 yoshdan",
        students: "25+ o'quvchi"
    },
    {
        id: 7,
        title: "Saksafon",
        category: "Wind",
        icon: "🎷",
        image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400&h=250&fit=crop",
        desc: "Jazz va estrada yo'nalishlari. Saksafon chalish asoslari.",
        duration: "4 oy",
        lessons: "32 dars",
        price: "1 000 000 so'm",
        level: "O'rta",
        age: "12 yoshdan",
        students: "20+ o'quvchi"
    },
    {
        id: 8,
        title: "Flayta",
        category: "Wind",
        icon: "🎶",
        image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400&h=250&fit=crop",
        desc: "Flayta chalish texnikasi va nafas mashqlari.",
        duration: "3 oy",
        lessons: "24 dars",
        price: "700 000 so'm",
        level: "Boshlang'ich",
        age: "8 yoshdan",
        students: "28+ o'quvchi"
    },
    {
        id: 9,
        title: "Violonchel",
        category: "String",
        icon: "🎻",
        image: "https://images.unsplash.com/photo-1460036521480-ff49c08c2781?w=400&h=250&fit=crop",
        desc: "Violonchel chalish texnikasi va klassik musiqa asoslari.",
        duration: "5 oy",
        lessons: "40 dars",
        price: "1 100 000 so'm",
        level: "Boshlang'ich",
        age: "8 yoshdan",
        students: "15+ o'quvchi"
    },
    {
        id: 10,
        title: "Domra",
        category: "String",
        icon: "🎵",
        image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=400&h=250&fit=crop",
        desc: "Milliy cholg'u asbobi. Domra chalish texnikasi.",
        duration: "3 oy",
        lessons: "24 dars",
        price: "650 000 so'm",
        level: "Boshlang'ich",
        age: "7 yoshdan",
        students: "32+ o'quvchi"
    },
    {
        id: 11,
        title: "Rubob",
        category: "String",
        icon: "🎵",
        image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=400&h=250&fit=crop",
        desc: "An'anaviy sharq cholg'usi. Rubob chalish san'ati.",
        duration: "4 oy",
        lessons: "32 dars",
        price: "800 000 so'm",
        level: "Boshlang'ich",
        age: "9 yoshdan",
        students: "22+ o'quvchi"
    },
    {
        id: 12,
        title: "Musiqa Nazariyasi",
        category: "Theory",
        icon: "📖",
        image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=250&fit=crop",
        desc: "Nota o'qish, solfedjo va musiqa nazariyasi asoslari.",
        duration: "2 oy",
        lessons: "16 dars",
        price: "500 000 so'm",
        level: "Boshlang'ich",
        age: "10 yoshdan",
        students: "55+ o'quvchi"
    }
];

// ========== RENDER COURSES ==========
const coursesGrid = document.getElementById('coursesGrid');
if (coursesGrid) {
    courses.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <div class="course-image">
                <img src="${course.image}" alt="${course.title}" loading="lazy">
                <div class="course-icon">${course.icon}</div>
            </div>
            <div class="course-content">
                <span class="course-category">${course.category}</span>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-desc">${course.desc}</p>
                <div class="course-details">
                    <div class="detail-item">
                        <i class="far fa-clock"></i>
                        <span>${course.duration}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-book-open"></i>
                        <span>${course.lessons}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-users"></i>
                        <span>${course.students}</span>
                    </div>
                </div>
                <div class="course-meta">
                    <span><i class="fas fa-tag"></i> ${course.price}</span>
                    <span><i class="fas fa-chart-line"></i> ${course.level}</span>
                </div>
                <a href="#contact" class="course-btn" data-course="${course.title}">Bog‘lanish <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
        coursesGrid.appendChild(card);
    });
}

// ========== TEACHERS DATA (Kengaytirilgan) ==========
const teachers = [
    {
        id: 1,
        name: "Alisher Karimov",
        specialty: "Pianino ustazi",
        icon: "🎹",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
        desc: "10 yillik tajriba. Konservatoriya bitiruvchisi. Xalqaro konkurslar laureati.",
        experience: "10+ yil",
        students: "120+",
        achievements: ["Xalqaro konkurs g'olibi", "Eng yaxshi pedagog 2023"]
    },
    {
        id: 2,
        name: "Madina Rahimova",
        specialty: "Vokal ustazi",
        icon: "🎤",
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&h=300&fit=crop",
        desc: "7 yillik tajriba. Opera va estrada vokali bo'yicha mutaxassis.",
        experience: "7 yil",
        students: "85+",
        achievements: ["Estrada konkursi g'olibi", "Teleko'rsatuvlar ishtirokchisi"]
    },
    {
        id: 3,
        name: "Jasur To'xtayev",
        specialty: "Gitara ustazi",
        icon: "🎸",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
        desc: "8 yillik tajriba. Flamenko va klassik gitara bo'yicha mutaxassis.",
        experience: "8 yil",
        students: "95+",
        achievements: ["Gitara festivali laureati", "Master-klasslar muallifi"]
    },
    {
        id: 4,
        name: "Dilnoza Abdurahmonova",
        specialty: "Skripka ustazi",
        icon: "🎻",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop",
        desc: "9 yillik tajriba. Simfonik orkestr sobiq a'zosi.",
        experience: "9 yil",
        students: "70+",
        achievements: ["Simfonik orkestr solisti", "Bolalar skripka ansambli asoschisi"]
    },
    {
        id: 5,
        name: "Bahrom Saidov",
        specialty: "Baraban ustazi",
        icon: "🥁",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop",
        desc: "6 yillik tajriba. Rock va jazz yo'nalishlari bo'yicha mutaxassis.",
        experience: "6 yil",
        students: "55+",
        achievements: ["Rock guruhi a'zosi", "Ritm master-klasslari muallifi"]
    },
    {
        id: 6,
        name: "Sevara Nazarova",
        specialty: "Saksafon ustazi",
        icon: "🎷",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop",
        desc: "5 yillik tajriba. Jazz musiqasi bo'yicha mutaxassis.",
        experience: "5 yil",
        students: "40+",
        achievements: ["Jazz festivali ishtirokchisi", "Jazz ansambli rahbari"]
    }
];

// ========== RENDER TEACHERS ==========
const teachersGrid = document.getElementById('teachersGrid');
if (teachersGrid) {
    teachers.forEach(teacher => {
        const card = document.createElement('div');
        card.className = 'teacher-card';
        const achievements = teacher.achievements
            .map(item => `<span class="achievement-badge"><i class="fas fa-trophy"></i> ${item}</span>`)
            .join('');
        card.innerHTML = `
            <div class="teacher-image">
                <img src="${teacher.image}" alt="${teacher.name}" loading="lazy">
            </div>
            <div class="teacher-content">
                <div class="teacher-icon">${teacher.icon}</div>
                <h3 class="teacher-name">${teacher.name}</h3>
                <p class="teacher-specialty">${teacher.specialty}</p>
                <p class="teacher-desc">${teacher.desc}</p>
                <div class="teacher-stats">
                    <div class="stat-item">
                        <span class="stat-value">${teacher.experience}</span>
                        <span class="stat-label">Tajriba</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${teacher.students}</span>
                        <span class="stat-label">O'quvchilar</span>
                    </div>
                </div>
                <div class="teacher-achievements">${achievements}</div>
            </div>
        `;
        teachersGrid.appendChild(card);
    });
}

// ========== CONTACT FORM ==========
// There is no backend: a valid message is kept in localStorage and the
// visitor sees the success state, an invalid one shows the error state.
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const MESSAGES_KEY = 'melodySchoolMessages';

function showFormMessage(type, text) {
    formMessage.className = `form-message ${type}`;
    formMessage.textContent = text;
}

function validateContact(data) {
    if (data.name.length < 2) return "Iltimos, ismingizni kiriting.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) return "Email manzil noto'g'ri.";
    if (data.phone && !/^\+?[0-9\s()-]{9,18}$/.test(data.phone)) return "Telefon raqam noto'g'ri.";
    if (data.message.length < 5) return "Xabaringizni yozing (kamida 5 ta belgi).";
    return '';
}

if (contactForm && formMessage) {
    contactForm.setAttribute('novalidate', '');

    contactForm.addEventListener('submit', event => {
        event.preventDefault();
        const formData = new FormData(contactForm);
        const data = {
            name: String(formData.get('name') || '').trim(),
            email: String(formData.get('email') || '').trim(),
            phone: String(formData.get('phone') || '').trim(),
            message: String(formData.get('message') || '').trim(),
        };

        const error = validateContact(data);
        if (error) {
            showFormMessage('error', error);
            return;
        }

        try {
            const saved = JSON.parse(localStorage.getItem(MESSAGES_KEY) || '[]');
            saved.push({ ...data, sentAt: new Date().toISOString() });
            localStorage.setItem(MESSAGES_KEY, JSON.stringify(saved));
        } catch (e) {
            // Storage can be disabled (private mode); the message is still accepted.
        }

        showFormMessage('success', `Rahmat, ${data.name}! Xabaringiz qabul qilindi, tez orada siz bilan bog'lanamiz.`);
        contactForm.reset();
    });

    contactForm.addEventListener('input', () => {
        if (formMessage.classList.contains('error')) formMessage.className = 'form-message';
    });
}

// "Contact" buttons on course cards prefill the message with the course name.
document.querySelectorAll('.course-btn[data-course]').forEach(button => {
    button.addEventListener('click', () => {
        const messageField = document.getElementById('message');
        if (messageField && !messageField.value.trim()) {
            messageField.value = `Salom! "${button.dataset.course}" kursi haqida ma'lumot olmoqchiman.`;
        }
    });
});
