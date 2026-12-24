'use strict';
/* =========================================================
   Ayo Bicara! — game latihan bersuara untuk balita
   Tanpa server: semua data (foto, rekaman) disimpan di HP.
   ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------------- Penyimpanan ---------------- */
const DB = {
  db: null,
  open() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((res, rej) => {
      const r = indexedDB.open('ayo-bicara', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('cards', { keyPath: 'id' });
      r.onsuccess = () => { this.db = r.result; res(this.db); };
      r.onerror = () => rej(r.error);
    });
  },
  async tx(mode, fn) {
    const db = await this.open();
    return new Promise((res, rej) => {
      const t = db.transaction('cards', mode);
      const out = fn(t.objectStore('cards'));
      t.oncomplete = () => res(out && out.result !== undefined ? out.result : undefined);
      t.onerror = () => rej(t.error);
    });
  },
  all() { return this.tx('readonly', s => s.getAll()); },
  get(id) { return this.tx('readonly', s => s.get(id)); },
  put(card) { return this.tx('readwrite', s => s.put(card)); },
  del(id) { return this.tx('readwrite', s => s.delete(id)); }
};

const Settings = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem('ab:' + k)); return v ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem('ab:' + k, JSON.stringify(v)); }
};
const today = () => new Date().toISOString().slice(0, 10);

/* ---------------- Bintang ---------------- */
function getStars() { const s = Settings.get('stars', {}); return s.d === today() ? s.n : 0; }
function addStar(n = 1) { Settings.set('stars', { d: today(), n: getStars() + n }); renderStars(); }
function renderStars() { $('#starCount').textContent = getStars(); }

/* ---------------- Catatan kemajuan ---------------- */
function dayKey(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function logPlay(game) {
  const log = Settings.get('log', {}), k = dayKey();
  log[k] = log[k] || {};
  log[k][game] = (log[k][game] || 0) + 1;
  // simpan 30 hari terakhir saja
  const keep = {};
  Object.keys(log).sort().slice(-30).forEach(day => { keep[day] = log[day]; });
  Settings.set('log', keep);
}

/* ---------------- Suara ---------------- */
let ctx = null;
function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// Nada sederhana yang bisa meluncur (glide) melalui beberapa frekuensi
function glide(type, freqs, dur, { gain = 0.25, at = 0, lp = 2400, vib = 0 } = {}) {
  const a = audio(), t0 = a.currentTime + at;
  const o = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter();
  o.type = type; f.type = 'lowpass'; f.frequency.value = lp;
  const step = dur / (freqs.length - 1 || 1);
  o.frequency.setValueAtTime(freqs[0], t0);
  freqs.slice(1).forEach((fr, i) => o.frequency.linearRampToValueAtTime(fr, t0 + step * (i + 1)));
  if (vib) {
    const l = a.createOscillator(), lg = a.createGain();
    l.frequency.value = vib; lg.gain.value = freqs[0] * 0.15;
    l.connect(lg).connect(o.frequency); l.start(t0); l.stop(t0 + dur);
  }
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.03);
  g.gain.setValueAtTime(gain, t0 + dur * 0.75);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(f).connect(g).connect(a.destination);
  o.start(t0); o.stop(t0 + dur + 0.05);
}
function noise(dur, { gain = 0.3, at = 0, lp = 3000 } = {}) {
  const a = audio(), t0 = a.currentTime + at;
  const buf = a.createBuffer(1, a.sampleRate * dur, a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = a.createBufferSource(), g = a.createGain(), f = a.createBiquadFilter();
  s.buffer = buf; f.type = 'lowpass'; f.frequency.value = lp; g.gain.value = gain;
  s.connect(f).connect(g).connect(a.destination); s.start(t0);
}
const FX = {
  meow()  { glide('triangle', [480, 820, 900, 560], 0.6, { gain: 0.3, lp: 1800 }); },
  moo()   { glide('sawtooth', [150, 135, 120, 105], 1.0, { gain: 0.22, lp: 600 }); },
  car()   { glide('sawtooth', [60, 75, 65, 90], 1.1, { gain: 0.25, lp: 500, vib: 22 }); },
  quack() { glide('square', [420, 330], 0.16, { gain: 0.15, lp: 1400 }); glide('square', [420, 330], 0.16, { gain: 0.15, lp: 1400, at: 0.25 }); },
  woof()  { [0, 0.3].forEach(at => { glide('square', [260, 140], 0.16, { gain: 0.16, lp: 900, at }); noise(0.1, { gain: 0.15, at, lp: 1200 }); }); },
  cluck() { glide('triangle', [500, 700, 650, 1000, 700], 1.0, { gain: 0.25, lp: 2000 }); },
  baa()   { glide('sawtooth', [420, 400, 430, 390], 0.9, { gain: 0.18, lp: 1300, vib: 9 }); },
  tweet() { [0, 0.18, 0.5, 0.68].forEach(at => glide('sine', [2200, 3200], 0.1, { gain: 0.15, at })); },
  train() { [0, 0.45].forEach(at => { glide('square', [520, 520], 0.3, { gain: 0.1, lp: 1500, at }); glide('square', [660, 660], 0.3, { gain: 0.08, lp: 1500, at }); }); },
  plane() { glide('sawtooth', [180, 260, 320, 300], 1.4, { gain: 0.12, lp: 900 }); noise(1.2, { gain: 0.08, lp: 700 }); },
  pop()   { noise(0.35, { gain: 0.7, lp: 5000 }); glide('sine', [300, 60], 0.2, { gain: 0.4 }); },
  ding()  { glide('sine', [880, 880], 0.25, { gain: 0.2 }); glide('sine', [1320, 1320], 0.4, { gain: 0.18, at: 0.12 }); },
  tada()  { [523, 659, 784, 1046].forEach((f, i) => glide('triangle', [f, f], 0.3, { gain: 0.18, at: i * 0.12 })); }
};

// Suara bawaan HP (text-to-speech), dengan logat Indonesia jika ada
let idVoice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  idVoice = vs.find(v => /^id/i.test(v.lang)) || vs.find(v => /indonesia/i.test(v.name)) || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function speak(text, delay = 0) {
  if (!('speechSynthesis' in window)) return;
  const run = () => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'id-ID'; if (idVoice) u.voice = idVoice;
    u.rate = 0.8; u.pitch = 1.25;
    speechSynthesis.speak(u);
  };
  delay ? setTimeout(run, delay) : run();
}

