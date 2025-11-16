import { createSelector } from '@reduxjs/toolkit';

// Base selector
const selectOrderState = (state) => state.order;

// Select the final order details
export const selectOrderDetails = createSelector(
  [selectOrderState],
  (order) => order.order
);

// Select the order status
export const selectOrderStatus = createSelector(
  [selectOrderState],
  (order) => order.status
);

// Select any order-related error
export const selectOrderError = createSelector(
  [selectOrderState],
  (order) => order.error
);