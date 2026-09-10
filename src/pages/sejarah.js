import { renderHeader, renderFooter } from '../components/layout.js'
import logoKpuImage from '../assets/logo_kpu.jpg'

document.querySelector('#app').innerHTML = `
${renderHeader()}
<main>
  <section class="page-header section section-red">
    <div class="section-inner page-header-inner">
      <div><h1>Tentang KPU</h1><p>Mengenal apa itu Komisi Pemilihan Umum Indonesia</p></div>
      <img src="${logoKpuImage}" alt="Logo KPU" class="page-header-image page-header-logo">
    </div>
  </section>
  <div class="reading-area">
    <article class="article-content">
      <h2>Apa itu KPU?</h2>
      <p>Komisi Pemilihan Umum atau sering disingkat KPU adalah lembaga negara independen yang bertanggung jawab menyelenggarakan pemilihan umum di Indonesia. KPU didirikan untuk memastikan jalannya pemilu yang jujur, adil, dan terpercaya.</p>
      
      <h2>Sejarah Pembentukan</h2>
      <p>KPU pertama kali dibentuk pada tahun 1955 untuk menyelenggarakan pemilihan umum pertama di Indonesia setelah kemerdekaan. Sejak saat itu, KPU terus berkembang dan menyempurnakan sistem pemilu Indonesia.</p>
      
      <h2>Peran dan Fungsi KPU</h2>
      <ul>
        <li>Menyelenggarakan pemilihan umum yang jujur dan adil</li>
        <li>Melakukan sosialisasi pemilu kepada masyarakat</li>
        <li>Merekrut dan melatih penyelenggara pemilu di daerah</li>
        <li>Menjaga integritas proses pemilihan dari awal hingga akhir</li>
        <li>Menyelesaikan perselisihan pemilu sesuai peraturan</li>
      </ul>

      <h2>Tugas KPU pada Masa Pemilihan</h2>
      <p>Selama masa pemilihan, KPU bertugas menyiapkan dan menjalankan seluruh tahapan pemilu sesuai jadwal dan peraturan yang berlaku.</p>
      <ul>
        <li>Menetapkan jadwal, tahapan, dan program pemilihan.</li>
        <li>Memutakhirkan data pemilih dan menetapkan daftar pemilih.</li>
        <li>Menerima serta memverifikasi peserta dan calon.</li>
        <li>Menyiapkan logistik, tempat pemungutan suara, dan petugas.</li>
        <li>Menyelenggarakan pemungutan, penghitungan, dan rekapitulasi suara.</li>
        <li>Menetapkan serta mengumumkan hasil pemilihan.</li>
      </ul>

      <h2>Tugas KPU di Luar Masa Pemilihan</h2>
      <p>Di luar masa pemilihan, KPU tetap menjalankan tugas kelembagaan agar penyelenggaraan pemilu berikutnya siap, tertib, dan dapat dipercaya.</p>
      <ul>
        <li>Melakukan pendidikan pemilih dan sosialisasi demokrasi.</li>
        <li>Memelihara serta memperbarui data pemilih secara berkelanjutan.</li>
        <li>Mengevaluasi pelaksanaan pemilihan dan menyusun laporan.</li>
        <li>Meningkatkan kapasitas dan profesionalitas penyelenggara pemilu.</li>
        <li>Menjaga arsip, dokumentasi, dan informasi kepemiluan.</li>
        <li>Menyiapkan perencanaan untuk tahapan pemilihan berikutnya.</li>
      </ul>
      
      <h2>Struktur Organisasi KPU</h2>
      <p>KPU memiliki struktur organisasi yang tersentralisasi di pusat dan terdistribusi ke provinsi, kabupaten, hingga tingkat kecamatan. Hal ini memastikan bahwa proses pemilu dapat diselenggarakan secara merata di seluruh wilayah Indonesia.</p>
    </article>
  </div>
</main>
${renderFooter()}
`
