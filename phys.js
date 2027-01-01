/* 玉の動き。絵も音も知らない。起きたことは events に入れて返す */
const Phys = (() => {
  const G = 24, ROLL = .16, DRAG = .34, BOUNCE = .48, H = 1 / 240, AIR = 15, RISE = .3;   // 重さの感じは、ここで変わる
  function make(c, B) {
    const R = B.R, s = {
      t: 0, clock: 0, moved: false, falls: 0, check: -1, state: 'ready', st: 0, events: [],
      b: { x: c.start[0], y: c.start[1], vx: 0, vy: 0, h: 0, vh: 0 }, hole: null,
      buses: c.buses.map(u => { const L = Math.hypot(u.b[0] - u.a[0], u.b[1] - u.a[1]); return { ...u, L, s: 0, dir: 1, rest: 0, x: u.a[0], y: u.a[1], vx: 0, vy: 0 } }),
      tiles: c.cracks.flatMap(z => Array.from({ length: z[4] * z[5] }, (_, i) => ({ x: z[0] + (i % z[4]) * z[2] / z[4], y: z[1] + (i / z[4] | 0) * z[3] / z[5], w: z[2] / z[4], d: z[3] / z[5], t: -1, h: 0 }))), // t = 乗ってからの秒
      draws: c.draws.map(d => ({ ...d, k: 0, left: 0 })), balls: c.balls.map(q => ({ ...q, off: 0, px: q.x, py: q.y, vx: 0, vy: 0 })), winds: c.winds.map(w => ({ ...w, now: 0 })), lit: c.lamps.map(() => false), air: false, open: !c.lamps.length && !c.kaiju, tip: 0,
      kaiju: c.kaiju ? { ...c.kaiju, x0: c.kaiju.x, y0: c.kaiju.y, vx: 0, vy: 0, a: Math.PI / 2, st: 'walk', t: 0, cool: 2, h: 0, vh: 0, tx: 0, ty: 0, used: [], max: c.kaiju.hp, turn: 0, again: 0, lx: 0, ly: 0, fx: 0, fy: 0, air: 1, wave: -1, wx: 0, wy: 0, hit: false } : null, fires: [], safe: 0,
      train: c.train ? { ...c.train, x: -99, on: false, warn: false } : null, cars: []
    };
    const solid = c.blocks.map(b => ({ x: b[0], y: b[1], w: b[2], h: b[3] }));
    const say = (n, v = 0) => s.events.push({ n, v, x: s.b.x, y: s.b.y });
    // 丸 と 四角: めりこんでたら [法線x, 法線y, 深さ]
    function hit(px, py, r, q) {
      const nx = Math.max(q.x, Math.min(px, q.x + q.w)), ny = Math.max(q.y, Math.min(py, q.y + q.h)); let dx = px - nx, dy = py - ny; const d = Math.hypot(dx, dy);
      if (d > r) return null; if (d > 1e-6) return [dx / d, dy / d, r - d];
      const l = px - q.x, t = py - q.y, rr = q.x + q.w - px, bb = q.y + q.h - py, m = Math.min(l, t, rr, bb);
      return m === l ? [-1, 0, r + l] : m === rr ? [1, 0, r + rr] : m === t ? [0, -1, r + t] : [0, 1, r + bb];
    }
    function bounce(b, n, e, wx = 0, wy = 0) {
      b.x += n[0] * n[2]; b.y += n[1] * n[2]; const k = (b.vx - wx) * n[0] + (b.vy - wy) * n[1]; if (k >= 0) return 0;
      const f = k < -.5 ? 1 + e : 1; b.vx -= f * k * n[0]; b.vy -= f * k * n[1]; return -k;
    }
    function edges(b, r, e) { let v = 0; if (b.x < r) v = Math.max(v, bounce(b, [1, 0, r - b.x], e)); if (b.x > B.W - r) v = Math.max(v, bounce(b, [-1, 0, b.x - B.W + r], e)); if (b.y < r) v = Math.max(v, bounce(b, [0, 1, r - b.y], e)); if (b.y > B.H - r) v = Math.max(v, bounce(b, [0, -1, b.y - B.H + r], e)); return v }
    const inHole = (x, y, k = .94) => c.holes.find(h => Math.hypot(x - h[0], y - h[1]) < h[2] * k) || null;
    const on = (x, y, q) => x > q.x && x < q.x + q.w && y > q.y && y < q.y + q.d;
    const inWater = (x, y) => (!s.draws.some(d => d.k > .85 && on(x, y, d)) && c.water.find(w => x > w[0] && x < w[0] + w[2] && y > w[1] && y < w[1] + w[3])) || null;
    const inCrack = (x, y) => { const t = s.tiles.find(t => t.t > .53 && on(x, y, t)); return t ? [t.x, t.y, t.w, t.d] : null };
    const slope = (x, y) => { const q = c.ramps.find(q => on(x, y, q)); if (!q) return 0; const k = q.dir[1] < 0 ? (q.y + q.d - y) / q.d : q.dir[1] > 0 ? (y - q.y) / q.d : q.dir[0] < 0 ? (q.x + q.w - x) / q.w : (x - q.x) / q.w; return k * RISE };
    function back() { const p = s.check < 0 ? c.start : c.checks[s.check]; Object.assign(s.b, { x: p[0], y: p[1], vx: 0, vy: 0, h: 1.6, vh: 0 }); s.state = 'drop'; s.st = 0; s.hole = null; s.air = false; s.tiles.forEach(t => { t.t = -1; t.h = 0 }); const K = s.kaiju; if (K && K.st !== 'fall' && K.st !== 'gone') { K.st = 'walk'; K.cool = 1.6; K.again = 0; if (Math.hypot(K.x - p[0], K.y - p[1]) < 3) { K.x = K.x0; K.y = K.y0 } } s.fires.length = 0; say('back') }
    const busRect = u => ({ x: u.x - u.w / 2, y: u.y - u.d / 2, w: u.w, h: u.d });
    function movers(dt) {
      for (const u of s.buses) {
        if (u.rest > 0) { u.rest -= dt; u.vx = u.vy = 0; continue }
        const kx = (u.b[0] - u.a[0]) / u.L, ky = (u.b[1] - u.a[1]) / u.L; u.s += u.dir * u.v * dt; u.vx = kx * u.v * u.dir; u.vy = ky * u.v * u.dir;
        if (u.s >= u.L || u.s <= 0) { u.s = Math.max(0, Math.min(u.L, u.s)); u.dir = u.s > 0 ? -1 : 1; u.rest = .9 }
        u.x = u.a[0] + kx * u.s; u.y = u.a[1] + ky * u.s;
      }
      for (const q of s.balls) { const w = 6.28319 / q.sec, p = s.clock * w + q.at * 6.28319; q.off = Math.sin(p); const v = Math.cos(p) * w * q.amp; q.px = q.x + q.dir[0] * q.off * q.amp; q.py = q.y + q.dir[1] * q.off * q.amp; q.vx = q.dir[0] * v; q.vy = q.dir[1] * v }
      for (const d of s.draws) { const was = d.left; d.left = Math.max(0, d.left - dt); if (d.left <= 0 && d.k > .5 && !s.air && hit(s.b.x, s.b.y, .1, { x: d.x, y: d.y, w: d.w, h: d.d })) d.left = .05; d.k = Math.max(0, Math.min(1, d.k + (d.left > 0 ? 2.6 : -1.6) * dt)); if (d.left > 0 && d.left < 3 && Math.ceil(d.left * 2) < Math.ceil(was * 2)) say('tick') }
      for (const w of s.winds) { const p = (s.clock / w.sec + w.at) % 1 * w.sec, was = w.now; w.now = p < w.on ? Math.min(1, p / .5, (w.on - p) / .3) : 0; if (!was && w.now) say('wind') } // 半秒かけて強まる
      for (const t of s.tiles) if (t.t >= 0) { t.t += dt; if (t.t > .53) t.h -= (t.t - .41) * 9 * dt }
      const T = s.train; if (T) { const p = (s.clock + 4) % T.every, x = (p - 2.2) * T.v - T.len; T.warn = p > .5 && x < B.W + .4; T.on = p > 2.2 && x < B.W + .4; T.x = T.on ? x : -99 } // x = 最後尾
    }
    function cars(dt) {
      const b = s.b, near = s.state === 'roll' || s.state === 'ready';
      for (const k of s.cars) {
        if (k.gone) { if (k.h > -4) { k.vh -= 14 * dt; k.h += k.vh * dt; k.x += k.vx * dt; k.y += k.vy * dt } continue }
        const dx = k.x - b.x, dy = k.y - b.y, d = Math.hypot(dx, dy) || 1e-6;
        if (near && d < .44) { const nx = dx / d, ny = dy / d, rel = (b.vx - k.vx) * nx + (b.vy - k.vy) * ny; k.x = b.x + nx * .44; k.y = b.y + ny * .44; if (rel > 0) { k.vx += nx * rel * 1.45; k.vy += ny * rel * 1.45; b.vx -= nx * rel * .05; b.vy -= ny * rel * .05; k.va += (b.vx * ny - b.vy * nx) * 3 * (k.sd || 1); if (rel > .7) say('car', rel) } }
        const v = Math.hypot(k.vx, k.vy); if (v > .01) {
          const f = Math.max(0, 1 - 3.2 * dt / Math.max(v, .6)); k.vx *= f; k.vy *= f; k.x += k.vx * dt; k.y += k.vy * dt; k.a += k.va * dt; k.va *= 1 - 3 * dt; edges(k, .14, .3);
          for (const q of solid) { const n = hit(k.x, k.y, .13, q); if (n) bounce(k, n, .3) }
          if (inHole(k.x, k.y, 1) || inWater(k.x, k.y)) { k.gone = true; k.vh = 0 }
        }
      }
    }
    // 怪獣: ふだんは穴をよけて歩いてくる。にらんでから（目が赤い）まっすぐ突っこむ間は、穴が見えてない
    // 落とすたびに怒って速くなり、技が増える: 1回目から飛びかかり（着地で波が広がる）、2回目から火の玉と続けての突進
    const KR = .42, GS = .25, gw = Math.round(B.W / GS) + 1, gh = Math.round(B.H / GS) + 1; let grid = null, flow = null, flowT = 0;
    const kFree = (x, y) => x >= KR && y >= KR && x <= B.W - KR && y <= B.H - KR && !solid.some(q => hit(x, y, KR, q)) && !c.holes.some(h => Math.hypot(x - h[0], y - h[1]) < h[2] + .2);
    const grid0 = () => grid = grid || Array.from({ length: gw * gh }, (_, i) => kFree(i % gw * GS, (i / gw | 0) * GS)), kOk = (i, j) => grid0()[j * gw + i];
    function route() { grid0(); flow = new Int16Array(gw * gh).fill(-1); let bi = -1, bd = 9; grid.forEach((f, i) => { if (f) { const d = Math.hypot(i % gw * GS - s.b.x, (i / gw | 0) * GS - s.b.y); if (d < bd) { bd = d; bi = i } } }); const q = [bi]; flow[bi] = 0; for (let k = 0; k < q.length; k++) { const i = q[k]; for (const o of [-1, 1, -gw, gw]) { const j = i + o; if (j < 0 || j >= flow.length || Math.abs(o) === 1 && (i / gw | 0) !== (j / gw | 0) || !grid[j] || flow[j] >= 0) continue; flow[j] = flow[i] + 1; q.push(j) } } }
    const see = (x, y, X, Y) => { for (let k = 0; k <= 12; k++) { const px = x + (X - x) * k / 12, py = y + (Y - y) * k / 12; if (solid.some(q => hit(px, py, .3, q))) return false } return true };
    function monster(dt) {
      const K = s.kaiju, b = s.b; if (!K || K.st === 'gone') return; K.t += dt; K.cool -= dt; const go = (n, t = 0) => { K.st = n; K.t = t }, r = K.max - K.hp, quake = () => { K.wave = 0; K.wx = K.x; K.wy = K.y; K.hit = false; say('quake', 5) };
      if (K.wave >= 0) { K.wave += 5.6 * dt; if (K.wave > 1.7 + r * .15) K.wave = -1; else if (!K.hit && s.safe <= 0 && s.state === 'roll' && !(s.air && b.h > .25)) { const x = b.x - K.wx, y = b.y - K.wy, e = Math.hypot(x, y) || 1e-6; if (Math.abs(e - K.wave) < .3) { K.hit = true; s.safe = .9; const p = 3.1 + r * .2; b.vx += x / e * p; b.vy += y / e * p; say('hurt', 4) } } }
      if (K.st === 'fall') { K.vh -= AIR * dt; K.h += K.vh * dt; const w = K.hole; K.x += (w[0] - K.x) * Math.min(1, 9 * dt); K.y += (w[1] - K.y) * Math.min(1, 9 * dt); if (K.t > 1.8) { if (K.hp <= 0) { go('gone'); s.open = true; say('open') } else { K.x = K.x0; K.y = K.y0; if (Math.hypot(b.x - K.x, b.y - K.y) < 2) { K.y = b.y < 6 ? 8.4 : 5.2; K.x = b.x < 4.5 ? 7 : 2 } K.h = 3.2; K.vh = 0; K.vx = K.vy = 0; go('land') } } return }
      if (K.st === 'land') { K.vh -= AIR * dt; K.h += K.vh * dt; if (K.h <= 0) { K.h = 0; go('walk'); K.cool = 1.1 - r * .15; quake() } return }
      const dx = b.x - K.x, dy = b.y - K.y, d = Math.hypot(dx, dy) || 1e-6, live = s.state === 'roll' || s.state === 'ready'; let wx = 0, wy = 0, ac = 5;
      if (K.st === 'walk') { flowT -= dt; if (flowT <= 0 || !flow) { flowT = .3; route() } const i = Math.round(K.x / GS), j = Math.round(K.y / GS); let m = null; for (let a = -1; a < 2; a++)for (let e = -1; e < 2; e++) { const I = i + a, J = j + e; if (I < 0 || J < 0 || I >= gw || J >= gh) continue; const f = flow[J * gw + I]; if (f >= 0 && (!m || f + Math.hypot(a, e) * .1 < m[0])) m = [f + Math.hypot(a, e) * .1, I * GS, J * GS] } const v = 1.35 + r * .2; if (m && live && d > .9) { const l = Math.hypot(m[1] - K.x, m[2] - K.y) || 1; wx = (m[1] - K.x) / l * v; wy = (m[2] - K.y) / l * v } if (K.cool <= 0 && live && K.h < .05) { const eyeOn = d < 5 && see(K.x, K.y, b.x, b.y), set = r < 1 ? ['aim'] : r < 2 ? ['aim', 'crouch', 'aim'] : ['aim', 'spit', 'aim', 'crouch'], n = eyeOn ? set[K.turn % set.length] : r && K.last !== 'crouch' ? 'crouch' : ''; if (n && (n !== 'crouch' || d < 6)) { if (eyeOn) K.turn++; K.last = n; K.again = r > 1 ? 1 : 0; go(n); say(n === 'crouch' ? 'crouch' : 'roar') } } }
      if (K.st === 'aim') { ac = 12; if (K.t > (K.again < 0 ? .36 : .66 - r * .05)) { go('rush'); K.tx = dx / d; K.ty = dy / d; say('rush') } }
      if (K.st === 'rush') { const v = 5 + r * .35; if (K.t < .45) { let e = Math.atan2(dy, dx) - Math.atan2(K.ty, K.tx); e = Math.atan2(Math.sin(e), Math.cos(e)); const a = Math.atan2(K.ty, K.tx) + Math.max(-1, Math.min(1, e * 8)) * (.35 + r * .12) * dt; K.tx = Math.cos(a); K.ty = Math.sin(a) } wx = K.tx * v; wy = K.ty * v; ac = 26; if (K.t > 1.15) { if (K.again > 0 && live && see(K.x, K.y, b.x, b.y)) { K.again = -1; go('aim'); say('roar') } else { go('walk'); K.cool = 1.7 - r * .25 } } }
      if (K.st === 'crouch') { ac = 12; if (K.t < .34) { let x = b.x + b.vx * .45, y = b.y + b.vy * .45, m = null; for (let j = 0; j < gh; j++)for (let i = 0; i < gw; i++) if (kOk(i, j)) { const e = Math.hypot(i * GS - x, j * GS - y); if (!m || e < m[0]) m = [e, i * GS, j * GS] } K.lx = m[1]; K.ly = m[2] } if (K.t > .55 - r * .03) { go('leap'); K.fx = K.x; K.fy = K.y; K.air = .72 - r * .03; K.vx = K.vy = 0; say('leap') } } // 赤い丸 = 落ちてくる所
      if (K.st === 'leap') { const p = Math.min(1, K.t / K.air); K.x = K.fx + (K.lx - K.fx) * p; K.y = K.fy + (K.ly - K.fy) * p; K.h = 9 * p * (1 - p); K.vx = K.vy = 0; if (Math.hypot(K.lx - K.fx, K.ly - K.fy) > .2) K.a = Math.atan2(K.ly - K.fy, K.lx - K.fx); if (p < 1) return; K.h = 0; go('stuck'); quake() }
      if (K.st === 'stuck') { ac = 20; if (K.t > .95 - r * .08) { go('walk'); K.cool = 1.5 - r * .25 } } // 着地のあとは足がしびれて動けない。ぶつけるなら今
      if (K.st === 'spit') { ac = 12; if (K.t > .62) { const a = Math.atan2(dy, dx), n = r > 2 ? 2 : 1; for (let i = -n; i <= n; i++) { const A = a + i * .3; s.fires.push({ x: K.x + Math.cos(A) * .55, y: K.y + Math.sin(A) * .55, vx: Math.cos(A) * (3.5 + r * .2), vy: Math.sin(A) * (3.5 + r * .2), t: 0 }) } say('spit'); go('walk'); K.cool = 1.3 - r * .2 } }
      if (K.st === 'gloat') { wx = K.tx * 1.5; wy = K.ty * 1.5; ac = 14; if (K.t > .9) go('walk') } // はね飛ばしたら、いったん下がる
      if (K.st === 'dizzy') { ac = 2.2; if (K.t > 1.3) { go('walk'); K.cool = 1.2 } }
      const k = Math.min(1, ac * dt / Math.max(.3, Math.hypot(wx - K.vx, wy - K.vy))); K.vx += (wx - K.vx) * k; K.vy += (wy - K.vy) * k; K.x += K.vx * dt; K.y += K.vy * dt;
      const o = K.st === 'aim' || K.st === 'gloat' || K.st === 'crouch' || K.st === 'spit' ? [dx, dy] : [K.vx, K.vy]; if (K.st !== 'dizzy' && Math.hypot(...o) > .2) { let e = Math.atan2(o[1], o[0]) - K.a; e = Math.atan2(Math.sin(e), Math.cos(e)); K.a += e * Math.min(1, 9 * dt) } else if (K.st === 'dizzy') K.a += 5 * dt;
      let th = edges(K, KR, .3); for (const q of solid) { const n = hit(K.x, K.y, KR, q); if (n) th = Math.max(th, bounce(K, n, .3)) } if (K.st === 'rush' && th > 2) { go('dizzy'); say('stomp', 5) }
      if (live && !(s.air && b.h > .8)) { const nx = b.x - K.x, ny = b.y - K.y, e = Math.hypot(nx, ny) || 1e-6, m = KR + R * .96; if (e < m) { const n = [nx / e, ny / e], bv = -(b.vx * n[0] + b.vy * n[1]), kv = K.vx * n[0] + K.vy * n[1]; b.x = K.x + n[0] * m; b.y = K.y + n[1] * m;
        if (K.st !== 'rush' && bv > (K.st === 'dizzy' || K.st === 'stuck' ? 1.1 : 2.3)) { const p = bv * 1.15 + 1.6; K.vx = -n[0] * p; K.vy = -n[1] * p; b.vx += n[0] * bv * 1.25; b.vy += n[1] * bv * 1.25; go('dizzy'); say('bonk', bv + 2) } // 勢いよく当てたら、こっちの勝ち
        else if (K.st === 'gloat' && K.t < .5) { if (bv > 0) { b.vx += n[0] * bv; b.vy += n[1] * bv } } else { const p = K.st === 'rush' ? 6 : 3.4; b.vx += n[0] * (bv + p); b.vy += n[1] * (bv + p); K.cool = Math.max(K.cool, 1.6 - r * .2); K.tx = -n[0]; K.ty = -n[1]; go('gloat'); s.safe = .9; say('hurt', 5) } } }
      const w = K.st === 'rush' || K.st === 'dizzy' ? inHole(K.x, K.y, 1.02) : null, hop = K.st === 'rush' && K.used.some(q => Math.hypot(K.x - q[0], K.y - q[1]) < q[2] + .3); K.h += ((hop ? .55 : 0) - K.h) * Math.min(1, 11 * dt); // 同じ穴の手は、二度は通じない（めまい中なら落ちる）
      if (w && !(K.st === 'rush' && K.used.includes(w))) { if (!K.used.includes(w)) { K.used.push(w); if (K.used.length > 2) K.used.shift() } K.hp--; K.hole = w; K.vh = 0; go('fall'); say('ko') }
    }
    function burn(dt) { // 火の玉: 道を転がってきて、当たるとはじかれる。建物で消える
      const b = s.b; for (const f of s.fires) { f.t += dt; f.x += f.vx * dt; f.y += f.vy * dt; if (s.safe <= 0 && s.state === 'roll' && !(s.air && b.h > .5)) { const x = b.x - f.x, y = b.y - f.y, e = Math.hypot(x, y) || 1e-6, v = Math.hypot(f.vx, f.vy); if (e < R + .17) { b.vx += x / e * 1.6 + f.vx / v * 1.9; b.vy += y / e * 1.6 + f.vy / v * 1.9; f.t = 9; s.safe = .9; say('hurt', 4) } } if (f.x < .1 || f.y < .1 || f.x > B.W - .1 || f.y > B.H - .1 || solid.some(q => hit(f.x, f.y, .1, q))) f.t = 9 }
      if (s.fires.some(f => f.t > 3.2)) s.fires = s.fires.filter(f => f.t <= 3.2);
    }
    function sub(dt, tx, ty) {
      const b = s.b; s.clock += dt; s.st += dt; movers(dt); cars(dt); monster(dt); s.safe -= dt; if (s.fires.length) burn(dt);
      if (s.state === 'drop') { b.vh -= 16 * dt; b.h += b.vh * dt; if (b.h <= 0) { b.h = 0; b.vh = 0; s.state = 'roll'; say('land', 2) } return }
      if (s.state === 'fall' || s.state === 'fly') {
        b.vh -= 15 * dt; b.h += b.vh * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        if (s.state === 'fall' && s.hole) { const w = s.hole; if (w.length === 3) { const dx = b.x - w[0], dy = b.y - w[1], d = Math.hypot(dx, dy), m = Math.max(.05, w[2] - R * .95); if (d > m) { const p = Math.min(1, 14 * dt); b.x += (w[0] + dx / d * m - b.x) * p; b.y += (w[1] + dy / d * m - b.y) * p; b.vx *= 1 - 6 * dt; b.vy *= 1 - 6 * dt } } else { b.vx *= 1 - 3 * dt; b.vy *= 1 - 3 * dt; const p = Math.min(1, 10 * dt); b.x += (Math.max(w[0] + Math.min(R, w[2] / 2), Math.min(w[0] + w[2] - Math.min(R, w[2] / 2), b.x)) - b.x) * p; b.y += (Math.max(w[1] + Math.min(R, w[3] / 2), Math.min(w[1] + w[3] - Math.min(R, w[3] / 2), b.y)) - b.y) * p } }
        if (s.moved) s.t += dt; if (s.st > (s.state === 'fly' ? 1.15 : .85)) back(); return
      }
      if (s.state === 'warp') { const u = s.hole; if (s.moved) s.t += dt; if (s.st < .45) { b.vh -= AIR * dt; b.h += b.vh * dt; b.x += (u.a[0] - b.x) * Math.min(1, 12 * dt); b.y += (u.a[1] - b.y) * Math.min(1, 12 * dt) } else if (s.st < .9) { b.x = u.b[0]; b.y = u.b[1]; b.h = -2; b.vh = 6.9 } else { b.vh -= AIR * dt; b.h += b.vh * dt; b.x += u.out[0] * 1.6 * dt; b.y += u.out[1] * 1.6 * dt; if (b.vh < 0 && b.h <= 0) { b.h = 0; b.vh = 0; b.vx = u.out[0] * .9; b.vy = u.out[1] * .9; s.state = 'roll'; say('land', 2) } } return }
      if (s.state === 'goal') { const g = c.goal, p = Math.min(1, 5 * dt); b.vx = (g[0] - b.x) * 5; b.vy = (g[1] - b.y) * 5; b.x += (g[0] - b.x) * p; b.y += (g[1] - b.y) * p; return }
      // 傾きで加速、転がりにくさで減速（中まで詰まった玉は 5/7 になる）
      const ak = s.air ? .3 : 1; let ax = G * 5 / 7 * tx * ak, ay = G * 5 / 7 * ty * ak; for (const w of s.winds) if (w.now && on(b.x, b.y, w)) { ax += w.dir[0] * w.f * w.now; ay += w.dir[1] * w.f * w.now } b.vx += ax * dt; b.vy += ay * dt;
      const v = Math.hypot(b.vx, b.vy), f = v > 1e-5 ? Math.max(0, 1 - (s.air ? .05 : ROLL / v + DRAG) * dt) : 0; const g0 = slope(b.x, b.y); b.vx *= f; b.vy *= f;
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (s.air) { b.vh -= AIR * dt; b.h += b.vh * dt; if (b.h <= 0) { b.h = 0; s.air = false; say('land', 3) } } else { const g1 = slope(b.x, b.y); if (g0 > RISE * .8 && !g1 && v > 1.6) { s.air = true; b.h = g0; b.vh = 3.1 + v * .18; say('jump', v) } else b.h = g1 ? g1 : Math.max(0, g0 - 4 * dt) * (g0 > 0 ? 1 : 0) } // 台の先で飛ぶ
      if (!s.moved && v > .12) { s.moved = true; s.state = 'roll' } if (s.moved) s.t += dt;
      const BO = s.air ? .12 : BOUNCE; let th = edges(b, R, BO); for (const q of solid) { const n = hit(b.x, b.y, R, q); if (n) th = Math.max(th, bounce(b, n, BO)) } if (th > .5) say('wall', th);
      for (const k of c.tanks) { const dx = b.x - k[0], dy = b.y - k[1], d = Math.hypot(dx, dy) || 1e-6, m = R + k[2]; if (d < m) { const n = [dx / d, dy / d, m - d]; bounce(b, n, .9); const o = b.vx * n[0] + b.vy * n[1]; if (o < 3.4) { b.vx += n[0] * (3.4 - o); b.vy += n[1] * (3.4 - o) } say('tank', 3); k.hitAt = s.clock } }
      for (const u of s.buses) { const n = b.h > .4 ? null : hit(b.x, b.y, R, busRect(u)); if (n) { const k = bounce(b, n, .5, u.vx, u.vy); if (k > .5) say('bus', k); if (solid.some(q => hit(b.x, b.y, R - .03, q)) || b.x < R - .03 || b.x > B.W - R + .03 || b.y < R - .03 || b.y > B.H - R + .03) { u.dir *= -1; u.rest = .7; u.s = Math.max(0, Math.min(u.L, u.s + u.dir * .06)) } } } // はさまりそうならバスが引く
      const T = s.train; if (T && T.on) { const n = hit(b.x, b.y, R, { x: T.x, y: T.y - T.d / 2, w: T.len, h: T.d }); if (n) { if (Math.abs(n[0]) > .6 && b.x > T.x + T.len / 2) { s.state = 'fly'; s.st = 0; b.vx = 2.2; b.vy = (b.y > T.y ? 1 : -1) * 1.2; b.vh = 9; s.falls++; say('train', 6); return } const k = bounce(b, n, .7); if (k > .3) say('bus', k + 1) } }
      for (const q of s.balls) { const dx = b.x - q.px, dy = b.y - q.py, d = Math.hypot(dx, dy) || 1e-6, m = R + q.r; if (d < m) { const n = [dx / d, dy / d, m - d]; bounce(b, n, .4, q.vx, q.vy); const o = b.vx * n[0] + b.vy * n[1], p = 2.2 + Math.hypot(q.vx, q.vy) * .5; if (o < p) { b.vx += n[0] * (p - o); b.vy += n[1] * (p - o) } if (!(s.clock - q.hitAt < .2)) say('iron', 5); q.hitAt = s.clock } }
      if (s.air) return;
      for (const t of s.tiles) if (t.t < 0 && on(b.x, b.y, t)) { t.t = 0; say('crack') }
      for (const d of s.draws) if (Math.hypot(b.x - d.btn[0], b.y - d.btn[1]) < .42) { if (d.left < d.sec - .3) say('button'); d.left = d.sec }
      c.lamps.forEach((p, i) => { if (!s.lit[i] && Math.hypot(b.x - p[0], b.y - p[1]) < .5) { s.lit[i] = true; say('lamp', s.lit.filter(Boolean).length); if (s.lit.every(Boolean)) { s.open = true; say('open') } } });
      for (const u of c.subways) if (Math.hypot(b.x - u.a[0], b.y - u.a[1]) < .4) { s.state = 'warp'; s.st = 0; s.hole = u; b.vx = b.vy = 0; b.vh = 0; say('warp'); return }
      const w = inHole(b.x, b.y) || inWater(b.x, b.y) || inCrack(b.x, b.y); if (w) { s.state = 'fall'; s.st = 0; s.hole = w; b.vh = -.4; s.falls++; say(w.length === 3 ? 'fall' : 'splash', w.length === 4 && !c.water.includes(w) ? 1 : 0); return }
      c.checks.forEach((p, i) => { if (i !== s.check && Math.hypot(b.x - p[0], b.y - p[1]) < .75) { s.check = i; say('check') } });
      if (Math.hypot(b.x - c.goal[0], b.y - c.goal[1]) < .5 && s.open) { s.state = 'goal'; s.st = 0; say('goal') }
    }
    let rest = 0; // tx, ty = 傾きの sin（右がプラス、手前がプラス）。画面の速さが変わっても同じ動きになるよう、細かく刻む
    s.step = (dt, tx, ty) => { rest = Math.min(rest + dt, .08); while (rest >= H) { sub(H, tx, ty); rest -= H } };
    s.back = back; s.solid = solid; s.inHole = inHole; s.inWater = inWater; s.on = on; s.hit = hit; return s;
  }
  return { make };
})();
if (typeof module !== 'undefined') module.exports = Phys;