// HP (terutama iPhone) baru mengizinkan suara bawaan setelah ketukan pertama
let ttsReady = false;
function unlockSound() {
  if (ctx && ctx.state !== 'running') ctx.resume();
  if (ttsReady || !('speechSynthesis' in window)) return;
  ttsReady = true;
  const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u);
}
['pointerup', 'touchend', 'click'].forEach(ev => document.addEventListener(ev, unlockSound, { capture: true }));

let currentAudio = null;
function playBlob(blob) {
  stopPlayback();
  const url = URL.createObjectURL(blob);
  currentAudio = new Audio(url);
  currentAudio.onended = () => URL.revokeObjectURL(url);
  return currentAudio.play().catch(() => {});
}
function stopPlayback() {
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

/* ---------------- Navigasi ---------------- */
let current = 'home';
function show(id, push = true) {
  if (id === current) return;
  stopPlayback();
  if (current === 'tiup') Mic.stop();
  $('#zoom').classList.add('hidden');
  if (!$('#sheet').classList.contains('hidden')) closeSheet();
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === id));
  const leaving = current; current = id;
  if (push && id !== 'home') history.pushState({ id }, '');
  if (id === 'suara') renderAnimals();
  if (id === 'keluarga') renderFamily();
  if (id === 'tiup') Balloon.reset();
  if (id === 'ortu') renderParent();
  if (id === 'pilih') Pilih.start();
  if (id === 'cilukba') Ciluk.start();
  if (id === 'gelembung') Bubbles.start(); else if (leaving === 'gelembung') Bubbles.stop();
  if (id === 'home') renderStars();
  void leaving;
}
window.addEventListener('popstate', () => { if (current !== 'istirahat') show('home', false); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (b) { audio(); show(b.dataset.go); }
});

/* ---------------- Gambar untuk menu ---------------- */
$$('[data-art]').forEach(el => { el.innerHTML = ART[el.dataset.art]; el.querySelector('svg')?.setAttribute('aria-hidden', 'true'); });
$('#mascot').innerHTML = ART.kucing;
$('#mascot').addEventListener('click', () => {
  const m = $('#mascot'); m.classList.remove('wiggle'); void m.offsetWidth; m.classList.add('wiggle');
  FX.meow(); speak('Halo! Ayo main!', 650);
});

/* ---------------- Konfeti ---------------- */
function confetti(n = 40) {
  const box = $('#confetti'), colors = ['#FFC93C', '#E8603C', '#4BA3E3', '#5CC48A', '#FF8CB4'];
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + '%';
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = Math.random() * 0.5 + 's';
    p.style.animationDuration = 1.2 + Math.random() * 0.9 + 's';
    box.appendChild(p);
    setTimeout(() => p.remove(), 2800);
  }
}

