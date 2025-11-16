const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

/**
 * @route   POST /api/orders
 * @desc    Create a new order
 * @access  Public
 */
router.post('/', async (req, res) => {
  try {
    // Destructure the required data from the request body
    const { items, customer, total } = req.body;

    // Basic validation
    if (!items || !customer || !total) {
      return res.status(400).json({ message: 'Missing required order fields' });
    }

    // Create a new order instance
    const newOrder = new Order({
      items,
      customer,
      total,
    });

    // Save the order to the database
    const savedOrder = await newOrder.save();

    // Respond with the saved order and a 201 (Created) status
    // The frontend relies on this response to confirm the order
    res.status(201).json(savedOrder);
    
  } catch (err) {
    console.error('Error creating order:', err);
    res.status(500).json({ message: 'Server error: Failed to create order' });
  }
});

/**
 * @route   GET /api/orders
 * @desc    Get all orders (for debugging or future admin features)
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }); // Get newest first
    res.status(200).json(orders);
  } catch (err) {
    console.error('Error fetching orders:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch orders' });
  }
});

module.exports = router;