import { renderHeader, renderFooter } from '../components/layout.js'
import syaratImage from '../assets/syarat.png'

document.querySelector('#app').innerHTML = `
${renderHeader()}
<main>
  <section class="page-header section section-red">
    <div class="section-inner page-header-inner">
      <div><h1>Syarat Mengikuti</h1><p>Persyaratan menjadi pemilih dan calon dalam pemilu dan pilkada</p></div>
      <img src="${syaratImage}" alt="Ilustrasi syarat mengikuti pemilu" class="page-header-image">
    </div>
  </section>
  <div class="reading-area">
    <article class="article-content">
      <h2>Syarat Menjadi Pemilih</h2>
      <ul>
        <li>Warga negara Indonesia (WNI)</li>
        <li>Berusia minimal 17 tahun atau sudah pernah kawin</li>
        <li>Terdaftar dalam daftar pemilih tetap (DPT)</li>
        <li>Sehat jasmani dan rohani (tidak sedang dipidana penjara)</li>
        <li>Hak pilih tidak dicabut berdasarkan keputusan pengadilan</li>
      </ul>

      <h2>Klasifikasi Status Pemilih</h2>
      <p>Status pemilih menunjukkan daftar tempat seorang pemilih tercatat dan menentukan layanan yang dapat digunakan saat pemungutan suara.</p>
      <ul>
        <li><strong>DPT:</strong> Pemilih yang sudah terdaftar dalam Daftar Pemilih Tetap dan dapat memilih sesuai TPS yang ditentukan.</li>
        <li><strong>DPTb:</strong> Pemilih yang terdaftar dalam DPT, tetapi mengajukan pindah memilih karena alasan tertentu dan memilih di TPS tujuan.</li>
        <li><strong>DPK:</strong> Pemilih yang memenuhi syarat, tetapi belum tercatat dalam DPT atau DPTb. Pemilih ini dapat menggunakan hak pilih sesuai ketentuan dan ketersediaan surat suara.</li>
      </ul>
      
      <h2>Syarat Menjadi Calon Anggota DPR/DPRD</h2>
      <ul>
        <li>Warga negara Indonesia berusia minimal 21 tahun</li>
        <li>Telah menyelesaikan pendidikan SD/sederajat</li>
        <li>Tidak sedang menjabat pejabat negara tertentu (harus mengundurkan diri)</li>
        <li>Memiliki surat keterangan catatan kepolisian</li>
        <li>Tidak sedang dalam percobaan atau pidana penjara</li>
        <li>Didukung oleh partai politik peserta pemilu</li>
      </ul>
      
      <h2>Syarat Menjadi Calon Presiden/Wakil Presiden</h2>
      <ul>
        <li>Warga negara Indonesia</li>
        <li>Berusia minimal 35 tahun pada saat pencalonan</li>
        <li>Telah menyelesaikan pendidikan sekolah menengah atas</li>
        <li>Memiliki surat keterangan catatan kepolisian</li>
        <li>Tidak pernah dijatuhi pidana penjara atas kejahatan yang disertai dengan ancaman pidana 5 tahun atau lebih</li>
      </ul>
      
      <h2>Syarat Menjadi Calon Gubernur/Bupati/Walikota</h2>
      <ul>
        <li>Warga negara Indonesia berusia minimal 30 tahun</li>
        <li>Telah menyelesaikan pendidikan sekolah menengah atas</li>
        <li>Bertempat tinggal di provinsi/kabupaten/kota yang bersangkutan minimal 3 tahun</li>
        <li>Memiliki surat keterangan catatan kepolisian</li>
        <li>Tidak sedang dalam percobaan atau pidana penjara</li>
      </ul>
    </article>
  </div>
</main>
${renderFooter()}
`
