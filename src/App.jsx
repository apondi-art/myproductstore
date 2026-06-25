// src/App.jsx
import { useState } from 'react'
import './App.css'
import PageHeader from './components/PageHeader'
import ProductCard from './components/ProductCard'
import PageFooter from './components/PageFooter'

function App() {
  const [counts, setCounts] = useState([0, 0, 0, 0])

  function handleAdd(index) {
    const updated = [...counts]
    updated[index] = updated[index] + 1
    setCounts(updated)
  }

  function handleRemove(index) {
    const updated = [...counts]
    if (updated[index] > 0) {
      updated[index] = updated[index] - 1
    }
    setCounts(updated)
  }

  const totalCartCount = counts.reduce((sum, c) => sum + c, 0)

  return (
    <div className="app">
      <PageHeader
        storeName="QuinterShop"
        tagline="Your one-stop online store 🛒"
        totalCartCount={totalCartCount}
      />

      <main className="products-grid">
        <ProductCard
          name="Wireless Headphones"
          price={4500}
          category="Electronics"
          inStock={true}
          cartCount={counts[0]}
          onAdd={() => handleAdd(0)}
          onRemove={() => handleRemove(0)}
        />
        <ProductCard
          name="Running Shoes"
          price={2800}
          category="Footwear"
          inStock={true}
          cartCount={counts[1]}
          onAdd={() => handleAdd(1)}
          onRemove={() => handleRemove(1)}
        />
        <ProductCard
          name="Leather Backpack"
          price={1250}
          category="Accessories"
          inStock={false}
          cartCount={counts[2]}
          onAdd={() => handleAdd(2)}
          onRemove={() => handleRemove(2)}
        />
        <ProductCard
          name="Smartwatch"
          price={6700}
          category="Electronics"
          inStock={true}
          cartCount={counts[3]}
          onAdd={() => handleAdd(3)}
          onRemove={() => handleRemove(3)}
        />
      </main>

      <PageFooter footerText="© 2026 QuinterShop. Built with React 💙" />
    </div>
  )
}

export default App
