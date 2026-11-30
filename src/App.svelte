<script>

  import Navbar from './component/organisms/Navbar.svelte';
  import ProfileCard from './component/organisms/ProfileCard.svelte';
  import ProjectsSection from './component/organisms/ProjectsSection.svelte';
  import CtaSection from './component/organisms/CtaSection.svelte';

  // ===== EDIT DATA DI SINI =====
  const me = {
    name: 'Muhammad Raihandika',
    role: 'Siswa SMKN 2 Guguak',
    tagline: 'Rekayasa Perangkat Lunak · Lima Puluh Kota',
    bio: 'Suka membuat website dan belajar bagaimana server berjalan. Sedang PKL di perusahaan Maxcloud.',
    email: 'muhammadraihandika5@gmail.com',
    instagram: '_han.0820',
    photo: 'foto.webp', // FOTO 1
    avatar: 'avatar.webp', // FOTO 2
    // whatsapp: '62812xxxxxxx', // opsional: isi nomor (format 62...) supaya ikon WhatsApp muncul
  };

  const projects = [
    // FOTO 3, 4, 5: screenshot proyek, contoh img: 'proyek1.jpg'. Kosong = tanpa gambar
    { title: 'Inventaris ATK Sekolah', desc: 'Aplikasi untuk mencatat in/out atk sekolah .', tech: 'Php · Laravel', img: 'project1.webp' },
    // { title: 'Nama Proyek 2', desc: 'Website yang kamu deploy sendiri.', tech: 'Svelte', img: '' },
    // { title: 'Nama Proyek 3', desc: 'Proyek sekolah atau latihan pribadi.', tech: 'PHP · MySQL', img: '' }
  ];

  const skills = ['Figma', 'Laravel', 'Php'];

  // Desain Web & UI: title, desc, tech, img. Kosongkan img = tanpa gambar
  const gallery = [
    { label: 'Desain 1', title: 'Website Anyaman Tarnyaman Jaya', desc: 'Landing page usaha kerajinan anyaman mansiang: hero, tentang, produk, testimoni, galeri, dan kontak.', tech: 'Figma · Web Design', img: 'desain1.webp' },
    // { label: 'Desain 2', title: 'Halaman Produk Anyaman', desc: 'Katalog 14 produk dalam grid rapi, lengkap dengan harga dan tombol beli.', tech: 'Figma · UI Design', img: 'desain2.webp' },
    // { label: 'Desain 3', title: 'Halaman Tentang, Visi & Misi', desc: 'Profil usaha, visi misi, produk unggulan, dan keunggulan produk dengan layout yang mudah dibaca.', tech: 'Figma · Web Design', img: 'desain3.webp' },
    // { label: 'Desain 4', title: 'Website SMKN 2 Guguak', desc: 'Desain beranda sekolah: info singkat, pintasan login, jadwal sholat, berita terbaru, dan pengumuman.', tech: 'Figma · Web Design', img: 'desain4.webp' },
    { label: 'Desain 5', title: 'Website Caffeine Corner Caffe', desc: 'Landing page kafe dengan tema gelap hangat, menampilkan menu andalan dan informasi kontak.', tech: 'Figma · Web Design', img: 'desain5.webp' }
  ];

  const nav = [
    ['Home', '#home'], ['Design', '#design'], ['Contact', '#contact']
  ];
  // ==============================

  const initials = me.name.split(' ').map((w) => w[0]).slice(0, 2).join('');

  let active = null; // item galeri yang sedang diperbesar
  const closeZoom = () => (active = null);
  const onKey = (e) => { if (e.key === 'Escape') closeZoom(); };

</script>

<Navbar {nav} />

<main id="home">
  <section id="services" class="wrap split">
    <ProfileCard {me} {initials} projectCount={projects.length} skillCount={skills.length} />
    <ProjectsSection owner={me.name} {projects} {gallery} {skills} on:select={(e) => (active = e.detail)} />
  </section>

  <CtaSection {me} {initials} />

</main>

<footer class="wrap">© 2026 {me.name}</footer>

<svelte:window on:keydown={onKey} />

{#if active}
  <div class="lightbox" role="dialog" aria-modal="true" aria-label={active.label}>
    <button class="backdrop" aria-label="Tutup gambar" on:click={closeZoom}></button>
    <figure class="zoom">
      {#if active.img}
        <img src={active.img} alt={active.label} />
      {:else}
        <div class="zoom-ph">{active.label}</div>
      {/if}
      <figcaption>{active.label}</figcaption>
    </figure>
    <button class="close" aria-label="Tutup" on:click={closeZoom}>×</button>
  </div>
{/if}