/* ---------------- Game 1: Suara Apa Ini? ---------------- */
let suaraTaps = 0, lastAnimal = null, recordings = {};
async function loadRecordings() {
  recordings = {};
  (await DB.all()).forEach(c => { if (c.audio) recordings[c.id] = c.audio; });
}
async function renderAnimals() {
  await loadRecordings();
  const grid = $('#animalGrid'); grid.innerHTML = '';
  ANIMALS.forEach(a => {
    const t = document.createElement('button');
    t.className = 'tile'; t.style.background = a.bg;
    t.setAttribute('aria-label', a.word.toLowerCase());
    t.innerHTML = ART[a.id];
    t.addEventListener('click', () => tapAnimal(a, t));
    grid.appendChild(t);
  });
  renderSuaraStars();
}
function renderSuaraStars() {
  const on = suaraTaps % 5;
  $('#suaraStars').innerHTML = [0, 1, 2, 3, 4].map(i => ART.starIcon(i < on)).join('');
}
function sayAnimal(a) {
  const rec = recordings['animal:' + a.id];
  if (rec) { playBlob(rec); return; }
  FX[a.fx]();
  speak(`${a.sound.replace(/!/g, '')}. ${a.word.toLowerCase()}`, 1100);
}
function tapAnimal(a, tile) {
  $$('#animalGrid .tile').forEach(x => x.classList.remove('on', 'bounce'));
  void tile.offsetWidth; tile.classList.add('on', 'bounce');
  const s = $('#saySound');
  s.textContent = a.sound; s.style.color = a.color;
  s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop');
  $('#sayWord').textContent = a.word;
  $('#suaraTip').textContent = `Tips: tanya “${a.word[0] + a.word.slice(1).toLowerCase()} bilang apa?” lalu tunggu 5 detik`;
  sayAnimal(a);
  if (lastAnimal !== a.id) {
    suaraTaps++; addStar(); renderSuaraStars(); logPlay('suara');
    if (suaraTaps % 5 === 0) { $('#suaraStars').innerHTML = [0,1,2,3,4].map(() => ART.starIcon(true)).join(''); setTimeout(() => { FX.tada(); confetti(); }, 1500); }
  }
  lastAnimal = a.id;
}
$('#sayAgain').addEventListener('click', () => { const a = ANIMALS.find(x => x.id === lastAnimal); if (a) sayAnimal(a); });

/* ---------------- Game 2: Tiup Balon ---------------- */
const COLORS = ['#FF6F61', '#4BA3E3', '#5CC48A', '#FFB020', '#B07CE8', '#FF8CB4'];
const Balloon = {
  size: 0, count: 0, done: false,
  reset() {
    this.size = 0; this.done = false;
    $('#balloon').innerHTML = ART.balloonBig(COLORS[this.count % COLORS.length]);
    $('#balloon').classList.remove('hidden'); $('#popped').classList.add('hidden');
    $('#balloonNo').textContent = `Balon ke-${this.count + 1}`;
    this.draw(0);
  },
  grow(amount, loud) {
    if (this.done) return;
    this.size = Math.max(0, Math.min(1, this.size + amount));
    this.draw(loud);
    if (this.size >= 1) this.pop();
  },
  draw(loud) {
    const b = $('#balloon');
    b.style.transform = `scale(${(0.45 + this.size * 0.75).toFixed(3)})`;
    const m = b.querySelector('.mouth');
    if (m) m.setAttribute('ry', (8 + Math.min(1, loud) * 14).toFixed(1));
  },
  pop() {
    this.done = true; this.count++;
    FX.pop(); confetti(50); addStar(); logPlay('tiup');
    $('#balloon').classList.add('hidden'); $('#popped').classList.remove('hidden');
    setTimeout(() => { FX.tada(); speak('Hebat!'); }, 400);
  }
};
$('#againBtn').addEventListener('click', () => Balloon.reset());

