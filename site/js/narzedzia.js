// Wspólne klocki dla przykładów: liczby po polsku i rysowanie w SVG.
const N = (() => {
  const mx = v => Math.max(0, v);
  // 3.5 → "3,5"; −2 → "−2"
  const f = (v, d) => {
    if (!isFinite(v) || Math.abs(v) > 1e6) return 'ogromne';
    let s = v.toFixed(d ?? (Math.abs(v) >= 100 ? 0 : 2));
    if (s.includes('.')) s = s.replace(/\.?0+$/, '');
    if (s === '-0') s = '0';
    return s.replace('.', ',').replace('-', '−');
  };
  const p = v => v < 0 ? `(${f(v)})` : f(v);               // ujemne w nawiasie
  const pm = v => (v < 0 ? ' − ' : ' + ') + f(Math.abs(v)); // dalszy składnik sumy
  const linia = (x1, y1, x2, y2, kolor, grub, reszta = '') => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${kolor}" stroke-width="${grub}" ${reszta}/>`;
  const napis = (x, y, t, a = 'start', styl = '') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" style="${styl}">${t}</text>`;
  const kropka = (x, y, r, kolor, reszta = '') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${kolor}" ${reszta}/>`;
  const kreski = 'stroke-dasharray="5 5"';
  const rozmiar = (svg, H) => { const W = svg.clientWidth || 320; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px'; return W; };
  // Wykres z osiami. o: {x:[od,do,co], y:[od,do,co], xl, yl, h, rysuj({X,Y,krzywa})}
  const wykres = (svg, o) => {
    const H = o.h || 300, W = rozmiar(svg, H), L = 42, R = W - 10, U = 27, B = H - 38, id = 'przytnij-' + svg.id;
    const X = v => L + (v - o.x[0]) / (o.x[1] - o.x[0]) * (R - L);
    const Y = v => B - (Math.max(o.y[0] - 999, Math.min(o.y[1] + 999, v)) - o.y[0]) / (o.y[1] - o.y[0]) * (B - U);
    let s = `<defs><clipPath id="${id}"><rect x="${L - 8}" y="${U - 8}" width="${R - L + 16}" height="${B - U + 16}"/></clipPath></defs>`;
    for (let v = o.y[0]; v <= o.y[1] + 1e-9; v += o.y[2]) s += linia(L, Y(v), R, Y(v), v ? 'var(--line)' : 'var(--soft)', 1) + napis(L - 6, Y(v) + 4, f(v), 'end');
    for (let v = o.x[0]; v <= o.x[1] + 1e-9; v += o.x[2]) s += napis(X(v), B + 17, f(v), 'middle');
    s += napis(R, H - 4, o.xl, 'end', 'fill:var(--soft)') + napis(4, 13, o.yl, 'start', 'fill:var(--soft)');
    const krzywa = (fn, kolor, grub, reszta = '') => {
      let d = '';
      for (let i = 0; i <= 200; i++) { const x = o.x[0] + (o.x[1] - o.x[0]) * i / 200; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(fn(x)).toFixed(1); }
      return `<path d="${d}" fill="none" stroke="${kolor}" stroke-width="${grub}" stroke-linejoin="round" ${reszta}/>`;
    };
    svg.innerHTML = s + `<g clip-path="url(#${id})">` + o.rysuj({ X, Y, krzywa }) + '</g>';
  };

  // --- mapy dwóch cech ---
  const RGB = [[47, 123, 220], [214, 96, 40], [122, 98, 232], [216, 17, 95], [40, 140, 130]];
  const KOL = ['var(--yes)', 'var(--neg)', 'var(--knee)', 'var(--hot)', 'light-dark(#1f7f76,#5fd0c4)'];
  // znacznik grupy: koło, kwadrat, trójkąt, romb, krzyżyk, żeby nie polegać na samym kolorze
  const znak = (k, x, y, r, kolor = KOL[k], reszta = 'stroke="var(--card)" stroke-width="1"') => {
    if (k === 0) return kropka(x, y, r, kolor, reszta);
    const pkt = [null, [[-.88, -.88], [.88, -.88], [.88, .88], [-.88, .88]], [[0, -1.2], [1.1, .8], [-1.1, .8]], [[0, -1.25], [1.25, 0], [0, 1.25], [-1.25, 0]], [[-1, -.4], [-.4, -1], [0, -.6], [.4, -1], [1, -.4], [.6, 0], [1, .4], [.4, 1], [0, .6], [-.4, 1], [-1, .4], [-.6, 0]]][k];
    return `<polygon points="${pkt.map(p => (x + p[0] * r).toFixed(1) + ',' + (y + p[1] * r).toFixed(1)).join(' ')}" fill="${kolor}" ${reszta}/>`;
  };
  // o: {x:[od,do,co], y:[od,do,co], xl, yl, h, tlo:(x,y)=>[nr koloru, krycie 0..1], rysuj({X,Y,prosta,kontur})}
  const mapa = (svg, o) => {
    const H = o.h || 330, W = rozmiar(svg, H), L = 42, R = W - 8, U = 24, B = H - 38, id = 'mapa-' + svg.id, nx = 60, ny = 48;
    const X = v => L + (v - o.x[0]) / (o.x[1] - o.x[0]) * (R - L), Y = v => B - (v - o.y[0]) / (o.y[1] - o.y[0]) * (B - U);
    let s = `<defs><clipPath id="${id}"><rect x="${L}" y="${U}" width="${R - L}" height="${B - U}"/></clipPath></defs>`;
    if (o.tlo) {
      const c = document.createElement('canvas'); c.width = nx; c.height = ny; const t = c.getContext('2d'), im = t.createImageData(nx, ny);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const [k, a] = o.tlo(o.x[0] + (o.x[1] - o.x[0]) * (i + .5) / nx, o.y[1] - (o.y[1] - o.y[0]) * (j + .5) / ny), n = (j * nx + i) * 4;
        im.data.set([...RGB[k], Math.round(255 * Math.max(0, Math.min(1, a)))], n);
      }
      t.putImageData(im, 0, 0); s += `<image href="${c.toDataURL()}" x="${L}" y="${U}" width="${R - L}" height="${B - U}" preserveAspectRatio="none"/>`;
    }
    // kreska a·x + b·y + c = 0
    const prosta = (a, b, c, kolor, grub, reszta = '') => {
      if (!a && !b) return '';
      const p = Math.abs(b) * (o.y[1] - o.y[0]) > Math.abs(a) * (o.x[1] - o.x[0]) ? [o.x[0], o.x[1]].map(x => [x, -(a * x + c) / b]) : [o.y[0], o.y[1]].map(y => [-(b * y + c) / a, y]);
      return linia(X(p[0][0]), Y(p[0][1]), X(p[1][0]), Y(p[1][1]), kolor, grub, reszta);
    };
    // granica fn(x, y) = 0
    const kontur = (fn, kolor, grub) => {
      const V = []; for (let j = 0; j <= ny; j++) { V.push([]); for (let i = 0; i <= nx; i++) V[j].push(fn(o.x[0] + (o.x[1] - o.x[0]) * i / nx, o.y[0] + (o.y[1] - o.y[0]) * j / ny)); }
      let d = ''; const pt = ([i, j]) => X(o.x[0] + (o.x[1] - o.x[0]) * i / nx).toFixed(1) + ' ' + Y(o.y[0] + (o.y[1] - o.y[0]) * j / ny).toFixed(1);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) for (const t of [[[i, j], [i + 1, j], [i + 1, j + 1]], [[i, j], [i + 1, j + 1], [i, j + 1]]]) {
        const p = []; for (let k = 0; k < 3; k++) { const a = t[k], b = t[(k + 1) % 3], u = V[a[1]][a[0]], w = V[b[1]][b[0]]; if ((u > 0) !== (w > 0)) { const q = u / (u - w); p.push([a[0] + q * (b[0] - a[0]), a[1] + q * (b[1] - a[1])]); } }
        if (p.length === 2) d += 'M' + pt(p[0]) + 'L' + pt(p[1]);
      }
      return `<path d="${d}" fill="none" stroke="${kolor}" stroke-width="${grub}" stroke-linecap="round"/>`;
    };
    s += `<g clip-path="url(#${id})">${o.rysuj({ X, Y, prosta, kontur })}</g><rect x="${L}" y="${U}" width="${R - L}" height="${B - U}" fill="none" stroke="var(--line)"/>`;
    for (let v = o.x[0]; v <= o.x[1] + 1e-9; v += o.x[2]) s += napis(X(v), B + 17, o.xn ? o.xn(v) : f(v), 'middle');
    if (o.yt) o.yt.forEach((t, i) => { if (t) s += napis(L - 6, Y(i) + 4, t, 'end'); }); else for (let v = o.y[0]; v <= o.y[1] + 1e-9; v += o.y[2]) s += napis(L - 6, Y(v) + 4, f(v), 'end');
    svg.innerHTML = s + napis(R, H - 4, o.xl + ' →', 'end', 'fill:var(--soft)') + napis(4, 13, '↑ ' + o.yl, 'start', 'fill:var(--soft)');
    svg._odwroc = ev => { const r = svg.getBoundingClientRect(), u = (ev.clientX - r.left) * W / r.width, v = (ev.clientY - r.top) * H / r.height; return u < L || u > R || v < U || v > B ? null : [o.x[0] + (u - L) / (R - L) * (o.x[1] - o.x[0]), o.y[0] + (B - v) / (B - U) * (o.y[1] - o.y[0])]; };
  };

  // --- schemat sieci ---
  // o.kolumny: [[{n:nazwa, v:liczba, ikona, cicho, typ:'wej'|'neuron'|'wynik', kolor}]]
  // o.wagi[k][j][i]: waga od węzła i w kolumnie k do węzła j w kolumnie k + 1 (0 = brak połączenia)
  const siec = (svg, o) => {
    const ile = Math.max(...o.kolumny.map(k => k.length)), H = o.h || Math.max(170, ile * (o.odstep || 62) + 14), W = rozmiar(svg, H), n = o.kolumny.length, bw = Math.min(118, W * (n > 3 ? .25 : .29));
    const X = k => k === 0 ? bw / 2 + 2 : k === n - 1 ? W - (o.szerWynik || bw * .8) / 2 - 2 : bw + (W - bw - (o.szerWynik || bw * .8)) * (k - .5) / (n - 2);
    const Y = (k, i) => H / 2 + (i - (o.kolumny[k].length - 1) / 2) * Math.min((H - 14) / o.kolumny[k].length, 84);
    const mxw = o.max || Math.max(.001, ...o.wagi.flat(2).map(Math.abs)); let s = '', t = '';
    o.wagi.forEach((M, k) => M.forEach((w, j) => w.forEach((v, i) => {
      if (!v) return; const cicho = o.kolumny[k][i].cicho, x1 = X(k), y1 = Y(k, i), x2 = X(k + 1), y2 = Y(k + 1, j);
      s += linia(x1, y1, x2, y2, v < 0 ? 'var(--neg)' : 'var(--knee)', (.8 + 6 * Math.min(1, Math.abs(v) / mxw)).toFixed(1), `stroke-opacity="${cicho ? .14 : .8}"`);
      if (o.podpisy === true || k < o.podpisy) { const xa = x1 + (k ? 21 : bw / 2), xb = x2 - (k + 2 === n ? (o.szerWynik || bw * .8) / 2 : 21), a = (xa + (xb - xa) * (M.length > 1 && w.length > 1 ? (i % 2 ? .32 : .7) : .5) - x1) / (x2 - x1); t += napis(x1 + (x2 - x1) * a, y1 + (y2 - y1) * a + 4, f(v), 'middle', `font-weight:600;paint-order:stroke;stroke:var(--card);stroke-width:5px;fill:${v < 0 ? 'var(--neg)' : 'var(--knee)'}`); }
    })));
    o.kolumny.forEach((kol, k) => kol.forEach((e, i) => {
      const x = X(k), y = Y(k, i), v = e.v === undefined ? null : typeof e.v === 'number' ? f(e.v) : e.v;
      if (k === 0) t += `<rect x="${(x - bw / 2).toFixed(1)}" y="${(y - 22).toFixed(1)}" width="${bw.toFixed(1)}" height="44" rx="9" fill="var(--pole)" stroke="var(--line)"/>` + (e.ikona ? ikona(e.ikona, x - bw / 2 + 5, y - 11, 22) : '') + napis(x + (e.ikona ? 12 : 0), y + (v === null ? 5 : -3), e.n, 'middle', 'font-size:12.5px') + (v === null ? '' : napis(x + (e.ikona ? 12 : 0), y + 15, v, 'middle', 'font-weight:600;font-size:14px'));
      else if (k === n - 1 && o.szerWynik !== 0) { const w = o.szerWynik || bw * .8; t += `<rect x="${(x - w / 2).toFixed(1)}" y="${(y - 24).toFixed(1)}" width="${w.toFixed(1)}" height="48" rx="24" fill="${e.wygrywa ? e.kolor || 'var(--hot)' : 'var(--card)'}" stroke="${e.kolor || 'var(--hot)'}" stroke-width="2.5"/>` + napis(x, y + (v === null ? 5 : -3), e.n, 'middle', 'font-size:12.5px;' + (e.wygrywa ? 'fill:var(--inv)' : '')) + (v === null ? '' : napis(x, y + 14, v, 'middle', 'font-weight:600;font-size:14px;' + (e.wygrywa ? 'fill:var(--inv)' : ''))); }
      else t += kropka(x, y - (e.n ? 6 : 0), e.n ? 18 : 21, e.cicho ? 'var(--card)' : 'var(--knee)', `stroke="var(--knee)" stroke-width="2" ${e.cicho ? 'stroke-opacity=".5"' : ''}`) + (v === null ? '' : napis(x, y - (e.n ? 1.5 : -4.5), v, 'middle', `font-weight:600;fill:${e.cicho ? 'var(--soft)' : 'light-dark(#fff,#06222e)'}`)) + (e.n ? napis(x, y + 25, e.n, 'middle', 'font-size:12px;paint-order:stroke;stroke:var(--card);stroke-width:4px') : '');
    }));
    svg.innerHTML = s + t;
  };

  // --- ikony cech, kreska 24 × 24 ---
  const IKONY = {
    chmura: 'M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 9.5 4.3 4.3 0 0 0 7 18z', kropla: 'M12 3.5c3.4 4.3 5.4 7.1 5.4 9.8a5.4 5.4 0 0 1-10.8 0c0-2.7 2-5.5 5.4-9.8z',
    slonce: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7', termometr: 'M10 13.5V5a2 2 0 0 1 4 0v8.5a4 4 0 1 1-4 0zM12 9v8',
    wiatr: 'M3 9h11a2.7 2.7 0 1 0-2.6-3.4M3 13h15.5a2.6 2.6 0 1 1-2.5 3.3M3 17h8', rower: 'M6 13a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM18 13a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM6 17l4-8h6l2 8M10 9l3.5 8H6M8.5 6h3M16 9l-1-3h2.5',
    parasol: 'M3 12a9 9 0 0 1 18 0zM12 12v7a2 2 0 0 0 4 0M12 3V2', kurtka: 'M8 3 4 6 3 14h3v7h12v-7h3l-1-8-4-3-4 3zM12 6v15', okulary: 'M2 10h20M3 10v2a4 4 0 0 0 8 0v-2M13 10v2a4 4 0 0 0 8 0v-2',
    zarowka: 'M9 18h6M10 21h4M8.5 15.5A6.5 6.5 0 1 1 15.5 15.5V18h-7z', list: 'M3 6h18v12H3zM3 7l9 6 9-6', zegar: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2', kalendarz: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    ksiazka: 'M4 5c3-1 5.5-1 8 1 2.5-2 5-2 8-1v14c-3-1-5.5-1-8 1-2.5-2-5-2-8-1zM12 6v14', linijka: 'M3 15 15 3l6 6L9 21zM7 11l2 2M10 8l2 2M13 5l2 2', waga: 'M5 21h14L17 9H7zM12 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', link: 'M10 14l4-4M9 9 6.5 11.5a3.5 3.5 0 0 0 5 5L14 14M15 15l2.5-2.5a3.5 3.5 0 0 0-5-5L10 10', wykrzyknik: 'M12 4v10M12 18v1.5', puchar: 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8', osoba: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21a8 8 0 0 1 16 0', przelacznik: 'M7 3h10v18H7zM10 8h4v8h-4zM10 12h4',
  };
  const ikona = (nazwa, x, y, r = 24, kolor = 'var(--ink)') => `<path d="${IKONY[nazwa]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${r / 24})" fill="none" stroke="${kolor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;

  // słupki „za” i „przeciw”: skladniki [[nazwa, wartość, ikona]], na dole suma
  const szala = (svg, skl, opis = '') => {
    const H = skl.length * 38 + 56, W = rozmiar(svg, H), L = Math.min(130, W * .36), S = L + (W - L - 8) / 2, m = Math.max(1, ...skl.map(q => Math.abs(q[1]))), suma = skl.reduce((a, q) => a + q[1], 0);
    let s = napis(S - 8, 13, '← przeciw', 'end', 'fill:var(--neg);font-weight:600') + napis(S + 8, 13, 'za →', 'start', 'fill:var(--knee);font-weight:600');
    skl.forEach((q, i) => { const y = 24 + i * 38, d = Math.abs(q[1]) / m * ((W - L - 8) / 2 - 38); s += (q[2] ? ikona(q[2], 0, y + 1, 22) : '') + napis(q[2] ? 28 : 0, y + 17, q[0]) + `<rect x="${(q[1] < 0 ? S - d : S).toFixed(1)}" y="${y}" width="${d.toFixed(1)}" height="25" rx="4" fill="${q[1] < 0 ? 'var(--neg)' : 'var(--knee)'}"/>` + napis(q[1] < 0 ? S - d - 5 : S + d + 5, y + 17, f(q[1]), q[1] < 0 ? 'end' : 'start', 'font-weight:600'); });
    svg.innerHTML = s + linia(S, 20, S, H - 26, 'var(--ink)', 1.5) + napis(0, H - 6, `Suma: ${f(suma)}${opis}`, 'start', 'font-weight:600;font-size:15px');
  };
  // błąd w czasie nauki; hist [[krok, błąd]]
  const historia = (svg, hist) => {
    const n = Math.max(10, hist.length ? hist[hist.length - 1][0] : 0), g = Math.max(.1, ...hist.map(q => q[1]));
    const co = Math.pow(10, Math.floor(Math.log10(g))), gora = Math.ceil(g / co) * co, kn = Math.pow(10, Math.floor(Math.log10(n))), kr = n / kn > 5 ? kn * 2 : n / kn > 2 ? kn : kn / 2;
    wykres(svg, { h: 190, x: [0, n, kr], y: [0, gora, gora / 2], xl: 'kroki', yl: 'błąd', rysuj: q => `<path d="${hist.map((p, i) => (i ? 'L' : 'M') + q.X(p[0]).toFixed(1) + ' ' + q.Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="var(--hot)" stroke-width="3" stroke-linejoin="round"/>` + (hist.length ? kropka(q.X(hist[hist.length - 1][0]), q.Y(hist[hist.length - 1][1]), 5, 'var(--hot)') : '') });
  };
  // rzut przestrzenny powierzchni (Krajobraz błędu, Miski błędu): x, y, h w zakresie 0..1
  // poch: 0 = patrzymy z boku, 90 = z góry; bez niego stały widok z ukosa
  const rzut = (W, obr, sk, y0, wys, poch) => { const sy = poch === undefined ? .5 : Math.sin(poch * Math.PI / 180), sh = poch === undefined ? 1 : Math.cos(poch * Math.PI / 180), t = obr * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), f = (x, y, h) => { const a = x - .5, b = y - .5; return [W / 2 + sk * (a * c - b * s), y0 + sk * sy * (a * s + b * c) - wys * sh * h]; }; f.gl = (x, y) => (x - .5) * s + (y - .5) * c; return f; };
  const plat = (P, fh, kol, n = 16) => { const p = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const r = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(q => [q[0] / n, q[1] / n]), h = r.map(q => fh(...q)); if (Math.min(...h) >= 1) continue; p.push([P.gl((i + .5) / n, (j + .5) / n), `<polygon points="${r.map((q, k) => P(q[0], q[1], Math.min(1, h[k])).map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${kol(h)}" fill-opacity=".8" stroke="var(--card)" stroke-width=".7"/>`]); } return p; };
  // powtarzalne losowanie
  const los = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // sieć jak na tablicy: kółka wejść, neurony podzielone na sumę i zgięcie, na końcu neuron, który zbiera odpowiedzi
  // o: { we: [[nazwa, wartość]], ne: [{ w: [wagi], z, a, n }], v: [wagi do wyniku], b, wynik, tryb }
  const tablica = (svg, o) => {
    const n = o.ne.length, W0 = svg.clientWidth || 320, r = n > 9 ? 13 : n > 5 ? 20 : W0 < 480 ? 31 : 38, od = n > 9 ? 31 : n > 5 ? 47 : 104, H = Math.max(n * od + 24, 190), W = rozmiar(svg, H), x0 = 24, x1 = W * .5, rk = W0 < 480 ? 33 : 42, x2 = W - rk - 8, cy = H / 2 - 8, yn = i => cy + (i - (n - 1) / 2) * od, yw = i => cy + (i - (o.we.length - 1) / 2) * Math.min(120, H * .45), duze = n <= 5;
    const pod = 'paint-order:stroke;stroke:var(--card);stroke-width:5px;font-weight:600;', kol = v => v < 0 ? 'var(--neg)' : 'var(--knee)'; let l = '', t = '';
    const zgiecie = (cx, y, R) => { const m = R * .3, x = cx + R * .5; return o.tryb === 'bez' ? `<path d="M${x - m} ${y + m}L${x + m} ${y - m}" fill="none" stroke="var(--soft)" stroke-width="3" stroke-linecap="round"/>` : o.tryb === 'prog' ? `<path d="M${x - m} ${y - m}H${x}V${y + m}H${x + m}" fill="none" stroke="var(--hot)" stroke-width="3" stroke-linejoin="round"/>` : `<path d="M${x - m} ${y + m * .7}H${x}L${x + m} ${y - m}" fill="none" stroke="var(--hot)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`; };
    o.ne.forEach((q, i) => {
      const y = yn(i);
      q.w.forEach((w, k) => { if (Math.abs(w) < .005) return; const xa = x0 + 20, xb = x1 - r, ya = yw(k), g = o.we.length > 1 ? (k ? .36 : .7) : .5; l += linia(xa, ya, xb, y, kol(w), 1.2 + 2 * Math.min(1.5, Math.abs(w)), 'stroke-opacity=".75"'); if (duze) t += napis(xa + (xb - xa) * g, ya + (y - ya) * g + 4, f(w), 'middle', pod + `fill:${kol(w)}`); });
      const cicho = Math.abs(q.a) < 1e-9, v = o.v[i]; l += linia(x1 + r, y, x2 - rk, cy, kol(v), 1.2 + 2 * Math.min(1.5, Math.abs(v)), `stroke-opacity="${cicho ? .2 : .8}"`); if (duze) t += napis((x1 + r) * .5 + (x2 - rk) * .5, (y + cy) / 2 + 4, f(v), 'middle', pod + `fill:${kol(v)}`);
      t += kropka(x1, y, r, 'var(--card)', `stroke="var(--knee)" stroke-width="2" ${cicho ? 'stroke-opacity=".5"' : ''}`) + linia(x1, y - r, x1, y + r, 'var(--knee)', 1.5, cicho ? 'stroke-opacity=".5"' : '') + zgiecie(x1, y, r) + (n > 9 ? '' : napis(x1 - r * .48, y + 4, f(q.z, 1), 'middle', `font-weight:600;font-size:${r < 25 ? 11 : 14}px`)) + (duze ? napis(x1, y + r + 15, `${q.n}: ${f(q.a)}`, 'middle', 'font-size:12.5px') : '');
    });
    o.we.forEach((q, k) => { t += kropka(x0, yw(k), 20, 'var(--pole)', 'stroke="var(--soft)" stroke-width="2"') + napis(x0, yw(k) + 5, f(q[1], 1), 'middle', 'font-weight:600') + napis(x0, yw(k) + 36, q[0], 'middle', 'fill:var(--soft)'); });
    const tak = o.wynik > 0; svg.innerHTML = l + t + kropka(x2, cy, rk, tak ? 'var(--yes)' : 'var(--card)', `stroke="${tak ? 'var(--yes)' : 'var(--neg)'}" stroke-width="2.5"`) + napis(x2, cy - 2, f(o.wynik), 'middle', `font-weight:600;font-size:16px;${tak ? 'fill:var(--inv)' : ''}`) + napis(x2, cy + 15, tak ? o.tak || 'środek' : o.nie || 'zewn.', 'middle', `font-size:12px;${tak ? 'fill:var(--inv)' : ''}`) + napis(x2, cy + rk + 18, 'b = ' + f(o.b), 'middle', 'fill:var(--soft);font-size:12.5px');
  };
  // mała sieć do dodatków: warstwy [2, 8, 1], aktywacja [funkcja, nachylenie, mnożnik losowania], na końcu szansa i kara logarytmiczna
  const mlp = (ile, akt, ziarno) => {
    const r = los(ziarno), g = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.283 * r()), W = ile.slice(1).map((n, k) => ({ w: Array.from({ length: n }, () => Array.from({ length: ile[k] }, () => g() * Math.sqrt(akt[2] / ile[k]))), b: Array(n).fill(0) })), ost = W.length - 1;
    const przod = (x, sl) => { let a = x; W.forEach((q, k) => { const z = q.w.map((w, j) => w.reduce((t, v, i) => t + v * a[i], q.b[j])); if (sl) sl.push([a, z]); a = k < ost ? z.map(akt[0]) : z; }); return a[0]; };
    // nachylenia dla sum z w każdej warstwie; dodaj(k, j, i, v) zbiera nachylenia wag (i = −1: przesunięcie)
    const wstecz = (x, y, dodaj) => { const sl = []; let e = [esy(przod(x, sl)) - y]; const D = []; for (let k = ost; k >= 0; k--) { const [a, z] = sl[k], d = k < ost ? e.map((v, j) => v * akt[1](z[j])) : e; D[k] = d; e = a.map((_, i) => d.reduce((t, v, j) => t + v * W[k].w[j][i], 0)); if (dodaj) d.forEach((v, j) => { a.forEach((u, i) => dodaj(k, j, i, v * u)); dodaj(k, j, -1, v); }); } return D; };
    const strata = D => D.reduce((s, d) => { const z = przod(d); return s + Math.log(1 + Math.exp(-Math.abs(z))) + mx(d[2] ? -z : z); }, 0) / D.length;
    const nowe = () => W.map(q => ({ w: q.w.map(w => w.map(() => 0)), b: q.b.map(() => 0) })), M = nowe(), V = nowe(); let t = 0;
    const krok = (D, tempo, gladko) => { const G = nowe(); D.forEach(d => wstecz(d, d[2], (k, j, i, v) => { if (i < 0) G[k].b[j] += v / D.length; else G[k].w[j][i] += v / D.length; })); t++; const zm = (g, m, v, i) => { if (!gladko) return tempo * g; m[i] = .9 * m[i] + .1 * g; v[i] = .99 * v[i] + .01 * g * g; return tempo * m[i] / (1 - .9 ** t) / (Math.sqrt(v[i] / (1 - .99 ** t)) + 1e-8); }; W.forEach((q, k) => q.w.forEach((w, j) => { w.forEach((_, i) => { w[i] -= zm(G[k].w[j][i], M[k].w[j], V[k].w[j], i); }); q.b[j] -= zm(G[k].b[j], M[k].b, V[k].b, j); })); };
    return { W, przod: x => przod(x), wstecz, strata, krok };
  };
  const procent = p => p < .005 ? '0%' : p > .995 ? '100%' : Math.round(p * 100) + '%', esy = z => 1 / (1 + Math.exp(-z));
  return { mx, f, p, pm, linia, napis, kropka, kreski, rozmiar, wykres, mapa, siec, ikona, znak, szala, historia, rzut, plat, tablica, mlp, los, procent, esy, RGB, KOL };
})();
