/* ========================================
   Animation Engine – Yardımcı Oynatıcı
   Ana deneyim scroll kontrollüdür; otomatik
   oynatma yalnızca yardımcı bir seçenektir.
   ======================================== */

const AnimationEngine = (() => {
    let isPlaying = false;
    let speed = 1;
    const speeds = [0.5, 1, 2];
    let raf = null;
    let lastTime = 0;
    let accumulator = 0;

    function init() {
        const playBtn = document.getElementById('btn-play');
        const speedBtn = document.getElementById('btn-speed');
        if (playBtn) playBtn.addEventListener('click', toggle);
        if (speedBtn) speedBtn.addEventListener('click', cycleSpeed);

        const stop = () => { if (isPlaying) stopPlay(); };
        window.addEventListener('wheel', stop, { passive: true });
        window.addEventListener('touchstart', stop, { passive: true });
    }

    function toggle() {
        isPlaying ? stopPlay() : startPlay();
    }

    function startPlay() {
        isPlaying = true;
        lastTime = performance.now();
        updateButton();
        raf = requestAnimationFrame(step);
    }

    function stopPlay() {
        isPlaying = false;
        if (raf) cancelAnimationFrame(raf);
        raf = null;
        updateButton();
    }

    function step(now) {
        if (!isPlaying) return;
        const dt = Math.min(now - lastTime, 64);
        lastTime = now;
        accumulator += dt * 0.06 * speed;
        const whole = Math.floor(accumulator);
        if (whole > 0) {
            accumulator -= whole;
            window.scrollBy(0, whole);
        }
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
            stopPlay();
            return;
        }
        raf = requestAnimationFrame(step);
    }

    function cycleSpeed() {
        const next = (speeds.indexOf(speed) + 1) % speeds.length;
        speed = speeds[next];
        const btn = document.getElementById('btn-speed');
        if (btn) {
            btn.setAttribute('title', `Oynatma hızı: ${speed}x`);
            btn.setAttribute('aria-label', `Oynatma hızı: ${speed}x`);
            const label = btn.querySelector('span');
            if (label) label.textContent = `${speed}x`;
        }
    }

    function updateButton() {
        const btn = document.getElementById('btn-play');
        if (!btn) return;
        btn.classList.toggle('is-playing', isPlaying);
        btn.setAttribute('aria-label', isPlaying ? 'Duraklat' : 'Otomatik oynat');
        const label = btn.querySelector('span');
        if (label) label.textContent = isPlaying ? 'Duraklat' : 'Oynat';
    }

    return { init, toggle, startPlay, stopPlay };
})();
window.AnimationEngine = AnimationEngine;
