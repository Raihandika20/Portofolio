<script>
  import { reveal, revealList } from '../../lib/reveal.js';
  export let skills = [];

  const key = (s) => s.trim().toLowerCase();
</script>

<section id="skills" class="skills" aria-label="Keahlian">
  <h3 use:reveal>Keahlian</h3>
  <ul use:revealList={{ y: 24, scale: 0.85, stagger: 0.12, duration: 0.5 }}>
    {#each skills as s}
      <li>
        {#if key(s) === 'figma'}
          <svg viewBox="0 0 16 24" width="16" height="24" aria-hidden="true">
            <path d="M4 0h4v8H4a4 4 0 0 1 0-8z" fill="#F24E1E" />
            <path d="M8 0h4a4 4 0 0 1 0 8H8z" fill="#FF7262" />
            <path d="M4 8h4v8H4a4 4 0 0 1 0-8z" fill="#A259FF" />
            <circle cx="12" cy="12" r="4" fill="#1ABCFE" />
            <path d="M4 16h4v4a4 4 0 1 1-4-4z" fill="#0ACF83" />
          </svg>
        {:else if key(s) === 'php'}
          <svg viewBox="0 0 28 16" width="30" height="17" aria-hidden="true">
            <ellipse cx="14" cy="8" rx="13.5" ry="7.5" fill="#777BB4" />
            <text x="14" y="11.3" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-size="9" font-weight="800" fill="#111">php</text>
          </svg>
        {:else if key(s) === 'laravel'}
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <rect x="1" y="1" width="22" height="22" rx="6" fill="#FF2D20" />
            <path d="M9 6v11h7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        {:else}
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
          </svg>
        {/if}
        <span>{s}</span>
      </li>
    {/each}
  </ul>
</section>

<style>
  .skills { margin-top: 36px; }
  h3 { margin: 0 0 16px; font-size: 1.2rem; font-weight: 600; }
  ul { display: flex; flex-wrap: wrap; gap: 12px; margin: 0; padding: 0; list-style: none; }
  li { display: flex; align-items: center; gap: 10px; padding: 10px 20px; border-radius: 999px; background: rgba(7, 11, 31, .55); border: 1px solid rgba(255, 255, 255, .15); font-size: .95rem; font-weight: 600; }
  svg { flex: none; display: block; }
</style>