const Mic = {
  stream: null, an: null, raf: 0, buf: null, fallback: false,
  async start() {
    const btn = $('#micBtn');
    if (this.fallback) { Balloon.grow(0.17, 1); $('#balloon').classList.remove('shake'); void $('#balloon').offsetWidth; $('#balloon').classList.add('shake'); return; }
    if (this.stream) { this.stop(); return; }
    try {
      if (!navigator.mediaDevices) throw new Error('no mic');
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch (e) {
      this.fallback = true;
      $('#micHint').textContent = 'Mikrofon tidak diizinkan. Ketuk tombol ini setiap kali anak bersuara.';
      return;
    }
    const a = audio();
    const src = a.createMediaStreamSource(this.stream);
    this.an = a.createAnalyser(); this.an.fftSize = 1024;
    this.buf = new Float32Array(this.an.fftSize);
    src.connect(this.an);
    btn.classList.add('live'); btn.setAttribute('aria-label', 'Matikan mikrofon');
    $('#micHint').textContent = 'Mikrofon menyala — ayo bilang “aaaa”!';
    let last = performance.now();
    const loop = now => {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      this.an.getFloatTimeDomainData(this.buf);
      let sum = 0; for (const v of this.buf) sum += v * v;
      const rms = Math.sqrt(sum / this.buf.length);
      const sens = Settings.get('sens', 6);
      const thr = 0.09 - sens * 0.008;            // makin peka = ambang makin kecil
      const ratio = rms / thr;
      $('#meterFill').style.width = Math.min(100, ratio * 50) + '%';
      if (ratio > 1) Balloon.grow(dt * 0.22 * Math.min(2.5, ratio), ratio / 2.5);
      else Balloon.grow(-dt * 0.03, 0);            // kempis pelan saat diam
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  },
  stop() {
    cancelAnimationFrame(this.raf);
    if (this.stream) this.stream.getTracks().forEach(t => t.stop());
    this.stream = null;
    const btn = $('#micBtn'); btn.classList.remove('live'); btn.setAttribute('aria-label', 'Nyalakan mikrofon');
    $('#meterFill').style.width = '0%';
    if (!this.fallback) $('#micHint').textContent = 'Ketuk mikrofon untuk mulai';
  }
};
$('#micBtn').addEventListener('click', () => Mic.start());

/* ---------------- Game: Mau Yang Mana? ---------------- */
const cap = w => w[0] + w.slice(1).toLowerCase();
const Pilih = {
  pair: [], busy: false, last: [], timer: 0,
  async start() { await loadRecordings(); this.next(); },
  next() {
    clearTimeout(this.timer);
    const pool = CHOICES.filter(c => !this.last.includes(c.id));
    const a = pool[Math.floor(Math.random() * pool.length)];
    const rest = pool.filter(c => c.id !== a.id);
    const b = rest[Math.floor(Math.random() * rest.length)];
    this.pair = [a, b]; this.last = [a.id, b.id]; this.busy = false;
    $('#pilihTitle').textContent = 'Mau yang mana?';
    const row = $('#choiceRow'); row.innerHTML = '';
    this.pair.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'choice'; btn.style.background = c.bg;
      btn.setAttribute('aria-label', c.word.toLowerCase());
      btn.innerHTML = ART[c.id] + '<span></span>';
      btn.querySelector('svg').setAttribute('aria-hidden', 'true');
      btn.querySelector('span').textContent = cap(c.word);
      btn.addEventListener('click', () => this.pick(c, btn));
      row.appendChild(btn);
    });
    this.ask();
  },
  ask() {
    const [a, b] = this.pair;
    speak(`Mau ${a.word.toLowerCase()}, atau ${b.word.toLowerCase()}?`, 250);
  },
  pick(c, btn) {
    if (this.busy) return;
    this.busy = true;
    $$('#choiceRow .choice').forEach(x => x.classList.toggle('dim', x !== btn));
    btn.classList.add('picked');
    $('#pilihTitle').textContent = `Mau ${c.word.toLowerCase()}!`;
    const rec = recordings['animal:' + c.id];
    FX.ding();
    if (rec) setTimeout(() => playBlob(rec), 350); else speak(`Mau ${c.word.toLowerCase()}!`, 350);
    addStar(); logPlay('pilih');
    this.timer = setTimeout(() => { if (current === 'pilih') this.next(); }, 3500);
  }
};
$('#pilihNext').addEventListener('click', () => Pilih.next());
$('#pilihAsk').addEventListener('click', () => Pilih.ask());

/* ---------------- Game: Cilukba! ---------------- */
const Ciluk = {
  open: false, found: 0, item: null, lastId: null, busy: false,
  async start() {
    await loadRecordings();
    this.found = 0; this.updateCount();
    this.hide(true);
  },
  updateCount() { $('#cilukCount').textContent = `${this.found} teman ketemu`; },
  pickNext() {
    const pool = ANIMALS.filter(a => a.id !== this.lastId);
    this.item = pool[Math.floor(Math.random() * pool.length)];
    this.lastId = this.item.id;
    const peek = $('#cilukPeek');
    peek.innerHTML = ART[this.item.id] + '<b></b>';
    peek.querySelector('svg').setAttribute('aria-hidden', 'true');
    peek.querySelector('b').textContent = cap(this.item.word);
  },
  hide(first) {
    $('#cilukStage').classList.remove('open');
    this.open = false;
    $('#cilukTitle').textContent = 'Siapa di sana?';
    // ganti hewan setelah tirai tertutup, supaya tidak kelihatan
    setTimeout(() => this.pickNext(), first ? 0 : 560);
  },
  tap() {
    if (this.busy) return;
    if (this.open) { this.hide(); return; }
    this.busy = true;
    const stage = $('#cilukStage');
    stage.classList.remove('wiggle'); void stage.offsetWidth; stage.classList.add('wiggle');
    $('#cilukTitle').textContent = 'Ciluk…';
    speak('Ciluk', 0);
    setTimeout(() => {
      stage.classList.remove('wiggle'); stage.classList.add('open');
      this.open = true; this.busy = false;
      const a = this.item;
      $('#cilukTitle').textContent = `BA! ${cap(a.word)}!`;
      const rec = recordings['animal:' + a.id];
      if (rec) playBlob(rec);
      else { FX[a.fx](); speak(`Ba! ${a.word.toLowerCase()}!`, 900); }
      this.found++; this.updateCount(); addStar(); logPlay('cilukba');
      if (this.found % 5 === 0) setTimeout(() => { FX.tada(); confetti(); }, 1300);
    }, 900);
  }
};
$('#cilukStage').addEventListener('click', () => Ciluk.tap());

