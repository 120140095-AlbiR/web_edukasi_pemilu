import { renderHeader, renderFooter } from '../components/layout.js'
import tataCaraImage from '../assets/tata_cara.png'
import alurPemilihanImage from '../assets/alur_pemilihan.jpg'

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
      
      <h2>Cara Menggunakan Hak Suara di TPS</h2>
      <img src="${alurPemilihanImage}" alt="Alur pemilihan di TPS" class="article-image">
      <ol>
        <li>Datang ke TPS sesuai lokasi yang tercantum dalam pemberitahuan atau informasi pemilih.</li>
        <li>Serahkan identitas dan ikuti proses verifikasi identitas pemilih oleh petugas KPPS.</li>
        <li>Terima surat suara dan periksa bahwa surat suara sudah ditandatangani atau disahkan petugas.</li>
        <li>Masuk ke bilik suara dan buka surat suara tanpa memperlihatkan pilihan kepada orang lain.</li>
        <li>Coblos satu pilihan pada surat suara sesuai petunjuk yang berlaku.</li>
        <li>Lipat kembali surat suara dan masukkan ke kotak suara yang sesuai.</li>
        <li>Celupkan jari pada tinta sebagai tanda telah menggunakan hak pilih, sesuai arahan petugas.</li>
      </ol>
      <p>Jika surat suara rusak, salah menerima jenis surat suara, atau mengalami kesulitan, segera sampaikan kepada petugas KPPS sebelum memasukkannya ke kotak suara.</p>

      <h2>Suara Sah dan Tidak Sah</h2>
      <p><strong>Suara sah</strong> adalah suara yang ditandai sesuai petunjuk pada satu pilihan peserta atau calon. Tanda harus berada pada bagian yang ditentukan dan tidak menunjukkan lebih dari satu pilihan.</p>
      <p><strong>Suara tidak sah</strong> dapat terjadi apabila surat suara dicoblos pada lebih dari satu pilihan, tidak ditandai pada area pilihan, atau diberi tulisan maupun tanda lain yang membuat pilihan tidak dapat dikenali sesuai ketentuan.</p>

      <h2>Hal yang Dilarang Saat Memilih</h2>
      <ul>
        <li>Membawa atau menggunakan kamera dan telepon untuk memotret pilihan di bilik suara.</li>
        <li>Memperlihatkan pilihan kepada orang lain atau memengaruhi pemilih lain.</li>
        <li>Menerima atau memberikan uang dan imbalan untuk memengaruhi pilihan.</li>
        <li>Mengganggu ketertiban, mengintimidasi, atau mengancam pemilih dan petugas.</li>
        <li>Merusak surat suara, fasilitas TPS, atau perlengkapan pemungutan suara.</li>
      </ul>
      
      <h2>Prinsip Pelaksanaan Pemilu</h2>
      <p>Pelaksanaan pemilu dan pilkada harus mengikuti prinsip-prinsip yang menjamin keadilan, transparansi, dan akuntabilitas. Hal ini memastikan bahwa proses demokrasi berjalan dengan baik dan hasilnya dapat diterima oleh semua pihak.</p>
      <p>Prinsip-prinsip tersebut dikenal dengan singkatan LUBER JURDIL (Langsung, Umum, BEbas, Rahasia, juJUR, aDIL). Prinsip tersebut memiliki arti sebagai berikut:</p>
      <ul>
        <li><strong>Langsung:</strong> Pemilih memilih langsung tanpa perantara</li>
        <li><strong>Umum:</strong> Semua pemilih memiliki hak untuk memilih</li>
        <li><strong>Bebas:</strong> Pemilih dapat memilih calon siapapun tanpa tekanan atau pengaruh pihak lain</li>
        <li><strong>Rahasia:</strong> Pilihan pemilih tidak boleh diketahui oleh pihak lain</li>
        <li><strong>Jujur:</strong> Proses berlangsung tanpa kecurangan</li>
        <li><strong>Adil:</strong> Semua calon memiliki kesempatan yang sama</li>
      </ul>
    </article>
  </div>
</main>
${renderFooter()}
`
