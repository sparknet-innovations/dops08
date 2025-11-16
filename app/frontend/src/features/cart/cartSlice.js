import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // Array of { ...product, quantity: n }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add an item to the cart. If it already exists, increment quantity.
    addItem: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find((i) => i.id === item.id);

      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        state.items.push(item);
      }
    },
    // Remove an item entirely from the cart
    removeItem: (state, action) => {
      const itemId = action.payload; // Expecting just the id
      state.items = state.items.filter((i) => i.id !== itemId);
    },
    // Update a specific item's quantity
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        item.quantity = quantity;
      }
    },
    // Clear the entire cart (e.g., after successful checkout)
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;