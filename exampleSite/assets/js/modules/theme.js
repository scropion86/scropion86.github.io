const scheme = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
    document.documentElement.dataset.theme = localStorage.getItem('theme') || (scheme.matches ? 'dark' : 'light');
}
scheme.addEventListener('change', applyTheme);

export function initTheme() {
    applyTheme();
    const button = document.getElementById('themeToggle');
    if (button) button.onclick = () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', next);
        applyTheme();
    };
}
