'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function AdminProductForm({ currentProduct, onSaved, onCancel, existingCategories = [] }) {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    originalPrice: '',
    category: '',
    image: '',
  });

  useEffect(() => {
    if (currentProduct) {
      setFormData(currentProduct);
    } else {
      setFormData({
        title: '', price: '', originalPrice: '', category: '', image: ''
      });
    }
  }, [currentProduct]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isEditing = !!currentProduct;
    
    // Convert string prices to number for backend
    const payload = {
      ...formData,
      price: Number(formData.price),
      originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined
    };

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:5000';
      const url = isEditing 
        ? `${API_URL}/api/products/${currentProduct._id}`
        : `${API_URL}/api/products`;

      
      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        toast.success(isEditing ? 'Product Updated!' : 'Product Added!');
        setFormData({ title: '', price: '', originalPrice: '', category: '', image: '' });
        onSaved();
      } else {
        const errorData = await response.json();
        toast.error(`Error: ${errorData.message}`);
      }
    } catch (error) {
      toast.error('Network Error');
      console.error(error);
    }
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    color: 'var(--text-light)',
    fontWeight: '300',
    fontSize: '0.8rem',
    letterSpacing: '2px',
    textTransform: 'uppercase'
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
      <div>
        <label style={labelStyle}>Product Title</label>
        <input 
          type="text" 
          name="title" 
          value={formData.title} 
          onChange={handleChange} 
          required 
          placeholder="E.G. 14K GOLD ETERNITY RING"
        />
      </div>
      
      <div>
        <label style={labelStyle}>Category</label>
        <input 
          type="text" 
          name="category" 
          value={formData.category} 
          onChange={handleChange} 
          required 
          list="category-options"
          placeholder="SELECT OR ENTER A NEW CATEGORY"
        />
        <datalist id="category-options">
          {existingCategories.map(cat => (
            <option key={cat} value={cat} />
          ))}
          <option value="Rings" />
          <option value="Necklaces & Pendants" />
          <option value="Earrings" />
          <option value="Bracelets" />
          <option value="Gifts Set" />
        </datalist>
      </div>

      <div style={{ display: 'flex', gap: '2rem' }}>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Price ($)</label>
          <input 
            type="number" 
            name="price" 
            value={formData.price} 
            onChange={handleChange} 
            required 
            placeholder="487.35"
            step="0.01"
          />
        </div>

        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Original Price ($) - Optional</label>
          <input 
            type="number" 
            name="originalPrice" 
            value={formData.originalPrice || ''} 
            onChange={handleChange} 
            placeholder="963.54"
            step="0.01"
          />
        </div>
      </div>

      <div>
        <label style={labelStyle}>Image URL</label>
        <input 
          type="url" 
          name="image" 
          value={formData.image} 
          onChange={handleChange} 
          required 
          placeholder="HTTPS://..."
        />
      </div>
      
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <button type="submit" className="btn-secondary" style={{ flex: 1, padding: '1rem' }}>
          {currentProduct ? 'UPDATE PRODUCT' : 'ADD PRODUCT'}
        </button>
        {currentProduct && (
          <button type="button" onClick={onCancel} className="btn-primary" style={{ flex: 1, padding: '1rem' }}>
            CANCEL
          </button>
        )}
      </div>
    </form>
  );
}
