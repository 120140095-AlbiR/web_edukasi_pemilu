import { renderHeader, renderFooter } from '../components/layout.js'

document.querySelector('#app').innerHTML = `
${renderHeader()}
<main>
  <section class="page-header section section-red">
    <div class="section-inner">
      <h1>Kuis Edukasi</h1>
      <p>Uji pemahaman Anda tentang KPU, pemilu, dan pilkada</p>
    </div>
  </section>
  <div class="reading-area">
    <section class="quiz-container">
      <p>Kuis akan segera tersedia. Silakan kembali ke beranda untuk informasi lebih lanjut.</p>
      <a href="/" class="primary-link">Kembali ke Beranda</a>
    </section>
  </div>
</main>
${renderFooter()}
`
