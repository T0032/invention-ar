// เอฟเฟกต์ของ สิ่งประดิษฐ์เปลี่ยนโลก: ไฟลุก ประกายไฟ ควัน ชิ้นส่วนจาง กากบาท ยกแขนดีใจ พลุ เสียง
// ทุกขนาดเป็นหน่วยของ entity ที่ใส่เอฟเฟกต์ (ปรับด้วย size)

// ---------- 🔥 ไฟลุก ----------
AFRAME.registerComponent('fx-fire', {
  schema: { size: { default: 0.05 } },
  init() {
    const s = this.data.size;
    [['#ff3b00', 1.0, 0], ['#ff9500', 0.75, 90], ['#ffe14d', 0.45, 160]].forEach(([c, k, d]) => {
      const f = document.createElement('a-cone');
      f.setAttribute('radius-bottom', s * 0.45 * k);
      f.setAttribute('radius-top', 0);
      f.setAttribute('height', s * 1.6 * k);
      f.setAttribute('position', `0 ${s * 0.8 * k} ${0.002 * (1 - k)}`);
      f.setAttribute('material', `shader: flat; color: ${c}; transparent: true; opacity: 0.9`);
      f.setAttribute('animation', { property: 'scale', from: '0.85 0.8 0.85', to: '1.1 1.25 1.1', dur: 140 + d, dir: 'alternate', loop: true, easing: 'easeInOutSine' });
      this.el.appendChild(f);
    });
    const l = document.createElement('a-light');
    l.setAttribute('type', 'point'); l.setAttribute('color', '#ff7a1a'); l.setAttribute('distance', s * 12);
    l.setAttribute('animation', { property: 'light.intensity', from: 0.6, to: 1.6, dur: 120, dir: 'alternate', loop: true });
    this.el.appendChild(l);
  },
});

// ---------- ⚡ ประกายไฟ (ไฟช็อต) ----------
AFRAME.registerComponent('fx-sparks', {
  schema: { size: { default: 0.1 } },
  init() {
    const s = this.data.size;
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const b = document.createElement('a-box');
      b.setAttribute('width', s * 0.5); b.setAttribute('height', s * 0.06); b.setAttribute('depth', s * 0.06);
      b.setAttribute('position', `${Math.cos(a) * s * 0.4} ${Math.sin(a) * s * 0.4} 0`);
      b.setAttribute('rotation', `0 0 ${a * 180 / Math.PI}`);
      b.setAttribute('material', `shader: flat; color: ${i % 2 ? '#fff6a0' : '#6fd3ff'}`);
      b.setAttribute('animation', { property: 'scale', from: '0 0 0', to: '1 1 1', dur: 90 + i * 25, dir: 'alternate', loop: true, delay: i * 40 });
      this.el.appendChild(b);
    }
    const l = document.createElement('a-light');
    l.setAttribute('type', 'point'); l.setAttribute('color', '#9be7ff'); l.setAttribute('distance', s * 8);
    l.setAttribute('animation', { property: 'light.intensity', from: 0, to: 2, dur: 80, dir: 'alternate', loop: true });
    this.el.appendChild(l);
  },
});

// ---------- 💨 ควันดำ ----------
AFRAME.registerComponent('fx-smoke', {
  schema: { size: { default: 0.1 } },
  init() {
    const s = this.data.size;
    for (let i = 0; i < 4; i++) {
      const p = document.createElement('a-sphere');
      p.setAttribute('radius', s * (0.25 + i * 0.05));
      p.setAttribute('segments-width', 10); p.setAttribute('segments-height', 8);
      p.setAttribute('material', 'color: #3a3a3a; transparent: true; opacity: 0.7; shader: flat');
      const x = (i % 2 ? 1 : -1) * s * 0.2;
      p.setAttribute('animation__up', { property: 'position', from: `0 0 0`, to: `${x} ${s * 1.6} 0`, dur: 1400, loop: true, delay: i * 350, easing: 'easeOutQuad' });
      p.setAttribute('animation__fade', { property: 'material.opacity', from: 0.75, to: 0, dur: 1400, loop: true, delay: i * 350 });
      p.setAttribute('animation__grow', { property: 'scale', from: '0.5 0.5 0.5', to: '1.6 1.6 1.6', dur: 1400, loop: true, delay: i * 350 });
      this.el.appendChild(p);
    }
  },
});

