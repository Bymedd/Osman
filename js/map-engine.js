/* ========================================
   Map Engine – Atlas ve Kamera Motoru
   Scroll ile sürülen kamera; sınır, göç ve
   işaret katmanları.
   ======================================== */

const MapEngine = (() => {
    const NS = 'http://www.w3.org/2000/svg';
    const VW = 1000;
    const VH = 600;
    const DEG = 10; // dünya birimi / derece

    let svg = null;
    let worldG = null;
    let gridG = null;
    let landG = null;
    let lakeG = null;
    let realmG = null;
    let routeG = null;
    let markerG = null;

    let cities = {};
    let events = {};
    let periods = [];

    const cam = { lon: 76, lat: 44, span: 105 };
    let tx = 0;
    let ty = 0;
    let scale = 1;

    let markers = [];
    let routes = [];
    let realms = [];
    let builtPeriod = null;

    function project(lon, lat) {
        return {
            x: VW / 2 + (lon - cam.lon) * DEG * scale,
            y: VH / 2 - (lat - cam.lat) * DEG * scale
        };
    }

    function applyCamera() {
        scale = VW / (cam.span * DEG);
        tx = VW / 2 - cam.lon * DEG * scale;
        ty = VH / 2 + cam.lat * DEG * scale;
        if (worldG) {
            worldG.setAttribute('transform', `translate(${tx} ${ty}) scale(${scale})`);
        }
        positionMarkers();
    }

    function ringsToPath(rings) {
        let d = '';
        rings.forEach(ring => {
            ring.forEach((pt, i) => {
                const x = pt[0] * DEG;
                const y = -pt[1] * DEG;
                d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
            });
            d += 'Z';
        });
        return d;
    }

    function drawGeoLayer(geo, parent, cls) {
        if (!geo || !geo.features) return;
        geo.features.forEach(feature => {
            const g = feature.geometry;
            if (!g) return;
            const polygons = g.type === 'Polygon' ? [g.coordinates] : (g.type === 'MultiPolygon' ? g.coordinates : []);
            polygons.forEach(rings => {
                const path = document.createElementNS(NS, 'path');
                path.setAttribute('d', ringsToPath(rings));
                path.setAttribute('class', cls);
                path.setAttribute('fill-rule', 'evenodd');
                parent.appendChild(path);
            });
        });
    }

    function drawGraticule() {
        for (let lon = -180; lon <= 180; lon += 20) {
            const line = document.createElementNS(NS, 'line');
            line.setAttribute('x1', lon * DEG);
            line.setAttribute('x2', lon * DEG);
            line.setAttribute('y1', -85 * DEG);
            line.setAttribute('y2', 85 * DEG);
            line.setAttribute('class', 'graticule');
            gridG.appendChild(line);
        }
        for (let lat = -80; lat <= 80; lat += 20) {
            const line = document.createElementNS(NS, 'line');
            line.setAttribute('x1', -180 * DEG);
            line.setAttribute('x2', 180 * DEG);
            line.setAttribute('y1', -lat * DEG);
            line.setAttribute('y2', -lat * DEG);
            line.setAttribute('class', 'graticule');
            gridG.appendChild(line);
        }
    }

    function init(data) {
        periods = (data && data.periods) || [];
        cities = (data && data.cities) || {};
        events = (data && data.events) || {};

        svg = document.getElementById('atlas');
        if (!svg) return;

        worldG = document.getElementById('atlas-world');
        gridG = document.getElementById('atlas-grid');
        landG = document.getElementById('atlas-land');
        lakeG = document.getElementById('atlas-lakes');
        realmG = document.getElementById('atlas-realms');
        routeG = document.getElementById('atlas-routes');
        markerG = document.getElementById('atlas-markers');

        drawGraticule();
        drawGeoLayer(window.NE_LAND, landG, 'landmass');
        drawGeoLayer(window.NE_LAKES, lakeG, 'lake');

        applyCamera();
    }

    function smoothPath(points) {
        if (!points.length) return '';
        let d = `M${(points[0][0] * DEG).toFixed(1)} ${(-points[0][1] * DEG).toFixed(1)}`;
        for (let i = 1; i < points.length; i++) {
            const prev = points[i - 1];
            const cur = points[i];
            const midLon = (prev[0] + cur[0]) / 2;
            const midLat = (prev[1] + cur[1]) / 2;
            d += ` Q${(prev[0] * DEG).toFixed(1)} ${(-prev[1] * DEG).toFixed(1)} ${(midLon * DEG).toFixed(1)} ${(-midLat * DEG).toFixed(1)}`;
            if (i === points.length - 1) {
                d += ` T${(cur[0] * DEG).toFixed(1)} ${(-cur[1] * DEG).toFixed(1)}`;
            }
        }
        return d;
    }

    function clearGroup(group) {
        while (group && group.firstChild) group.removeChild(group.firstChild);
    }

    function buildPeriod(period) {
        clearGroup(realmG);
        clearGroup(routeG);
        clearGroup(markerG);
        realms = [];
        routes = [];
        markers = [];
        builtPeriod = period ? period.id : null;
        if (!period) return;

        // Yaklaşık devlet sınırları / etki alanları
        if (period.realm && period.realm.polygons) {
            period.realm.polygons.forEach((polygon, index) => {
                const d = ringsToPath([polygon]);
                const fill = document.createElementNS(NS, 'path');
                fill.setAttribute('d', d);
                fill.setAttribute('class', 'realm-fill');
                fill.setAttribute('data-index', index);
                realmG.appendChild(fill);

                const edge = document.createElementNS(NS, 'path');
                edge.setAttribute('d', d);
                edge.setAttribute('class', 'realm-edge');
                edge.setAttribute('pathLength', '100');
                edge.setAttribute('stroke-dasharray', '100');
                edge.setAttribute('stroke-dashoffset', '100');
                realmG.appendChild(edge);

                realms.push({ fill, edge });
            });
        }

        // Göç / sefer rotaları
        (period.migrations || []).forEach(mig => {
            const path = document.createElementNS(NS, 'path');
            path.setAttribute('d', smoothPath(mig.path));
            path.setAttribute('class', 'route-path');
            path.setAttribute('pathLength', '100');
            path.setAttribute('stroke-dasharray', '100');
            path.setAttribute('stroke-dashoffset', '100');
            routeG.appendChild(path);

            const halo = document.createElementNS(NS, 'path');
            halo.setAttribute('d', path.getAttribute('d'));
            halo.setAttribute('class', 'route-halo');
            halo.setAttribute('pathLength', '100');
            halo.setAttribute('stroke-dasharray', '100');
            halo.setAttribute('stroke-dashoffset', '100');
            routeG.insertBefore(halo, path);

            routes.push({ path, halo, dot: null, len: 0, label: mig.label });
        });

        // Şehirler
        (period.places || []).forEach(key => {
            const city = cities[key];
            if (!city) return;
            const el = createMarker('city', city.name);
            markerG.appendChild(el);
            markers.push({ el, lon: city.lon, lat: city.lat, type: 'city', key });
            el.addEventListener('click', () => {
                if (window.Interactions) window.Interactions.showPlace(key);
            });
        });

        // Olaylar
        (period.events || []).forEach(key => {
            const ev = events[key];
            if (!ev) return;
            const el = createMarker('event', ev.title);
            el.classList.add(ev.type === 'culture' ? 'culture' : 'battle');
            markerG.appendChild(el);
            markers.push({ el, lon: ev.lon, lat: ev.lat, type: 'event', key });
            el.addEventListener('click', () => {
                if (window.Interactions) window.Interactions.showEvent(key);
            });
        });

        // Rota üzerinde ilerleyen nokta
        routes.forEach(route => {
            route.len = route.path.getTotalLength();
            const dot = document.createElementNS(NS, 'circle');
            dot.setAttribute('class', 'route-dot');
            dot.setAttribute('r', '4');
            dot.style.opacity = '0';
            markerG.appendChild(dot);
            route.dot = dot;
        });

        positionMarkers();
    }

    function createMarker(type, label) {
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('class', `marker marker-${type}`);
        const pulse = document.createElementNS(NS, 'circle');
        pulse.setAttribute('r', '11');
        pulse.setAttribute('class', 'marker-pulse');
        g.appendChild(pulse);

        const dot = document.createElementNS(NS, 'circle');
        dot.setAttribute('r', type === 'event' ? '5' : '3.5');
        dot.setAttribute('class', 'marker-dot');
        g.appendChild(dot);

        if (type === 'event') {
            const ring = document.createElementNS(NS, 'circle');
            ring.setAttribute('r', '8');
            ring.setAttribute('class', 'marker-ring');
            g.appendChild(ring);
        }

        const text = document.createElementNS(NS, 'text');
        text.setAttribute('x', '12');
        text.setAttribute('y', '4');
        text.setAttribute('class', 'marker-label');
        text.textContent = label;
        g.appendChild(text);
        return g;
    }

    function positionMarkers() {
        markers.forEach(m => {
            const p = project(m.lon, m.lat);
            m.el.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
        });
    }

    function setCamera(next) {
        cam.lon = next.lon;
        cam.lat = next.lat;
        cam.span = next.span;
        applyCamera();
    }

    function lerp(a, b, t) { return a + (b - a) * t; }
    function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function smoothstep(edge0, edge1, x) {
        const t = clamp01((x - edge0) / (edge1 - edge0));
        return t * t * (3 - 2 * t);
    }

    /**
     * Aktif dönemi ve yerel ilerlemeyi uygular.
     * @param {number} index dönem sırası
     * @param {number} localT bölüm içi ilerleme (0-1)
     */
    function update(index, localT) {
        const period = periods[index];
        const next = periods[index + 1] || period;
        if (!period) return;

        if (builtPeriod !== period.id) buildPeriod(period);

        // Kamera: bölümün sonunda bir sonraki döneme doğru süzülür.
        const blend = smoothstep(0.58, 1, localT);
        const dist = Math.abs(next.camera.lon - period.camera.lon) + Math.abs(next.camera.lat - period.camera.lat);
        const lift = Math.sin(blend * Math.PI) * Math.min(30, dist * 0.35);
        setCamera({
            lon: lerp(period.camera.lon, next.camera.lon, blend),
            lat: lerp(period.camera.lat, next.camera.lat, blend),
            span: lerp(period.camera.span, next.camera.span, blend) + lift
        });

        // Sınırlar: erken çizilir, sonda hafifçe silinir.
        const borderT = smoothstep(0.04, 0.34, localT);
        const borderFade = 1 - smoothstep(0.92, 1, localT) * 0.6;
        realms.forEach(r => {
            r.edge.setAttribute('stroke-dashoffset', (100 * (1 - borderT)).toFixed(2));
            r.edge.style.opacity = (0.85 * borderFade).toFixed(3);
            r.fill.style.opacity = (0.16 * borderT * borderFade).toFixed(3);
        });

        // Rotalar
        const routeT = smoothstep(0.22, 0.72, localT);
        routes.forEach(route => {
            route.path.setAttribute('stroke-dashoffset', (100 * (1 - routeT)).toFixed(2));
            route.halo.setAttribute('stroke-dashoffset', (100 * (1 - routeT)).toFixed(2));
            if (route.dot && route.len) {
                const point = route.path.getPointAtLength(route.len * routeT);
                const sx = tx + point.x * scale;
                const sy = ty + point.y * scale;
                route.dot.setAttribute('cx', sx.toFixed(1));
                route.dot.setAttribute('cy', sy.toFixed(1));
                route.dot.style.opacity = routeT > 0.02 && routeT < 0.995 ? '0.95' : '0';
            }
        });

        // İşaretler sınırlardan sonra belirir
        const markerT = smoothstep(0.2, 0.42, localT);
        markers.forEach(m => { m.el.style.opacity = markerT.toFixed(3); });
    }

    function introCamera(t) {
        const first = periods[0];
        if (!first) return;
        const e = smoothstep(0, 1, t);
        setCamera({
            lon: lerp(78, first.camera.lon, e),
            lat: lerp(38, first.camera.lat, e),
            span: lerp(128, first.camera.span, e)
        });
    }

    return {
        init,
        update,
        setCamera,
        introCamera,
        getCamera: () => ({ ...cam }),
        getPeriods: () => periods
    };
})();
window.MapEngine = MapEngine;