/* ---------------- Game: Gelembung Warna ---------------- */
const Bubbles = {
  timer: 0, count: 0, target: null, still: false,
  start() {
    this.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.count = 0; this.target = null; this.drawMode();
    $('#bubbleCount').textContent = '0 pecah';
    $('#bubbleWord').textContent = 'Pecahkan gelembung!';
    $('#bubbleWord').style.color = '';
    $('#bubbleField').innerHTML = '';
    for (let i = 0; i < 4; i++) this.spawn(i * 0.2);
    clearInterval(this.timer);
    this.timer = setInterval(() => this.spawn(), 1100);
  },
  stop() { clearInterval(this.timer); this.timer = 0; $('#bubbleField').innerHTML = ''; },
  spawn(head = 0) {
    const field = $('#bubbleField');
    if (field.children.length >= (this.still ? 6 : 9)) return;
    // pada mode target, sekitar separuh gelembung berwarna target
    const col = this.target && Math.random() < 0.5 ? this.target : COLORS_ID[Math.floor(Math.random() * COLORS_ID.length)];
    const b = document.createElement('button');
    const size = 78 + Math.random() * 46;
    b.className = 'bub';
    b.setAttribute('aria-label', 'gelembung ' + col.word.toLowerCase());
    b.style.setProperty('--c', col.c);
    b.style.setProperty('--s', size + 'px');
    b.style.setProperty('--d', (6 + Math.random() * 3) + 's');
    b.style.setProperty('--w', (Math.random() * 60 - 30) + 'px');
    b.style.setProperty('--y', (8 + Math.random() * 70) + '%');
    b.style.left = `calc((100% - ${size + 20}px) * ${Math.random().toFixed(3)} + 10px)`;  // selalu utuh di dalam layar
    b.style.animationDelay = (-head * 6) + 's';
    b.addEventListener('pointerdown', e => { e.preventDefault(); this.pop(b, col); });
    b.addEventListener('animationend', () => { if (!b.classList.contains('popped')) b.remove(); });
    field.appendChild(b);
  },
  pop(b, col) {
    if (b.classList.contains('popped')) return;
    const rect = b.getBoundingClientRect(), fr = $('#bubbleField').getBoundingClientRect();
    b.style.animation = 'none';
    b.style.bottom = 'auto'; b.style.top = (rect.top - fr.top) + 'px';
    b.style.transform = 'none';
    void b.offsetWidth;
    b.style.animation = '';
    b.classList.add('popped');
    setTimeout(() => b.remove(), 260);
    const w = $('#bubbleWord');
    const wrong = this.target && col.id !== this.target.id;
    this.sound(() => {
      FX.pop();
      speak(wrong ? `Itu ${col.word.toLowerCase()}` : col.word + '!');
    });
    if (wrong) {
      w.textContent = `Itu ${col.word.toLowerCase()}. Cari ${this.target.word.toLowerCase()}!`;
      w.style.color = this.target.c;
      return;
    }
    w.textContent = col.word + '!'; w.style.color = col.c;
    this.count++; $('#bubbleCount').textContent = `${this.count} pecah`;
    addStar(); logPlay('gelembung');
    if (this.count % 10 === 0) setTimeout(() => { FX.tada(); confetti(); }, 500);
  },
  // HP baru mengizinkan suara saat jari diangkat, jadi suara diputar di situ
  sound(play) {
    let done = false;
    const go = () => { if (done) return; done = true; document.removeEventListener('pointerup', go, true); unlockSound(); play(); };
    document.addEventListener('pointerup', go, true);
    setTimeout(go, 500);   // cadangan bila pointerup tidak datang
  },
  drawMode() {
    const btn = $('#bubbleMode');
    btn.textContent = this.target ? `Cari warna: ${this.target.word}` : 'Mode: semua warna';
    btn.style.background = this.target ? this.target.c : '';
    btn.style.color = this.target ? '#fff' : '';
  },
  nextMode() {
    // semua warna → merah → biru → … → semua warna
    const i = this.target ? COLORS_ID.indexOf(this.target) : -1;
    this.target = i + 1 < COLORS_ID.length ? COLORS_ID[i + 1] : null;
    this.drawMode();
    if (this.target) speak(`Cari warna ${this.target.word.toLowerCase()}!`, 0);
  }
};
$('#bubbleMode').addEventListener('click', () => Bubbles.nextMode());

