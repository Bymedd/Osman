/* ========================================
   App – Uygulama Girişi
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');

    if (!window.PERIODS || !window.PERIODS.length) {
        document.body.innerHTML = '<p class="fatal">Dönem verisi yüklenemedi. data/periods-1.js dosyalarını kontrol edin.</p>';
        return;
    }

    try {
        MapEngine.init({ periods: window.PERIODS, cities: window.CITIES, events: window.EVENTS });
        SceneManager.init();
        Timeline.init();
        Interactions.init();
        ScrollEngine.init();
        AnimationEngine.init();
        ScrollEngine.update();
    } catch (err) {
        console.error('[App] Başlatma hatası:', err);
    }

    setTimeout(() => {
        if (!loader) return;
        loader.classList.add('is-hidden');
        setTimeout(() => loader.remove(), 700);
    }, 500);
});

window.addEventListener('error', e => {
    console.error('[App] Hata:', e.message, e.filename, e.lineno);
});
