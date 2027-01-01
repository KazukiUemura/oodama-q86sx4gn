/* 玉の視点。玉といっしょには回らない目を1つ持つ。水平線はいつも水平、向きは進む方へゆっくり（ふつうで最大1秒に83度、ゆっくりで49度）。
   yaw = 0 が画面の上（北）、右回りがプラス。傾きは「見えてる向き」を基準に、街の向きへ直す */
const Eye = (() => {
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), DEAD = .14, PACE = [0, .85, 1.45];
  function make() {
    const e = { yaw: 0, rate: 0, back: 0, x: 0, y: 0, h: 0, look: 0, idle: 9, cut: true };
    e.reset = (b, yaw = 0) => { e.yaw = yaw; e.rate = 0; e.back = 0; e.x = b.x; e.y = b.y; e.h = 0; e.idle = 9; e.cut = true };
    e.turn = a => { e.yaw = wrap(e.yaw + a); e.idle = 0; e.rate = 0 }; // 指で見回す
    // 見えてる向きの傾き（右, 手前）を、街の向き（東, 南）へ
    e.world = (x, y) => { const s = Math.sin(e.yaw), c = Math.cos(e.yaw); return [c * x - s * y, s * x + c * y] };
    e.screen = (x, y) => { const s = Math.sin(e.yaw), c = Math.cos(e.yaw); return [c * x + s * y, -s * x + c * y] };
    e.fwd = () => [Math.sin(e.yaw), -Math.cos(e.yaw)];
    // pace: 0 = 向きを変えない 1 = ゆっくり 2 = ふつう   tx, ty = いまの傾き（街の向き）。傾けた方へ先に向きはじめる
    e.step = (dt, sim, pace = 2, tx = 0, ty = 0) => {
      const MAX = PACE[pace], b0 = sim.b, gx = b0.vx + tx * 7, gy = b0.vy + ty * 7;
      const b = sim.b, roll = sim.state === 'roll' || sim.state === 'ready' || sim.state === 'goal', v = Math.hypot(gx, gy); let want = 0; e.idle += dt;
      if (roll && MAX && v > .35 && e.idle > 1.2) { const d = wrap(Math.atan2(gx, -gy) - e.yaw), a = Math.abs(d); if (a < 2.35) { e.back = 0; want = Math.sign(d) * Math.max(0, a - DEAD) * 2.3 } else if ((e.back += dt) > .55) want = Math.sign(d) * MAX; // 少し下がっただけでは、ふり向かない
        want = Math.max(-MAX, Math.min(MAX, want)) * Math.min(1, (v - .35) / .7) } else e.back = 0;
      e.rate += (want - e.rate) * Math.min(1, dt * 6); e.yaw = wrap(e.yaw + e.rate * dt);
      if (sim.state !== 'fall' && sim.state !== 'warp') { e.x = b.x; e.y = b.y; e.h += (Math.max(0, sim.state === 'drop' ? 0 : b.h) * .7 - e.h) * Math.min(1, dt * 9) } // 落ちる時は、ふちから見送る
    };
    return e;
  }
  return { make, wrap, PACE };
})();
if (typeof module !== 'undefined') module.exports = Eye;