/* ---------------- Game 3: Keluargaku ---------------- */
const urls = [];
function blobUrl(b) { const u = URL.createObjectURL(b); urls.push(u); return u; }
function freeUrls() { while (urls.length) URL.revokeObjectURL(urls.pop()); }
const PASTEL = ['#FFE1D4', '#DDEFFC', '#FFF0C2', '#DDF4E6', '#F1E4FB', '#FDE2E0'];

async function familyCards() {
  return (await DB.all()).filter(c => c.kind === 'family').sort((a, b) => a.created - b.created);
}
async function renderFamily() {
  freeUrls();
  const cards = await familyCards(), grid = $('#familyGrid');
  grid.innerHTML = '';
  $('#familyEmpty').classList.toggle('hidden', cards.length > 0);
  cards.forEach((c, i) => {
    const t = document.createElement('button');
    t.className = 'tile'; t.style.background = PASTEL[i % PASTEL.length];
    t.setAttribute('aria-label', c.name);
    t.innerHTML = (c.photo ? `<img alt="" src="${blobUrl(c.photo)}">` : ART.keluarga) + `<span class="label"></span>`;
    t.querySelector('.label').textContent = c.name;
    t.addEventListener('click', () => openZoom(c, PASTEL[i % PASTEL.length]));
    grid.appendChild(t);
  });
}
let zoomCard = null;
function openZoom(c, bg) {
  zoomCard = c;
  const pic = $('#zoomPic'); pic.style.background = bg;
  pic.innerHTML = c.photo ? `<img alt="" src="${blobUrl(c.photo)}">` : ART.keluarga;
  $('#zoomName').textContent = c.name;
  $('#zoom').classList.remove('hidden');
  sayCard(c); addStar(); FX.ding(); logPlay('keluarga');
}
function sayCard(c) { if (c.audio) setTimeout(() => playBlob(c.audio), 300); else speak(c.name, 300); }
$('#zoomCard').addEventListener('click', () => zoomCard && sayCard(zoomCard));
$('#zoomClose').addEventListener('click', () => { stopPlayback(); $('#zoom').classList.add('hidden'); });

/* ---------------- Gembok orang tua (tekan-tahan 3 detik) ---------------- */
function holdToOpen(btn, onOpen) {
  let timer = 0;
  const start = e => { e.preventDefault(); btn.classList.add('holding'); timer = setTimeout(() => { btn.classList.remove('holding'); onOpen(); }, 3000); };
  const cancel = () => { clearTimeout(timer); btn.classList.remove('holding'); };
  btn.addEventListener('pointerdown', start);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => btn.addEventListener(ev, cancel));
  btn.addEventListener('contextmenu', e => e.preventDefault());
}
holdToOpen($('#lockBtn'), () => show('ortu'));
holdToOpen($('#lockBtn2'), () => { sessionStart = Date.now(); show('home', false); });

