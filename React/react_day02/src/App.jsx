import React from 'react'
import Navbar from './components/navbar'
import Footer from './components/footer'
import ProductCard from './components/productCard'
import './App.css'

const products = [
  {
    id: 'sneakers',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    productName: 'Everyday Sneakers',
    productDescription: 'Lightweight comfort with a bold, versatile look.',
    productPrice: '$100',
    category: 'Footwear',
    badge: 'Bestseller',
  },
  {
    id: 'backpack',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    productName: 'City Backpack',
    productDescription: 'A practical everyday bag with room for all your essentials.',
    productPrice: '$75',
    category: 'Accessories',
    badge: 'Popular',
  },
  {
    id: 'watch',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    productName: 'Classic Watch',
    productDescription: 'A clean, timeless design that works for every occasion.',
    productPrice: '$120',
    category: 'Accessories',
    badge: 'Featured',
  },
  {
    id: 'headphones',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    productName: 'Studio Headphones',
    productDescription: 'Enjoy rich, detailed sound wherever you go.',
    productPrice: '$90',
    category: 'Electronics',
    badge: 'New',
  },
]

const App = () => {
  return (
    <div className="app">
      <Navbar />

      <main className="product-page">
        
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
       
      </main>

      <Footer />
    </div>
  )
}

export default App
