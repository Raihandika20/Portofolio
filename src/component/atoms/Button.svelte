<script>
    export let href;
    export let variant = 'solid';   // 'solid' atau 'outline'
    export let external = false;    // true = buka di tab baru
</script>

<a {href} class="pill" class:outline={variant === 'outline'}
    target={external ? '_blank' : undefined}
    rel={external ? 'noopener' : undefined}><slot />
</a>

<style>
    .pill { display: inline-block; padding: 10px 22px; border-radius: 999px; background: var(--blue); font-weight: 600; font-size: .9rem; border: 2px solid var(--blue); }
    .pill.outline { background: transparent; border-color: var(--red); }
    .pill:hover { background: var(--red); border-color: var(--red); }
</style>