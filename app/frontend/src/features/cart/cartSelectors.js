import { createSelector } from '@reduxjs/toolkit';

// Base selectors
const selectCartState = (state) => state.cart;
export const selectCartItems = (state) => state.cart.items;

// Memoized selector for the total number of items (not unique items)
export const selectCartItemCount = createSelector(
  [selectCartItems],
  (items) => {
    return items.reduce((total, item) => total + item.quantity, 0);
  }
);

// Memoized selector for the subtotal price
export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }
);

// Memoized selector for shipping (e.g., free shipping over $200)
export const selectShippingCost = createSelector(
  [selectCartSubtotal],
  (subtotal) => {
    return subtotal > 200 ? 0 : 25; // $25 shipping, free over $200
  }
);

// Memoized selector for the grand total
export const selectCartTotal = createSelector(
  [selectCartSubtotal, selectShippingCost],
  (subtotal, shipping) => {
    return subtotal + shipping;
  }
);