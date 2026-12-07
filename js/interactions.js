/* ========================================
   Interactions – Kullanıcı Etkileşimleri
   ======================================== */

const Interactions = (() => {
    let infoCard = null;

    function init() {
        setupIntro();
        setupLegend();
        setupInfoCard();
        setupChips();
        setupKeyboard();
        renderSources();
        renderLegend();
    }

    function setupIntro() {
        const hint = document.getElementById('intro-start');
        if (hint) {
            hint.addEventListener('click', () => {
                if (window.ScrollEngine) window.ScrollEngine.scrollToIndex(0);
            });
            hint.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (window.ScrollEngine) window.ScrollEngine.scrollToIndex(0);
                }
            });
        }
    }

    function setupLegend() {
        const button = document.getElementById('btn-legend');
        const panel = document.getElementById('map-legend');
        const close = document.getElementById('legend-close');
        if (!button || !panel) return;
        const toggle = () => panel.classList.toggle('is-open');
        button.addEventListener('click', toggle);
        if (close) close.addEventListener('click', () => panel.classList.remove('is-open'));
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') panel.classList.remove('is-open');
        });
    }

    function renderLegend() {
        const body = document.getElementById('legend-body');
        if (!body) return;
        body.innerHTML = `
            <div class="legend-item"><span class="legend-swatch city"></span><span>Tarihî şehir</span></div>
            <div class="legend-item"><span class="legend-swatch event"></span><span>Savaş / önemli olay</span></div>
            <div class="legend-item"><span class="legend-swatch realm"></span><span>Yaklaşık hâkimiyet alanı</span></div>
            <div class="legend-item"><span class="legend-swatch route"></span><span>Göç / sefer rotası</span></div>
            <p class="legend-disclaimer">${window.MAP_DISCLAIMER || ''}</p>
        `;
    }

    function setupInfoCard() {
        infoCard = document.getElementById('info-card');
        const close = document.getElementById('info-close');
        if (close) close.addEventListener('click', hideInfo);
    }

    function showPlace(key) {
        const city = window.CITIES && window.CITIES[key];
        if (!city || !infoCard) return;
        openInfo(`
            <p class="info-kind">Şehir</p>
            <h3>${city.name}</h3>
            <p class="info-body">${city.note}</p>
            <p class="info-foot">Koordinat: ${city.lat.toFixed(2)}°K, ${city.lon.toFixed(2)}°D</p>
        `);
    }

    function showEvent(key) {
        const ev = window.EVENTS && window.EVENTS[key];
        if (!ev || !infoCard) return;
        const kind = ev.type === 'culture' ? 'Kültürel olay' : 'Savaş';
        openInfo(`
            <p class="info-kind">${kind}</p>
            <h3>${ev.title}</h3>
            <p class="info-date">${ev.date}</p>
            <dl class="info-list">
                <dt>Taraflar</dt><dd>${ev.parties}</dd>
                <dt>Sonuç</dt><dd>${ev.result}</dd>
            </dl>
            <p class="info-body">${ev.note}</p>
        `);
    }

    function openInfo(html) {
        infoCard.innerHTML = `<button class="info-close" id="info-close" aria-label="Kapat">×</button>${html}`;
        infoCard.classList.add('is-open');
        const close = infoCard.querySelector('.info-close');
        if (close) close.addEventListener('click', hideInfo);
    }

    function hideInfo() {
        if (infoCard) infoCard.classList.remove('is-open');
    }

    function setupChips() {
        const container = document.getElementById('scenes');
        if (!container) return;
        container.addEventListener('click', e => {
            const place = e.target.closest('[data-place]');
            if (place) return showPlace(place.getAttribute('data-place'));
            const event = e.target.closest('[data-event]');
            if (event) return showEvent(event.getAttribute('data-event'));
        });
    }

    function setupKeyboard() {
        document.addEventListener('keydown', e => {
            if (!window.ScrollEngine) return;
            const tag = (e.target.tagName || '').toLowerCase();
            if (tag === 'input' || tag === 'textarea') return;
            const index = window.ScrollEngine.getActiveIndex();
            if (e.key === 'ArrowRight' || e.key === 'PageDown') {
                e.preventDefault();
                window.ScrollEngine.scrollToIndex(index + 1);
            } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
                e.preventDefault();
                window.ScrollEngine.scrollToIndex(index - 1);
            }
        });
    }

    function renderSources() {
        const disclaimer = document.getElementById('outro-disclaimer');
        if (disclaimer && window.MAP_DISCLAIMER) disclaimer.textContent = window.MAP_DISCLAIMER;
        const imageDisclaimer = document.getElementById('image-disclaimer');
        if (imageDisclaimer && window.IMAGE_DISCLAIMER) imageDisclaimer.textContent = window.IMAGE_DISCLAIMER;
        const list = document.getElementById('sources-list');
        if (!list) return;
        list.innerHTML = (window.SOURCES || []).map(source => `
            <li>
                <a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.name}</a>
                <span>${source.note}</span>
            </li>
        `).join('');
    }

    return { init, showPlace, showEvent, hideInfo };
})();
window.Interactions = Interactions;
