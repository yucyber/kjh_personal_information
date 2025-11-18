// 项目展开折叠功能
toggleProject = function (element) {
    const projectContent = element.nextElementSibling;
    const toggleIcon = element.querySelector('.toggle-icon');

    // 切换展开状态
    element.classList.toggle('expanded');
    projectContent.classList.toggle('expanded');

    // 旋转图标
    if (element.classList.contains('expanded')) {
        toggleIcon.style.transform = 'rotate(90deg)';
    } else {
        toggleIcon.style.transform = 'rotate(0deg)';
    }

    // 添加动画效果
    element.style.transform = 'scale(1.02)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 150);
}

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function () {
    // 添加滚动动画效果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 观察所有section元素
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // 添加技能项的悬停效果
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.transform = 'translateX(10px) scale(1.02)';
            this.style.boxShadow = '0 5px 20px rgba(74, 144, 226, 0.2)';
        });

        item.addEventListener('mouseleave', function () {
            this.style.transform = 'translateX(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });

    // 添加项目项的点击波纹效果
    const projectHeaders = document.querySelectorAll('.project-header');
    projectHeaders.forEach(header => {
        header.addEventListener('click', function (e) {
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(74, 144, 226, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = (e.clientX - this.getBoundingClientRect().left - 10) + 'px';
            ripple.style.top = (e.clientY - this.getBoundingClientRect().top - 10) + 'px';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.pointerEvents = 'none';

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    // 添加标题的点击波纹效果
    const headerRippleTargets = document.querySelectorAll('.collapsible-header');
    headerRippleTargets.forEach(target => {
        target.addEventListener('click', function (e) {
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(74, 144, 226, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = (e.clientX - this.getBoundingClientRect().left - 10) + 'px';
            ripple.style.top = (e.clientY - this.getBoundingClientRect().top - 10) + 'px';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.pointerEvents = 'none';
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => { ripple.remove(); }, 600);
        });
        target.addEventListener('keydown', function (e) {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            const rect = this.getBoundingClientRect();
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(74, 144, 226, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = (rect.width / 2 - 10) + 'px';
            ripple.style.top = (rect.height / 2 - 10) + 'px';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.pointerEvents = 'none';
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            setTimeout(() => { ripple.remove(); }, 600);
        });
    });

    // 添加键盘导航支持
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            const focusedElement = document.activeElement;
            if (focusedElement.classList.contains('project-header')) {
                e.preventDefault();
                toggleProject(focusedElement);
            }
        }
    });

    // 使项目头部可以通过Tab键聚焦
    projectHeaders.forEach(header => {
        header.setAttribute('tabindex', '0');
        header.setAttribute('role', 'button');
        header.setAttribute('aria-expanded', 'false');
    });

    // 添加平滑滚动到顶部功能
    const scrollToTop = document.createElement('div');
    scrollToTop.innerHTML = '↑';
    scrollToTop.style.position = 'fixed';
    scrollToTop.style.bottom = '30px';
    scrollToTop.style.right = '30px';
    scrollToTop.style.width = '50px';
    scrollToTop.style.height = '50px';
    scrollToTop.style.background = '#4a90e2';
    scrollToTop.style.color = 'white';
    scrollToTop.style.borderRadius = '50%';
    scrollToTop.style.display = 'flex';
    scrollToTop.style.alignItems = 'center';
    scrollToTop.style.justifyContent = 'center';
    scrollToTop.style.fontSize = '24px';
    scrollToTop.style.cursor = 'pointer';
    scrollToTop.style.opacity = '0';
    scrollToTop.style.transition = 'all 0.3s ease';
    scrollToTop.style.zIndex = '1000';
    scrollToTop.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';

    document.body.appendChild(scrollToTop);

    // 显示/隐藏返回顶部按钮
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            scrollToTop.style.opacity = '1';
        } else {
            scrollToTop.style.opacity = '0';
        }
    });

    // 点击返回顶部
    scrollToTop.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 添加打印功能
    const printButton = document.createElement('button');
    printButton.innerHTML = '🖨️ 打印简历';
    printButton.style.position = 'fixed';
    printButton.style.top = '20px';
    printButton.style.right = '20px';
    printButton.style.background = '#4a90e2';
    printButton.style.color = 'white';
    printButton.style.border = 'none';
    printButton.style.padding = '10px 15px';
    printButton.style.borderRadius = '5px';
    printButton.style.cursor = 'pointer';
    printButton.style.fontSize = '14px';
    printButton.style.zIndex = '1000';
    printButton.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    printButton.style.transition = 'all 0.3s ease';

    printButton.addEventListener('mouseenter', function () {
        this.style.background = '#357abd';
        this.style.transform = 'translateY(-2px)';
    });

    printButton.addEventListener('mouseleave', function () {
        this.style.background = '#4a90e2';
        this.style.transform = 'translateY(0)';
    });

    printButton.addEventListener('click', function () {
        window.print();
    });

    document.body.appendChild(printButton);
    const sectionHeaders = document.querySelectorAll('.collapsible-header');
    sectionHeaders.forEach(header => {
        const bodyId = header.getAttribute('aria-controls');
        const body = document.getElementById(bodyId);
        if (!body) return;

        const syncState = (isExpanded) => {
            header.setAttribute('aria-expanded', String(isExpanded));
            header.classList.toggle('expanded', isExpanded);
            body.classList.toggle('expanded', isExpanded);
        };

        syncState(header.getAttribute('aria-expanded') !== 'false');

        header.addEventListener('click', function () {
            const expanded = header.getAttribute('aria-expanded') === 'true';
            syncState(!expanded);
        });

        header.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const expanded = header.getAttribute('aria-expanded') === 'true';
                syncState(!expanded);
            }
        });
    });
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebarMask = document.querySelector('.sidebar-mask');
    function closeSidebar() {
        if (!sidebar) return;
        sidebar.classList.remove('open');
        if (sidebarMask) sidebarMask.classList.remove('show');
    }
    function openSidebar() {
        if (!sidebar) return;
        sidebar.classList.add('open');
        if (sidebarMask) sidebarMask.classList.add('show');
    }
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function () { openSidebar(); });
    }
    if (sidebarMask) {
        sidebarMask.addEventListener('click', function () { closeSidebar(); });
    }
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const id = link.getAttribute('href').replace('#', '');
            const target = document.getElementById(id);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            closeSidebar();
        });
    });
    const observedSections = document.querySelectorAll('section.section');
    const spy = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                sidebarLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
            }
        });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0.01 });
    observedSections.forEach(s => { if (s.id) spy.observe(s); });

});

// 添加CSS动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @media print {
        .scroll-to-top, .print-button {
            display: none !important;
        }
    }
`;
document.head.appendChild(style);