// ---------- ❌ กากบาทสีแดง (กระพริบ) ----------
AFRAME.registerComponent('fx-cross', {
  schema: { size: { default: 0.06 } },
  init() {
    const s = this.data.size;
    [45, -45].forEach(r => {
      const b = document.createElement('a-box');
      b.setAttribute('width', s); b.setAttribute('height', s * 0.22); b.setAttribute('depth', s * 0.05);
      b.setAttribute('rotation', `0 0 ${r}`);
      b.setAttribute('material', 'shader: flat; color: #e11d1d');
      this.el.appendChild(b);
    });
    this.el.setAttribute('animation', { property: 'scale', from: '0.85 0.85 0.85', to: '1.15 1.15 1.15', dur: 350, dir: 'alternate', loop: true });
  },
});

// ---------- 👻 ทำให้ชิ้นส่วนจาง (ใช้ตอนวางผิดลำดับ) ----------
AFRAME.registerComponent('fade', {
  schema: { on: { default: false }, opacity: { default: 0.28 } },
  init() { this.el.addEventListener('model-loaded', () => this.update()); },
  update() {
    this.el.object3D.traverse(o => {
      if (!o.isMesh) return;
      const m = o.material;
      if (m.userData.orig === undefined) m.userData.orig = { opacity: m.opacity, transparent: m.transparent };
      m.transparent = this.data.on || m.userData.orig.transparent;
      m.opacity = this.data.on ? Math.min(this.data.opacity, m.userData.orig.opacity) : m.userData.orig.opacity;
      m.depthWrite = !this.data.on;
      m.needsUpdate = true;
    });
  },
});

// ---------- 🙌 ยกแขนดีใจ + กระโดด (ตัวละครต้องมี node ชื่อ arm_l… / arm_r…) ----------
AFRAME.registerComponent('cheer', {
  schema: { on: { default: false } },
  init() {
    this.arms = []; this.amount = 0;
    this.el.addEventListener('model-loaded', () => {
      this.arms = [];
      this.el.object3D.traverse(o => {
        const m = /^arm_([lr])[^_]*$/.exec(o.name);
        if (m) this.arms.push({ o, dir: m[1] === 'l' ? -1 : 1 });
      });
    });
  },
  tick(t, dt) {
    const target = this.data.on ? 1 : 0;
    this.amount += (target - this.amount) * Math.min(1, (dt || 16) / 120);
    const wave = this.data.on ? Math.sin(t / 110) * 0.25 : 0;
    this.arms.forEach(({ o, dir }) => { o.rotation.z = dir * this.amount * (2.5 + wave); });
    const mesh = this.el.getObject3D('mesh');
    if (mesh) mesh.position.y = this.amount * Math.abs(Math.sin(t / 180)) * 0.12;
  },
});

// ---------- ✨ พลุประกาย (สร้างแล้วหายไปเอง) ----------
window.FX = {
  burst(parent, pos, size, colors, count = 10) {
    for (let i = 0; i < count; i++) {
      const p = document.createElement('a-sphere');
      const a = Math.random() * Math.PI * 2, up = Math.random() * 0.8 + 0.4;
      const r = size * (0.6 + Math.random() * 0.6);
      p.setAttribute('radius', size * 0.06); p.setAttribute('segments-width', 6); p.setAttribute('segments-height', 4);
      p.setAttribute('position', `${pos.x} ${pos.y} ${pos.z}`);
      p.setAttribute('material', `shader: flat; transparent: true; color: ${colors[i % colors.length]}`);
      p.setAttribute('animation__move', { property: 'position', to: `${pos.x + Math.cos(a) * r} ${pos.y + up * r} ${pos.z + Math.sin(a) * r * 0.4}`, dur: 700, easing: 'easeOutCubic' });
      p.setAttribute('animation__fade', { property: 'material.opacity', from: 1, to: 0, dur: 700, easing: 'easeInQuad' });
      parent.appendChild(p);
      setTimeout(() => p.remove(), 750);
    }
  },

  // ---------- 🔊 เสียง (สร้างด้วย Web Audio ไม่ต้องมีไฟล์เสียง) ----------
  ctx: null,
  unlock() {
    if (!FX.ctx) { try { FX.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; } }
    if (FX.ctx.state === 'suspended') FX.ctx.resume();
  },
  tone(freq, start, dur, type = 'sine', vol = 0.15) {
    const c = FX.ctx; if (!c || c.state !== 'running') return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + start;
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  },
  sound(kind) {
    if (kind === 'ok') { FX.tone(660, 0, 0.15); FX.tone(990, 0.1, 0.25); }
    if (kind === 'wrong') { FX.tone(140, 0, 0.3, 'sawtooth', 0.12); FX.tone(110, 0.18, 0.35, 'sawtooth', 0.12); }
    if (kind === 'done') [523, 659, 784, 1047].forEach((f, i) => FX.tone(f, i * 0.12, i === 3 ? 0.6 : 0.2, 'triangle', 0.18));
  },
};
['pointerdown', 'touchstart', 'click'].forEach(e => document.addEventListener(e, FX.unlock, { passive: true }));
