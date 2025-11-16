const mongoose = require('mongoose');

// Define the schema for the customer
const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
});

// Define the main order schema
const orderSchema = new mongoose.Schema(
  {
    // A copy of the cart items at the time of purchase
    items: {
      type: [Object],
      required: true,
    },
    // Customer information
    customer: {
      type: customerSchema,
      required: true,
    },
    // The total price of the order
    total: {
      type: Number,
      required: true,
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

// Create and export the Order model
module.exports = mongoose.model('Order', orderSchema);