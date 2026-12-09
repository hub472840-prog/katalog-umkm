import './App.css'
import ProductList from "./components/ProductList";


function App() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan produk pilihan lokal</p>
      </header>

      {/* TODO: Render komponen ProductList dan kirimkan data products lewat props */}
      <ProductList/>
    </main>
  )
}


export default App