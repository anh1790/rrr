/* ==========================================================================
   Noel AI Ethics Slides — Cozy Christmas Web Audio Engine
   Multi-track polyphonic Music-Box / Celesta / Felt-Piano / Sleigh-Bells
   with algorithmic warm living-room convolution reverb (100% offline-ready)
   ========================================================================== */
(function (global) {
  'use strict';

  const NOTE_FREQ = {};
  const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const FLAT_MAP = { Db: 'C#', Eb: 'D#', Gb: 'F#', Ab: 'G#', Bb: 'A#' };
  for (let oct = 1; oct <= 7; oct++) {
    for (let i = 0; i < 12; i++) {
      const midi = (oct + 1) * 12 + i;
      NOTE_FREQ[NAMES[i] + oct] = 440 * Math.pow(2, (midi - 69) / 12);
    }
  }
  function freq(name) {
    if (!name || name === 'R') return 0;
    const m = /^([A-G][b#]?)(\d)$/.exec(name);
    if (!m) return 0;
    const n = FLAT_MAP[m[1]] || m[1];
    return NOTE_FREQ[n + m[2]] || 0;
  }

  // Three warm classic public-domain Christmas arrangements
  // Each step: [noteOrNull, beats, optionalChordArray, bellAccent]
  const TRACKS = [
    {
      id: 'merry',
      title: 'We Wish You a Merry Christmas',
      subtitle: 'Hộp nhạc Celesta & Piano nỉ ấm',
      bpm: 126,
      swing: 0,
      notes: [
        // Pickup
        ['C5', 1, ['F3', 'A3', 'C4'], false],
        // We wish you a mer-ry Christ-mas
        ['F5', 1, ['F3', 'A3', 'C4'], true],
        ['F5', 0.5, null, false], ['G5', 0.5, null, false],
        ['F5', 0.5, null, false], ['E5', 0.5, null, false],
        ['D5', 1, ['Bb2', 'D3', 'F3'], true],
        ['D5', 1, null, false], ['D5', 1, null, false],
        // We wish you a mer-ry Christ-mas
        ['G5', 1, ['G3', 'Bb3', 'D4'], true],
        ['G5', 0.5, null, false], ['A5', 0.5, null, false],
        ['G5', 0.5, null, false], ['F5', 0.5, null, false],
        ['E5', 1, ['C3', 'G3', 'Bb3'], true],
        ['C5', 1, null, false], ['C5', 1, null, false],
        // We wish you a mer-ry Christ-mas
        ['A5', 1, ['A3', 'C4', 'F4'], true],
        ['A5', 0.5, null, false], ['Bb5', 0.5, null, false],
        ['A5', 0.5, null, false], ['G5', 0.5, null, false],
        ['F5', 1, ['D3', 'A3', 'D4'], true],
        ['D5', 1, null, false],
        ['C5', 0.5, ['Bb2', 'F3', 'Bb3'], false], ['C5', 0.5, null, false],
        // And a Hap-py New Year!
        ['D5', 1, ['Bb2', 'F3', 'D4'], true],
        ['G5', 1, ['G3', 'Bb3', 'D4'], false],
        ['E5', 1, ['C3', 'G3', 'C4'], true],
        ['F5', 2, ['F3', 'A3', 'C4', 'F4'], true],
        // Good ti-dings we bring
        ['C5', 1, ['F3', 'A3', 'C4'], false],
        ['F5', 1, ['F3', 'A3', 'C4'], true],
        ['F5', 1, null, false],
        ['F5', 1, null, false],
        ['E5', 2, ['C3', 'G3', 'C4'], true],
        ['E5', 1, null, false],
        // To you and your kin
        ['F5', 1, ['D3', 'A3', 'D4'], true],
        ['E5', 1, ['A3', 'C4', 'E4'], false],
        ['D5', 1, ['G3', 'Bb3', 'D4'], false],
        ['C5', 2, ['C3', 'G3', 'C4'], true],
        // Good ti-dings for Christ-mas
        ['G5', 1, ['C3', 'G3', 'Bb3'], false],
        ['A5', 1, ['F3', 'A3', 'C4'], true],
        ['G5', 1, ['C3', 'G3', 'Bb3'], false],
        ['F5', 1, ['D3', 'A3', 'D4'], false],
        ['C6', 1, ['A3', 'C4', 'F4'], true],
        ['C5', 1, ['F3', 'A3', 'C4'], false],
        ['C5', 0.5, null, false], ['C5', 0.5, null, false],
        // And a Hap-py New Year!
        ['D5', 1, ['Bb2', 'F3', 'D4'], true],
        ['G5', 1, ['G3', 'Bb3', 'D4'], false],
        ['E5', 1, ['C3', 'G3', 'Bb3'], true],
        ['F5', 2.5, ['F3', 'A3', 'C4', 'F4'], true],
        ['R', 0.5, null, false],
      ]
    },
    {
      id: 'jingle',
      title: 'Jingle Bells',
      subtitle: 'Xe trượt tuyết & Chuông nhỏ vui tươi',
      bpm: 132,
      notes: [
        // Jin-gle bells, jin-gle bells
        ['E5', 1, ['C3', 'G3', 'C4'], true],
        ['E5', 1, null, false],
        ['E5', 2, ['C3', 'E3', 'G3'], true],
        ['E5', 1, ['C3', 'G3', 'C4'], true],
        ['E5', 1, null, false],
        ['E5', 2, ['C3', 'E3', 'G3'], true],
        // Jin-gle all the way
        ['E5', 1, ['C3', 'G3', 'C4'], true],
        ['G5', 1, null, false],
        ['C5', 1.5, ['C3', 'E3', 'G3'], true],
        ['D5', 0.5, null, false],
        ['E5', 3.5, ['C3', 'G3', 'E4'], true],
        ['R', 0.5, null, false],
        // Oh what fun it is to ride
        ['F5', 1, ['F3', 'A3', 'C4'], true],
        ['F5', 1, null, false],
        ['F5', 1.5, ['F3', 'A3', 'C4'], true],
        ['F5', 0.5, null, false],
        ['F5', 1, ['C3', 'G3', 'C4'], true],
        ['E5', 1, null, false],
        ['E5', 1, ['C3', 'E3', 'G3'], true],
        ['E5', 0.5, null, false], ['E5', 0.5, null, false],
        // In a one-horse o-pen sleigh
        ['E5', 1, ['D3', 'F#3', 'A3'], true],
        ['D5', 1, null, false],
        ['D5', 1, ['D3', 'A3', 'C4'], true],
        ['E5', 1, null, false],
        ['D5', 2, ['G3', 'B3', 'D4'], true],
        ['G5', 2, ['G3', 'B3', 'F4'], true],
        // Repeat chorus ending
        ['E5', 1, ['C3', 'G3', 'C4'], true],
        ['E5', 1, null, false],
        ['E5', 2, ['C3', 'E3', 'G3'], true],
        ['E5', 1, ['C3', 'G3', 'C4'], true],
        ['E5', 1, null, false],
        ['E5', 2, ['C3', 'E3', 'G3'], true],
        ['E5', 1, ['C3', 'G3', 'C4'], true],
        ['G5', 1, null, false],
        ['C5', 1.5, ['C3', 'E3', 'G3'], true],
        ['D5', 0.5, null, false],
        ['E5', 3.5, ['C3', 'G3', 'E4'], true],
        ['R', 0.5, null, false],
        ['F5', 1, ['F3', 'A3', 'C4'], true],
        ['F5', 1, null, false],
        ['F5', 1.5, ['F3', 'A3', 'C4'], true],
        ['F5', 0.5, null, false],
        ['F5', 1, ['C3', 'G3', 'C4'], true],
        ['E5', 1, null, false],
        ['E5', 1, ['C3', 'E3', 'G3'], true],
        ['E5', 0.5, null, false], ['E5', 0.5, null, false],
        ['G5', 1, ['G3', 'B3', 'D4'], true],
        ['G5', 1, null, false],
        ['F5', 1, ['G3', 'D4', 'F4'], true],
        ['D5', 1, null, false],
        ['C5', 3.5, ['C3', 'G3', 'C4', 'E4'], true],
        ['R', 0.5, null, false],
      ]
    },
    {
      id: 'silent',
      title: 'Silent Night',
      subtitle: 'Đêm thánh êm dịu (dễ thuyết trình)',
      bpm: 84,
      notes: [
        // Si-lent night, ho-ly night
        ['G5', 1.5, ['C3', 'G3', 'E4'], true],
        ['A5', 0.5, null, false],
        ['G5', 1, null, false],
        ['E5', 3, ['C3', 'G3', 'C4'], false],
        ['G5', 1.5, ['C3', 'G3', 'E4'], true],
        ['A5', 0.5, null, false],
        ['G5', 1, null, false],
        ['E5', 3, ['C3', 'G3', 'C4'], false],
        // All is calm, all is bright
        ['D6', 2, ['G3', 'B3', 'F4'], true],
        ['D6', 1, null, false],
        ['B5', 3, ['G3', 'B3', 'D4'], false],
        ['C6', 2, ['C3', 'G3', 'E4'], true],
        ['C6', 1, null, false],
        ['G5', 3, ['C3', 'E3', 'C4'], false],
        // Round yon vir-gin mo-ther and child
        ['A5', 2, ['F3', 'C4', 'F4'], true],
        ['A5', 1, null, false],
        ['C6', 1.5, ['F3', 'A3', 'C4'], false],
        ['B5', 0.5, null, false],
        ['A5', 1, null, false],
        ['G5', 1.5, ['C3', 'G3', 'E4'], true],
        ['A5', 0.5, null, false],
        ['G5', 1, null, false],
        ['E5', 3, ['C3', 'G3', 'C4'], false],
        // Ho-ly in-fant so ten-der and mild
        ['A5', 2, ['F3', 'C4', 'F4'], true],
        ['A5', 1, null, false],
        ['C6', 1.5, ['F3', 'A3', 'C4'], false],
        ['B5', 0.5, null, false],
        ['A5', 1, null, false],
        ['G5', 1.5, ['C3', 'G3', 'E4'], true],
        ['A5', 0.5, null, false],
        ['G5', 1, null, false],
        ['E5', 3, ['C3', 'G3', 'C4'], false],
        // Sleep in hea-ven-ly peace
        ['D6', 2, ['G3', 'B3', 'F4'], true],
        ['D6', 1, null, false],
        ['F6', 1.5, ['G3', 'B3', 'D4'], false],
        ['D6', 0.5, null, false],
        ['B5', 1, null, false],
        ['C6', 3, ['C3', 'G3', 'E4'], true],
        ['E6', 3, ['C3', 'G3', 'C4'], false],
        // Sleep in hea-ven-ly peace
        ['C6', 1.5, ['C3', 'G3', 'E4'], true],
        ['G5', 0.5, null, false],
        ['E5', 1, null, false],
        ['G5', 1.5, ['G3', 'B3', 'F4'], false],
        ['F5', 0.5, null, false],
        ['D5', 1, null, false],
        ['C5', 4.5, ['C3', 'G3', 'C4', 'E4'], true],
        ['R', 1.5, null, false],
      ]
    }
  ];

  class ChristmasAudioEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.musicGain = null;
      this.sfxGain = null;
      this.reverb = null;
      this.noiseBuf = null;
      this.isPlaying = false;
      this.sfxEnabled = true;
      this.volume = 0.42;
      this.trackIndex = 0;
      this.stepIndex = 0;
      this.nextNoteTime = 0;
      this.timerId = null;
      this.autoCycle = true;
      this.listeners = new Set();
    }

    onChange(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }

    emit() {
      const state = this.getState();
      this.listeners.forEach((fn) => fn(state));
    }

    getState() {
      return {
        isPlaying: this.isPlaying,
        sfxEnabled: this.sfxEnabled,
        volume: this.volume,
        trackIndex: this.trackIndex,
        track: TRACKS[this.trackIndex],
        tracks: TRACKS
      };
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return true;
      }
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();

      // Master dynamics & gentle warm tone filter
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 24;
      comp.ratio.value = 3;
      comp.attack.value = 0.015;
      comp.release.value = 0.25;

      const warmth = this.ctx.createBiquadFilter();
      warmth.type = 'lowpass';
      warmth.frequency.value = 6400;
      warmth.Q.value = 0.4;

      this.master = this.ctx.createGain();
      this.master.gain.value = 1.0;

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.0001;

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.34;

      // Algorithmic warm wooden-hall convolution reverb (2.1s lush decay)
      this.reverb = this.ctx.createConvolver();
      this.reverb.buffer = this._createReverbImpulse(2.1, 2.8);

      const wet = this.ctx.createGain();
      wet.gain.value = 0.42;
      const dry = this.ctx.createGain();
      dry.gain.value = 0.72;

      this.musicGain.connect(dry);
      this.musicGain.connect(this.reverb);
      this.reverb.connect(wet);
      dry.connect(warmth);
      wet.connect(warmth);
      this.sfxGain.connect(warmth);
      this.sfxGain.connect(this.reverb);
      warmth.connect(comp);
      comp.connect(this.master);
      this.master.connect(this.ctx.destination);

      // Reusable soft white noise buffer for sleigh bells & snow swoosh
      const sr = this.ctx.sampleRate;
      this.noiseBuf = this.ctx.createBuffer(1, sr * 1.5, sr);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return true;
    }

    _createReverbImpulse(seconds, decay) {
      const sr = this.ctx.sampleRate;
      const len = Math.floor(sr * seconds);
      const buf = this.ctx.createBuffer(2, len, sr);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        let prev = 0;
        for (let i = 0; i < len; i++) {
          const t = i / len;
          const env = Math.pow(1 - t, decay);
          // Warm damped noise (single-pole lowpass so tails are silky, never fizzy)
          const white = (Math.random() * 2 - 1) * env;
          prev = prev * 0.62 + white * 0.38;
          d[i] = prev * (i < 600 ? i / 600 : 1);
        }
      }
      return buf;
    }

    start() {
      if (!this.init()) return;
      if (this.isPlaying) return;
      this.isPlaying = true;
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setValueAtTime(Math.max(0.0001, this.musicGain.gain.value), now);
      this.musicGain.gain.linearRampToValueAtTime(this.volume, now + 0.85);
      this.nextNoteTime = now + 0.08;
      this._scheduleLoop();
      this.emit();
    }

    stop() {
      if (!this.isPlaying) return;
      this.isPlaying = false;
      if (this.timerId) {
        clearTimeout(this.timerId);
        this.timerId = null;
      }
      if (this.ctx && this.musicGain) {
        const now = this.ctx.currentTime;
        this.musicGain.gain.cancelScheduledValues(now);
        this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
        this.musicGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      }
      this.emit();
    }

    toggle() {
      if (this.isPlaying) this.stop();
      else this.start();
    }

    setVolume(v) {
      this.volume = Math.max(0, Math.min(1, v));
      if (this.ctx && this.musicGain && this.isPlaying) {
        const now = this.ctx.currentTime;
        this.musicGain.gain.cancelScheduledValues(now);
        this.musicGain.gain.linearRampToValueAtTime(Math.max(0.0001, this.volume), now + 0.08);
      }
      this.emit();
    }

    setTrack(index, autoplay = true) {
      this.trackIndex = ((index % TRACKS.length) + TRACKS.length) % TRACKS.length;
      this.stepIndex = 0;
      if (this.ctx && this.isPlaying) {
        this.nextNoteTime = this.ctx.currentTime + 0.06;
      } else if (autoplay) {
        this.start();
      }
      this.emit();
    }

    nextTrack() {
      this.setTrack(this.trackIndex + 1, this.isPlaying);
    }

    toggleSfx() {
      this.sfxEnabled = !this.sfxEnabled;
      this.emit();
    }

    _scheduleLoop() {
      if (!this.isPlaying || !this.ctx) return;
      const track = TRACKS[this.trackIndex];
      const lookahead = 0.22;
      while (this.nextNoteTime < this.ctx.currentTime + lookahead) {
        const step = track.notes[this.stepIndex];
        const [mel, beats, chord, bell] = step;
        const dur = (60 / track.bpm) * beats;

        if (mel && mel !== 'R') {
          this._playCelesta(freq(mel), this.nextNoteTime, Math.max(0.65, dur * 1.45), 0.28);
        }
        if (chord && chord.length) {
          this._playFeltChord(chord, this.nextNoteTime, Math.max(1.2, dur * 2.2), 0.14);
          this._playHarpArp(chord, this.nextNoteTime, dur * 0.9, 0.085);
        }
        if (bell) {
          this._playSleighBell(this.nextNoteTime, track.id === 'silent' ? 0.022 : 0.048);
        }

        this.nextNoteTime += dur;
        this.stepIndex++;
        if (this.stepIndex >= track.notes.length) {
          this.stepIndex = 0;
          if (this.autoCycle) {
            this.trackIndex = (this.trackIndex + 1) % TRACKS.length;
            this.nextNoteTime += 0.9;
            this.emit();
          }
        }
      }
      this.timerId = setTimeout(() => this._scheduleLoop(), 70);
    }

    _playCelesta(f, t, dur, amp) {
      if (!f || !this.ctx) return;
      const out = this.ctx.createGain();
      out.gain.setValueAtTime(0.0001, t);
      out.gain.linearRampToValueAtTime(amp, t + 0.012);
      out.gain.exponentialRampToValueAtTime(amp * 0.35, t + 0.24);
      out.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      out.connect(this.musicGain);

      // Warm fundamental + tiny chorus detune
      const o1 = this.ctx.createOscillator();
      o1.type = 'sine';
      o1.frequency.setValueAtTime(f, t);
      o1.connect(out);

      const o2 = this.ctx.createOscillator();
      o2.type = 'sine';
      o2.frequency.setValueAtTime(f * 2, t);
      const g2 = this.ctx.createGain();
      g2.gain.setValueAtTime(0.18, t);
      g2.gain.exponentialRampToValueAtTime(0.001, t + Math.min(0.45, dur * 0.4));
      o2.connect(g2);
      g2.connect(out);

      // Tiny crystalline music-box tine ping
      const o3 = this.ctx.createOscillator();
      o3.type = 'sine';
      o3.frequency.setValueAtTime(f * 3.004, t);
      const g3 = this.ctx.createGain();
      g3.gain.setValueAtTime(0.055, t);
      g3.gain.exponentialRampToValueAtTime(0.0008, t + 0.14);
      o3.connect(g3);
      g3.connect(out);

      o1.start(t); o2.start(t); o3.start(t);
      o1.stop(t + dur + 0.05);
      o2.stop(t + dur + 0.05);
      o3.stop(t + 0.2);
    }

    _playFeltChord(notes, t, dur, amp) {
      if (!this.ctx) return;
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(1150, t);
      filt.frequency.exponentialRampToValueAtTime(380, t + dur);
      filt.connect(this.musicGain);

      const perNote = amp / Math.sqrt(notes.length);
      notes.forEach((n, idx) => {
        const f = freq(n);
        if (!f) return;
        const g = this.ctx.createGain();
        const st = t + idx * 0.018;
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(perNote, st + 0.045);
        g.gain.exponentialRampToValueAtTime(perNote * 0.45, st + dur * 0.45);
        g.gain.exponentialRampToValueAtTime(0.0001, st + dur);
        g.connect(filt);

        const osc = this.ctx.createOscillator();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, st);
        osc.connect(g);
        osc.start(st);
        osc.stop(st + dur + 0.05);
      });
    }

    _playHarpArp(notes, t, span, amp) {
      if (!this.ctx || notes.length < 2) return;
      const step = Math.min(0.16, span / notes.length);
      notes.forEach((n, i) => {
        const f = freq(n) * 2;
        if (!f || f > 1800) return;
        const st = t + 0.04 + i * step;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(amp, st + 0.009);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.72);
        g.connect(this.musicGain);
        const o = this.ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, st);
        o.connect(g);
        o.start(st);
        o.stop(st + 0.78);
      });
    }

    _playSleighBell(t, amp, dest) {
      if (!this.ctx || !this.noiseBuf) return;
      const target = dest || this.musicGain;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 5400;
      bp.Q.value = 2.6;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

      src.connect(bp);
      bp.connect(g);
      g.connect(target);
      src.start(t, Math.random() * 0.5, 0.18);

      // Tiny brass jingle overtones
      [3920, 4880, 6240].forEach((bf, i) => {
        const o = this.ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(bf + Math.random() * 60, t);
        const bg = this.ctx.createGain();
        bg.gain.setValueAtTime(0.0001, t + i * 0.008);
        bg.gain.linearRampToValueAtTime(amp * 0.28, t + i * 0.008 + 0.006);
        bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.11 + i * 0.02);
        o.connect(bg);
        bg.connect(target);
        o.start(t + i * 0.008);
        o.stop(t + 0.17);
      });
    }

    // --- Interactive Cinema SFX ---
    playSantaJump() {
      if (!this.sfxEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(523.25, t);
      o.frequency.exponentialRampToValueAtTime(783.99, t + 0.09);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g);
      g.connect(this.sfxGain);
      o.start(t);
      o.stop(t + 0.25);
      this._playSleighBell(t + 0.02, 0.055, this.sfxGain);
    }

    playChapterWhoosh() {
      if (!this.sfxEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      // Soft snowy air gust
      if (this.noiseBuf) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuf;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(420, t);
        bp.frequency.exponentialRampToValueAtTime(1600, t + 0.16);
        bp.frequency.exponentialRampToValueAtTime(500, t + 0.42);
        bp.Q.value = 1.4;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.08, t + 0.12);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
        src.connect(bp);
        bp.connect(g);
        g.connect(this.sfxGain);
        src.start(t, 0, 0.48);
      }
      // Subtle magic sleigh bell & warm chord chime
      const chord = [523.25, 659.25, 783.99, 1046.5];
      chord.forEach((f, i) => {
        const st = t + i * 0.045;
        const o = this.ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, st);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(0.085, st + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.48);
        o.connect(g);
        g.connect(this.sfxGain);
        o.start(st);
        o.stop(st + 0.52);
      });
      this._playSleighBell(t + 0.08, 0.08, this.sfxGain);
    }

    playCardTick() {
      if (!this.sfxEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(880, t);
      o.frequency.exponentialRampToValueAtTime(1174.66, t + 0.045);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      o.connect(g);
      g.connect(this.sfxGain);
      o.start(t);
      o.stop(t + 0.13);
    }

    playSparkleBurst() {
      if (!this.sfxEnabled || !this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      const t = this.ctx.currentTime;
      const scale = ['C5', 'E5', 'G5', 'A5', 'C6', 'D6', 'E6', 'G6'];
      scale.forEach((n, i) => {
        const st = t + i * 0.055;
        const o = this.ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq(n), st);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(0.11, st + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.85);
        o.connect(g);
        g.connect(this.sfxGain);
        o.start(st);
        o.stop(st + 0.9);
      });
      this._playSleighBell(t + 0.04, 0.1, this.sfxGain);
      this._playSleighBell(t + 0.22, 0.08, this.sfxGain);
    }
  }

  global.NoelAudio = new ChristmasAudioEngine();
})(window);
