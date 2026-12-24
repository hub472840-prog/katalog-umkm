// src/App.tsx
import { Routes, Route, Link } from 'react-router-dom'
import ProductsPage from './pages/productpages'
import MerchantPage from './pages/MerchantPage.tsx'
import ProductDetailPage from './pages/ProductDetailPage'
 

// Komponen mini contoh untuk memahami rute statis
function AboutPage() {
  return (
    <div>
      <h2>Tentang Mini Katalog UMKM</h2>
      <p>Aplikasi kurasi produk lokal karya pengusaha UMKM Nusantara.</p>
      <Link to="/">← Kembali ke Beranda</Link>
    </div>
  )
}

function App() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1>Katalog UMKM Nusantara</h1>
        <nav style={{ display: 'flex', gap: '16px' }}>
          <Link to="/">Daftar Produk</Link>
          <Link to="/about">Tentang Kami</Link>
          <Link to="/merchant">Daftar UMKM</Link>
        </nav>
      </header>

      {/* TODO: Definisikan rute menggunakan Routes dan Route */}
      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/merchant" element={<MerchantPage />} />
        <Route path="*" element={<p>Halaman tidak ditemukan. <Link to="/">Kembali ke Katalog</Link></p>} />
        {/* Rute detail berparameter :id akan kita pasang di sesi berikutnya */}
      </Routes>
    </main>
  )
}

export default App