/* ---------------- Mode orang tua ---------------- */
async function renderParent() {
  freeUrls();
  const all = await DB.all();
  const fam = all.filter(c => c.kind === 'family').sort((a, b) => a.created - b.created);
  const list = $('#familyList'); list.innerHTML = '';
  if (!fam.length) list.innerHTML = '<p class="note">Belum ada kartu. Tambahkan Mama, Papa, Kakak, atau benda kesukaan anak.</p>';
  fam.forEach((c, i) => {
    const r = row(c.photo ? `<img alt="" src="${blobUrl(c.photo)}">` : ART.keluarga, c.name, !!c.audio, PASTEL[i % PASTEL.length]);
    r.querySelector('.mini-btn').addEventListener('click', () => openSheet('family', c));
    r.querySelector('.play-btn')?.addEventListener('click', () => playBlob(c.audio));
    list.appendChild(r);
  });
  const alist = $('#animalList'); alist.innerHTML = '';
  [...ANIMALS, ...CHOICES].forEach(a => {
    const c = all.find(x => x.id === 'animal:' + a.id);
    const r = row(ART[a.id], a.word[0] + a.word.slice(1).toLowerCase(), !!(c && c.audio), a.bg, 'Suara bawaan');
    r.querySelector('.mini-btn').addEventListener('click', () => openSheet('animal', c || { id: 'animal:' + a.id, kind: 'animal', name: a.word }));
    r.querySelector('.play-btn')?.addEventListener('click', () => playBlob(c.audio));
    alist.appendChild(r);
  });
  renderProgress();
  $('#limitSel').value = String(Settings.get('limit', 10));
  $('#sensRange').value = Settings.get('sens', 6);
}
function renderProgress() {
  const log = Settings.get('log', {}), days = [];
  const names = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const e = log[dayKey(d)] || {};
    days.push({ label: i === 0 ? 'Hari ini' : names[d.getDay()], n: Object.values(e).reduce((a, b) => a + b, 0), e });
  }
  const max = Math.max(5, ...days.map(d => d.n));
  const t = days[6].e;
  $('#progressBox').innerHTML = days.map(d =>
    `<div class="prog-row"><span>${d.label}</span><span class="bar"><i style="width:${(d.n / max * 100).toFixed(0)}%"></i></span><b>${d.n}</b></div>`
  ).join('') + `<div class="prog-legend">Hari ini: suara hewan ${t.suara || 0} · balon ${t.tiup || 0} · pilihan ${t.pilih || 0} · cilukba ${t.cilukba || 0} · gelembung ${t.gelembung || 0} · keluarga ${t.keluarga || 0}</div>`;
}
function row(pic, name, recorded, bg, todoText = 'Belum direkam') {
  const r = document.createElement('div');
  r.className = 'list-row';
  r.innerHTML = `<span class="ph" style="background:${bg}">${pic}</span>
    <span class="info"><b></b><span class="${recorded ? 'ok' : 'todo'}">${recorded ? 'Suara Anda sudah direkam' : todoText}</span></span>
    ${recorded ? '<button class="play-btn" aria-label="Putar rekaman"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg></button>' : ''}
    <button class="mini-btn">${recorded ? 'Ubah' : 'Rekam'}</button>`;
  r.querySelector('b').textContent = name;
  return r;
}
$('#addCard').addEventListener('click', () => openSheet('family', null));
$('#limitSel').addEventListener('change', e => { Settings.set('limit', +e.target.value); sessionStart = Date.now(); });
$('#sensRange').addEventListener('input', e => Settings.set('sens', +e.target.value));
$('#resetStars').addEventListener('click', () => { Settings.set('stars', {}); renderStars(); });

/* ---------------- Lembar edit kartu + perekam ---------------- */
const Sheet = { mode: 'family', card: null, photo: null, audio: null };
function openSheet(mode, card) {
  Object.assign(Sheet, { mode, card, photo: card?.photo || null, audio: card?.audio || null });
  const isFam = mode === 'family';
  $('#sheetTitle').textContent = isFam ? (card ? 'Ubah kartu' : 'Kartu baru') : `Suara: ${cap(card.name)}`;
  $('.pick-photo').classList.toggle('hidden', !isFam);
  $('#nameInput').closest('.field').classList.toggle('hidden', !isFam);
  $('#nameInput').value = isFam ? (card?.name || '') : '';
  $('#sheetDelete').classList.toggle('hidden', !(card && (isFam || card.audio)));
  $('#sheetDelete').textContent = isFam ? 'Hapus kartu' : 'Pakai suara bawaan';
  delete $('#sheetDelete').dataset.sure;
  drawSheetPhoto(); drawRecState();
  $('#sheet').classList.remove('hidden');
}
function drawSheetPhoto() {
  const ph = $('#sheetPhoto');
  ph.innerHTML = Sheet.photo ? `<img alt="" src="${blobUrl(Sheet.photo)}">` : 'Foto';
}
function drawRecState() {
  $('#recState').textContent = Sheet.audio ? 'Suara siap ✓' : 'Belum ada suara';
  $('#recPlay').classList.toggle('hidden', !Sheet.audio);
}
function closeSheet() { Rec.stop(true); $('#sheet').classList.add('hidden'); }
$('#sheetCancel').addEventListener('click', closeSheet);
$('#recPlay').addEventListener('click', () => Sheet.audio && playBlob(Sheet.audio));

// Foto diperkecil dulu agar hemat memori HP
$('#photoInput').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try { Sheet.photo = await shrink(f, 640); } catch { Sheet.photo = f; }
  drawSheetPhoto(); e.target.value = '';
});
function shrink(file, max) {
  return new Promise((res, rej) => {
    const img = new Image(), u = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      c.toBlob(b => b ? res(b) : rej(), 'image/jpeg', 0.85);
    };
    img.onerror = rej; img.src = u;
  });
}

