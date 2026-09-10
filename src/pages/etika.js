import { renderHeader, renderFooter } from '../components/layout.js'
import etikaImage from '../assets/etika.png'

document.querySelector('#app').innerHTML = `
${renderHeader()}
<main>
  <section class="page-header section section-red">
    <div class="section-inner page-header-inner">
      <div><h1>Etika Memilih</h1><p>Menjadi pemilih yang bertanggung jawab dan menjaga demokrasi tetap sehat</p></div>
      <img src="${etikaImage}" alt="Ilustrasi etika memilih" class="page-header-image">
    </div>
  </section>
  <div class="reading-area">
    <article class="article-content ethics-content">
      <h2>Etika dalam Memilih</h2>
      <p>Etika dalam memilih berarti menggunakan hak suara secara bertanggung jawab, bebas dari tekanan, dan berdasarkan informasi yang dapat dipercaya.</p>
      <ul>
        <li>Kenali visi, misi, program, dan rekam jejak peserta pemilu.</li>
        <li>Gunakan hak pilih tanpa paksaan, intimidasi, atau imbalan.</li>
        <li>Hormati perbedaan pilihan dan hindari ujaran kebencian.</li>
        <li>Jangan menjual atau menyalahgunakan hak suara.</li>
      </ul>

      <h2>Waspada Disinformasi</h2>
      <p>Disinformasi adalah informasi yang salah atau menyesatkan dan dapat memengaruhi pilihan masyarakat. Sebelum mempercayai atau membagikan informasi, lakukan pemeriksaan sederhana.</p>
      <ul>
        <li>Periksa sumber, tanggal, dan penulis informasi.</li>
        <li>Bandingkan dengan sumber resmi dan media tepercaya.</li>
        <li>Waspadai judul provokatif, potongan video, dan pesan berantai.</li>
        <li>Jangan membagikan informasi yang belum terbukti benar.</li>
      </ul>

      <h2>Kenali Kecurangan Pemilu dan Pilkada</h2>
      <p>Kecurangan adalah tindakan yang melanggar aturan dan dapat merusak keadilan pemilu atau pilkada. Masyarakat perlu mengenalinya dan melaporkan dugaan pelanggaran melalui saluran resmi.</p>
      <ul>
        <li>Politik uang atau pemberian imbalan untuk memengaruhi pilihan.</li>
        <li>Intimidasi, ancaman, atau tekanan kepada pemilih.</li>
        <li>Pemalsuan, pengubahan, atau penyalahgunaan data pemilih.</li>
        <li>Kampanye yang melanggar aturan atau menyebarkan fitnah.</li>
        <li>Manipulasi proses pemungutan dan penghitungan suara.</li>
      </ul>

      <h2>Mitos dan Fakta Pemilu</h2>
      <p><strong>Mitos:</strong> Satu suara tidak akan memengaruhi hasil pemilu.</p>
      <p><strong>Fakta:</strong> Setiap suara merupakan bagian dari hasil akhir dan membantu menentukan pilihan masyarakat.</p>
      <p><strong>Mitos:</strong> Informasi yang sering dibagikan pasti benar.</p>
      <p><strong>Fakta:</strong> Informasi tetap perlu diperiksa melalui sumber resmi dan media tepercaya sebelum dipercaya atau dibagikan.</p>
      <p><strong>Mitos:</strong> Politik uang adalah hal yang wajar dalam pemilu.</p>
      <p><strong>Fakta:</strong> Politik uang dapat menjadi pelanggaran dan merusak kebebasan pemilih dalam menentukan pilihan.</p>
      <p><strong>Mitos:</strong> Berbeda pilihan berarti tidak boleh berteman.</p>
      <p><strong>Fakta:</strong> Perbedaan pilihan adalah hal wajar dalam demokrasi dan harus disikapi dengan saling menghormati.</p>

      <h2>Peran Kita</h2>
      <p>Pemilih dapat membantu menjaga pemilu dengan bersikap jujur, kritis, menghormati pilihan orang lain, dan melaporkan dugaan pelanggaran kepada lembaga yang berwenang.</p>
    </article>
  </div>
</main>
${renderFooter()}
`
