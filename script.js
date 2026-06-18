// 1. قراءة الثيم المحفوظ وتطبيقه فوراً على عنصر الـ html قبل تحميل الواجهة لمنع الوميض الأبيض
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

// 2. إدارة الأزرار والأحداث بعد اكتمال تحميل عناصر الصفحة (DOM)
document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeToggle');
    
    // تحديث شكل ونص الزر بناءً على الثيم الحالي المطبق
    if (themeBtn) {
        themeBtn.innerHTML = savedTheme === 'dark' ? '☀️ الوضع الفاتح' : '🌙 الوضع الليلي';
        
        // حدث الضغط على الزر للتبديل وحفظ الخيار لكل الصفحات
        themeBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // تطبيق الثيم الجديد وحفظه في المتصفح
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // تغيير نص الزر
            themeBtn.innerHTML = newTheme === 'dark' ? '☀️ الوضع الفاتح' : '🌙 الوضع الليلي';
        });
    }
});



// Navigation Toggle

const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Active Nav Link
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Form Submission
const contactForm = document.getElementById('contactForm');

contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = new FormData(contactForm);
    
    // Show success message
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'تم الإرسال بنجاح ✓';
    submitBtn.style.background = '#10b981';
    
    // Reset form
    contactForm.reset();
    
    // Restore button after 3 seconds
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
    }, 3000);
});

// Smooth Scroll Behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe course cards and feature items
document.querySelectorAll('.course-card, .feature-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroAnimation = document.querySelector('.hero-animation');
    
    if (heroAnimation) {
        heroAnimation.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
});

// Counter animation for statistics
const stats = document.querySelectorAll('.stat-item h3');

const startCounting = (element, target) => {
    let count = 0;
    const increment = target / 100;
    
    const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
            count = target;
            clearInterval(timer);
        }
        
        // Format the number
        if (element.textContent.includes('+')) {
            element.textContent = Math.floor(count) + '+';
        } else if (element.textContent.includes('%')) {
            element.textContent = Math.floor(count) + '%';
        } else {
            element.textContent = Math.floor(count);
        }
    }, 20);
};

// Observe stats section
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const h3 = entry.target.querySelector('h3');
            const text = h3.textContent;
            const number = parseInt(text);
            
            startCounting(h3, number);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(item => {
    statsObserver.observe(item);
});

// Mobile menu close on outside click
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        navMenu?.classList.remove('active');
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

console.log('✨ موقع منصة التدريب جاهز للاستخدام!');

// دالة لتطبيق الثيم وتحديث النص/الأيقونة في الزر
function setTheme(theme) {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme); // حفظ الخيار في متصفح المستخدم
    
    // تحديث أيقونة الزر بناءً على الوضع الحالي
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        themeBtn.innerHTML = theme === 'dark' ? '☀️ الوضع الفاتح' : '🌙 الوضع الليلي';
    }
}

// تشغيل الكود بمجرد تحميل الصفحة للتحقق من الثيم المحفوظ
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    // إضافة حدث الضغط على زر التبديل
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-bs-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            setTheme(newTheme);
        });
    }
});
