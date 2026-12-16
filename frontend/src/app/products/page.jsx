'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../../components/ProductCard';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:5000';
        const response = await fetch(`${API_URL}/api/products`);
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Determine categories dynamically
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category));
    return ['All', ...Array.from(cats)].filter(Boolean);
  }, [products]);

  // Filter application
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      let isCategoryMatch = categoryFilter === 'All' || product.category === categoryFilter;
      
      let isPriceMatch = true;
      if (priceFilter === 'Under $100') isPriceMatch = product.price < 100;
      if (priceFilter === '$100 - $500') isPriceMatch = product.price >= 100 && product.price <= 500;
      if (priceFilter === 'Over $500') isPriceMatch = product.price > 500;

      return isCategoryMatch && isPriceMatch;
    });
  }, [products, categoryFilter, priceFilter]);

  return (
    <div className="products-page" style={{ padding: '4rem 0', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '3rem', color: 'var(--text-dark)' }}>Our Masterpieces</h1>
          <p style={{ color: 'var(--secondary-color)', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Discover the full collection
          </p>
        </div>

        <div style={{ display: 'flex', gap: '3rem', alignItems: 'flex-start' }}>
          
          {/* Sidebar Filters */}
          <aside style={{ width: '250px', flexShrink: 0, position: 'sticky', top: '100px' }}>
            <div style={{ background: 'var(--bg-soft)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-dark)' }}>
                Filters
              </h3>
              
              <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ marginBottom: '1rem', color: 'var(--text-dark)', fontSize: '0.9rem', textTransform: 'uppercase' }}>Category</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {categories.map(cat => (
                    <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', color: 'var(--text-light)' }}>
                      <input 
                        type="radio" 
                        name="category" 
                        checked={categoryFilter === cat}
                        onChange={() => setCategoryFilter(cat)}
                        style={{ width: 'auto', margin: 0, accentColor: 'var(--secondary-color)' }}
                      />
                      {cat}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ marginBottom: '1rem', color: 'var(--text-dark)', fontSize: '0.9rem', textTransform: 'uppercase' }}>Price Range</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {['All', 'Under $100', '$100 - $500', 'Over $500'].map(range => (
                    <label key={range} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', color: 'var(--text-light)' }}>
                      <input 
                        type="radio" 
                        name="price" 
                        checked={priceFilter === range}
                        onChange={() => setPriceFilter(range)}
                        style={{ width: 'auto', margin: 0, accentColor: 'var(--secondary-color)' }}
                      />
                      {range}
                    </label>
                  ))}
                </div>
              </div>

            </div>
          </aside>

          {/* Product Grid Component */}
          <main style={{ flex: 1 }}>
            {isLoading ? (
               <div style={{ color: 'var(--text-light)' }}>Loading collection...</div>
            ) : filteredProducts.length > 0 ? (
              <div className="products-grid-fullbox">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product._id || product.id || index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div style={{ padding: '4rem', textAlign: 'center', background: 'var(--bg-soft)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <p style={{ color: 'var(--text-light)' }}>No products match your current filters.</p>
                <button 
                  onClick={() => { setCategoryFilter('All'); setPriceFilter('All'); }}
                  style={{ background: 'var(--secondary-color)', color: '#000', padding: '10px 20px', borderRadius: '4px', marginTop: '1rem', fontWeight: 'bold' }}
                >
                  Clear Filters
                </button>
              </div>
            )}
           </main>
           
        </div>
      </div>
    </div>
  );
}
