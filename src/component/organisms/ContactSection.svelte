<script>
    import Button from '../atoms/Button.svelte';
    import Heading from '../atoms/Heading.svelte';

    export let email;
    export let instagram;
</script>

<section id="contact" class="wrap contact">
    <Heading>Contact</Heading>
    <p>Mau ngobrol atau kerja bareng? Hubungi aku lewat:</p>
    <div class="btns">
        <Button href="https://mail.google.com/mail/?view=cm&to={email}">{email}</Button>
        <Button href="https://instagram.com/{instagram}" variant="outline" external>@{instagram}</Button>
    </div>
</section>

<style>
    .contact { padding-top: 56px; padding-bottom: 40px; }
    .contact p { color: var(--muted); }
    .btns { display: flex; gap: 12px; flex-wrap: wrap; }
</style>