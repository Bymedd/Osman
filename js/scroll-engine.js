/* ========================================
   Scroll Engine – Hikâyeyi süren motor
   Scroll konumu doğrudan sahne ve kameraya
   bağlanır; yukarı kaydırma her şeyi geri alır.
   ======================================== */

const ScrollEngine = (() => {
    let sections = [];
    let metrics = [];
    let activeIndex = -1;
    let activeLocal = -1;
    let ticking = false;

    function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

    function init() {
        sections = Array.from(document.querySelectorAll('.period'));
        measure();
        window.addEventListener('scroll', () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }, { passive: true });
        window.addEventListener('resize', () => {
            measure();
            update();
        });
        update();
    }

    // Bölüm konumları belgeye göre ölçülür (offsetTop #scenes'e göre olur).
    function measure() {
        metrics = sections.map(el => ({
            top: el.getBoundingClientRect().top + window.scrollY,
            height: el.offsetHeight || 1
        }));
    }

    function update() {
        ticking = false;
        const y = window.scrollY;
        const vh = window.innerHeight;
        const docH = document.documentElement.scrollHeight;

        // Açılış: başlık söner, harita ilk sahneye yaklaşır.
        const introT = clamp01(y / (vh * 0.5));
        const introContent = document.querySelector('.intro-inner');
        if (introContent) {
            introContent.style.opacity = String(1 - clamp01(y / (vh * 0.55)));
            introContent.style.transform = `translateY(${-y * 0.12}px)`;
        }
        const introScroll = document.querySelector('.intro-scroll');
        if (introScroll) introScroll.style.opacity = String(1 - clamp01(y / (vh * 0.35)));

        const stage = document.getElementById('atlas-stage');
        if (stage) stage.classList.toggle('is-live', y > vh * 0.45);

        if (introT < 1) {
            MapEngine.introCamera(introT);
            if (activeIndex !== -1) {
                activeIndex = -1;
                activeLocal = -1;
                if (window.SceneManager) window.SceneManager.clearActive();
            }
            return;
        }

        if (!sections.length) return;

        // Ekranın ortasındaki bölümü bul
        const center = y + vh * 0.5;
        let index = 0;
        let localT = 0;

        for (let i = 0; i < metrics.length; i++) {
            const top = metrics[i].top;
            const height = metrics[i].height;
            if (center >= top && center < top + height) {
                index = i;
                localT = clamp01((center - top) / height);
                break;
            }
            if (center >= top + height) {
                index = i;
                localT = 1;
            }
        }

        const rounded = Math.round(localT * 1000) / 1000;
        if (index !== activeIndex || rounded !== activeLocal) {
            activeIndex = index;
            activeLocal = rounded;
            MapEngine.update(index, localT);
            if (window.SceneManager) window.SceneManager.setActive(index);
            if (window.Timeline) {
                window.Timeline.setActive(index, docH > vh ? y / (docH - vh) : 0);
            }
        }
    }

    function scrollToIndex(index) {
        const metric = metrics[index];
        if (!metric) return;
        const vh = window.innerHeight;
        const target = Math.max(0, metric.top + metric.height * 0.18 - vh * 0.5);
        // Yakın sahnelerde yumuşak, uzak sıçramalarda doğrudan geçiş.
        const behavior = Math.abs(target - window.scrollY) > vh * 3 ? 'auto' : 'smooth';
        window.scrollTo({ top: target, behavior });
    }

    function getActiveIndex() { return activeIndex; }
    function getSections() { return sections; }

    return { init, update, scrollToIndex, getActiveIndex, getSections };
})();
window.ScrollEngine = ScrollEngine;
