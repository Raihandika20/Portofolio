import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hitung ulang posisi trigger setelah semua gambar selesai dimuat
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

// true selama beberapa detik pertama setelah halaman dibuka (fase "intro")
const isIntro = () => typeof performance !== 'undefined' && performance.now() < 3000;

/**
 * Menghubungkan animasi dengan posisi scroll.
 * - delay      : jeda setiap kali animasi diputar
 * - introDelay : jeda tambahan HANYA untuk elemen yang sudah terlihat saat halaman baru dibuka
 *                (dipakai untuk urutan intro: profil dulu, lalu project). Setelah itu tidak berlaku.
 * - replay     : true = hilang lagi saat di-scroll ke atas, muncul lagi saat di-scroll ke bawah
 */
function bind(node, tween, { replay, delay, introDelay }) {
  let call = null;
  let pendingIntro = introDelay;
  let done = false;

  const st = ScrollTrigger.create({
    trigger: node,
    start: 'top 88%',
    onEnter() {
      if (!replay && done) return;
      done = true;
      call?.kill();
      const wait = delay + (pendingIntro > 0 && isIntro() ? pendingIntro : 0);
      pendingIntro = 0;
      if (wait > 0) call = gsap.delayedCall(wait, () => tween.play());
      else tween.play();
    },
    onLeaveBack() {
      if (!replay) return;
      call?.kill();
      tween.reverse();
    }
  });

  return {
    destroy() {
      call?.kill();
      st.kill();
      tween.kill();
    }
  };
}

/**
 * Muncul (fade + geser) saat elemen masuk layar.
 * Pemakaian: <div use:reveal> atau <div use:reveal={{ y: 60, x: 0, delay: 0.2, introDelay: 0.8 }}>
 */
export function reveal(
  node,
  { x = 0, y = 40, delay = 0, introDelay = 0, duration = 0.7, replay = false } = {}
) {
  if (reduceMotion()) return {};

  const tween = gsap.from(node, {
    x,
    y,
    opacity: 0,
    duration,
    ease: 'power2.out',
    paused: true,
    ...(replay ? {} : { clearProps: 'transform,opacity' }) // bersihkan sisa style (hanya kalau tidak replay)
  });

  return bind(node, tween, { replay, delay, introDelay });
}

/**
 * Anak-anak langsung dari elemen muncul bergantian (stagger).
 * Pemakaian: <ul use:revealList> atau <ul use:revealList={{ stagger: 0.2, replay: false, introDelay: 1.6 }}>
 * replay (default true): hilang lagi saat di-scroll ke atas, muncul lagi saat di-scroll ke bawah
 */
export function revealList(
  node,
  { y = 40, stagger = 0.15, duration = 0.7, replay = true, scale = 1, delay = 0, introDelay = 0 } = {}
) {
  if (reduceMotion()) return {};

  const tween = gsap.from(node.children, {
    y,
    scale,
    opacity: 0,
    duration,
    stagger,
    ease: 'power2.out',
    paused: true,
    ...(replay ? {} : { clearProps: 'transform,opacity' })
  });

  return bind(node, tween, { replay, delay, introDelay });
}

/**
 * Efek mengetik: teks muncul huruf demi huruf dengan kursor berkedip.
 * Tata letak tidak bergeser karena huruf hanya disembunyikan, bukan dihapus.
 * Pemakaian: <h2 use:typewriter>{nama}</h2> atau <h2 use:typewriter={{ speed: 0.05, delay: 0.5 }}>
 */
export function typewriter(node, { speed = 0.07, delay = 0.5 } = {}) {
  if (reduceMotion()) return {};

  const text = node.textContent;
  if (!text.trim()) return {};

  node.setAttribute('aria-label', text);
  node.textContent = '';

  // pecah jadi huruf; spasi tetap berupa spasi biasa supaya baris bisa putus normal
  const letters = [];
  for (const ch of text) {
    if (ch === ' ') {
      node.append(' ');
    } else {
      const s = document.createElement('span');
      s.textContent = ch;
      s.setAttribute('aria-hidden', 'true');
      s.style.opacity = '0';
      node.append(s);
      letters.push(s);
    }
  }

  // kursor
  const caret = document.createElement('span');
  caret.setAttribute('aria-hidden', 'true');
  caret.style.cssText = 'display:inline-block;width:0;height:1em;position:relative;vertical-align:text-bottom;';
  const bar = document.createElement('span');
  bar.style.cssText = 'position:absolute;left:2px;top:.08em;bottom:.08em;width:2px;background:currentColor;';
  caret.append(bar);
  node.insertBefore(caret, letters[0] ?? null);

  const blink = gsap.to(bar, { opacity: 0, duration: 0.45, repeat: -1, yoyo: true, ease: 'steps(1)' });

  const state = { i: 0 };
  let shown = 0;
  const tween = gsap.to(state, {
    i: letters.length,
    duration: letters.length * speed,
    delay,
    ease: 'none',
    scrollTrigger: { trigger: node, start: 'top 92%', once: true },
    onUpdate() {
      const n = Math.round(state.i);
      while (shown < n) letters[shown++].style.opacity = '1';
      // pindahkan kursor ke posisi ketikan terakhir
      if (n < letters.length) letters[n].before(caret);
      else node.append(caret);
    },
    onComplete() {
      // kursor berkedip sebentar lalu hilang
      gsap.delayedCall(2.5, () => {
        blink.kill();
        caret.remove();
      });
    }
  });

  return {
    destroy() {
      tween.scrollTrigger?.kill();
      tween.kill();
      blink.kill();
    }
  };
}
