<script>
    import { reveal } from '../../lib/reveal.js';
    let { me, initials } = $props();
</script>

<section id="contact" class="wrap cta">
    <div class="cta-card">
        <div class="photo">
            {#if me.photo}
                <img src={me.photo} alt="Foto {me.name}" use:reveal={{ y: 80, duration: 0.9, replay: true }} />
            {:else}
                <span aria-hidden="true">{initials}</span>
            {/if}
        </div>
        <div class="copy" use:reveal={{ x: 40, y: 0, delay: 0.15, replay: true }}>
            <h2>Tertarik bekerja sama?</h2>
            <p>Ceritakan idemu, aku siap bantu mewujudkannya.</p>
            <div class="actions">
                <a class="btn primary" href="mailto:{me.email}">Kirim Email</a>
                <a class="btn ghost" href="https://instagram.com/{me.instagram}" target="_blank" rel="noopener">Instagram</a>
            </div>
        </div>
    </div>
</section>

<style>
    .cta { margin-top: 180px; }
    .cta-card {
        position: relative; width: 100%; min-height: 340px; padding: 32px 32px 32px 260px;
        display: flex; align-items: center;
        clip-path: inset(-160px 0 0 0 round 0 0 22px 22px);
        border-radius: 22px; background: linear-gradient(135deg, var(--red), var(--red-dark) 55%, var(--navy));
    }
    h2 { margin: 0; font-size: clamp(1.7rem, 4.2vw, 2.9rem); font-weight: 800; letter-spacing: -.03em; line-height: 1.05; }
    p { margin: 10px 0 24px; font-size: 1.05rem; max-width: 44ch; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; }
    .btn { padding: 13px 26px; border-radius: 999px; font-weight: 600; border: 2px solid #fff; transition: transform .15s ease, background-color .15s ease; }
    .btn:hover { transform: translateY(-2px); }
    .primary { background: #fff; color: var(--bg); }
    .ghost { color: #fff; }
    .ghost:hover { background: rgba(255, 255, 255, .14); }

    .photo { position: absolute; left: 14px; bottom: 0; z-index: 1; height: 100%; aspect-ratio: 386 / 640; display: block; }
    .photo img { width: 100%; height: 100%; max-width: 100%; max-height: 100%; object-fit: contain; object-position: bottom; display: block; }
    .photo span { font-size: 4rem; font-weight: 800; width: 100%; height: 70%; display: grid; place-items: center; border-radius: 22px; background: linear-gradient(160deg, var(--blue), var(--navy)); }

    @media (max-width: 760px) {
        .cta { margin-top: 200px; }
        .cta-card { padding: 230px 24px 28px; min-height: 0; }
        .photo { left: 50%; transform: translateX(-50%); top: -70px; bottom: auto; height: 290px; }
    }
    @media (prefers-reduced-motion: reduce) { .btn { transition: none; } .btn:hover { transform: none; } }
</style>
