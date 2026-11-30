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

/**
 * Muncul (fade + geser) saat elemen masuk layar.
 * Pemakaian: <div use:reveal> atau <div use:reveal={{ y: 60, x: 0, delay: 0.2 }}>
 * replay: true = hilang lagi saat di-scroll ke atas, muncul lagi saat di-scroll ke bawah
 */
export function reveal(node, { x = 0, y = 40, delay = 0, duration = 0.7, replay = false } = {}) {
  if (reduceMotion()) return {};

  const tween = gsap.from(node, {
    x,
    y,
    opacity: 0,
    duration,
    delay,
    ease: 'power2.out',
    ...(replay ? {} : { clearProps: 'transform,opacity' }), // bersihkan sisa style (hanya kalau tidak replay)
    scrollTrigger: replay
      ? { trigger: node, start: 'top 88%', toggleActions: 'play none none reverse' }
      : { trigger: node, start: 'top 88%', once: true }
  });

  return {
    destroy() {
      tween.scrollTrigger?.kill();
      tween.kill();
    }
  };
}

/**
 * Anak-anak langsung dari elemen muncul bergantian (stagger).
 * Pemakaian: <ul use:revealList> atau <ul use:revealList={{ stagger: 0.2, replay: false }}>
 * replay (default true): hilang lagi saat di-scroll ke atas, muncul lagi saat di-scroll ke bawah
 */
export function revealList(node, { y = 40, stagger = 0.15, duration = 0.7, replay = true } = {}) {
  if (reduceMotion()) return {};

  const tween = gsap.from(node.children, {
    y,
    opacity: 0,
    duration,
    stagger,
    ease: 'power2.out',
    ...(replay ? {} : { clearProps: 'transform,opacity' }),
    scrollTrigger: replay
      ? { trigger: node, start: 'top 88%', toggleActions: 'play none none reverse' }
      : { trigger: node, start: 'top 88%', once: true }
  });

  return {
    destroy() {
      tween.scrollTrigger?.kill();
      tween.kill();
    }
  };
}
