document.addEventListener('DOMContentLoaded', () => {
  tampilkanArtikel();

  const formKontak = document.getElementById('formKontak');
  const responseEl = document.getElementById('responseKontak');
  formKontak.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const pesan = document.getElementById('pesan').value.trim();
    if (!nama || !email || !pesan) {
      responseEl.textContent = "Harap isi semua kolom.";
      responseEl.style.color = "red";
    } else {
      responseEl.textContent = `Terima kasih, ${nama}! Pesan Anda telah dikirim.`;
      responseEl.style.color = "green";
      formKontak.reset();
    }
  });
});

// Contoh artikel (data statis). Kamu bisa ganti atau ambil dari API jika tersedia.
const daftarArtikel = [
  {
    judul: "Penerapan Jamban Sehat Rendah: Studi Kasus Muara Kumpeh",
    ringkasan:
      "Hanya sekitar 14% rumah tangga di Muara Kumpeh memenuhi semua kriteria jamban sehat dalam penelitian terbaru.",
    gambar:
      "https://images.unsplash.com/photo-1581091012184-7c616b222ebf",
    link: "#",
  },
  {
    judul: "Keterkaitan Air Bersih dengan Kepemilikan Jamban Sehat",
    ringkasan:
      "Penelitian di Dusun Panjing menunjukkan hubungan signifikan antara ketersediaan air bersih dan kepemilikan jamban sehat. :contentReference[oaicite:3]{index=3}",
    gambar:
      "https://images.unsplash.com/photo-1569180880417-daca094f8b54",
    link: "#",
  },
  {
    judul: "Sosialisasi Jamban Sehat di Desa Pengudang, Bintan",
    ringkasan:
      "Melalui sosialisasi, masyarakat ikut serta membangun jamban sehat dan menggunakan fasilitas yang telah dibangun. :contentReference[oaicite:4]{index=4}",
    gambar:
      "https://images.unsplash.com/photo-1592928307611-5ab4cb4aa1b6",
    link: "#",
  },
];

function tampilkanArtikel() {
  const container = document.getElementById('artikel-list');
  container.innerHTML = '';
  daftarArtikel.forEach((art) => {
    const card = document.createElement('div');
    card.className = 'artikel-card';
    card.innerHTML = `
      <img src="${art.gambar}" alt="Gambar Artikel">
      <div class="body">
        <h3>${art.judul}</h3>
        <p>${art.ringkasan}</p>
        <a href="${art.link}">Baca selengkapnya →</a>
      </div>
    `;
    container.appendChild(card);
  });
}
