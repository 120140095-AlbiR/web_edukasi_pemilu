import './style.css'
import { renderHeader, renderFooter } from './components/layout.js'
import introImage from './assets/intro_section.jpeg'
import pemiluImage from './assets/pemilu.jpeg'
import pilkadaImage from './assets/pilkada.jpg'
import logoKpuImage from './assets/logo_kpu.jpg'
import tataCaraImage from './assets/tata_cara.png'
import syaratImage from './assets/syarat.png'
import etikaImage from './assets/etika.png'

document.querySelector('#app').innerHTML = `
${renderHeader()}
<main>
  <section id="beranda" class="section section-red intro-section">
    <div class="section-inner intro-content">
      <div class="intro-copy">
        <p class="eyebrow">Website belajar pemilih</p>
        <h1>Mengenal Pemilu dan KPU</h1>
        <p class="intro-text">Pelajari dasar-dasar pemilu dan pilkada Indonesia melalui materi yang ringkas dan mudah dipahami.</p>
      </div>
      <img src="${introImage}" alt="Ilustrasi edukasi pemilih" class="intro-image">
    </div>
  </section>

  <div class="reading-area">
    <section class="content-section topic-card">
      <p class="section-number">01</p>
      <div>
        <h2>Pemilu</h2>
        <p class="placeholder">Memahami pengertian, tujuan, dan pentingnya pemilihan umum di Indonesia.</p>
        <a href="/pemilu.html" class="topic-link">Pelajari lebih lanjut →</a>
      </div>
      <img src="${pemiluImage}" alt="Ilustrasi pemilu" class="topic-image">
    </section>
    <section class="content-section topic-card">
      <p class="section-number">02</p>
      <div>
        <h2>Pilkada</h2>
        <p class="placeholder">Mengenal pemilihan kepala daerah dan pentingnya kepemimpinan lokal.</p>
        <a href="/pilkada.html" class="topic-link">Pelajari lebih lanjut →</a>
      </div>
      <img src="${pilkadaImage}" alt="Ilustrasi pilkada" class="topic-image">
    </section>
    <section class="content-section topic-card">
      <p class="section-number">03</p>
      <div>
        <h2>Tentang KPU</h2>
        <p class="placeholder">Mengenal perjalanan dan peran Komisi Pemilihan Umum Indonesia dalam demokrasi.</p>
        <a href="/sejarah.html" class="topic-link">Pelajari lebih lanjut →</a>
      </div>
      <img src="${logoKpuImage}" alt="Logo KPU" class="topic-image topic-image-logo">
    </section>
    <section class="content-section topic-card">
      <p class="section-number">04</p>
      <div>
        <h2>Tata Cara Pelaksanaan</h2>
        <p class="placeholder">Memahami langkah-langkah dari persiapan hingga penghitungan suara dalam pemilu dan pilkada.</p>
        <a href="/pelaksanaan.html" class="topic-link">Pelajari lebih lanjut →</a>
      </div>
      <img src="${tataCaraImage}" alt="Ilustrasi tata cara pelaksanaan" class="topic-image">
    </section>
    <section class="content-section topic-card">
      <p class="section-number">05</p>
      <div>
        <h2>Syarat Mengikuti</h2>
        <p class="placeholder">Mengetahui persyaratan menjadi pemilih dan calon dalam pemilu dan pilkada.</p>
        <a href="/syarat.html" class="topic-link">Pelajari lebih lanjut →</a>
      </div>
      <img src="${syaratImage}" alt="Ilustrasi syarat mengikuti pemilu" class="topic-image">
    </section>
    <section class="content-section topic-card">
      <p class="section-number">06</p>
      <div>
        <h2>Etika Memilih</h2>
        <p class="placeholder">Pelajari etika dalam memilih, cara menghadapi disinformasi, dan bentuk kecurangan pemilu.</p>
        <a href="/etika.html" class="topic-link">Pelajari etika →</a>
      </div>
      <img src="${etikaImage}" alt="Ilustrasi etika pemilu dan pilkada" class="topic-image">
    </section>
  </div>
</main>
${renderFooter()}
`
