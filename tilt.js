/* スマホの傾き。deviceorientation から「下はどっちか」を出し、合わせた時の持ち方を水平として、そこからの差だけを使う。
   v.x = 右へ下げたらプラス、v.y = 手前へ下げたらプラス（どちらも sin） */
const Tilt = (() => {
  const D = Math.PI / 180, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l) };
  const down = (beta, gamma) => { const b = beta * D, g = gamma * D; return [Math.cos(b) * Math.sin(g), -Math.sin(b), -Math.cos(b) * Math.cos(g)] };
  function make() {
    const s = { n: 0, at: 0, x: 0, y: 0, d: [0, 0, -1], d0: [0, 0, -1], set: false }; const log = [];
    // d0 を真下 (0,0,-1) へ持っていく最短の回転を、d にもかける
    function rel(d) { const f = s.d0, c = -f[2], ax = [f[1] * -1, f[0], 0], k = 1 / (1 + Math.max(c, -.98)); const cr = [ax[1] * d[2], -ax[0] * d[2], ax[0] * d[1] - ax[1] * d[0]], q = dot(ax, d) * k; return [d[0] * c + cr[0] + ax[0] * q, d[1] * c + cr[1] + ax[1] * q, d[2] * c + cr[2]] }
    s.read = (beta, gamma, t) => {
      if (beta == null || gamma == null) return; const d = down(beta, gamma), dt = Math.min(.1, (t - s.at) / 1000 || .016), k = s.n ? 1 - Math.exp(-dt / .025) : 1; // 手のふるえだけ少しならす
      s.d = unit(s.d.map((v, i) => v + (d[i] - v) * k)); s.at = t; s.n++; log.push([t, d]); while (log.length > 40 || (log.length && t - log[0][0] > 400)) log.shift(); const r = rel(s.d); s.x = r[0]; s.y = -r[1];
    };
    s.level = () => { if (!log.length) return false; s.d0 = unit([0, 1, 2].map(i => log.reduce((a, l) => a + l[1][i], 0) / log.length)); s.set = true; const r = rel(s.d); s.x = r[0]; s.y = -r[1]; return true };
    return s;
  }
  return { make, down };
})();
if (typeof module !== 'undefined') module.exports = Tilt;
