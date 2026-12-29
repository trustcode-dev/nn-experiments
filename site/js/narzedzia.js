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
    const H = o.h || 300, W = rozmiar(svg, H), L = 42, R = W - 10, U = 22, B = H - 38, id = 'przytnij-' + svg.id;
    const X = v => L + (v - o.x[0]) / (o.x[1] - o.x[0]) * (R - L);
    const Y = v => B - (Math.max(o.y[0] - 999, Math.min(o.y[1] + 999, v)) - o.y[0]) / (o.y[1] - o.y[0]) * (B - U);
    let s = `<defs><clipPath id="${id}"><rect x="${L - 8}" y="${U - 4}" width="${R - L + 16}" height="${B - U + 8}"/></clipPath></defs>`;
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
  return { mx, f, p, pm, linia, napis, kropka, kreski, rozmiar, wykres };
})();
