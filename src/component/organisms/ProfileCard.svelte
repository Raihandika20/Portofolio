<script>
  import { reveal, typewriter } from '../../lib/reveal.js';
  export let me;
  export let initials;
  export let projectCount = 0;
  export let skillCount = 0;

  // Ikon sosmed muncul otomatis kalau datanya ada di `me` (App.svelte)
  $: socials = [
    me.instagram && { label: 'Instagram', href: `https://instagram.com/${me.instagram}`, icon: 'ig' },
    me.email && { label: 'Email', href: `mailto:${me.email}`, icon: 'mail' },
    me.whatsapp && { label: 'WhatsApp', href: `https://wa.me/${me.whatsapp}`, icon: 'wa' }
  ].filter(Boolean);
</script>

<article class="profile" aria-label="Kartu profil" use:reveal={{ x: -40, y: 0, duration: 0.9 }}>
  <div class="avatar">{#if me.avatar}<img src={me.avatar} alt="" />{:else}{initials}{/if}</div>
  <h2 use:typewriter>{me.name}</h2>
  <p class="muted">{me.tagline}</p>
  <p>{me.bio}</p>
  <div class="stats">
    <div><b>{projectCount}</b><span>Proyek</span></div>
    <div><b>{skillCount}</b><span>Keahlian</span></div>
  </div>

  <ul class="socials" aria-label="Media sosial">
    {#each socials as s}
      <li>
        <a
          href={s.href}
          aria-label={s.label}
          title={s.label}
          target={s.icon === 'mail' ? undefined : '_blank'}
          rel={s.icon === 'mail' ? undefined : 'noopener'}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            {#if s.icon === 'ig'}
              <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            {:else if s.icon === 'mail'}
              <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" />
            {:else}
              <path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6L3 21z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-1.9-1.3-2.3-2.3l.8-1-1-2L9 8.5z" />
            {/if}
          </svg>
        </a>
      </li>
    {/each}
  </ul>

</article>

<style>
  .profile { position: sticky; top: 88px; max-height: calc(100vh - 108px); border: 6px solid #1c2457; border-radius: 36px; padding: 28px 22px 28px; background: linear-gradient(180deg, var(--navy), var(--bg) 85%); overflow-x: hidden; overflow-y: auto; scrollbar-width: none; }
  .profile::-webkit-scrollbar { display: none; }
  .avatar { width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center; font-weight: 800; font-size: 1.6rem; background: var(--red); border: 4px solid var(--blue); overflow: hidden; }
  .avatar img { width: 100%; height: 100%; object-fit: cover; }
  h2 { margin: 12px 0 0; font-size: 1.2rem; }
  p { font-size: .9rem; margin: 6px 0; }
  .stats { display: flex; gap: 28px; margin: 14px 0 16px; }
  .stats b { display: block; font-size: 1.3rem; }
  .stats span { font-size: .75rem; color: var(--muted); }

  .socials { display: flex; gap: 10px; margin: 0; padding: 0; list-style: none; }
  .socials a { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; border: 1.5px solid rgba(255, 255, 255, .3); transition: background-color .15s ease, border-color .15s ease; }
  .socials a:hover { background: var(--red); border-color: var(--red); }

  /* di HP kartu tidak "nempel", ikut scroll biasa */
  @media (max-width: 760px) { .profile { position: static; max-height: none; overflow: hidden; } }
  @media (prefers-reduced-motion: reduce) { .socials a { transition: none; } }
</style>
