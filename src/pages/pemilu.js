import { renderHeader, renderFooter } from '../components/layout.js'
import pemiluImage from '../assets/pemilu.jpeg'

document.querySelector('#app').innerHTML = `
${renderHeader()}
<main>
  <section class="page-header section section-red">
    <div class="section-inner page-header-inner">
      <div><h1>Pemilu</h1><p>Memahami pemilihan umum dan pentingnya partisipasi masyarakat</p></div>
      <img src="${pemiluImage}" alt="Ilustrasi pemilu" class="page-header-image">
    </div>
  </section>
  <div class="reading-area">
    <article class="article-content">
      <h2>Apa itu Pemilu?</h2>
      <p>Pemilihan Umum (Pemilu) adalah mekanisme demokratis di mana masyarakat memilih wakil-wakil mereka untuk menjabat di lembaga legislatif dan eksekutif. Pemilu di Indonesia dilakukan secara berkala dan melibatkan jutaan pemilih.</p>
      
      <h2>Tujuan Pemilu</h2>
      <ul>
        <li>Memilih wakil rakyat yang akan duduk di DPR dan DPRD</li>
        <li>Memilih presiden dan wakil presiden</li>
        <li>Mewujudkan kedaulatan rakyat dalam sistem demokrasi</li>
        <li>Menghasilkan pemerintahan yang lebih responsif terhadap kebutuhan masyarakat</li>
      </ul>
      
      <h2>Jenis-Jenis Pemilu</h2>
      <p><strong>Pemilu Legislatif:</strong> Memilih anggota DPR, DPRD Provinsi, dan DPRD Kabupaten/Kota.</p>
      <p><strong>Pemilu Presiden:</strong> Memilih presiden dan wakil presiden untuk memimpin negara.</p>
      
      <h2>Sejarah Pemilu Indonesia</h2>
      <p>Pemilu pertama Indonesia diadakan pada 1955, empat tahun setelah kemerdekaan. Sejak itu, Indonesia telah menyelenggarakan pemilu secara berkala, menunjukkan komitmen pada demokrasi meskipun ada tantangan berbeda di setiap periode.</p>
    </article>
  </div>
</main>
${renderFooter()}
`
