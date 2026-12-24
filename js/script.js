/**
==========================================================================
MASIHA PORTFOLIO — CORE SCRIPT
Functionality: Mobile Navigation, Dynamic Year, Role Rotator, Contact Handler
Author: Masiha
==========================================================================
*/
document.addEventListener('DOMContentLoaded', () => {
// ----------------------------------------------------------------------
// 1. DYNAMIC COPYRIGHT YEAR
// به‌روزرسانی خودکار سال جاری در فوتر
// ----------------------------------------------------------------------
const yearElement = document.getElementById('current-year');
if (yearElement) {
yearElement.textContent = new Date().getFullYear();
}
// ----------------------------------------------------------------------
// 2. MOBILE NAVIGATION TOGGLE
// مدیریت باز و بسته شدن منوی همبرگری در صفحه‌های کوچک
// ----------------------------------------------------------------------
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (menuToggle && mobileMenu) {
    const toggleMenu = () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isExpanded));

        if (isExpanded) {
            mobileMenu.setAttribute('hidden', '');
        } else {
            mobileMenu.removeAttribute('hidden');
        }
    };

    menuToggle.addEventListener('click', toggleMenu);

    // بستن منو با کلیک روی هر کدام از لینک‌های ناوبری
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach((link) => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            mobileMenu.setAttribute('hidden', '');
        });
    });
}

// ----------------------------------------------------------------------
// 3. ROLE TEXT ROTATOR (HERO SECTION)
// چرخش ملایم عبارات کلیدی در بخش معرفی برای ایجاد حس پویایی
// ----------------------------------------------------------------------
const roleTextElement = document.getElementById('role-text');
const roles = [
    'Creative Technology',
    'Frontend Development',
    'Applied AI & Automation',
    'Visual Storytelling'
];
let currentRoleIndex = 0;

if (roleTextElement) {
    setInterval(() => {
        // افکت محو شدن کوتاه هنگام تغییر کلمه
        roleTextElement.style.opacity = '0';
        roleTextElement.style.transition = 'opacity 0.3s ease';

        setTimeout(() => {
            currentRoleIndex = (currentRoleIndex + 1) % roles.length;
            roleTextElement.textContent = roles[currentRoleIndex];
            roleTextElement.style.opacity = '1';
        }, 300);
    }, 3200);
}

// ----------------------------------------------------------------------
// 4. CONTACT FORM HANDLER (Formspree)
// فرم مستقیماً به Formspree ارسال می‌شود و نیازی به جلوگیری جاوااسکریپت ندارد.
}// ----------------------------------------------------------------------
// 5. NAVBAR BACKGROUND SCROLL EFFECT
// افزایش تیرگی و کادر نوار بالا هنگام اسکرول به پایین
// ----------------------------------------------------------------------
const siteHeader = document.getElementById('site-header');

if (siteHeader) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            siteHeader.style.padding = '16px 0';
            siteHeader.style.backgroundColor = 'rgba(8, 8, 8, 0.95)';
        } else {
            siteHeader.style.padding = '24px 0';
            siteHeader.style.backgroundColor = 'rgba(8, 8, 8, 0.85)';
        }
    });
}
