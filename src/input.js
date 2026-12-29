// Ввод: pointer events с захватом, несколько пальцев одновременно, клавиатура
export class Input {
  constructor(root) {
    this.ptr = new Map(); this.keys = new Set(); this.on = {}; this.steer = 0; this.root = root;
    const find = (e) => document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-act]') || null;
    const paint = () => { const act = new Set(this.ptr.values()); root.querySelectorAll('[data-act]').forEach((b) => b.classList.toggle('on', act.has(b.dataset.act))); };
    root.addEventListener('pointerdown', (e) => { const b = e.target.closest?.('[data-act]'); if (!b) return; e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch {} this.ptr.set(e.pointerId, b.dataset.act); paint(); });
    addEventListener('pointermove', (e) => { if (!this.ptr.has(e.pointerId)) return; const b = find(e), a = b ? b.dataset.act : ''; if (this.ptr.get(e.pointerId) !== a) { this.ptr.set(e.pointerId, a); paint(); } });
    const up = (e) => { if (this.ptr.delete(e.pointerId)) paint(); }; addEventListener('pointerup', up); addEventListener('pointercancel', up); root.addEventListener('lostpointercapture', up);
    this.clear = () => { this.ptr.clear(); this.keys.clear(); this.steer = 0; paint(); };
    addEventListener('blur', () => { this.clear(); this.on.blur?.(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { this.clear(); this.on.blur?.(); } }); addEventListener('pagehide', this.clear); root.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('keydown', (e) => { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.code !== 'Escape') return; if (e.repeat) { if (this.keys.has(e.code)) e.preventDefault(); return; } this.keys.add(e.code); if (this.on.key?.(e.code)) e.preventDefault(); }); addEventListener('keyup', (e) => this.keys.delete(e.code));
  }
  held(a) { for (const v of this.ptr.values()) if (v === a) return true; return false; }
  read(dt, inp) { const K = this.keys, L = this.held('left') || K.has('KeyA') || K.has('ArrowLeft'), R = this.held('right') || K.has('KeyD') || K.has('ArrowRight'), t = (L ? 1 : 0) - (R ? 1 : 0), r = t === 0 ? 6 : Math.sign(t) !== Math.sign(this.steer) ? 8 : 3.6; this.steer += Math.max(-r * dt, Math.min(r * dt, t - this.steer)); inp.steer = this.steer; inp.throttle = this.held('gas') || K.has('KeyW') || K.has('ArrowUp') ? 1 : 0; inp.brake = this.held('brake') || K.has('KeyS') || K.has('ArrowDown') ? 1 : 0; inp.hand = this.held('hand') || K.has('Space') ? 1 : 0; inp.down = this.held('down') || K.has('KeyQ') ? 1 : 0; }
}
