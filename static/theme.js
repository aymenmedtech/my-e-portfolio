(function () {
    const STORAGE_KEY = 'aymen-portfolio-theme';
    const root = document.documentElement;

    function getPreferredTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'light' || saved === 'dark') {
                return saved;
            }
        } catch (_) {}
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
    }

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        const btn = document.getElementById('theme-toggle');
        if (btn) {
            const isDark = theme === 'dark';
            btn.setAttribute('aria-label', isDark ? 'Switch to Blueprint Light theme' : 'Switch to Avionics Dark theme');
            btn.setAttribute('title', isDark ? 'Switch to Blueprint Light' : 'Switch to Avionics Dark');
            btn.innerHTML = isDark
                ? '<span class="theme-dot"></span><span>Light</span>'
                : '<span class="theme-dot"></span><span>Dark</span>';
        }
    }

    // Apply immediately to prevent flash
    applyTheme(getPreferredTheme());

    document.addEventListener('DOMContentLoaded', function () {
        const nav = document.querySelector('.header-nav nav') || document.querySelector('.container > header');
        if (!nav || document.getElementById('theme-toggle')) {
            applyTheme(root.getAttribute('data-theme') || getPreferredTheme());
            return;
        }

        const btn = document.createElement('button');
        btn.id = 'theme-toggle';
        btn.type = 'button';
        btn.className = 'theme-toggle';
        btn.addEventListener('click', function () {
            const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            const next = current === 'dark' ? 'light' : 'dark';
            try {
                localStorage.setItem(STORAGE_KEY, next);
            } catch (_) {}
            applyTheme(next);
        });

        if (nav.tagName === 'NAV') {
            nav.classList.add('nav-row');
            nav.appendChild(btn);
        } else {
            const topRow = document.createElement('div');
            topRow.className = 'article-top-row';
            const backPara = nav.querySelector('p');
            if (backPara) {
                topRow.appendChild(backPara);
                topRow.appendChild(btn);
                nav.insertBefore(topRow, nav.firstChild);
            } else {
                nav.appendChild(btn);
            }
        }

        applyTheme(root.getAttribute('data-theme') || getPreferredTheme());
    });
})();
