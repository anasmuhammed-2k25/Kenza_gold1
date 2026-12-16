'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('kenza_gold_wishlist');
      if (stored) {
        setWishlist(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to parse wishlist from localStorage:', e);
    }
  }, []);

  const persist = (newWishlist) => {
    setWishlist(newWishlist);
    try {
      localStorage.setItem('kenza_gold_wishlist', JSON.stringify(newWishlist));
    } catch (e) {
      console.error('Failed to save wishlist to localStorage:', e);
    }
  };

  /**
   * Extract a reliable string ID from a wishlist item.
   * Items are stored as plain product objects: { _id, title, price, … }
   * Guard against accidentally double-wrapped items: { product: { _id, … } }
   */
  const getProductId = (item) => {
    if (!item) return '';
    if (typeof item === 'string') return item;

    // Unwrap one level if accidentally wrapped
    const obj =
      item.product && typeof item.product === 'object' && !item.product.product
        ? item.product
        : item;

    const id = obj._id || obj.id || obj.productId;
    return id ? String(id) : '';
  };

  const isInWishlist = (productId) => {
    if (!productId) return false;
    const target = String(productId);
    return wishlist.some((item) => getProductId(item) === target);
  };

  const addToWishlist = (product) => {
    const id = getProductId(product);
    if (!id) return;

    if (!isInWishlist(id)) {
      persist([...wishlist, product]);
      toast.success(`${product.title || 'Item'} added to wishlist!`, {
        icon: '❤️',
        style: {
          background: '#18181A',
          color: '#F9F6F0',
          border: '1px solid rgba(197, 160, 89, 0.4)',
        },
      });
    }
  };

  const removeFromWishlist = (productId) => {
    if (!productId) return;
    const target = String(productId);
    const updated = wishlist.filter((item) => getProductId(item) !== target);
    persist(updated);
    toast('Removed from wishlist', {
      icon: '🗑️',
      style: {
        background: '#18181A',
        color: '#F9F6F0',
        border: '1px solid rgba(197, 160, 89, 0.2)',
      },
    });
  };

  const toggleWishlist = (product) => {
    const id = getProductId(product);
    if (!id) return;
    if (isInWishlist(id)) {
      removeFromWishlist(id);
    } else {
      addToWishlist(product);
    }
  };

  const clearWishlist = () => {
    persist([]);
    toast('Wishlist cleared', {
      icon: '💔',
      style: {
        background: '#18181A',
        color: '#F9F6F0',
        border: '1px solid rgba(197, 160, 89, 0.2)',
      },
    });
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        wishlistCount: wishlist.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within a WishlistProvider');
  return context;
};
