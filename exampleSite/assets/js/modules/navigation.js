// Bind document shortcuts once, including across Turbo page restores.
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        document.querySelector('#navLinks')?.classList.remove('active');
        document.querySelector('#menuToggle')?.setAttribute('aria-expanded','false');
    }
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey ||
        event.target.closest('input,textarea,select,[contenteditable]')) return;
    const search = document.querySelector('#searchInput, .top-search input');
    if (search?.offsetWidth) {
        event.preventDefault();
        search.focus();
    }
});

document.addEventListener('click', event => {
    const nav = document.querySelector('#navLinks');
    const toggle = document.querySelector('#menuToggle');
    if (nav && toggle) {
        const expand = toggle.contains(event.target) && !nav.classList.contains('active');
        toggle.setAttribute('aria-expanded', String(expand));
        nav.classList.toggle('active', expand);
    }
    const filter = event.target.closest('[data-language]');
    if (filter) {
        for (const button of filter.parentElement.children)
            button.setAttribute('aria-pressed', String(button === filter));
        for (const card of document.querySelectorAll('.journal .story')) {
            card.hidden = filter.dataset.language !== 'all' && card.dataset.lang !== filter.dataset.language;
        }
    }
});

let observer;
export function initNavigation() {
    const languages = document.querySelector('.languages');
    if (languages) {
        const cards = document.querySelectorAll('.journal .story');
        languages.hidden = new Set(Array.from(cards, card => card.dataset.lang)).size < 2;
    }
    observer?.disconnect();
    const links = document.querySelectorAll('.contents a[href^="#"]');
    if (!links.length) return;
    observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            for (const link of links) {
                if (decodeURIComponent(link.hash.slice(1)) === entry.target.id) link.setAttribute('aria-current','location');
                else link.removeAttribute('aria-current');
            }
        }
    }, {rootMargin:'-10% 0px -55%'});
    for (const link of links) {
        const section = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        if (section) observer.observe(section);
    }
}
