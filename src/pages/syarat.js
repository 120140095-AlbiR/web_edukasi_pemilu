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
