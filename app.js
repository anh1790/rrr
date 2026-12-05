/* ==========================================================================
   Noel AI Ethics Slides — Main Interactive Presentation Controller
   ========================================================================== */
(function (global) {
  'use strict';

  function boot() {
    // 1. Inject shared handcrafted SVG filter & gradient defs
    const defsHost = document.getElementById('svg-defs-host');
    if (defsHost && global.NOEL_SVG_DEFS) {
      defsHost.innerHTML = global.NOEL_SVG_DEFS;
    }

    // 2. Render top twinkling string fairy lights garland
    buildFairyGarland();

    // 3. Init snow canvas & jumping Santa mouse cursor
    const snowCanvas = document.getElementById('snow-canvas');
    const snow = new global.NoelFX.SnowCanvasEngine(snowCanvas);
    const santaCursor = new global.NoelFX.SantaCursorEngine(snow);
    const audio = global.NoelAudio;
    const stickers = global.NoelStickers;

    // Put sleigh silhouette inside cinema wipe layer
    const wipeSleigh = document.getElementById('wipe-sleigh');
    if (wipeSleigh) wipeSleigh.innerHTML = stickers.sleighSilhouette;

    // Put Santa inside bottom journey jumping pointer!
    const santaJumper = document.getElementById('santa-jumper');
    const santaJumperBody = document.getElementById('santa-jumper-body');
    if (santaJumperBody) santaJumperBody.innerHTML = stickers.santaFull;

    // 4. Build all 16 slides
    const slides = global.buildNoelSlides();
    const total = slides.length;
    document.getElementById('counter-total').textContent = String(total).padStart(2, '0');

    const deck = document.getElementById('slide-deck');
    const wipeLayer = document.getElementById('cinema-wipe-layer');
    const cameoToast = document.getElementById('cameo-toast');
    const cameoIco = document.getElementById('cameo-ico');
    const cameoKicker = document.getElementById('cameo-kicker');
    const cameoName = document.getElementById('cameo-name');
    const chapterIcon = document.getElementById('chapter-icon');
    const chapterLabel = document.getElementById('chapter-label');
    const counterCur = document.getElementById('counter-cur');
    const railFill = document.getElementById('journey-rail-fill');
    const stationsHost = document.getElementById('journey-stations');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const sidePrev = document.getElementById('side-prev');
    const sideNext = document.getElementById('side-next');

    let current = parseHashSlide(total);
    let wipeTimer = null;
    let cameoTimer = null;
    let exitTimer = null;

    // 5. Render bottom 16 Christmas character journey stations
    stationsHost.innerHTML = slides.map((s, idx) => `
      <button class="station-btn" role="tab" data-station="${idx}" aria-label="Slide ${s.id}: ${s.shortTitle}">
        ${stickers[s.stationIcon] || stickers.star8}
        <span class="station-tip"><small>${String(s.id).padStart(2, '0')} · ${s.mascot}</small>${s.shortTitle}</span>
      </button>
    `).join('');

    const stationBtns = Array.from(stationsHost.querySelectorAll('.station-btn'));
    stationBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => goTo(idx));
    });

    // 6. Render Overview Map Grid Modal
    const ovModal = document.getElementById('overview-modal');
    const ovGrid = document.getElementById('overview-grid');
    ovGrid.innerHTML = slides.map((s, idx) => `
      <button class="ov-card ${s.theme === 'pine' ? 'is-pine' : ''}" data-ov="${idx}">
        <div class="ov-top">
          <span class="ov-num">Slide ${String(s.id).padStart(2, '0')}</span>
          <span class="ov-ico">${stickers[s.stationIcon] || stickers.star8}</span>
        </div>
        <span class="ov-mascot">${s.mascot}</span>
        <strong class="ov-title">${s.shortTitle}</strong>
      </button>
    `).join('');
    ovGrid.querySelectorAll('.ov-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.ov);
        closeOverview();
        goTo(idx);
      });
    });

    function openOverview() {
      ovModal.hidden = false;
      ovGrid.querySelectorAll('.ov-card').forEach((c, i) => {
        c.classList.toggle('is-current', i === current);
      });
      audio.playCardTick();
    }
    function closeOverview() {
      ovModal.hidden = true;
    }

    // 7. Position hopping Santa pointer directly over active station
    function positionSantaJumper(idx, leap) {
      const btn = stationBtns[idx];
      const wrap = document.getElementById('journey-track-wrap');
      if (!btn || !wrap || !santaJumper) return;
      const wr = wrap.getBoundingClientRect();
      const br = btn.getBoundingClientRect();
      const cx = br.left - wr.left + br.width / 2;
      santaJumper.style.left = `${cx}px`;
      const pct = total > 1 ? (idx / (total - 1)) * 100 : 0;
      railFill.style.width = `${pct}%`;

      if (leap) {
        santaJumper.classList.remove('is-leaping');
        void santaJumper.offsetWidth;
        santaJumper.classList.add('is-leaping');
        snow.burst(br.left + br.width / 2, br.top - 4, 10);
      }
    }

    // 8. Show snappy non-blocking Cinema Transition + Mascot Cameo badge
    function triggerCinemaFx(slide, dir) {
      clearTimeout(wipeTimer);
      clearTimeout(cameoTimer);
      wipeLayer.className = 'cinema-wipe-layer';
      void wipeLayer.offsetWidth;

      const fxMap = {
        curtain: 'fx-curtain',
        iris: 'fx-iris',
        snow: 'fx-snow',
        sleigh: 'fx-sleigh',
        flare: 'fx-flare'
      };
      const cls = fxMap[slide.fx] || 'fx-flare';
      wipeLayer.classList.add(cls);
      snow.gust(dir >= 0 ? 3.2 : -3.2);

      wipeTimer = setTimeout(() => {
        wipeLayer.classList.remove(cls);
      }, 900);

      // Cameo Mascot Ribbon
      cameoIco.innerHTML = stickers[slide.stationIcon] || stickers.star8;
      cameoKicker.textContent = slide.chapter;
      cameoName.textContent = slide.mascot;
      cameoToast.classList.add('is-shown');
      cameoTimer = setTimeout(() => {
        cameoToast.classList.remove('is-shown');
      }, 1900);
    }

    // 9. Navigate to Slide index
    function goTo(idx, opts = {}) {
      const target = Math.max(0, Math.min(total - 1, idx));
      const initial = Boolean(opts.initial);
      if (!initial && target === current) return;
      const dir = target >= current ? 1 : -1;
      current = target;

      const s = slides[current];
      document.body.dataset.theme = s.theme;

      // Remove old exiting slides promptly
      clearTimeout(exitTimer);
      const prevEl = deck.querySelector('.slide.is-current');
      if (prevEl && !initial) {
        prevEl.classList.remove('is-current');
        prevEl.classList.add('slide-exit');
        exitTimer = setTimeout(() => {
          deck.querySelectorAll('.slide:not(.is-current)').forEach((el) => el.remove());
        }, 380);
      } else {
        deck.innerHTML = '';
      }

      // Mount new slide
      const el = document.createElement('section');
      el.className = 'slide is-current';
      el.setAttribute('aria-label', `Slide ${s.id}: ${s.shortTitle}`);
      if (!initial) {
        const anim = s.enterAnim || (dir >= 0 ? 'slide-enter-next' : 'slide-enter-prev');
        el.classList.add(dir < 0 && anim === 'slide-enter-next' ? 'slide-enter-prev' : anim);
      }
      el.innerHTML = s.render();
      deck.appendChild(el);

      // Bind interactive tilt dioramas & internal buttons inside the slide
      global.NoelFX.bindTiltCards(el, snow);
      el.querySelectorAll('[data-goto]').forEach((b) => {
        b.addEventListener('click', () => goTo(Number(b.dataset.goto)));
      });
      el.querySelectorAll('[data-action="start-music"]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.start();
          hideNudge();
          audio.playSparkleBurst();
          snow.burst(window.innerWidth * 0.5, window.innerHeight * 0.45, 18);
        });
      });
      el.querySelectorAll('[data-action="confetti"]').forEach((b) => {
        b.addEventListener('click', () => {
          audio.init();
          audio.playSparkleBurst();
          snow.confettiCelebration();
        });
      });

      // Update UI chrome
      counterCur.textContent = String(s.id).padStart(2, '0');
      chapterIcon.innerHTML = stickers[s.stationIcon] || stickers.star8;
      chapterLabel.textContent = `${s.chapter} · ${s.mascot}`;

      const isFirst = current === 0;
      const isLast = current === total - 1;
      btnPrev.disabled = isFirst;
      sidePrev.disabled = isFirst;
      btnNext.disabled = isLast;
      sideNext.disabled = isLast;

      stationBtns.forEach((b, i) => {
        b.classList.toggle('is-active', i === current);
        b.classList.toggle('is-passed', i < current);
        b.setAttribute('aria-selected', String(i === current));
      });

      requestAnimationFrame(() => positionSantaJumper(current, !initial));

      if (!initial) {
        triggerCinemaFx(s, dir);
        santaCursor.hop(false);
        audio.playChapterWhoosh();
        if (s.id === total) {
          setTimeout(() => {
            snow.confettiCelebration();
            audio.playSparkleBurst();
          }, 350);
        }
      }

      // Sync hash silently
      if (window.location.hash !== `#slide-${s.id}`) {
        try { history.replaceState(null, '', `#slide-${s.id}`); } catch (_) {}
      }
    }

    // 10. Music Player Controls + Non-blocking Nudge
    const btnMusic = document.getElementById('btn-music');
    const musicLabel = document.getElementById('music-btn-label');
    const musicPopover = document.getElementById('music-popover');
    const mpTogglePlay = document.getElementById('mp-toggle-play');
    const mpTracks = document.getElementById('mp-tracks');
    const mpVolume = document.getElementById('mp-volume');
    const mpToggleSfx = document.getElementById('mp-toggle-sfx');
    const musicNudge = document.getElementById('music-nudge');

    function hideNudge() {
      if (musicNudge) musicNudge.classList.add('is-hidden');
    }

    function renderMusicUI(st) {
      btnMusic.classList.toggle('is-playing', st.isPlaying);
      btnMusic.classList.toggle('is-active', st.isPlaying);
      musicLabel.textContent = st.isPlaying ? st.track.title.split(' ').slice(0, 2).join(' ') + '…' : 'Bật nhạc Noel';
      mpTogglePlay.textContent = st.isPlaying ? 'Tạm dừng' : 'Phát nhạc';
      mpTogglePlay.classList.toggle('is-playing', st.isPlaying);
      mpToggleSfx.textContent = st.sfxEnabled ? 'Bật' : 'Tắt';
      mpToggleSfx.classList.toggle('is-on', st.sfxEnabled);
      mpVolume.value = String(Math.round(st.volume * 100));
      mpTracks.innerHTML = st.tracks.map((tr, i) => `
        <button class="mp-track-btn ${i === st.trackIndex ? 'is-selected' : ''}" data-track="${i}">
          <strong>${i === st.trackIndex && st.isPlaying ? '♪ ' : ''}${tr.title}</strong>
          <small>${tr.subtitle}</small>
        </button>
      `).join('');
      mpTracks.querySelectorAll('.mp-track-btn').forEach((tb) => {
        tb.addEventListener('click', () => {
          audio.setTrack(Number(tb.dataset.track), true);
          hideNudge();
        });
      });
      if (st.isPlaying) hideNudge();
    }

    audio.onChange(renderMusicUI);
    renderMusicUI(audio.getState());

    btnMusic.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = musicPopover.hidden;
      musicPopover.hidden = !willOpen;
      btnMusic.setAttribute('aria-expanded', String(willOpen));
      if (!audio.isPlaying && willOpen) {
        audio.start();
      }
    });
    mpTogglePlay.addEventListener('click', () => audio.toggle());
    mpVolume.addEventListener('input', () => audio.setVolume(Number(mpVolume.value) / 100));
    mpToggleSfx.addEventListener('click', () => audio.toggleSfx());
    musicNudge.addEventListener('click', () => {
      audio.start();
      audio.playSparkleBurst();
      hideNudge();
      snow.burst(window.innerWidth - 110, window.innerHeight - 100, 14);
    });
    document.addEventListener('click', (e) => {
      if (!musicPopover.hidden && !e.target.closest('.music-wrap')) {
        musicPopover.hidden = true;
        btnMusic.setAttribute('aria-expanded', 'false');
      }
    });

    // 11. Topbar utility buttons
    const btnCursor = document.getElementById('btn-cursor');
    btnCursor.classList.toggle('is-active', santaCursor.enabled);
    btnCursor.addEventListener('click', () => {
      const on = santaCursor.toggle();
      btnCursor.classList.toggle('is-active', on);
      audio.playCardTick();
    });

    const btnSnow = document.getElementById('btn-snow');
    const snowLabel = document.getElementById('snow-label');
    btnSnow.classList.add('is-active');
    btnSnow.addEventListener('click', () => {
      const mode = snow.cycleMode();
      btnSnow.classList.toggle('is-active', mode !== 'off');
      snowLabel.textContent = mode === 'heavy' ? 'Tuyết dày' : mode === 'off' ? 'Tắt tuyết' : 'Tuyết';
      audio.playCardTick();
    });

    document.getElementById('btn-home').addEventListener('click', () => goTo(0));
    document.getElementById('btn-grid').addEventListener('click', openOverview);
    document.getElementById('slide-counter').addEventListener('click', openOverview);
    document.getElementById('overview-close').addEventListener('click', closeOverview);
    document.getElementById('overview-backdrop').addEventListener('click', closeOverview);

    const btnFs = document.getElementById('btn-fullscreen');
    btnFs.addEventListener('click', toggleFullscreen);

    btnPrev.addEventListener('click', () => goTo(current - 1));
    btnNext.addEventListener('click', () => goTo(current + 1));
    sidePrev.addEventListener('click', () => goTo(current - 1));
    sideNext.addEventListener('click', () => goTo(current + 1));

    // 12. Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === 'Escape' && !ovModal.hidden) { closeOverview(); return; }
      if (!ovModal.hidden) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          goTo(current + 1);
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goTo(current - 1);
          break;
        case 'Home':
          e.preventDefault();
          goTo(0);
          break;
        case 'End':
          e.preventDefault();
          goTo(total - 1);
          break;
        case 'm':
        case 'M':
          audio.toggle();
          break;
        case 'c':
        case 'C': {
          const on = santaCursor.toggle();
          btnCursor.classList.toggle('is-active', on);
          break;
        }
        case 's':
        case 'S': {
          const mode = snow.cycleMode();
          btnSnow.classList.toggle('is-active', mode !== 'off');
          snowLabel.textContent = mode === 'heavy' ? 'Tuyết dày' : mode === 'off' ? 'Tắt tuyết' : 'Tuyết';
          break;
        }
        case 'g':
        case 'G':
          if (ovModal.hidden) openOverview();
          else closeOverview();
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
      }
    });

    // 13. Touch swipe navigation
    let touchX = 0;
    const vp = document.getElementById('stage-viewport');
    vp.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) touchX = e.touches[0].clientX;
    }, { passive: true });
    vp.addEventListener('touchend', (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 55) {
        if (dx < 0) goTo(current + 1);
        else goTo(current - 1);
      }
    }, { passive: true });

    // Re-align jumping Santa on window resize
    window.addEventListener('resize', () => positionSantaJumper(current, false));
    window.addEventListener('hashchange', () => {
      const h = parseHashSlide(total);
      if (h !== current) goTo(h);
    });

    // Mount initial slide cleanly
    goTo(current, { initial: true });
  }

  function parseHashSlide(total) {
    const m = /^#slide-(\d+)$/.exec(window.location.hash || '');
    if (!m) return 0;
    const n = Number(m[1]) - 1;
    return Number.isFinite(n) ? Math.max(0, Math.min(total - 1, n)) : 0;
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function buildFairyGarland() {
    const host = document.getElementById('fairy-garland');
    if (!host) return;
    const bulbs = 28;
    const w = 1440;
    let wire = 'M 0 2';
    let dots = '';
    const colors = ['#FFE58F', '#FFF7D6', '#F46868', '#6CD09A', '#FFD35C'];
    for (let i = 0; i < bulbs; i++) {
      const x1 = (i / bulbs) * w;
      const x2 = ((i + 1) / bulbs) * w;
      const xm = (x1 + x2) / 2;
      const sag = 11 + (i % 2) * 3;
      wire += ` Q ${xm.toFixed(1)} ${sag} ${x2.toFixed(1)} 3`;
      const col = colors[i % colors.length];
      const dur = (2.1 + (i % 5) * 0.45).toFixed(2);
      const del = ((i * 0.27) % 2.5).toFixed(2);
      dots += `
        <circle cx="${xm.toFixed(1)}" cy="${(sag - 1).toFixed(1)}" r="6" fill="${col}" opacity="0.22" class="bulb-glow" style="--dur:${dur}s;--del:${del}s"/>
        <ellipse cx="${xm.toFixed(1)}" cy="${(sag - 1).toFixed(1)}" rx="2.6" ry="3.8" fill="${col}" class="bulb-glow" style="--dur:${dur}s;--del:${del}s"/>
      `;
    }
    host.innerHTML = `<svg viewBox="0 0 ${w} 22" preserveAspectRatio="none"><path d="${wire}" stroke="rgba(42,20,8,0.65)" stroke-width="1.6" fill="none"/>${dots}</svg>`;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
