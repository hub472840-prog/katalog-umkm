import MerchantList from './components/merchantList'
import { merchants } from './data/merchant'
import ProductList from './components/ProductList'
import { products } from './data/product'
import ProductCounter from './components/ProductCounter'
import ContactForm from './components/objeck1'
import TodoList from './components/objeck2'
import UserProfile from './components/userprofile'
import Timer from './components/timer';
import './App.css'



function App() {

  return (

    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan {products.length} produk pilihan lokal</p>
      </header>

      <ProductList products={products} />

      <h2>Direktori Mitra UMKM</h2>
      <MerchantList merchants={merchants} />
      <ProductCounter />
      <ContactForm />
      <TodoList />
      <UserProfile />
      <Timer />
    </main>
  )
}

export default App