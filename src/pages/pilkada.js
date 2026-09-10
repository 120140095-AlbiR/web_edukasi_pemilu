import { renderHeader, renderFooter } from '../components/layout.js'
import pilkadaImage from '../assets/pilkada.jpg'

document.querySelector('#app').innerHTML = `
${renderHeader()}
<main>
  <section class="page-header section section-red">
    <div class="section-inner page-header-inner">
      <div><h1>Pilkada</h1><p>Mengenal pemilihan kepala daerah dan pentingnya kepemimpinan lokal</p></div>
      <img src="${pilkadaImage}" alt="Ilustrasi pilkada" class="page-header-image">
    </div>
  </section>
  <div class="reading-area">
    <article class="article-content">
      <h2>Apa itu Pilkada?</h2>
      <p>Pilihan Kepala Daerah (Pilkada) adalah pemilihan umum di tingkat lokal untuk memilih gubernur, bupati, atau walikota. Pilkada adalah manifestasi kedaulatan rakyat di tingkat daerah.</p>
      
      <h2>Tujuan Pilkada</h2>
      <ul>
        <li>Memilih pemimpin daerah yang responsif terhadap kebutuhan lokal</li>
        <li>Mewujudkan demokrasi di tingkat lokal</li>
        <li>Menghasilkan kebijakan yang lebih sesuai dengan kondisi setempat</li>
        <li>Memperkuat otonomi daerah dan pemberdayaan masyarakat lokal</li>
      </ul>
      
      <h2>Tingkatan Pilkada</h2>
      <p><strong>Pilkada Gubernur:</strong> Pemilihan gubernur di tingkat provinsi.</p>
      <p><strong>Pilkada Bupati/Walikota:</strong> Pemilihan bupati atau walikota di tingkat kabupaten atau kota.</p>

      <h2>Jenis Surat Suara Pilkada</h2>
      <p>Jenis surat suara Pilkada mengikuti jabatan kepala daerah yang dipilih di wilayah masing-masing.</p>
      <ul>
        <li>Surat suara pemilihan Gubernur dan Wakil Gubernur</li>
        <li>Surat suara pemilihan Bupati dan Wakil Bupati</li>
        <li>Surat suara pemilihan Walikota dan Wakil Walikota</li>
      </ul>
      
      <h2>Sejarah Pilkada Indonesia dan Lampung</h2>
      <p>Pilkada secara langsung dimulai tahun 2005 setelah amandemen UUD 1945. Sebelumnya, kepala daerah dipilih oleh DPRD. Perubahan ini memastikan bahwa rakyat memiliki suara langsung dalam memilih pemimpin daerah mereka.</p>
    </article>
  </div>
</main>
${renderFooter()}
`
