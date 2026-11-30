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
 */
export function reveal(node, { x = 0, y = 40, delay = 0, duration = 0.7 } = {}) {
  if (reduceMotion()) return {};

  const tween = gsap.from(node, {
    x,
    y,
    opacity: 0,
    duration,
    delay,
    ease: 'power2.out',
    clearProps: 'transform,opacity', // bersihkan sisa style setelah animasi selesai
    scrollTrigger: { trigger: node, start: 'top 88%', once: true }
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
 * Pemakaian: <ul use:revealList> atau <ul use:revealList={{ stagger: 0.2 }}>
 */
export function revealList(node, { y = 40, stagger = 0.15, duration = 0.7 } = {}) {
  if (reduceMotion()) return {};

  const tween = gsap.from(node.children, {
    y,
    opacity: 0,
    duration,
    stagger,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
    scrollTrigger: { trigger: node, start: 'top 88%', once: true }
  });

  return {
    destroy() {
      tween.scrollTrigger?.kill();
      tween.kill();
    }
  };
}
