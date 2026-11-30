<script>
    import { onMount } from 'svelte';
    import { revealList } from '../../lib/reveal.js';
    import Button from '../atoms/Button.svelte';
    import Chip from '../atoms/Chip.svelte';
    import Heading from '../atoms/Heading.svelte';
    import Tag from '../atoms/Tag.svelte';

    export let nav = [];

    let hidden = false;
    let scrolled = false;
    let lastY = 0;
    let activeIndex = 0;

    const THRESHOLD = 10;
    const HIDE_AFTER = 80;

    // tandai menu sesuai bagian halaman yang sedang dilihat
    function updateActive() {
        let idx = 0;
        nav.forEach(([, href], i) => {
            const el = document.querySelector(href);
            if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) idx = i;
        });
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        activeIndex = atBottom ? nav.length - 1 : idx;
    }

    onMount(updateActive);

    function handleScroll() {
        const y = Math.max(window.scrollY, 0);
        scrolled = y > 20;
        updateActive();
        if (Math.abs(y - lastY) < THRESHOLD) return;
        hidden = y > lastY && y > HIDE_AFTER;
        lastY = y;
    }
</script>

<svelte:window on:scroll={handleScroll} />

<header class="top" class:hidden class:scrolled>
  <nav class="wrap" aria-label="Menu utama" use:revealList={{ y: -20, stagger: 0.1, duration: 0.5, replay: false }}>
    {#each nav as [label, href], i}
      <a {href} class:active={i === activeIndex}>{label}</a>
    {/each}
  </nav>
</header>

<style>
  .top { position: fixed; top: 0; left: 0; width: 100%; z-index: 40; padding: 20px 0; transition: transform .3s ease, background-color .3s ease; }
  .top.scrolled { background: rgba(7, 11, 31, .85); backdrop-filter: blur(8px); }
  .top.hidden { transform: translateY(-100%); }
  .top:focus-within { transform: none; }
  nav { display: flex; justify-content: flex-end; gap: 28px; flex-wrap: wrap; }
  a { font-size: .85rem; padding-bottom: 4px; border-bottom: 2px solid transparent; transition: color .2s ease, border-color .2s ease; }
  a:hover { color: var(--red); }
  a.active { color: var(--red); border-color: var(--red); }
  @media (prefers-reduced-motion: reduce) { .top, a { transition: none; } }
</style>