import { renderHeader, renderFooter } from '../components/layout.js'
import pemiluImage from '../assets/pemilu.jpeg'
import suratSuaraPemiluImage from '../assets/surat_suara_pemilu.jpg'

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
      <p>Pemilihan Umum (Pemilu) adalah mekanisme demokratis di mana masyarakat memilih wakil-wakil mereka untuk menjabat di lembaga legislatif dan eksekutif. Pemilu di Indonesia dilakukan dalam 5 tahun sekali dan melibatkan jutaan pemilih.</p>
      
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

      <h2>Jenis Surat Suara Pemilu</h2>
      <p>Dalam pemilu, pemilih dapat menerima beberapa surat suara dengan warna atau penanda yang berbeda sesuai dengan jenis lembaga yang dipilih.
       Dibawah ini adalah jenis-jenis surat suara yang digunakan dalam pemilu.</p>
      <img src="${suratSuaraPemiluImage}" alt="Jenis surat suara pemilu" class="article-image">
      <ul>
        <li>Surat suara Presiden dan Wakil Presiden memiliki penanda berwarna abu-abu</li>
        <li>Surat suara anggota DPR memiliki penanda berwarna kuning</li>
        <li>Surat suara anggota DPD memiliki penanda berwarna merah</li>
        <li>Surat suara anggota DPRD Provinsi memiliki penanda berwarna biru</li>
        <li>Surat suara anggota DPRD Kabupaten/Kota memiliki penanda berwarna hijau</li>
      </ul>
      
      <h2>Sejarah Pemilu Indonesia</h2>
      <p>Perjalanan demokrasi elektoral di Indonesia ditandai oleh beberapa tonggak penting sejak era kemerdekaan.</p>
      <div class="election-timeline">
        <article class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <h3>Pemilu 1955: Demokrasi Parlementer</h3>
          <p class="timeline-year">1955</p>
          <p>Pemilu pertama dalam sejarah Indonesia pada masa Kabinet Burhanuddin Harahap. Digelar dua tahap: September untuk memilih 257 anggota DPR dan Desember untuk memilih 514 anggota Konstituante. Pemilu diikuti puluhan partai dan calon perseorangan dengan partisipasi pemilih melampaui 90%.</p>
        </article>
        <article class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <h3>Pemilu Era Orde Baru</h3>
          <p class="timeline-year">1971 - 1997</p>
          <p>Digelar enam kali berturut-turut pada 1971, 1977, 1982, 1987, 1992, dan 1997. Sejak 1977, peserta disederhanakan melalui fusi partai menjadi tiga kontestan: PPP, Golkar, dan PDI.</p>
        </article>
        <article class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <h3>Pemilu 1999: Fajar Reformasi</h3>
          <p class="timeline-year">1999</p>
          <p>Pemilu demokratis pertama setelah runtuhnya Orde Baru. Sistem multipartai kembali dibuka lebar dan diikuti 48 partai politik dengan pengawasan KPU yang bersifat independen non-pemerintah.</p>
        </article>
        <article class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <h3>Pemilu 2004: Pemilihan Presiden Langsung</h3>
          <p class="timeline-year">2004</p>
          <p>Rakyat untuk pertama kalinya memilih Presiden dan Wakil Presiden secara langsung melalui dua putaran. Pemilu ini juga menandai berdirinya Dewan Perwakilan Daerah (DPD RI).</p>
        </article>
        <article class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <h3>Pemilu 2019: Era Pemilu Serentak 5 Kotak</h3>
          <p class="timeline-year">2019</p>
          <p>Berdasarkan putusan Mahkamah Konstitusi, pemilihan Presiden dan pemilihan legislatif digabungkan pada hari pemungutan suara yang sama untuk memperkuat sistem presidensial dan efisiensi waktu.</p>
        </article>
        <article class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <h3>Pemilu dan Pilkada Serentak Nasional</h3>
          <p class="timeline-year">2024</p>
          <p>Penyelenggaraan pemilu serentak lima kotak di awal tahun disusul Pilkada Serentak nasional untuk memilih gubernur, bupati, dan walikota di seluruh daerah pada tahun yang sama.</p>
        </article>
      </div>
    </article>
  </div>
</main>
${renderFooter()}
`
