'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export const CartContext = createContext();

/** Flatten any cart item into { product, quantity } */
function normalizeItem(item) {
  if (!item) return null;
  // Already normalized: { product: {...}, quantity: N }
  if (item.product && typeof item.product === 'object') {
    return { product: item.product, quantity: item.quantity || 1 };
  }
  // Raw product object: { _id, title, price, ... }
  return { product: item, quantity: item.quantity || 1 };
}

/** Get the raw product object from a cart item */
function extractProduct(item) {
  const n = normalizeItem(item);
  return n?.product || null;
}

/** Safely extract a numeric price from a product object */
function extractPrice(product) {
  if (!product) return 0;
  const raw = product.price;
  if (typeof raw === 'number') return raw;
  if (typeof raw === 'string') return parseFloat(raw.replace(/[^0-9.]/g, '')) || 0;
  return 0;
}

/** Get the string ID from a cart item */
function extractId(item) {
  const p = extractProduct(item);
  return String(p?._id || p?.id || '');
}

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Hydrate from localStorage once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('kenza_gold_cart') || localStorage.getItem('cartItems');
      if (raw) {
        const parsed = JSON.parse(raw);
        const normalized = parsed.map(normalizeItem).filter(Boolean);
        setCart(normalized);
      }
    } catch (e) {
      console.error('Cart localStorage parse error:', e);
    }
  }, []);

  const persist = (newCart) => {
    try {
      localStorage.setItem('kenza_gold_cart', JSON.stringify(newCart));
      localStorage.setItem('cartItems', JSON.stringify(newCart));
    } catch (e) {
      console.error('Cart localStorage save error:', e);
    }
  };

  const addToCart = (product, quantityToAdd = 1) => {
    if (!product) return;
    const targetId = String(product._id || product.id || '');
    if (!targetId) return;

    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => extractId(item) === targetId);
      let updated;
      if (existingIdx > -1) {
        updated = prev.map((item, i) =>
          i === existingIdx
            ? { ...item, quantity: (item.quantity || 1) + quantityToAdd }
            : item
        );
      } else {
        updated = [...prev, { product, quantity: quantityToAdd }];
      }
      persist(updated);
      return updated;
    });

    setIsCartOpen(true);
    toast.success(`${product.title || 'Item'} added to bag!`, {
      style: { background: '#18181A', color: '#F9F6F0', border: '1px solid rgba(197, 160, 89, 0.4)' },
      iconTheme: { primary: '#C5A059', secondary: '#18181A' },
    });
  };

  const removeFromCart = (id) => {
    const targetId = String(id);
    setCart((prev) => {
      const updated = prev.filter((item) => extractId(item) !== targetId);
      persist(updated);
      return updated;
    });
    toast('Item removed from bag', {
      icon: '🗑️',
      style: { background: '#18181A', color: '#F9F6F0', border: '1px solid rgba(197, 160, 89, 0.4)' },
    });
  };

  const updateQuantity = (id, quantity) => {
    const targetId = String(id);
    if (quantity <= 0) {
      removeFromCart(targetId);
      return;
    }
    setCart((prev) => {
      const updated = prev.map((item) =>
        extractId(item) === targetId ? { ...item, quantity } : item
      );
      persist(updated);
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    persist([]);
  };

  // Totals — computed directly from cart state
  const subtotal = cart.reduce((sum, item) => {
    const price = extractPrice(extractProduct(item));
    const qty = item.quantity || 1;
    return sum + price * qty;
  }, 0);

  const cartTotal = subtotal;
  const cartCount = cart.reduce((n, item) => n + (item.quantity || 1), 0);
  const totalItems = cartCount;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        subtotal,
        cartCount,
        totalItems,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        // Expose helpers for cart page
        extractProduct,
        extractPrice,
        extractId,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
