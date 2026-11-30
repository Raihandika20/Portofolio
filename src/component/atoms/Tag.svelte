<script>
    export let hot = false;
</script>

<span class="tag" class:hot><slot /></span>

<style>
    .tag { padding: 8px 40px; border: 2px solid var(--ink); border-radius: 999px; font-size: .95rem; }
    .tag.hot { background: var(--red); border-color: var(--red); }
</style>