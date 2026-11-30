<script>
  import { reveal, revealList } from '../../lib/reveal.js';
  import { createEventDispatcher } from 'svelte';

  export let gallery = [];
  const dispatch = createEventDispatcher();
</script>

<section id="design" class="design" aria-label="Web and UI Design">
  <div class="head" use:reveal>
    <h3>Web <em>and</em> UI Design</h3>
    <p>- Dibuat dengan Figma -</p>
  </div>

  <ul class="list" use:revealList>
    {#each gallery as g}
      <li class="card" class:no-img={!g.img}>
        <div class="text">
          <h4>{g.title ?? g.label}</h4>
          {#if g.desc}<p>{g.desc}</p>{/if}
          {#if g.tech}<small>{g.tech}</small>{/if}
        </div>
        {#if g.img}
          <button class="shot" on:click={() => dispatch('select', g)} aria-label="Perbesar {g.title ?? g.label}">
            <img src={g.img} alt="Desain {g.title ?? g.label}" loading="lazy" />
          </button>
        {/if}
      </li>
    {/each}
  </ul>
</section>

<style>
  .design { margin-top: 36px; }
  .head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px 16px; flex-wrap: wrap; margin-bottom: 16px; }
  h3 { margin: 0; font-size: 1.2rem; font-weight: 600; }
  h3 em { font-style: normal; color: var(--red); }
  .head p { margin: 0; font-size: .85rem; color: var(--muted); }

  .list { display: grid; gap: 14px; margin: 0; padding: 0; list-style: none; }
  .card { display: grid; grid-template-columns: 1fr minmax(0, 46%); gap: 20px; align-items: center; padding: 18px; border-radius: 14px; background: rgba(7, 11, 31, .55); border: 1px solid rgba(255, 255, 255, .15); }
  .card.no-img { grid-template-columns: 1fr; }
  .text h4 { margin: 0 0 6px; font-size: 1.05rem; }
  .text p { margin: 0 0 10px; font-size: .88rem; color: var(--muted); }
  .text small { color: #ff8f93; font-weight: 600; }

  .shot { display: block; width: 100%; padding: 0; border: 1px solid rgba(255, 255, 255, .2); border-radius: 10px; overflow: hidden; background: none; cursor: zoom-in; }
  .shot:hover { border-color: var(--red); }
  .shot img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; }

  @media (max-width: 560px) {
    .card { grid-template-columns: 1fr; }
  }
</style>
