/* ========================================
   Scene Manager – Sahne Yöneticisi
   Dönem verisinden anlatı kartlarını üretir.
   ======================================== */

const SceneManager = (() => {
    let container = null;
    let periods = [];
    let cards = [];
    let activeIndex = -1;

    function pad(n) { return n < 10 ? `0${n}` : String(n); }

    function init() {
        container = document.getElementById('scenes');
        periods = window.PERIODS || [];
        if (!container) return;
        container.innerHTML = '';

        periods.forEach((period, index) => {
            const section = document.createElement('section');
            section.className = 'period';
            section.id = `period-${period.id}`;
            section.setAttribute('data-index', index);

            const placeChips = (period.places || [])
                .filter(key => window.CITIES && window.CITIES[key])
                .map(key => `<button class="chip" data-place="${key}">${window.CITIES[key].name}</button>`)
                .join('');

            const eventChips = (period.events || [])
                .filter(key => window.EVENTS && window.EVENTS[key])
                .map(key => `<button class="chip chip-event" data-event="${key}">${window.EVENTS[key].title}</button>`)
                .join('');

            const realmNote = period.realm
                ? `<p class="realm-note"><span class="realm-swatch"></span>${period.realm.label} — ${period.realm.note}</p>`
                : '';

            const figure = period.figure;
            const figureWide = figure && figure.w && figure.h && figure.w > figure.h * 1.12;
            const figureHtml = figure ? `
                <figure class="period-figure${figureWide ? ' is-wide' : ''}">
                    <div class="figure-frame">
                        <img src="${figure.image}" alt="${figure.person} — ${figure.note}" loading="lazy" decoding="async" referrerpolicy="no-referrer">
                    </div>
                    <figcaption class="figure-caption">
                        <span class="figure-kicker">${figure.kicker || 'Dönemin figürü'}</span>
                        <span class="figure-name">${figure.person}</span>
                        <span class="figure-role">${figure.role}</span>
                        <span class="figure-note">${figure.note}</span>
                        <a class="figure-credit" href="${figure.page}" target="_blank" rel="noopener noreferrer">${figure.credit} ↗</a>
                    </figcaption>
                </figure>` : '';

            section.innerHTML = `
                <article class="period-card">
                    <div class="period-meta">
                        <span class="period-count">${pad(index + 1)} / ${pad(periods.length)}</span>
                        <span class="period-era">${period.era}</span>
                    </div>
                    <h2 class="period-title">${period.title}</h2>
                    <p class="period-dates">${period.dates}</p>
                    <p class="period-lead">${period.lead}</p>
                    <div class="period-body">
                        ${period.body.map(p => `<p>${p}</p>`).join('')}
                    </div>
                    <ul class="period-facts">
                        ${period.facts.map(f => `<li>${f}</li>`).join('')}
                    </ul>
                    <div class="period-chips">${placeChips}${eventChips}</div>
                    ${realmNote}
                    <p class="evidence">Kanıt düzeyi: ${period.tag}</p>
                </article>
                ${figureHtml}
            `;
            container.appendChild(section);
            cards.push(section);
        });

        container.querySelectorAll('.period-figure img').forEach(img => {
            img.addEventListener('error', () => {
                const panel = img.closest('.period-figure');
                if (panel) panel.classList.add('is-missing');
            });
        });

        updateCaption(0);
    }

    function setActive(index) {
        if (index === activeIndex) return;
        activeIndex = index;
        cards.forEach((card, i) => {
            card.classList.toggle('is-active', i === index);
            card.classList.toggle('is-past', i < index);
        });
        updateCaption(index);
    }

    function clearActive() {
        activeIndex = -1;
        cards.forEach(card => card.classList.remove('is-active'));
    }

    function updateCaption(index) {
        const period = periods[index];
        if (!period) return;
        const count = document.getElementById('atlas-count');
        const era = document.getElementById('atlas-era');
        const title = document.getElementById('atlas-title');
        const dates = document.getElementById('atlas-dates');
        if (count) count.textContent = `${pad(index + 1)} / ${pad(periods.length)}`;
        if (era) era.textContent = period.era;
        if (title) title.textContent = period.title;
        if (dates) dates.textContent = period.dates;
    }

    return { init, setActive, clearActive, updateCaption };
})();
window.SceneManager = SceneManager;
