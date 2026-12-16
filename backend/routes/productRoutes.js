import express from 'express';
import Product from '../models/Product.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single product by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if valid ObjectId for MongoDB query
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      const product = await Product.findById(id);
      if (product) {
        return res.json(product);
      }
    }
    
    res.status(404).json({ message: 'Product not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new product
router.post('/', protect, admin, async (req, res) => {
  try {
    const { title, price, originalPrice, category, image, rating, reviewsCount } = req.body;
    
    if (!title || !price || !category || !image) {
      return res.status(400).json({ message: 'Please provide title, price, category, and image' });
    }

    const newProduct = new Product({
      title, price, originalPrice, category, image, rating, reviewsCount
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update product
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const { title, price, originalPrice, category, image, rating, reviewsCount } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
      product.title = title || product.title;
      product.price = price || product.price;
      product.originalPrice = originalPrice !== undefined ? originalPrice : product.originalPrice;
      product.category = category || product.category;
      product.image = image || product.image;
      product.rating = rating || product.rating;
      product.reviewsCount = reviewsCount || product.reviewsCount;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a product
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await Product.deleteOne({ _id: product._id });
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
