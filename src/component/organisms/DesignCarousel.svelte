<script>
    import { createEventDispatcher } from 'svelte';

    export let gallery = [];
    const dispatch = createEventDispatcher();
    let scroller;
    const slide = (dir) => scroller.scrollBy({ left: dir * 280, behavior: 'smooth' });
</script>

<section id="design" class="design" aria-label="Web and UI Design">
    <div class="head">
        <h3>Web <em>and</em> UI Design</h3>
        <p>- Dibuat dengan Svelte -</p>
    </div>

    <div class="carousel">
        <button class="arrow left" on:click={() => slide(-1)} aria-label="Geser ke kiri">‹</button>
        <div class="track" bind:this={scroller}>
            {#each gallery as g}
                <button class="tile" on:click={() => dispatch('select', g)} aria-label="Perbesar {g.label}">{#if g.img}<img src={g.img} alt="" />{:else}{g.label}{/if}</button>
            {/each}
        </div>
        <button class="arrow right" on:click={() => slide(1)} aria-label="Geser ke kanan">›</button>
    </div>
</section>

<style>
    .design { margin-top: 36px; }
    .head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px 16px; flex-wrap: wrap; margin-bottom: 16px; }
    h3 { margin: 0; font-size: 1.2rem; font-weight: 600; }
    h3 em { font-style: normal; color: var(--red); }
    .head p { margin: 0; font-size: .85rem; color: var(--muted); }
    .carousel { position: relative; padding: 18px; border-radius: 20px; background: linear-gradient(180deg, var(--red-dark), var(--navy) 60%, var(--bg)); }
    .track { display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 4px; scrollbar-width: none; }
    .track::-webkit-scrollbar { display: none; }
    .tile { flex: 0 0 min(220px, 60%); aspect-ratio: 1; scroll-snap-align: start; display: grid; place-items: center; border-radius: 12px; background: rgba(7, 11, 31, .6); border: 1px solid rgba(255, 255, 255, .2); font-weight: 600; overflow: hidden; padding: 0; font: inherit; color: inherit; cursor: zoom-in; }
    .tile:hover { border-color: var(--red); }
    .tile img { width: 100%; height: 100%; object-fit: cover; }
    .arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 52px; height: 52px; border: 0; border-radius: 50%; background: #fff; color: var(--bg); font-size: 2rem; line-height: 1; cursor: pointer; z-index: 2; }
    .arrow.left { left: -8px; }
    .arrow.right { right: -8px; }
    .arrow:hover { background: var(--red); color: #fff; }
</style>
