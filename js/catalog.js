/**
 * Catalog JS — Sastrería El Arte
 * Renderiza categorías, colección, proceso, promociones, testimonios y FAQ.
 */

document.addEventListener('DOMContentLoaded', initCatalog);

const config = window.siteConfig;

const WHATSAPP_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z"/></svg>';

const ARROW_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const STAR_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';

function initCatalog() {
    if (!config) return;

    renderCategories();
    renderProducts('all');
    initFilters();
    renderProcess();
    renderPromotions();
    renderTestimonials();
    renderFaq();
    refreshReveals();
}

/* --------------------------------------------------------------------------
   Categorías
   -------------------------------------------------------------------------- */
function renderCategories() {
    const container = document.getElementById('categories-list');
    if (!container || !Array.isArray(config.categories)) return;

    container.innerHTML = config.categories
        .map(
            (cat, index) => `
            <button type="button" class="category-card reveal" data-filter="${escapeHtml(cat.id)}" style="--d:${index * 0.07}s" aria-label="Ver colección de ${escapeHtml(cat.name)}">
                <span class="category-media">
                    <img src="${escapeHtml(cat.image)}" alt="${escapeHtml(cat.name)}" width="600" height="750" loading="lazy">
                </span>
                <span class="category-body">
                    <span class="category-name">${escapeHtml(cat.name)}</span>
                    <span class="category-desc">${escapeHtml(cat.description || '')}</span>
                    <span class="category-link">Ver colección ${ARROW_ICON}</span>
                </span>
            </button>`
        )
        .join('');

    container.querySelectorAll('.category-card').forEach((card) => {
        card.addEventListener('click', () => {
            const filter = card.getAttribute('data-filter');
            activateFilter(filter);
            const target = document.getElementById('trajes');
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    attachImageFallback(container);
}

/* --------------------------------------------------------------------------
   Productos
   -------------------------------------------------------------------------- */
function renderProducts(filter) {
    const container = document.getElementById('products-list');
    if (!container || !Array.isArray(config.products)) return;

    const filtered = filter === 'all'
        ? config.products
        : config.products.filter((product) => product.category === filter);

    if (!filtered.length) {
        container.innerHTML = '<p class="products-empty">No hay prendas disponibles en esta categoría por el momento.</p>';
        return;
    }

    container.innerHTML = filtered
        .map(
            (product, index) => `
            <article class="product-card reveal" style="--d:${index * 0.06}s">
                <div class="product-media">
                    ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ''}
                    <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" width="600" height="750" loading="lazy">
                </div>
                <div class="product-body">
                    <span class="product-cat">${escapeHtml(getCategoryName(product.category))}</span>
                    <h3>${escapeHtml(product.name)}</h3>
                    <p class="product-desc">${escapeHtml(product.description)}</p>
                    <div class="product-footer">
                        <span class="product-price">
                            <small>${product.from ? 'Desde' : 'Precio'}</small>
                            ${escapeHtml(formatPrice(product.price))}
                        </span>
                        <a href="#" class="btn-ws" data-product="${escapeHtml(product.name)}" aria-label="Consultar por WhatsApp: ${escapeHtml(product.name)}">
                            ${WHATSAPP_ICON}
                        </a>
                    </div>
                </div>
            </article>`
        )
        .join('');

    container.querySelectorAll('.btn-ws').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            const name = button.getAttribute('data-product');
            const intro = (config.messages && config.messages.product) || 'Hola, deseo consultar por el servicio de: ';
            window.SiteUI.openWhatsApp(intro + name);
        });
    });

    attachImageFallback(container);
    refreshReveals();
}

function initFilters() {
    const container = document.querySelector('.filter-controls');
    if (!container || !Array.isArray(config.products)) return;

    const categories = Array.isArray(config.categories) ? config.categories : [];
    const used = [...new Set(config.products.map((product) => product.category))];
    const filters = [{ id: 'all', name: 'Todos' }].concat(
        used
            .map((id) => categories.find((cat) => cat.id === id))
            .filter(Boolean)
    );

    container.innerHTML = filters
        .map(
            (item) => `<button type="button" class="filter-btn${item.id === 'all' ? ' is-active' : ''}" data-filter="${escapeHtml(item.id)}" aria-pressed="${item.id === 'all'}">${escapeHtml(item.name)}</button>`
        )
        .join('');

    container.querySelectorAll('.filter-btn').forEach((button) => {
        button.addEventListener('click', () => {
            activateFilter(button.getAttribute('data-filter'));
        });
    });
}

