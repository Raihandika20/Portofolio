import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'

// ===== Selalu mulai dari atas (Home) saat halaman dibuka atau di-refresh =====
const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

// 1. matikan pengembalian posisi scroll otomatis oleh browser
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

// 2. buang #design / #contact dari alamat supaya browser tidak melompat ke sana
if (location.hash) history.replaceState(null, '', location.pathname + location.search)

// 3. sebelum halaman ditutup/di-refresh, kembalikan ke atas supaya posisi yang tersimpan = 0
window.addEventListener('beforeunload', toTop)
window.addEventListener('pagehide', toTop)

// 4. pengaman: kalau browser sempat menggeser halaman setelah dimuat dan pengunjung belum
//    menyentuh apa pun, kembalikan ke atas
let touched = false
const mark = () => (touched = true)
for (const ev of ['wheel', 'touchstart', 'keydown', 'mousedown']) {
  window.addEventListener(ev, mark, { once: true, passive: true })
}
window.addEventListener('load', () => { if (!touched) toTop() })
window.addEventListener('pageshow', (e) => { if (e.persisted) toTop() })

toTop()
// ============================================================================

const app = mount(App, { target: document.getElementById('app') })

export default app
