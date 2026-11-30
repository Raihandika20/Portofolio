<script>
    import Button from '../atoms/Button.svelte';
    import Chip from '../atoms/Chip.svelte';
    import Heading from '../atoms/Heading.svelte';
    import Tag from '../atoms/Tag.svelte';

    export let nav = [];

    let hidden = false;
    let scrolled = false;
    let lastY = 0;

    const THRESHOLD = 10;
    const HIDE_AFTER = 80;

    function handleScroll() {
        const y = Math.max(window.scrollY, 0);
        scrolled = y > 20;
        if (Math.abs(y - lastY) < THRESHOLD) return;
        hidden = y > lastY && y > HIDE_AFTER;
        lastY = y;
    }
</script>

<svelte:window on:scroll={handleScroll} />

<header class="top" class:hidden class:scrolled>
  <nav class="wrap" aria-label="Menu utama">
    {#each nav as [label, href], i}
      <a {href} class:active={i === 0}>{label}</a>
    {/each}
  </nav>
</header>

<style>
  .top { position: fixed; top: 0; left: 0; width: 100%; z-index: 40; padding: 20px 0; transition: transform .3s ease, background-color .3s ease; }
  .top.scrolled { background: rgba(7, 11, 31, .85); backdrop-filter: blur(8px); }
  .top.hidden { transform: translateY(-100%); }
  .top:focus-within { transform: none; }
  nav { display: flex; justify-content: flex-end; gap: 28px; flex-wrap: wrap; }
  a { font-size: .85rem; padding-bottom: 4px; border-bottom: 2px solid transparent; }
  a.active { color: var(--red); border-color: var(--red); }
  @media (prefers-reduced-motion: reduce) { .top { transition: none; } }
</style>