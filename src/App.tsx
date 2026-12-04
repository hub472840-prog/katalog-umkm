
import MerchantList from './components/Merchantlist';
import { merchants } from './data/merchant';

function App() {
  return (
    <main className="app-container">
      <header className="hero">
        <span className="hero-label">UMKM DIRECTORY</span>
        <h1>Direktori Mitra UMKM</h1>
        <p>
          Temukan toko dan mitra UMKM terpercaya di sekitar Anda.
          Lihat status toko, rating, dan promo menarik.
        </p>
      </header>

      <section className="directory-section">
        <div className="section-heading">
          <span className="section-label">OUR PARTNERS</span>
          <h2>Daftar Mitra Kami</h2>
          <p>Pilihan toko UMKM untuk kebutuhan Anda.</p>
        </div>

        <MerchantList merchants={merchants} />
      </section>

      <footer className="app-footer">
        <p>© 2026 Direktori Mitra UMKM. Semua hak dilindungi.</p>
      </footer>
    </main>
  );
}

export default App;

