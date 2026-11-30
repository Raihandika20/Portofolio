<script>
    export let project;
</script>

<article class="card">
    {#if project.img}<img src={project.img} alt="Tampilan {project.title}" />{/if}
    <h3>{project.title}</h3>
    <p>{project.desc}</p>
    <small>{project.tech}</small>
</article>

<style>
    .card { padding: 16px; border-radius: 12px; background: rgba(7, 11, 31, .55); border: 1px solid rgba(255, 255, 255, .15); }
    img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 8px; margin-bottom: 10px; }
    h3 { margin: 0 0 6px; font-size: 1rem; }
    p { margin: 0 0 8px; font-size: .85rem; color: var(--muted); }
    small { color: #ff8f93; font-weight: 600; }
</style>