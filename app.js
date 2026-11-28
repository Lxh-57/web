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

    // 头像
    const avatarImg = $('avatarImg');
    if (avatarImg) {
        if (cfg.avatar) {
            avatarImg.src = cfg.avatar;
            const ownerName = cfg.author || (cfg.hero && cfg.hero.name) || '';
            avatarImg.alt = ownerName ? `${ownerName}的头像` : '头像';
        } else {
            avatarImg.remove();
        }
    }
    $('contactEmail').textContent = cfg.email || '';

    // QQ 板块（未配置则隐藏）
    const qqCard = $('qqCard');
    const qq = cfg.qq ? String(cfg.qq).trim() : '';
    if (qqCard) {
        if (qq) {
            $('contactQQ').textContent = qq;
        } else {
            qqCard.hidden = true;
        }
    }

    // 我的 QQ 板块（未配置则隐藏）
    const qqMsterCard = $('qqMsterCard');
    const qqMster = cfg.qqMster ? String(cfg.qqMster).trim() : '';
    if (qqMsterCard) {
        if (qqMster) {
            $('contactQQMster').textContent = qqMster;
            // 标题下的说明小字（留空则不占位）
            const noteEl = $('contactQQMsterNote');
            if (noteEl) {
                const note = cfg.qqMsterNote ? String(cfg.qqMsterNote).trim() : '';
                noteEl.textContent = note;
                noteEl.hidden = !note;
            }
        } else {
            qqMsterCard.hidden = true;
        }
    }

    // B 站板块（未配置则隐藏）
    const biliCard = $('biliCard');
    const bili = cfg.bilibili || {};
    const biliUid = bili.uid ? String(bili.uid).trim() : '';
    const biliName = bili.name ? String(bili.name).trim() : '';
    if (biliCard) {
        if (biliUid || biliName) {
            $('contactBiliUid').textContent = biliUid ? `UID: ${biliUid}` : '';
            const biliLink = $('contactBiliName');
            biliLink.textContent = biliName || '我的 B 站主页';
            biliLink.href = bili.url || (biliUid ? `https://space.bilibili.com/${biliUid}` : '#');
        } else {
            biliCard.hidden = true;
        }
    }

    // 页脚 GitHub 仓库（未配置则隐藏）
    const githubLink = $('footerGithub');
    if (githubLink) {
        const githubUrl = cfg.github ? String(cfg.github).trim() : '';
        if (githubUrl) {
            githubLink.href = githubUrl;
        } else {
            githubLink.hidden = true;
        }
    }

    $('footerText').textContent = `${cfg.footer || ''} · © ${new Date().getFullYear()} ${cfg.author || ''}`;

    // 导航菜单
    const navItems = [
        { label: '关于我', href: '#about' },
        { label: '我的技能', href: '#features' },
        { label: '我的过去', href: '#history' },
        { label: '联系我', href: '#contact' }
    ];
    $('navMenu').innerHTML = navItems
        .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
        .join('');

    // 特色卡片（配置 link 后整卡变为链接，新窗口打开）
    const features = cfg.features || [];
    $('featuresGrid').innerHTML = features
        .map((f) => {
            const link = f.link ? String(f.link).trim() : '';
            const inner = `
                <div class="feature-card__icon" aria-hidden="true">${f.icon || '✨'}</div>
                <h3 class="feature-card__title">${f.title}</h3>
                <p class="feature-card__desc">${f.desc}</p>`;
            return link
                ? `<a class="glass feature-card reveal" href="${link}" target="_blank" rel="noopener noreferrer">${inner}</a>`
                : `<article class="glass feature-card reveal">${inner}</article>`;
        })
        .join('');

    // 我的过去（时间轴；未配置则隐藏整个板块）
    const timelineEntries = Array.isArray(cfg.timeline) ? cfg.timeline : [];
    const historySection = $('history');
    const timelineList = $('timelineList');
    if (historySection && timelineList) {
        if (timelineEntries.length) {
            timelineEntries.forEach((ev) => {
                const date = ev && ev.date ? String(ev.date).trim() : '';
                const place = ev && ev.place ? String(ev.place).trim() : '';
                const title = ev && ev.title ? String(ev.title) : '';
                const text = ev && ev.text ? String(ev.text) : '';

                const item = document.createElement('div');
                item.className = 'timeline__item reveal';

                const node = document.createElement('span');
                node.className = 'timeline__node';
                node.setAttribute('aria-hidden', 'true');

                const card = document.createElement('div');
                card.className = 'timeline__card glass';

                const meta = document.createElement('p');
                meta.className = 'timeline__meta';
                // 4 个不换行空格，保证「YYYY-MM-DD    地点」格式不被折叠
                meta.textContent = date + (place ? '\u00A0\u00A0\u00A0\u00A0' + place : '');

                const titleEl = document.createElement('h3');
                titleEl.className = 'timeline__title';
                titleEl.textContent = title;

                const textEl = document.createElement('p');
                textEl.className = 'timeline__text';
                textEl.textContent = text;

                card.append(meta, titleEl, textEl);
                item.append(node, card);
                timelineList.appendChild(item);
            });
        } else {
            historySection.hidden = true;
        }
    }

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
    const applyTheme = (theme) => {
        document.documentElement.dataset.theme = theme;
        const icon = theme === 'dark' ? '日' : '夜';
        const label = theme === 'dark' ? '切换浅色模式' : '切换深色模式';
        themeToggle.textContent = icon;
        themeToggle.setAttribute('aria-label', label);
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

    // ---------- 缓动滚动（不依赖浏览器原生 smooth，系统禁用动效时同样生效） ----------
    const navbarHeight = () => {
        const nav = $('navbar');
        return nav ? nav.offsetHeight : 0;
    };
    let scrollAnimationId = null;
    let settleToken = 0;

    const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const cancelScrollAnimation = () => {
        if (scrollAnimationId !== null) {
            cancelAnimationFrame(scrollAnimationId);
            scrollAnimationId = null;
        }
    };

    const smoothScrollTo = (targetY, duration = 700, onDone) => {
        cancelScrollAnimation();
        const startY = window.scrollY;
        const distance = targetY - startY;
        if (Math.abs(distance) < 2) {
            if (onDone) onDone();
            return;
        }
        const startTime = performance.now();

        const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const y = startY + distance * easeInOutCubic(progress);
            window.scrollTo({ top: y, behavior: 'instant' });
            if (progress < 1) {
                scrollAnimationId = requestAnimationFrame(step);
            } else {
                scrollAnimationId = null;
                if (onDone) onDone();
            }
        };
        scrollAnimationId = requestAnimationFrame(step);
    };

    const scrollToTarget = (selector) => {
        const target = typeof selector === 'string' ? document.querySelector(selector) : selector;
        if (!target) return false;
        // 目标位置要减去固定导航栏高度，避免区块标题被遮挡
        const computeTop = () =>
            Math.max(0, target.getBoundingClientRect().top + window.scrollY - navbarHeight() - 8);
        const distance = Math.abs(computeTop() - window.scrollY);
        const duration = Math.min(900, Math.max(500, distance * 0.6));

        smoothScrollTo(computeTop(), duration, () => {
            // 导航栏 padding 有 0.3s 过渡，高度会变化；在几个时间点重新校正到最终位置
            const token = ++settleToken;
            [60, 200, 380].forEach((delay) => {
                setTimeout(() => {
                    if (token !== settleToken || scrollAnimationId !== null) return;
                    const corrected = computeTop();
                    if (Math.abs(corrected - window.scrollY) > 1) {
                        window.scrollTo({ top: corrected, behavior: 'instant' });
                    }
                }, delay);
            });
        });
        return true;
    };

    // 用户主动滚动时立即中断动画，避免"抢滚动"
    ['wheel', 'touchstart', 'keydown'].forEach((evt) => {
        window.addEventListener(evt, () => {
            cancelScrollAnimation();
            settleToken++;
        }, { passive: true });
    });

    // 接管所有页内锚点跳转
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        const hash = link.getAttribute('href');
        if (!hash || hash === '#') return;
        const target = document.querySelector(hash);
        if (!target) return;
        e.preventDefault();
        scrollToTarget(hash);
        try {
            history.pushState(null, '', hash);
        } catch {
            // file:// 等不透明来源环境下 pushState 不可用，忽略即可
        }
    });

    // 带 hash 首次打开时直接定位（不做动画）
    if (location.hash) {
        const initial = document.querySelector(location.hash);
        if (initial) {
            requestAnimationFrame(() => {
                const top = initial.getBoundingClientRect().top + window.scrollY - navbarHeight() - 8;
                window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
            });
        }
    }

    // ---------- CTA 点击：爱心粒子 + 滚动到指定区块 ----------
    const heartEmojis = ['zako', '💕', '💗', '🌟', '✨'];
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
        scrollToTarget((cfg.hero && cfg.hero.ctaTarget) || '#history');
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
    // 通用复制：优先 Clipboard API，失败时降级到 execCommand
    const copyText = async (text, successMsg) => {
        const value = (text || '').trim();
        if (!value) return;
        try {
            await navigator.clipboard.writeText(value);
            showToast(successMsg);
        } catch {
            // 剪贴板不可用时的降级方案
            const input = document.createElement('input');
            input.value = value;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            input.remove();
            showToast(successMsg);
        }
    };
    const copyEmail = () => copyText(cfg.email, '✅ 邮箱已复制到剪贴板');
    $('copyBtn').addEventListener('click', copyEmail);

    const copyQQBtn = $('copyQQ');
    if (copyQQBtn) copyQQBtn.addEventListener('click', () => copyText(qq, '✅ QQ 号已复制到剪贴板'));

    const copyQQMsterBtn = $('copyQQMster');
    if (copyQQMsterBtn) copyQQMsterBtn.addEventListener('click', () => copyText(qqMster, '✅ QQ 号已复制到剪贴板'));
});