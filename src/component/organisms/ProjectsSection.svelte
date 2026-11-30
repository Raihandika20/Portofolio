<script>
  import { reveal, revealList } from '../../lib/reveal.js';
  import SectionTitle from '../molecules/SectionTittle.svelte';
  import DesignSection from './DesignSection.svelte';
  import SkillsList from './SkillsList.svelte';

  export let owner;
  export let projects = [];
  export let gallery = [];
  export let skills = [];
</script>

<div class="side">
  <div use:reveal={{ x: 40, y: 0, introDelay: 0.6 }}>
    <SectionTitle id="project" title="Web Projects" badge="Siswa SMK" />
  </div>

  <div class="panel" use:reveal={{ y: 50, duration: 0.8, introDelay: 0.8 }}>
    <p class="by" use:reveal={{ y: 20, introDelay: 1.2 }}>karya by {owner}</p>
    <h3 class="exp-title" use:reveal={{ y: 20, introDelay: 1.4 }}>work experience</h3>
    <ul class="experience" use:revealList={{ introDelay: 1.6 }}>
      {#each projects as p}
        <li class="exp-card" class:no-img={!p.img}>
          <div class="exp-text">
            <h4>{p.title}</h4>
            <p>{p.desc}</p>
            {#if p.tech}<small>{p.tech}</small>{/if}
          </div>
          {#if p.img}
            <img src={p.img} alt="Tampilan {p.title}" loading="lazy" />
          {/if}
        </li>
      {/each}
    </ul>

    <DesignSection {gallery} on:select />

    <SkillsList {skills} />
  </div>
</div>

<style>
  .side :global(.title-row) { margin-top: 0; }
  .panel { padding: 24px; border-radius: 20px; background: linear-gradient(180deg, var(--blue), var(--navy) 60%, var(--bg)); }
  .by { margin: 0 0 18px; padding: 8px; text-align: center; border-radius: 10px; background: var(--bg); font-size: .9rem; }

  .exp-title { margin: 28px 0 16px; font-size: 1.2rem; font-weight: 600; }
  .experience { display: grid; gap: 14px; margin: 0; padding: 0; list-style: none; }
  .exp-card { display: grid; grid-template-columns: 1fr minmax(0, 46%); gap: 20px; align-items: center; padding: 18px; border-radius: 14px; background: rgba(7, 11, 31, .55); border: 1px solid rgba(255, 255, 255, .15); }
  .exp-card.no-img { grid-template-columns: 1fr; }
  .exp-text h4 { margin: 0 0 6px; font-size: 1.05rem; }
  .exp-text p { margin: 0 0 10px; font-size: .88rem; color: var(--muted); }
  .exp-text small { color: #ff8f93; font-weight: 600; }
  .exp-card img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 10px; }

  @media (max-width: 560px) {
    .exp-card { grid-template-columns: 1fr; }
  }
</style>
