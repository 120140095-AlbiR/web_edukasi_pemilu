import logoKpuImg from '../assets/logo_kpu.jpg'

export function renderHeader() {
  return `
    <header class="site-header">
      <a class="brand" href="/" aria-label="Kembali ke beranda">
        <img src="${logoKpuImg}" alt="Logo KPU" class="brand-logo">
        <span>Ruang Edukasi Pemilih</span>
      </a>
      <nav aria-label="Navigasi utama">
        <a href="/">Beranda</a>
        <a href="/pemilu.html">Pemilu</a>
        <a href="/pilkada.html">Pilkada</a>
        <a href="/sejarah.html">Sejarah KPU</a>
        <a href="/pelaksanaan.html">Pelaksanaan</a>
        <a href="/syarat.html">Syarat</a>
        <a href="/etika.html">Etika</a>
      </nav>
    </header>
  `
}

export function renderFooter() {
  return `
    <footer class="site-footer">
      <span>Ruang Edukasi Pemilih</span>
      <span>Edukasi pemilu dan pilkada untuk semua</span>
    </footer>
  `
}
