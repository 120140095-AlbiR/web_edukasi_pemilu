import { renderHeader, renderFooter } from '../components/layout.js'
import tataCaraImage from '../assets/tata_cara.png'

document.querySelector('#app').innerHTML = `
${renderHeader()}
<main>
  <section class="page-header section section-red">
    <div class="section-inner page-header-inner">
      <div><h1>Tata Cara Pelaksanaan</h1><p>Langkah-langkah dalam menyelenggarakan pemilu dan pilkada</p></div>
      <img src="${tataCaraImage}" alt="Ilustrasi tata cara pelaksanaan" class="page-header-image">
    </div>
  </section>
  <div class="reading-area">
    <article class="article-content">
      <h2>Fase-Fase Pemilu dan Pilkada</h2>
      
      <h3>1. Persiapan</h3>
      <p>KPU melakukan persiapan yang matang termasuk verifikasi data pemilih, penetapan lokasi TPS, dan pelatihan penyelenggara pemilu.</p>
      
      <h3>2. Pendaftaran Calon</h3>
      <p>Partai politik atau individu mendaftar sebagai calon, dengan memenuhi persyaratan yang telah ditetapkan oleh KPU.</p>
      
      <h3>3. Kampanye</h3>
      <p>Calon atau partai melakukan kampanye untuk sosialisasi visi dan misi mereka kepada masyarakat selama periode yang ditentukan.</p>
      
      <h3>4. Pencoblosan</h3>
      <p>Pemilih datang ke TPS (Tempat Pemungutan Suara) pada hari pemilu dan memilih calon pilihan mereka dengan cara mencoblos atau menandai surat suara.</p>
      
      <h3>5. Penghitungan Suara</h3>
      <p>Setelah pencoblosan selesai, panitia TPS menghitung suara di hadapan pengamat dari partai dan masyarakat umum.</p>
      
      <h3>6. Rekapitulasi</h3>
      <p>Hasil dari semua TPS dikumpulkan dan direkap di tingkat kecamatan, kabupaten, dan pusat untuk menentukan pemenang.</p>
      
      <h2>Prinsip Pelaksanaan Pemilu</h2>
      <ul>
        <li><strong>Luber:</strong> Langsung, Umum, Bebas, dan Rahasia</li>
        <li><strong>Jujur:</strong> Proses berlangsung tanpa kecurangan</li>
        <li><strong>Adil:</strong> Semua calon memiliki kesempatan yang sama</li>
      </ul>
    </article>
  </div>
</main>
${renderFooter()}
`
