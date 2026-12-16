'use client';

import { useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Package, Plus, LogOut, Tags } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import AdminProductForm from '../../components/AdminProductForm';
import ProtectedRoute from '../../components/ProtectedRoute';

function AdminDashboardContent() {
  const [activeTab, setActiveTab] = useState('list');
  const [products, setProducts] = useState([]);
  const [currentProduct, setCurrentProduct] = useState({
    title: '', price: '', category: '', image: ''
  });
  const { user, logout } = useContext(AuthContext);

  const fetchProducts = async () => {
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_URL}/api/products`);
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (error) {
      toast.error('Failed to load products');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to delete this product?')) {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:5000';
        const response = await fetch(`${API_URL}/api/products/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${user.token}`
          }
        });
        if (response.ok) {
          toast.success('Product deleted successfully');
          fetchProducts();
        } else {
          const data = await response.json();
          toast.error(data.message || 'Failed to delete product');
        }
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  const handleEdit = (product) => {
    setCurrentProduct(product);
    setActiveTab('edit');
  };

  const handleSaved = () => {
    fetchProducts();
    setActiveTab('list');
    setCurrentProduct(null);
  };

  const categoryStats = products.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {});

  const categoriesCount = Object.keys(categoryStats).length;
  const totalValue = products.reduce((acc, curr) => acc + curr.price, 0).toLocaleString();

  return (
    <div className="admin-layout" style={{ display: 'flex', minHeight: '100vh', background: 'var(--primary-color)' }}>
      {/* Premium Sidebar */}
      <aside className="admin-sidebar" style={{ width: '280px', background: 'var(--bg-pure)', padding: '3rem 0', display: 'flex', flexDirection: 'column', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ padding: '0 2.5rem', marginBottom: '4rem' }}>
          <h3 style={{ color: 'var(--secondary-color)', letterSpacing: '3px', fontSize: '1.2rem', margin: 0, fontWeight: 400 }}>ADMIN PANEL</h3>
          <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', marginTop: '1rem', letterSpacing: '1px' }}>Welcome, <span style={{ color: 'var(--text-dark)' }}>{user?.name}</span></p>
        </div>
        
        <ul className="admin-sidebar-menu" style={{ listStyle: 'none', padding: '0', margin: 0, display: 'flex', flexDirection: 'column', flex: 1 }}>
          <li 
            style={{ padding: '1.5rem 2.5rem', color: activeTab === 'list' ? 'var(--secondary-color)' : 'var(--text-light)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1.5rem', background: activeTab === 'list' ? 'rgba(255,255,255,0.03)' : 'transparent', borderLeft: activeTab === 'list' ? '2px solid var(--secondary-color)' : '2px solid transparent', transition: 'var(--transition)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}
            onClick={() => setActiveTab('list')}
            onMouseOver={(e) => { if(activeTab !== 'list') e.currentTarget.style.color = 'var(--text-dark)'; }}
            onMouseOut={(e) => { if(activeTab !== 'list') e.currentTarget.style.color = 'var(--text-light)'; }}
          >
            <Package size={18} style={{ strokeWidth: 1.5 }} /> Inventory List
          </li>
          
          <li 
            style={{ padding: '1.5rem 2.5rem', color: activeTab === 'categories' ? 'var(--secondary-color)' : 'var(--text-light)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1.5rem', background: activeTab === 'categories' ? 'rgba(255,255,255,0.03)' : 'transparent', borderLeft: activeTab === 'categories' ? '2px solid var(--secondary-color)' : '2px solid transparent', transition: 'var(--transition)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}
            onClick={() => setActiveTab('categories')}
            onMouseOver={(e) => { if(activeTab !== 'categories') e.currentTarget.style.color = 'var(--text-dark)'; }}
            onMouseOut={(e) => { if(activeTab !== 'categories') e.currentTarget.style.color = 'var(--text-light)'; }}
          >
            <Tags size={18} style={{ strokeWidth: 1.5 }} /> Categories
          </li>
          
          <li 
            style={{ padding: '1.5rem 2.5rem', color: (activeTab === 'add' || activeTab === 'edit') ? 'var(--secondary-color)' : 'var(--text-light)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1.5rem', background: (activeTab === 'add' || activeTab === 'edit') ? 'rgba(255,255,255,0.03)' : 'transparent', borderLeft: (activeTab === 'add' || activeTab === 'edit') ? '2px solid var(--secondary-color)' : '2px solid transparent', transition: 'var(--transition)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}
            onClick={() => { setActiveTab('add'); setCurrentProduct({ title: '', price: '', category: '', image: '' })}}
            onMouseOver={(e) => { if(activeTab !== 'add' && activeTab !== 'edit') e.currentTarget.style.color = 'var(--text-dark)'; }}
            onMouseOut={(e) => { if(activeTab !== 'add' && activeTab !== 'edit') e.currentTarget.style.color = 'var(--text-light)'; }}
          >
            <Plus size={18} style={{ strokeWidth: 1.5 }} /> {activeTab === 'edit' ? 'Edit Product' : 'Add Product'}
          </li>
          
          <li 
            style={{ padding: '1.5rem 2.5rem', color: '#ff6b6b', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', transition: 'var(--transition)' }}
            onClick={logout}
            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,107,107,0.05)'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            <LogOut size={18} style={{ strokeWidth: 1.5 }} /> Logout
          </li>
        </ul>
      </aside>

      <main className="admin-content-area" style={{ flex: 1, padding: '4rem', overflowY: 'auto' }}>
        <div className="admin-premium-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3.5rem' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--text-dark)', margin: '0 0 1rem 0', letterSpacing: '3px', fontWeight: 400, textTransform: 'uppercase' }}>
              {activeTab === 'list' ? 'Dashboard Overview' : 
               activeTab === 'categories' ? 'Category Setup' :
               activeTab === 'edit' ? 'Edit Product' : 'Add New Product'}
            </h2>
            <p style={{ color: 'var(--text-light)', margin: 0, letterSpacing: '1px' }}>Manage your catalog, categories, and store functionality</p>
          </div>
          {(activeTab === 'list' || activeTab === 'categories') && (
            <button 
              className="btn-secondary" 
              onClick={() => setActiveTab('add')} 
              style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '12px 30px' }}
            >
              <Plus size={18} /> ADD NEW ITEM
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'list' && (
            <motion.div 
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3.5rem' }}>
                <div style={{ padding: '2.5rem', background: 'var(--bg-pure)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <h4 style={{ color: 'var(--text-light)', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '2px', fontWeight: 300 }}>Total Products</h4>
                  <div style={{ fontSize: '3rem', fontWeight: '400', color: 'var(--text-dark)', fontFamily: 'var(--font-heading)' }}>{products.length}</div>
                </div>
                <div style={{ padding: '2.5rem', background: 'var(--bg-pure)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <h4 style={{ color: 'var(--text-light)', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '2px', fontWeight: 300 }}>Active Categories</h4>
                  <div style={{ fontSize: '3rem', fontWeight: '400', color: 'var(--text-dark)', fontFamily: 'var(--font-heading)' }}>{categoriesCount}</div>
                </div>
                <div style={{ padding: '2.5rem', background: 'var(--bg-pure)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <h4 style={{ color: 'var(--text-light)', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '2px', fontWeight: 300 }}>Total Value</h4>
                  <div style={{ fontSize: '3rem', fontWeight: '400', color: 'var(--secondary-color)', fontFamily: 'var(--font-heading)' }}>${totalValue}</div>
                </div>
              </div>

              <div style={{ background: 'var(--bg-pure)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ padding: '2rem 3rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--text-dark)', margin: 0, letterSpacing: '2px', fontWeight: 400, textTransform: 'uppercase' }}>Current Inventory</h3>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                      <tr>
                        <th style={{ padding: '1.5rem 3rem', color: 'var(--text-light)', fontWeight: '300', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Image</th>
                        <th style={{ padding: '1.5rem 3rem', color: 'var(--text-light)', fontWeight: '300', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Product Details</th>
                        <th style={{ padding: '1.5rem 3rem', color: 'var(--text-light)', fontWeight: '300', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Category</th>
                        <th style={{ padding: '1.5rem 3rem', color: 'var(--text-light)', fontWeight: '300', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Price</th>
                        <th style={{ padding: '1.5rem 3rem', color: 'var(--text-light)', fontWeight: '300', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(product => (
                        <tr key={product._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'var(--transition)' }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'} onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}>
                          <td style={{ padding: '1.5rem 3rem' }}>
                            <div style={{ width: '70px', height: '70px', background: '#111', border: '1px solid rgba(255,255,255,0.1)' }}>
                              <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} referrerPolicy="no-referrer" />
                            </div>
                          </td>
                          <td style={{ padding: '1.5rem 3rem' }}>
                            <strong style={{ display: 'block', color: 'var(--text-dark)', fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 400, fontFamily: 'var(--font-heading)' }}>{product.title}</strong>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', letterSpacing: '1px' }}>ID: {product._id.slice(-6)}</span>
                          </td>
                          <td style={{ padding: '1.5rem 3rem' }}>
                            <span style={{ padding: '0.4rem 1rem', border: '1px solid rgba(197, 160, 89, 0.3)', color: 'var(--secondary-color)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                              {product.category}
                            </span>
                          </td>
                          <td style={{ padding: '1.5rem 3rem', color: 'var(--text-dark)', fontSize: '1.1rem' }}>${product.price.toFixed(2)}</td>
                          <td style={{ padding: '1.5rem 3rem' }}>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                              <button onClick={() => handleEdit(product)} style={{ padding: '0.5rem 1.5rem', background: 'transparent', color: 'var(--text-dark)', border: '1px solid rgba(255,255,255,0.3)', cursor: 'pointer', transition: 'var(--transition)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }} onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--text-dark)'; }} onMouseOut={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}>Edit</button>
                              <button onClick={() => handleDelete(product._id)} style={{ padding: '0.5rem 1.5rem', background: 'transparent', color: '#ff6b6b', border: '1px solid rgba(255,107,107,0.3)', cursor: 'pointer', transition: 'var(--transition)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }} onMouseOver={(e) => { e.currentTarget.style.borderColor = '#ff6b6b'; }} onMouseOut={(e) => { e.currentTarget.style.borderColor = 'rgba(255,107,107,0.3)'; }}>Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {products.length === 0 && (
                        <tr>
                          <td colSpan="5" style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-light)', letterSpacing: '1px' }}>
                            No products available. Start adding to your premium catalog!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'categories' && (
            <motion.div 
              key="categories"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
                {Object.entries(categoryStats).map(([category, count]) => (
                  <div key={category} style={{ background: 'var(--bg-pure)', border: '1px solid rgba(255,255,255,0.1)', padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3 style={{ color: 'var(--text-dark)', margin: 0, fontSize: '1.5rem', letterSpacing: '2px', fontWeight: 400, textTransform: 'uppercase' }}>{category}</h3>
                      <div style={{ width: '45px', height: '45px', border: '1px solid var(--secondary-color)', color: 'var(--secondary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontFamily: 'var(--font-heading)' }}>
                        {count}
                      </div>
                    </div>
                    <p style={{ color: 'var(--text-light)', margin: 0, fontSize: '0.95rem', lineHeight: 1.8, letterSpacing: '1px' }}>This category hosts {count} premium item{count > 1 ? 's' : ''}. Elevate your collection further.</p>
                  </div>
                ))}
                {Object.keys(categoryStats).length === 0 && (
                  <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '5rem', color: 'var(--text-light)', background: 'var(--bg-pure)', border: '1px solid rgba(255,255,255,0.1)', letterSpacing: '1px' }}>
                    No categories found. Add products to generate categories automatically.
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {(activeTab === 'add' || activeTab === 'edit') && (
            <motion.div 
              key="form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div style={{ maxWidth: '800px', background: 'var(--bg-pure)', padding: '4rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                 <AdminProductForm 
                   currentProduct={activeTab === 'edit' ? currentProduct : null}
                   onSaved={handleSaved}
                   onCancel={() => setActiveTab('list')}
                   existingCategories={Object.keys(categoryStats)}
                 />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function AdminPage() {
  return (
    <ProtectedRoute adminOnly={true}>
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}
