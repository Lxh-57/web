// ==========================================================
//  网站交互逻辑 —— 内容来自 config.js，无需在此修改文案
//  支持简中 / 繁中 / 英文三语切换，语言选择持久化
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {
    const SHARED = window.SITE_CONFIG || {};
    const LANGUAGES = ['zh', 'zhHant', 'en'];
    const LANG_LABELS = { zh: '简', zhHant: '繁', en: 'EN' };
    const LANG_ATTRS = { zh: 'zh-CN', zhHant: 'zh-Hant', en: 'en' };
    const $ = (id) => document.getElementById(id);

    // ---------- 语言检测（手动选择 > 浏览器语言） ----------
    const detectLanguage = () => {
        const nav = (navigator.language || '').toLowerCase();
        if (nav.startsWith('zh')) {
            // zh-TW / zh-HK / zh-MO / zh-Hant 视为繁体
            return /hant|tw|hk|mo/.test(nav) ? 'zhHant' : 'zh';
        }
        return nav.startsWith('en') ? 'en' : 'zh';
    };
    let currentLang = (() => {
        const saved = localStorage.getItem('lang');
        if (saved && LANGUAGES.includes(saved)) return saved;
        return detectLanguage();
    })();
    // 当前语言配置 = 共享字段 + 对应语言文案
    const getCfg = () => ({ ...SHARED, ...((SHARED.text || {})[currentLang] || {}) });

    // ---------- 语言开关（三段胶囊滑块） ----------
    const langSwitch = $('langSwitch');
    langSwitch.innerHTML = [
        '<span class="lang-switch__slider" aria-hidden="true"></span>',
        ...LANGUAGES.map((l) => `<button type="button" class="lang-switch__option" data-lang="${l}">${LANG_LABELS[l]}</button>`)
    ].join('');
    langSwitch.addEventListener('click', (e) => {
        const btn = e.target.closest('.lang-switch__option');
        if (btn && btn.dataset.lang) setLanguage(btn.dataset.lang);
    });

    // ---------- 打字机效果 ----------
    const typeTarget = $('typeText');
    let typeTimer = null;
    const startTypewriter = (texts) => {
        clearTimeout(typeTimer);
        if (!texts || !texts.length) {
            typeTarget.textContent = '';
            return;
        }
        let textIndex = 0;
        let charIndex = 0;
        let deleting = false;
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
            typeTimer = setTimeout(tick, delay);
        };
        tick();
    };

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
    const observeReveals = () => {
        document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
    };

    // ---------- 主题切换（持久化 + 跟随系统） ----------
    const themeToggle = $('themeToggle');
    let currentTheme = 'light';
    const applyTheme = (theme) => {
        currentTheme = theme;
        document.documentElement.dataset.theme = theme;
        const ui = getCfg().ui || {};
        themeToggle.textContent = theme === 'dark' ? '日' : '夜';
        themeToggle.setAttribute('aria-label', theme === 'dark' ? (ui.themeToLight || '') : (ui.themeToDark || ''));
    };
    const toggleTheme = () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', next);
        applyTheme(next);
    };
    themeToggle.addEventListener('click', toggleTheme);

    // ---------- 渲染全部内容（语言切换时重跑） ----------
    const renderAll = () => {
        const cfg = getCfg();
        const hero = cfg.hero || {};
        const ui = cfg.ui || {};

        document.title = cfg.siteTitle || cfg.siteName || '个人主页';
        $('navLogo').textContent = cfg.siteName || '';

        $('heroGreeting').textContent = hero.greeting || '';
        $('heroTitle').textContent = hero.name || '';
        $('heroTagline').textContent = hero.tagline || '';
        $('ctaBtn').textContent = hero.ctaText || '点我';
        $('ctaContact').textContent = hero.ctaContact || '';
        $('aboutText').textContent = cfg.about || '';

        // 板块标题
        const sec = cfg.section || {};
        $('aboutTitle').textContent = sec.about || '';
        $('featuresTitle').textContent = sec.features || '';
        $('historyTitle').textContent = sec.history || '';
        $('contactTitle').textContent = sec.contact || '';

        // 头像
        const avatarImg = $('avatarImg');
        if (avatarImg && cfg.avatar) {
            avatarImg.src = cfg.avatar;
            const ownerName = cfg.author || hero.name || '';
            avatarImg.alt = ownerName ? ownerName + (ui.avatarSuffix || '') : '';
        }

        // 联系卡标签与复制按钮
        const labels = cfg.contact || {};
        $('emailLabel').textContent = labels.email || '';
        $('qqLabel').textContent = labels.qq || '';
        $('biliLabel').textContent = labels.bili || '';
        $('qqMsterLabel').textContent = labels.qqMster || '';
        $('copyBtn').textContent = ui.copyEmail || '复制';
        $('copyQQ').textContent = ui.copyQQ || '复制';
        $('copyQQMster').textContent = ui.copyQQ || '复制';

        // 邮箱
        $('contactEmail').textContent = cfg.email || '';

        // QQ 板块（未配置则隐藏）
        const qq = cfg.qq ? String(cfg.qq).trim() : '';
        const qqCard = $('qqCard');
        qqCard.hidden = !qq;
        if (qq) $('contactQQ').textContent = qq;

        // 主人 QQ 板块（未配置则隐藏）
        const qqMster = cfg.qqMster ? String(cfg.qqMster).trim() : '';
        const qqMsterCard = $('qqMsterCard');
        qqMsterCard.hidden = !qqMster;
        if (qqMster) {
            $('contactQQMster').textContent = qqMster;
            const noteEl = $('contactQQMsterNote');
            const note = cfg.qqMsterNote ? String(cfg.qqMsterNote).trim() : '';
            noteEl.textContent = note;
            noteEl.hidden = !note;
        }

        // B 站板块（未配置则隐藏）
        const bili = cfg.bilibili || {};
        const biliUid = bili.uid ? String(bili.uid).trim() : '';
        const biliName = bili.name ? String(bili.name).trim() : '';
        const biliCard = $('biliCard');
        biliCard.hidden = !(biliUid || biliName);
        if (biliUid || biliName) {
            $('contactBiliUid').textContent = biliUid ? (ui.uidPrefix || 'UID: ') + biliUid : '';
            const biliLink = $('contactBiliName');
            biliLink.textContent = biliName || ui.biliFallback || '';
            biliLink.href = bili.url || (biliUid ? `https://space.bilibili.com/${biliUid}` : '#');
        }

        // 页脚 GitHub 仓库（未配置则隐藏）
        const githubLink = $('footerGithub');
        const githubUrl = cfg.github ? String(cfg.github).trim() : '';
        githubLink.hidden = !githubUrl;
        if (githubUrl) githubLink.href = githubUrl;
        $('githubText').textContent = ui.githubText || '';
        $('footerText').textContent = `${cfg.footer || ''} · © ${new Date().getFullYear()} ${cfg.author || ''}`;

        // 导航菜单
        const nav = cfg.nav || {};
        const navItems = [
            { label: nav.about, href: '#about' },
            { label: nav.features, href: '#features' },
            { label: nav.history, href: '#history' },
            { label: nav.contact, href: '#contact' }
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
        historySection.hidden = !timelineEntries.length;
        timelineList.innerHTML = '';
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

        // 辅助 aria
        $('scrollHint').setAttribute('aria-label', ui.scrollHint || '');
        $('menuToggle').setAttribute('aria-label', ui.openMenu || '');
        langSwitch.setAttribute('aria-label', ui.langSwitch || '');

        // 主题按钮 aria 随语言刷新
        applyTheme(currentTheme);

        // 打字机重启 + 重新观察渐入元素
        startTypewriter(hero.typing);
        observeReveals();
    };

    // ---------- 语言切换 ----------
    const setLanguage = (lang) => {
        if (!LANGUAGES.includes(lang) || lang === currentLang) return;
        currentLang = lang;
        localStorage.setItem('lang', lang);
        document.documentElement.lang = LANG_ATTRS[lang];
        document.documentElement.dataset.lang = lang;
        renderAll();
    };

    // ---------- 初始化 ----------
    document.documentElement.lang = LANG_ATTRS[currentLang];
    document.documentElement.dataset.lang = currentLang;
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
    renderAll();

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
        scrollToTarget((getCfg().hero && getCfg().hero.ctaTarget) || '#history');
    });

    // ---------- 复制 + Toast ----------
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
    const copyEmail = () => copyText(getCfg().email, (getCfg().toast || {}).email || '✅ 已复制');
    $('copyBtn').addEventListener('click', copyEmail);

    $('copyQQ').addEventListener('click', () => {
        const qq = getCfg().qq ? String(getCfg().qq).trim() : '';
        copyText(qq, (getCfg().toast || {}).qq || '✅ 已复制');
    });

    $('copyQQMster').addEventListener('click', () => {
        const qqMster = getCfg().qqMster ? String(getCfg().qqMster).trim() : '';
        copyText(qqMster, (getCfg().toast || {}).qq || '✅ 已复制');
    });
});