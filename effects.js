/* ==========================================================================
   Noel AI Ethics Slides — Visual FX Engine
   1) Multi-depth 3D parallax snowfall + warm tungsten bokeh canvas
   2) Custom animated jumping Santa Claus mouse cursor + stardust trail
   3) 3D tilt diorama controller + click sparkle burst
   4) 6 handcrafted cinema transitions (sleigh swoop, star iris, snow gust,
      velvet curtain, dolly flare, storybook fold)
   ========================================================================== */
(function (global) {
  'use strict';

  const SPARKLE_COLORS = ['#FFFDF4', '#F7D12E', '#FFE69A', '#E64848', '#52B788'];

  class SnowCanvasEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = 0;
      this.h = 0;
      this.mode = 'normal'; // 'normal' | 'heavy' | 'off'
      this.flakes = [];
      this.bokeh = [];
      this.bursts = [];
      this.wind = 0;
      this.targetWind = 0.25;
      this.lastMouseX = window.innerWidth / 2;
      this.raf = null;
      this.lastTime = 0;
      this.resize();
      this.seed();
      this.bind();
      this.loop(0);
    }

    resize() {
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.floor(this.w * this.dpr);
      this.canvas.height = Math.floor(this.h * this.dpr);
      this.canvas.style.width = this.w + 'px';
      this.canvas.style.height = this.h + 'px';
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    seed() {
      const count = this.mode === 'heavy' ? 145 : this.mode === 'off' ? 0 : 76;
      this.flakes = [];
      for (let i = 0; i < count; i++) {
        // 3 depth planes: 0 = far, 1 = mid, 2 = near bokeh blur
        const plane = i % 10 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
        this.flakes.push({
          x: Math.random() * this.w,
          y: Math.random() * this.h,
          r: plane === 2 ? 4.8 + Math.random() * 4.5 : plane === 1 ? 2.2 + Math.random() * 2.1 : 1.1 + Math.random() * 1.2,
          vy: plane === 2 ? 42 + Math.random() * 32 : plane === 1 ? 24 + Math.random() * 22 : 12 + Math.random() * 12,
          phase: Math.random() * Math.PI * 2,
          sway: plane === 2 ? 22 : plane === 1 ? 14 : 7,
          alpha: plane === 2 ? 0.24 + Math.random() * 0.14 : plane === 1 ? 0.55 + Math.random() * 0.28 : 0.35 + Math.random() * 0.25,
          plane
        });
      }
      // Subtle warm golden cinema bokeh motes floating upwards slowly
      this.bokeh = [];
      const bCount = this.mode === 'off' ? 0 : 14;
      for (let i = 0; i < bCount; i++) {
        this.bokeh.push({
          x: Math.random() * this.w,
          y: Math.random() * this.h,
          r: 14 + Math.random() * 30,
          vy: -(3 + Math.random() * 6),
          phase: Math.random() * Math.PI * 2,
          alpha: 0.035 + Math.random() * 0.055,
          warm: i % 2 === 0 ? '255, 225, 138' : '245, 194, 78'
        });
      }
    }

    setMode(mode) {
      this.mode = mode;
      this.seed();
    }

    cycleMode() {
      const order = ['normal', 'heavy', 'off'];
      const next = order[(order.indexOf(this.mode) + 1) % order.length];
      this.setMode(next);
      return next;
    }

    gust(strength = 3.2) {
      this.targetWind = strength;
      clearTimeout(this._gustTimer);
      this._gustTimer = setTimeout(() => {
        this.targetWind = 0.25;
      }, 650);
    }

    burst(x, y, count = 14) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const spd = 45 + Math.random() * 145;
        this.bursts.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 55,
          r: 2.5 + Math.random() * 4.5,
          life: 1,
          decay: 0.9 + Math.random() * 0.9,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 6,
          color: SPARKLE_COLORS[i % SPARKLE_COLORS.length],
          star: i % 2 === 0
        });
      }
    }

    confettiCelebration() {
      const cx = this.w * 0.5;
      this.burst(cx * 0.55, this.h * 0.45, 22);
      this.burst(cx, this.h * 0.35, 28);
      this.burst(cx * 1.45, this.h * 0.45, 22);
      this.gust(2.2);
    }

    bind() {
      window.addEventListener('resize', () => {
        this.resize();
        this.seed();
      });
      window.addEventListener('mousemove', (e) => {
        const dx = e.clientX - this.lastMouseX;
        this.lastMouseX = e.clientX;
        this.targetWind = Math.max(-2.6, Math.min(2.6, 0.25 + dx * 0.045));
      }, { passive: true });
    }

    _drawStar4(ctx, x, y, r, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : r * 0.32;
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    loop(ts) {
      const dt = Math.min(0.05, (ts - this.lastTime) / 1000 || 0.016);
      this.lastTime = ts;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      this.wind += (this.targetWind - this.wind) * Math.min(1, dt * 3.5);
      this.targetWind += (0.22 - this.targetWind) * Math.min(1, dt * 0.9);

      // 1. Warm drifting bokeh orbs
      for (let i = 0; i < this.bokeh.length; i++) {
        const b = this.bokeh[i];
        b.y += b.vy * dt;
        b.phase += dt * 0.6;
        b.x += Math.sin(b.phase) * 8 * dt;
        if (b.y < -b.r * 2) { b.y = this.h + b.r * 2; b.x = Math.random() * this.w; }
        const pulse = b.alpha * (0.72 + 0.28 * Math.sin(b.phase * 1.7));
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, `rgba(${b.warm}, ${pulse})`);
        g.addColorStop(0.6, `rgba(${b.warm}, ${pulse * 0.35})`);
        g.addColorStop(1, `rgba(${b.warm}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Three-plane cotton snowflakes
      for (let i = 0; i < this.flakes.length; i++) {
        const f = this.flakes[i];
        f.phase += dt * (0.8 + f.plane * 0.35);
        f.y += f.vy * dt;
        f.x += (Math.sin(f.phase) * f.sway + this.wind * (24 + f.plane * 26)) * dt;
        if (f.y > this.h + 14) { f.y = -12; f.x = Math.random() * this.w; }
        if (f.x > this.w + 16) f.x = -14;
        if (f.x < -16) f.x = this.w + 14;

        if (f.plane === 2) {
          const rg = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
          rg.addColorStop(0, `rgba(255, 253, 244, ${f.alpha})`);
          rg.addColorStop(0.55, `rgba(255, 253, 244, ${f.alpha * 0.45})`);
          rg.addColorStop(1, 'rgba(255, 253, 244, 0)');
          ctx.fillStyle = rg;
        } else {
          ctx.fillStyle = `rgba(255, 253, 245, ${f.alpha})`;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Sparkle click bursts
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const p = this.bursts[i];
        p.life -= p.decay * dt;
        if (p.life <= 0) { this.bursts.splice(i, 1); continue; }
        p.vy += 170 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        if (p.star) {
          this._drawStar4(ctx, p.x, p.y, p.r * (0.5 + 0.5 * p.life), p.rot);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.65 * p.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      this.raf = requestAnimationFrame((t) => this.loop(t));
    }
  }

  class SantaCursorEngine {
    constructor(snow) {
      this.snow = snow;
      this.enabled = true;
      this.isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      this.el = document.getElementById('santa-cursor');
      this.dot = document.getElementById('santa-cursor-dot');
      this.bodyWrap = this.el ? this.el.querySelector('.santa-cursor-sprite') : null;
      this.x = -120;
      this.y = -120;
      this.tx = -120;
      this.ty = -120;
      this.vx = 0;
      this.jumpT = 0;
      this.hovering = false;
      this.lastTrail = 0;
      if (!this.el || this.isTouch) {
        this.enabled = false;
        if (this.el) this.el.style.display = 'none';
        if (this.dot) this.dot.style.display = 'none';
        return;
      }
      if (this.bodyWrap && global.NoelStickers) {
        this.bodyWrap.innerHTML = global.NoelStickers.santaFull;
      }
      document.body.classList.add('santa-cursor-active');
      this.bind();
      this.loop();
    }

    setEnabled(val) {
      if (this.isTouch) return;
      this.enabled = val;
      document.body.classList.toggle('santa-cursor-active', val);
      this.el.style.opacity = val ? '' : '0';
      this.dot.style.opacity = val ? '' : '0';
    }

    toggle() {
      this.setEnabled(!this.enabled);
      return this.enabled;
    }

    hop(burst = true) {
      if (!this.enabled) return;
      this.jumpT = 1;
      this.el.classList.remove('is-hopping');
      void this.el.offsetWidth;
      this.el.classList.add('is-hopping');
      if (burst && this.snow && this.tx > 0) {
        this.snow.burst(this.tx + 12, this.ty + 14, 8);
      }
    }

    bind() {
      window.addEventListener('mousemove', (e) => {
        if (!this.enabled) return;
        this.tx = e.clientX;
        this.ty = e.clientY;
        if (this.x < -50) { this.x = this.tx; this.y = this.ty; }
        this.el.classList.add('is-visible');
        this.dot.classList.add('is-visible');
        this.dot.style.transform = `translate3d(${this.tx}px, ${this.ty}px, 0)`;

        const hit = e.target && e.target.closest('button, a, input, [role="button"], .interactive-card, .diorama-stage, .station-btn, .risk-card, .pill-btn');
        this.hovering = Boolean(hit);
        this.el.classList.toggle('is-hovering', this.hovering);

        const now = performance.now();
        if (now - this.lastTrail > 85 && this.snow) {
          this.lastTrail = now;
          this.snow.bursts.push({
            x: this.tx + 20 + (Math.random() - 0.5) * 10,
            y: this.ty + 36 + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 18,
            vy: 14 + Math.random() * 18,
            r: 2.2 + Math.random() * 2.2,
            life: 0.85,
            decay: 1.5,
            rot: Math.random() * Math.PI,
            vrot: 2,
            color: Math.random() > 0.45 ? '#FFE8A3' : '#FFFDF4',
            star: Math.random() > 0.35
          });
        }
      }, { passive: true });

      window.addEventListener('mousedown', () => {
        if (!this.enabled) return;
        this.hop(true);
      });

      document.addEventListener('mouseleave', () => {
        this.el.classList.remove('is-visible');
        this.dot.classList.remove('is-visible');
      });
    }

    loop() {
      const dx = this.tx - this.x;
      const dy = this.ty - this.y;
      this.vx = this.vx * 0.72 + dx * 0.28;
      this.x += dx * 0.28;
      this.y += dy * 0.28;

      // Gentle joyful bounce hop when moving briskly
      const speed = Math.min(28, Math.hypot(dx, dy));
      const strideBob = speed > 1.8 ? Math.abs(Math.sin(performance.now() * 0.014)) * Math.min(8, speed * 0.32) : Math.sin(performance.now() * 0.004) * 1.8;
      const tilt = Math.max(-16, Math.min(16, this.vx * 0.85));

      let jumpLift = 0;
      if (this.jumpT > 0) {
        this.jumpT = Math.max(0, this.jumpT - 0.065);
        jumpLift = Math.sin(this.jumpT * Math.PI) * 20;
      }

      if (this.enabled) {
        this.el.style.transform = `translate3d(${(this.x + 8).toFixed(1)}px, ${(this.y + 6 - strideBob - jumpLift).toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
      }
      requestAnimationFrame(() => this.loop());
    }
  }

  function bindTiltCards(container, snow) {
    const cards = container.querySelectorAll('[data-tilt]');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--rx', `${(-py * 8.5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(px * 9.5).toFixed(2)}deg`);
        card.style.setProperty('--px', `${(px * 12).toFixed(1)}px`);
        card.style.setProperty('--py', `${(py * 10).toFixed(1)}px`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--px', '0px');
        card.style.setProperty('--py', '0px');
      });
      if (card.hasAttribute('data-diorama-click')) {
        card.addEventListener('click', (e) => {
          card.classList.remove('dio-pop');
          void card.offsetWidth;
          card.classList.add('dio-pop');
          if (snow) snow.burst(e.clientX, e.clientY, 16);
          if (global.NoelAudio) global.NoelAudio.playSantaJump();
        });
      }
    });
  }

  global.NoelFX = {
    SnowCanvasEngine,
    SantaCursorEngine,
    bindTiltCards
  };
})(window);
