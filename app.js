// ==========================================================
//  网站交互逻辑 —— 内容来自 config.js，无需在此修改文案
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    const cfg = window.SITE_CONFIG || {};
    const $ = (id) => document.getElementById(id);

    // ---------- 渲染静态内容 ----------
    document.title = cfg.siteTitle || cfg.siteName || '个人主页';
    $('navLogo').textContent = cfg.siteName || '';
    $('heroGreeting').textContent = (cfg.hero && cfg.hero.greeting) || '';
    $('heroTitle').textContent = (cfg.hero && cfg.hero.name) || '';
    $('heroTagline').textContent = (cfg.hero && cfg.hero.tagline) || '';
    $('ctaBtn').textContent = (cfg.hero && cfg.hero.ctaText) || '点我';
    $('ctaContact').textContent = (cfg.hero && cfg.hero.ctaContact) || '联系我';
    $('aboutText').textContent = cfg.about || '';
    $('contactEmail').textContent = cfg.email || '';
    $('footerText').textContent = `${cfg.footer || ''} · © ${new Date().getFullYear()} ${cfg.author || ''}`;

    // 导航菜单
    const navItems = [
        { label: '关于我', href: '#about' },
        { label: '我的技能', href: '#features' },
        { label: '联系我', href: '#contact' }
    ];
    $('navMenu').innerHTML = navItems
        .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
        .join('');

    // 特色卡片
    const features = cfg.features || [];
    $('featuresGrid').innerHTML = features
        .map((f) => `
            <article class="glass feature-card reveal">
                <div class="feature-card__icon" aria-hidden="true">${f.icon || '✨'}</div>
                <h3 class="feature-card__title">${f.title}</h3>
                <p class="feature-card__desc">${f.desc}</p>
            </article>`)
        .join('');

    // ---------- 打字机效果 ----------
    const typeTarget = $('typeText');
    const texts = (cfg.hero && cfg.hero.typing) || [];
    if (texts.length) {
        let textIndex = 0, charIndex = 0, deleting = false;
        const tick = () => {
            const current = texts[textIndex];
            charIndex += deleting ? -1 : 1;
            typeTarget.textContent = current.slice(0, charIndex);
            let delay = deleting ? 60 : 110;
            if (!deleting && charIndex === current.length) {
                delay = 1600;
                deleting = true;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                textIndex = (textIndex + 1) % texts.length;
                delay = 350;
            }
            setTimeout(tick, delay);
        };
        tick();
    }

    // ---------- 主题切换（持久化 + 跟随系统） ----------
    const themeToggle = $('themeToggle');
    const quickThemeIcon = $('quickThemeIcon');
    const applyTheme = (theme) => {
        document.documentElement.dataset.theme = theme;
        const icon = theme === 'dark' ? '☀️' : '🌙';
        const label = theme === 'dark' ? '切换浅色模式' : '切换深色模式';
        themeToggle.textContent = icon;
        themeToggle.setAttribute('aria-label', label);
        if (quickThemeIcon) quickThemeIcon.textContent = icon;
    };
    const toggleTheme = () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', next);
        applyTheme(next);
    };
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
    themeToggle.addEventListener('click', toggleTheme);
    const quickThemeBtn = $('quickTheme');
    if (quickThemeBtn) quickThemeBtn.addEventListener('click', toggleTheme);

    // ---------- 导航栏滚动效果 ----------
    const navbar = $('navbar');
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // ---------- 移动端汉堡菜单 ----------
    const menuToggle = $('menuToggle');
    const navMenu = $('navMenu');
    const closeMenu = () => {
        navMenu.classList.remove('open');
        menuToggle.classList.remove('open');
    };
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        menuToggle.classList.toggle('open');
    });
    navMenu.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') closeMenu();
    });

    // ---------- 滚动渐入 ----------
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    // ---------- CTA 点击：爱心粒子 ----------
    const heartEmojis = ['💖', '💕', '💗', '✨', '💜'];
    $('ctaBtn').addEventListener('click', (e) => {
        for (let i = 0; i < 14; i++) {
            const heart = document.createElement('span');
            heart.className = 'heart-particle';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = `${e.clientX}px`;
            heart.style.top = `${e.clientY}px`;
            heart.style.setProperty('--dx', `${(Math.random() - 0.5) * 220}px`);
            heart.style.setProperty('--dy', `${-80 - Math.random() * 160}px`);
            document.body.appendChild(heart);
            heart.addEventListener('animationend', () => heart.remove());
        }
    });

    // ---------- 复制邮箱 + Toast ----------
    const toast = $('toast');
    let toastTimer;
    const showToast = (msg) => {
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
    };
    const copyEmail = async () => {
        const email = cfg.email || '';
        if (!email) return;
        try {
            await navigator.clipboard.writeText(email);
            showToast('✅ 邮箱已复制到剪贴板');
        } catch {
            // 剪贴板不可用时的降级方案
            const input = document.createElement('input');
            input.value = email;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            input.remove();
            showToast('✅ 邮箱已复制到剪贴板');
        }
    };
    $('copyBtn').addEventListener('click', copyEmail);
    const quickCopyBtn = $('quickCopy');
    if (quickCopyBtn) quickCopyBtn.addEventListener('click', copyEmail);
});