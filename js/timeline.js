/* ========================================
   Timeline – Dönem Şeridi
   Üç katman: çağ grupları, dönemler, ilerleme.
   ======================================== */

const Timeline = (() => {
    let track = null;
    let items = [];
    let activeIndex = -1;
    let nowEl = null;
    let progressEl = null;

    function init() {
        track = document.getElementById('timeline-track');
        nowEl = document.getElementById('tl-now');
        progressEl = document.getElementById('timeline-progress');
        const periods = window.PERIODS || [];
        if (!track) return;

        track.innerHTML = '';
        let currentEra = null;
        let group = null;

        periods.forEach((period, index) => {
            if (period.era !== currentEra) {
                currentEra = period.era;
                group = document.createElement('div');
                group.className = 'tl-group';
                const label = document.createElement('span');
                label.className = 'tl-group-label';
                label.textContent = currentEra;
                group.appendChild(label);
                const row = document.createElement('div');
                row.className = 'tl-items';
                group.appendChild(row);
                track.appendChild(group);
            }

            const button = document.createElement('button');
            button.className = 'tl-item';
            button.type = 'button';
            button.setAttribute('data-index', index);
            button.setAttribute('aria-label', `${period.title} (${period.dates})`);
            button.innerHTML = `
                <span class="tl-dot"></span>
                <span class="tl-name">${period.title}</span>
                <span class="tl-year">${period.dates}</span>
            `;
            button.addEventListener('click', () => {
                if (window.ScrollEngine) window.ScrollEngine.scrollToIndex(index);
            });
            group.querySelector('.tl-items').appendChild(button);
            items.push(button);
        });

        setActive(0, 0);
    }

    function setActive(index, progress) {
        if (progressEl) {
            progressEl.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
        }
        if (index === activeIndex) return;
        activeIndex = index;

        items.forEach((item, i) => {
            item.classList.toggle('is-active', i === index);
            item.classList.toggle('is-done', i < index);
        });

        const period = (window.PERIODS || [])[index];
        if (period && nowEl) {
            nowEl.innerHTML = `<strong>${period.title}</strong><span>${period.dates}</span>`;
        }

        const item = items[index];
        if (item && track) {
            const trackRect = track.getBoundingClientRect();
            const itemRect = item.getBoundingClientRect();
            if (itemRect.left < trackRect.left + 40 || itemRect.right > trackRect.right - 40) {
                track.scrollTo({
                    left: track.scrollLeft + (itemRect.left - trackRect.left) - trackRect.width / 3,
                    behavior: 'smooth'
                });
            }
        }
    }

    return { init, setActive };
})();
window.Timeline = Timeline;
