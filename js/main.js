/**
 * Main JS — Sastrería El Arte
 * Configuración, navegación, animaciones y enlaces de contacto.
 */

document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    loadConfig();
    initMobileMenu();
    initHeaderScroll();
    initScrollSpy();
    initReveals();
    initWhatsAppLinks();
    updateFooterYear();
}

/* --------------------------------------------------------------------------
   Configuración
   -------------------------------------------------------------------------- */
function loadConfig() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-config]').forEach((el) => {
        const key = el.getAttribute('data-config');
        const value = config[key];
        if (typeof value === 'string' && value) el.textContent = value;
    });

    document.querySelectorAll('[data-phone-link]').forEach((el) => {
        if (config.phone) el.href = `tel:+${config.phone}`;
    });

    document.querySelectorAll('[data-email-link]').forEach((el) => {
        if (config.email) el.href = `mailto:${config.email}`;
    });

    const yearsEl = document.querySelector('[data-years]');
    if (yearsEl && config.foundedYear) {
        yearsEl.textContent = new Date().getFullYear() - config.foundedYear;
    }

    renderSchedule(config);
    renderStats(config);
    renderMap(config);
    renderSocial(config);
    setDateMinimum();
}

function renderSchedule(config) {
    const list = document.getElementById('schedule-list');
    if (!list || !Array.isArray(config.schedule)) return;

    list.innerHTML = config.schedule
        .map(([day, hours]) => `<li><span>${escapeHtml(day)}</span><span>${escapeHtml(hours)}</span></li>`)
        .join('');
}

function renderStats(config) {
    const wrap = document.getElementById('stats-list');
    if (!wrap || !Array.isArray(config.stats)) return;

    wrap.innerHTML = config.stats
        .map((stat) => {
            const value = stat.value === 'auto-years'
                ? String(new Date().getFullYear() - (config.foundedYear || new Date().getFullYear()))
                : stat.value;
            return `<div class="stat"><strong>${escapeHtml(value)}</strong><span>${escapeHtml(stat.label)}</span></div>`;
        })
        .join('');
}

function renderMap(config) {
    const wrap = document.getElementById('map-wrap');
    if (!wrap || !config.mapEmbedUrl) return;

    wrap.innerHTML = `<iframe src="${config.mapEmbedUrl}" title="Ubicación de ${escapeHtml(config.businessName || 'la sastrería')} en Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
}

function renderSocial(config) {
    const wrap = document.getElementById('social-links');
    if (!wrap || !config.social) return;

    const icons = {
        instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".9" fill="currentColor" stroke="none"/></svg>',
        facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4V10c0-.6.4-1 1-1Z"/></svg>',
        tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 3c.3 2.1 1.6 3.6 3.5 3.9v2.7c-1.3.1-2.5-.3-3.6-1v5.9c0 3.2-2.4 5.5-5.4 5.5S5.5 17.7 5.5 14.5c0-2.9 2.2-5.2 5.1-5.2.3 0 .6 0 .9.1v2.9c-.3-.1-.6-.2-.9-.2-1.3 0-2.3 1-2.3 2.4 0 1.4 1 2.5 2.4 2.5 1.5 0 2.6-1.1 2.6-2.7V3h3.2Z"/></svg>'
    };

    const labels = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok' };

    wrap.innerHTML = Object.entries(config.social)
        .filter(([, url]) => Boolean(url))
        .map(([key, url]) => `<a class="social-link" href="${url}" target="_blank" rel="noopener" aria-label="${labels[key] || key}">${icons[key] || ''}</a>`)
        .join('');
}

function setDateMinimum() {
    const input = document.getElementById('cf-date');
    if (!input) return;
    const today = new Date();
    const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    input.min = iso;
}

/* --------------------------------------------------------------------------
   Menú móvil
   -------------------------------------------------------------------------- */
function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');
    const overlay = document.querySelector('.nav-overlay');
    if (!toggle || !nav) return;

    let closeTimer;

    const setMenu = (open) => {
        clearTimeout(closeTimer);
        nav.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        document.body.classList.toggle('nav-open', open);

        if (!overlay) return;

        if (open) {
            overlay.hidden = false;
            requestAnimationFrame(() => overlay.classList.add('is-open'));
        } else {
            overlay.classList.remove('is-open');
            closeTimer = setTimeout(() => {
                if (!nav.classList.contains('active')) overlay.hidden = true;
            }, 320);
        }
    };

    toggle.addEventListener('click', () => {
        setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenu(false));
    });

    if (overlay) overlay.addEventListener('click', () => setMenu(false));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('active')) {
            setMenu(false);
            toggle.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && nav.classList.contains('active')) setMenu(false);
    });
}

/* --------------------------------------------------------------------------
   Interfaz
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
}

function initScrollSpy() {
    const links = Array.from(document.querySelectorAll('.main-nav a[href^="#"]')).filter(
        (link) => !link.classList.contains('nav-cta')
    );
    if (!links.length || !('IntersectionObserver' in window)) return;

    const map = new Map();
    links.forEach((link) => {
        const section = document.querySelector(link.getAttribute('href'));
        if (section) map.set(section, link);
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                links.forEach((link) => link.classList.remove('is-active'));
                const active = map.get(entry.target);
                if (active) active.classList.add('is-active');
            });
        },
        { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    map.forEach((_, section) => observer.observe(section));
}

function initReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));

    window.SiteUI = window.SiteUI || {};
    window.SiteUI.refreshReveals = () => {
        document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el));
    };
}

/* --------------------------------------------------------------------------
   WhatsApp
   -------------------------------------------------------------------------- */
function initWhatsAppLinks() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-whatsapp]').forEach((el) => {
        if (el.classList.contains('btn-ws') || el.hasAttribute('data-promo')) return;

        el.addEventListener('click', (event) => {
            event.preventDefault();
            const type = el.getAttribute('data-whatsapp');
            const message = (config.messages && config.messages[type]) || config.messages.general;
            openWhatsApp(message);
        });
    });
}

function openWhatsApp(message) {
    const config = window.siteConfig;
    if (!config || !config.whatsapp) return;
    const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

window.SiteUI = window.SiteUI || {};
window.SiteUI.openWhatsApp = openWhatsApp;

/* --------------------------------------------------------------------------
   Utilidades
   -------------------------------------------------------------------------- */
function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
