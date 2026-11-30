<script>
    import Heading from '../atoms/Heading.svelte';
    import Chip from '../atoms/Chip.svelte';

    export let id = '';
    export let title;
    export let badge = '';
</script>

<div class="title-row" id={id || undefined}>
    <Heading>{title}</Heading>
    {#if badge}<Chip>{badge}</Chip>{/if}
</div>

<style>
    .title-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin: 36px 0 18px; scroll-margin-top: 90px; }
</style>