const Rec = {
  mr: null, chunks: [], timer: 0, stream: null,
  async toggle() {
    if (this.mr) { this.stop(); return; }
    if (!window.MediaRecorder || !navigator.mediaDevices) { $('#recState').textContent = 'Browser ini belum bisa merekam suara'; return; }
    try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch { $('#recState').textContent = 'Mikrofon tidak diizinkan'; return; }
    stopPlayback();
    const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported?.(t));
    this.mr = new MediaRecorder(this.stream, type ? { mimeType: type } : undefined);
    this.chunks = [];
    this.mr.ondataavailable = e => e.data.size && this.chunks.push(e.data);
    this.mr.onstop = () => {
      if (!this.discard && this.chunks.length) {
        Sheet.audio = new Blob(this.chunks, { type: this.mr?.mimeType || type || 'audio/webm' });
        drawRecState();
        if (!this.silent) playBlob(Sheet.audio);
      }
      this.cleanup();
    };
    this.discard = false; this.silent = false;
    this.mr.start();
    $('#recBtn').classList.add('recording');
    $('#recState').textContent = 'Merekam… bicara sekarang';
    this.timer = setTimeout(() => this.stop(), 4000);
  },
  // Selesai merekam. Promise baru selesai setelah rekaman benar-benar tersimpan di Sheet.audio
  stop(discard = false, silent = false) {
    clearTimeout(this.timer);
    if (this.mr && this.mr.state !== 'inactive') {
      this.discard = discard; this.silent = silent;
      return new Promise(res => { this.done = res; this.mr.stop(); });
    }
    this.cleanup();
    return Promise.resolve();
  },
  cleanup() {
    if (this.stream) this.stream.getTracks().forEach(t => t.stop());
    this.stream = null; this.mr = null;
    $('#recBtn').classList.remove('recording');
    if (this.done) { const d = this.done; this.done = null; d(); }
  }
};
$('#recBtn').addEventListener('click', () => Rec.toggle());

// Unggah file suara (mp3, m4a, wav, rekaman WhatsApp, dll.)
$('#audioInput').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  await Rec.stop(true);
  if (f.size > 5 * 1024 * 1024) { $('#recState').textContent = 'File terlalu besar (maks 5 MB)'; return; }
  const test = new Audio(URL.createObjectURL(f));
  const ok = await new Promise(res => { test.onloadedmetadata = () => res(true); test.onerror = () => res(false); setTimeout(() => res(true), 3000); });
  URL.revokeObjectURL(test.src);
  if (!ok) { $('#recState').textContent = 'Format suara tidak didukung HP ini'; return; }
  Sheet.audio = f; drawRecState(); playBlob(f);
});

$('#sheetSave').addEventListener('click', async () => {
  await Rec.stop(false, true);   // tunggu rekaman yang masih berjalan sampai tersimpan
  if (Sheet.mode === 'family') {
    const name = $('#nameInput').value.trim();
    if (!name) { $('#nameInput').focus(); return; }
    await DB.put({ id: Sheet.card?.id || 'fam:' + Date.now(), kind: 'family', name, photo: Sheet.photo, audio: Sheet.audio, created: Sheet.card?.created || Date.now() });
  } else {
    if (!Sheet.audio) { $('#recState').textContent = 'Rekam atau unggah suara dulu'; return; }
    await DB.put({ ...Sheet.card, audio: Sheet.audio });
  }
  closeSheet(); renderParent();
});
$('#sheetDelete').addEventListener('click', async () => {
  const btn = $('#sheetDelete');
  if (Sheet.mode === 'family' && !btn.dataset.sure) { btn.dataset.sure = '1'; btn.textContent = 'Ketuk lagi untuk menghapus'; return; }
  delete btn.dataset.sure;
  await DB.del(Sheet.card.id);
  closeSheet(); renderParent();
});

/* ---------------- Batas waktu main ---------------- */
let sessionStart = Date.now();
setInterval(() => {
  const lim = Settings.get('limit', 10);
  if (!lim || current === 'ortu' || current === 'istirahat') return;
  if (Date.now() - sessionStart > lim * 60000) { show('istirahat', false); speak('Waktunya istirahat. Ayo main sama Mama dan Papa!'); }
}, 5000);

// Saat aplikasi ditinggal lama (≥30 menit), hitungan waktu dimulai lagi
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); Mic.stop(); }
  else if (hiddenAt && Date.now() - hiddenAt > 30 * 60000) { sessionStart = Date.now(); if (current === 'istirahat') show('home', false); }
});

/* ---------------- Mulai ---------------- */
renderStars();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