function activateFilter(filter) {
    const buttons = document.querySelectorAll('.filter-btn');
    let matched = false;

    buttons.forEach((button) => {
        const isActive = button.getAttribute('data-filter') === filter;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
        if (isActive) matched = true;
    });

    if (!matched) {
        const all = document.querySelector('.filter-btn[data-filter="all"]');
        if (all) {
            all.classList.add('is-active');
            all.setAttribute('aria-pressed', 'true');
        }
        filter = 'all';
    }

    renderProducts(filter);
}

function getCategoryName(id) {
    const category = (config.categories || []).find((cat) => cat.id === id);
    return category ? category.name : id;
}

function formatPrice(value) {
    if (value === null || value === undefined || value === '') return 'Consultar';
    const number = Number(value);
    if (Number.isNaN(number)) return String(value);
    return `S/ ${number.toLocaleString('es-PE')}`;
}

/* --------------------------------------------------------------------------
   Proceso
   -------------------------------------------------------------------------- */
function renderProcess() {
    const container = document.getElementById('process-list');
    if (!container || !Array.isArray(config.process)) return;

    container.innerHTML = config.process
        .map(
            (step, index) => `
            <div class="process-step reveal" style="--d:${index * 0.08}s">
                <span class="step-num">0${index + 1}</span>
                <h3>${escapeHtml(step.title)}</h3>
                <p>${escapeHtml(step.text)}</p>
            </div>`
        )
        .join('');
}

/* --------------------------------------------------------------------------
   Promociones
   -------------------------------------------------------------------------- */
function renderPromotions() {
    const container = document.getElementById('promos-list');
    if (!container || !Array.isArray(config.promotions)) return;

    container.innerHTML = config.promotions
        .map(
            (promo, index) => `
            <article class="promo-card reveal" style="--d:${index * 0.1}s">
                <div class="promo-media">
                    <img src="${escapeHtml(promo.image)}" alt="${escapeHtml(promo.title)}" width="800" height="600" loading="lazy">
                </div>
                <div class="promo-body">
                    <span class="promo-tag">${escapeHtml(promo.tag)}</span>
                    <h3>${escapeHtml(promo.title)}</h3>
                    <p>${escapeHtml(promo.description)}</p>
                    <span class="promo-discount">${escapeHtml(promo.discount)}</span>
                    <span class="promo-valid">${escapeHtml(promo.validUntil)}</span>
                    <a href="#" class="promo-link" data-promo="${escapeHtml(promo.whatsapp || '')}">
                        Quiero esta promoción ${ARROW_ICON}
                    </a>
                </div>
            </article>`
        )
        .join('');

    container.querySelectorAll('.promo-link').forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const message = link.getAttribute('data-promo') || 'Hola, deseo información sobre una promoción.';
            window.SiteUI.openWhatsApp(message);
        });
    });

    attachImageFallback(container);
}

/* --------------------------------------------------------------------------
   Testimonios
   -------------------------------------------------------------------------- */
function renderTestimonials() {
    const container = document.getElementById('testimonials-list');
    if (!container || !Array.isArray(config.testimonials)) return;

    container.innerHTML = config.testimonials
        .map(
            (item, index) => `
            <figure class="testimonial reveal" style="--d:${index * 0.08}s">
                <div class="stars" role="img" aria-label="5 de 5 estrellas">${STAR_ICON.repeat(5)}</div>
                <blockquote><p>${escapeHtml(item.text)}</p></blockquote>
                <figcaption class="testimonial-author">
                    <strong>${escapeHtml(item.author)}</strong>
                    <span>${escapeHtml(item.detail)}</span>
                </figcaption>
            </figure>`
        )
        .join('');
}

/* --------------------------------------------------------------------------
   Preguntas frecuentes
   -------------------------------------------------------------------------- */
function renderFaq() {
    const container = document.getElementById('faq-list');
    if (!container || !Array.isArray(config.faqs)) return;

    container.innerHTML = config.faqs
        .map(
            (faq) => `
            <details class="faq-item">
                <summary>${escapeHtml(faq.q)}</summary>
                <div class="faq-answer">${escapeHtml(faq.a)}</div>
            </details>`
        )
        .join('');
}

/* --------------------------------------------------------------------------
   Utilidades
   -------------------------------------------------------------------------- */
function attachImageFallback(scope) {
    scope.querySelectorAll('img').forEach((img) => {
        img.addEventListener('error', () => {
            const media = img.parentElement;
            if (!media) return;
            img.remove();
            media.classList.add('media-empty');
        }, { once: true });
    });
}

function refreshReveals() {
    if (window.SiteUI && typeof window.SiteUI.refreshReveals === 'function') {
        window.SiteUI.refreshReveals();
    }
}
