'use strict';
/* WebAudio synth: no audio files. A find chime climbs with the streak, a
   wrong click buzzes, a hint shimmers, a win plays a small fanfare and a
   soft pad can hum underneath (M toggles all sound). */
(function buildAudioSynth() {
  let context = null;
  let masterGain = null;
  let padNodes = null;
  let muted = false;

  function ensureAudioContext() {
    if (context) { if (context.state === 'suspended') context.resume(); return context; }
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
    masterGain = context.createGain();
    masterGain.gain.value = muted ? 0 : 0.45;
    masterGain.connect(context.destination);
    return context;
  }
  function playTone(frequency, startIn, duration, type, volume) {
    if (!ensureAudioContext()) return;
    const osc = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + startIn;
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume || 0.22, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain); gain.connect(masterGain);
    osc.start(start); osc.stop(start + duration + 0.05);
  }
  function playFindChime(streak) {
    const base = 523.25 * Math.pow(2, Math.min(streak, 8) / 12);
    playTone(base, 0, 0.34, 'sine', 0.26);
    playTone(base * 1.25, 0.07, 0.34, 'sine', 0.22);
    playTone(base * 1.5, 0.14, 0.46, 'triangle', 0.2);
  }
  function playWrongBuzz() {
    playTone(138, 0, 0.26, 'sawtooth', 0.13);
    playTone(104, 0.05, 0.3, 'square', 0.07);
  }
  function playHintShimmer() {
    [880, 1174.66, 1567.98, 2093].forEach((f, i) =>
      playTone(f, i * 0.09, 0.5, 'sine', 0.11));
  }
  function playWinFanfare() {
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) =>
      playTone(f, i * 0.13, 0.55, 'triangle', 0.24));
  }
  function playClickTick() { playTone(740, 0, 0.08, 'triangle', 0.1); }
  function startAmbientPad() {
    if (!ensureAudioContext() || padNodes) return;
    const gain = context.createGain(); gain.gain.value = 0.035;
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 620;
    const oscillators = [130.81, 196, 261.63].map((f) => {
      const osc = context.createOscillator();
      osc.type = 'sine'; osc.frequency.value = f;
      osc.connect(filter); osc.start(); return osc;
    });
    filter.connect(gain); gain.connect(masterGain);
    padNodes = { gain, oscillators };
  }
  function stopAmbientPad() {
    if (!padNodes) return;
    padNodes.oscillators.forEach((o) => { try { o.stop(); } catch (err) { /* already stopped */ } });
    padNodes = null;
  }
  function setMuted(value) {
    muted = !!value;
    if (masterGain) masterGain.gain.value = muted ? 0 : 0.45;
    if (muted) stopAmbientPad();
    return muted;
  }
  function isMuted() { return muted; }

  Twinlight.Audio = {
    ensureAudioContext, playFindChime, playWrongBuzz, playHintShimmer,
    playWinFanfare, playClickTick, startAmbientPad, stopAmbientPad,
    setMuted, isMuted,
  };
})();
