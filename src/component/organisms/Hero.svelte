<script lang="ts">
    import Button from '../atoms/Button.svelte';
    import Chip from '../atoms/Chip.svelte';
    import Heading from '../atoms/Heading.svelte';
    import Tag from '../atoms/Tag.svelte';

    export let me;
    export let initials;
</script>

<section id="home" class="wrap hero">
    <div class="hero-card">
        <div class="photo">
        {#if me.photo}
            <img src={me.photo} alt="Foto {me.name}" />
        {:else}
            <span aria-hidden="true">{initials}</span>
        {/if}
        </div>
        <h1>{me.role}.</h1>
        <p class="sub">{me.name}</p>
        <a class="pill" href="#project">My Journey ↓</a>
    </div>
</section>

<style>
    .hero { margin-top: 140px; }
    .hero-card {
        position: relative; width: 100%; min-height: 340px; padding: 32px 32px 32px 240px;
        display: flex; flex-direction: column; justify-content: center; align-items: flex-start;
        clip-path: inset(-160px 0 0 0 round 0 0 22px 22px);
        border-radius: 22px; background: linear-gradient(135deg, var(--red), var(--red-dark) 55%, var(--navy));
    }
    h1 { margin: 0; font-size: clamp(1.7rem, 4.2vw, 2.9rem); font-weight: 800; letter-spacing: -.03em; line-height: 1.05; }
    .sub { margin: 4px 0 18px; font-size: 1.1rem; }
    .photo { position: absolute; left: 14px; bottom: 0; z-index: 1; height: 100%; aspect-ratio: 386 / 640; display: grid; place-items: end center; }
    .photo img { width: 100%; height: 100%; object-fit: contain; object-position: bottom; display: block; }
    .photo span { font-size: 4rem; font-weight: 800; width: 100%; height: 70%; display: grid; place-items: center; border-radius: 22px; background: linear-gradient(160deg, var(--blue), var(--navy)); }

    @media (max-width: 760px) {
        .hero { margin-top: 160px; }
        .hero-card { padding: 230px 24px 28px; min-height: 0; }
        .photo { left: 50%; transform: translateX(-50%); top: -70px; bottom: auto; height: 290px; }
    }
</style>