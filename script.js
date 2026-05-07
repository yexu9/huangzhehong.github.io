// 注册GSAP插件
gsap.registerPlugin(ScrollTrigger);

// 移动端菜单切换
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLink = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// 点击导航链接关闭移动端菜单
navLink.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// 导航栏滚动效果
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if(window.scrollY > 50) {
        navbar.style.padding = "12px 0";
    } else {
        navbar.style.padding = "18px 0";
    }
});

// 页面加载入场动画
window.addEventListener('load', () => {
    gsap.from('.hero-name', {opacity:0, y:30, duration:1});
    gsap.from('.hero-job', {opacity:0, y:30, duration:1, delay:0.2});
    gsap.from('.hero-desc', {opacity:0, y:30, duration:1, delay:0.4});
    gsap.from('.hero-btn-group', {opacity:0, y:30, duration:1, delay:0.6});
});

// 滚动触发板块渐入动画
gsap.utils.toArray('.section').forEach(section => {
    gsap.from(section, {
        opacity: 0,
        y: 60,
        duration: 1,
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });
});

// 项目卡片点击跳转详情
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('click', () => {
        const id = card.dataset.id;
        window.location.href = `project-detail.html?id=${id}`;
    });
});

// 图片懒加载兼容
document.addEventListener("DOMContentLoaded", function() {
    let lazyImages = document.querySelectorAll("img[loading='lazy']");
    if ("IntersectionObserver" in window) {
        let lazyImageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    let lazyImage = entry.target;
                    lazyImage.classList.add('loaded');
                    lazyImageObserver.unobserve(lazyImage);
                }
            });
        });
        lazyImages.forEach(function(lazyImage) {
            lazyImageObserver.observe(lazyImage);
        });
    }
});