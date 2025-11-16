import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // This will hold the complete order object returned from the backend
  order: null, 
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    // This reducer is used to store the order *after* the fetch
    // in CheckoutPage.jsx is successful.
    placeOrderSuccess: (state, action) => {
      state.order = action.payload;
      state.status = 'succeeded';
      state.error = null;
    },
    // Handle the case where the API call fails
    placeOrderFailed: (state, action) => {
      state.order = null;
      state.status = 'failed';
      state.error = action.payload;
    },
    // Set status to loading
    setOrderLoading: (state) => {
      state.status = 'loading';
    },
    // Clear the order, e.g., when starting a new session
    clearOrder: (state) => {
      state.order = null;
      state.status = 'idle';
      state.error = null;
    }
  },
});

// Note: The prompt specifically asks for the fetch logic to be in the
// CheckoutPage.jsx component, not in a createAsyncThunk here.
// We export these simple reducers to be dispatched from the component.

export const { placeOrderSuccess, placeOrderFailed, setOrderLoading, clearOrder } = orderSlice.actions;

export default orderSlice.reducer;