/* =====================================================================
   JAVASCRIPT: dibagi per fungsi (A sampai G). Baca komentar di tiap blok.
   Script ini dimuat di bagian bawah index.html lewat <script src="js/script.js">
   ===================================================================== */

/* A. BAHASA: pilihan disimpan di browser, default Indonesia */
let lang = localStorage.getItem('lang') || 'id';
function setLang(l){
  lang = l; localStorage.setItem('lang', l);                     // simpan pilihan terakhir
  document.documentElement.lang = l;                             // beri tahu browser bahasa halaman
  document.querySelectorAll('[data-id]').forEach(el => el.textContent = el.dataset[l]); // tukar semua teks ber-data-id / data-en
  document.getElementById('langBtn').textContent = l === 'id' ? 'EN' : 'ID'; // tombol menunjukkan bahasa tujuan
  document.getElementById('fn').placeholder = l === 'id' ? 'Nama' : 'Name';
  document.getElementById('fm').placeholder = l === 'id' ? 'Pesan' : 'Message';
}
document.getElementById('langBtn').onclick = () => setLang(lang === 'id' ? 'en' : 'id');

/* B. MENU HP: buka/tutup hamburger, dan tutup otomatis setelah link diklik */
const menu = document.getElementById('menu');
document.getElementById('burger').onclick = () => menu.classList.toggle('show');
menu.onclick = () => menu.classList.remove('show');

/* C. MENU AKTIF OTOMATIS: menu disorot sesuai section yang sedang terlihat */
const links = document.querySelectorAll('.menu a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, {rootMargin:'-45% 0px -50% 0px'});                             // section dianggap aktif saat di tengah layar
document.querySelectorAll('section').forEach(s => spy.observe(s));

/* D. FILTER PROYEK: sembunyikan kartu yang data-cat-nya tidak cocok dengan tombol */
document.getElementById('filters').onclick = e => {
  const f = e.target.dataset.f; if (!f) return;                   // abaikan klik di luar tombol
  document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('on', b === e.target));
  document.querySelectorAll('.proj').forEach(p => p.classList.toggle('hide', f !== 'all' && p.dataset.cat !== f));
};

/* E. LIGHTBOX: klik gambar di kartu proyek/sertifikat = tampil besar */
const modal = document.getElementById('modal'), mimg = document.getElementById('mimg');
document.querySelectorAll('.thumb img').forEach(img => img.onclick = () => {
  mimg.src = img.src; mimg.alt = img.alt;                         // salin gambar yang diklik ke lightbox
  modal.classList.add('open');
});
modal.onclick = () => modal.classList.remove('open');             // klik di mana saja = tutup
document.onkeydown = e => { if (e.key === 'Escape') modal.classList.remove('open'); }; // tombol Esc = tutup

/* F. FORM KONTAK: membuka aplikasi email pengunjung dengan isi yang sudah terisi */
/* G. LINK PLACEHOLDER: link yang masih "ISI_LINK_..." dibuat pudar dan tidak bisa diklik.
   Begitu kamu ganti dengan link asli di index.html, otomatis aktif normal. */
document.querySelectorAll('a[href^="ISI_LINK"]').forEach(a => {
  a.classList.add('soon'); a.title = 'Link belum diisi'; a.onclick = e => e.preventDefault();
});

setLang(lang); // jalankan sekali saat halaman dibuka
