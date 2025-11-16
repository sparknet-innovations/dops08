import React, { useState } from 'react';
import {
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
  Box,
  CircularProgress,
  Alert,
  Divider, // <-- THIS WAS ADDED
} from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  selectCartItems,
  selectCartTotal,
} from '../features/cart/cartSelectors';
import {
  placeOrderSuccess,
  placeOrderFailed,
  setOrderLoading,
} from '../features/order/orderSlice';
import { selectOrderStatus, selectOrderError } from '../features/order/orderSelectors';
import { clearCart } from '../features/cart/cartSlice';
import { formatPrice } from '../utils/helpers';

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get cart data from Redux
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  // Get order status from Redux
  const orderStatus = useSelector(selectOrderStatus);
  const orderError = useSelector(selectOrderError);

  // Local state for the form
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    address: '',
  });

  const [formErrors, setFormErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    if (!customer.name) errors.name = 'Name is required';
    if (!customer.email) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(customer.email)) errors.email = 'Email is invalid';
    if (!customer.address) errors.address = 'Address is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  /**
   * This is the primary integration point as required by the prompt.
   * This function:
   * 1. Gathers cart and customer data.
   * 2. Sends it to the backend API.
   * 3. On success, dispatches to Redux, clears cart, and navigates.
   * 4. On failure, dispatches an error.
   */
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // 1. Set status to loading
    dispatch(setOrderLoading());

    // 2. Construct the order payload
    const orderData = {
      items: cartItems,
      customer: customer,
      total: total,
    };

    try {
      // 3. Make the async fetch request to the backend
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const savedOrder = await response.json();

      if (!response.ok) {
        // 4. Handle backend failure
        throw new Error(savedOrder.message || 'Failed to place order');
      }

      // 5. On Success:
      // Dispatch the saved order to the Redux order slice
      dispatch(placeOrderSuccess(savedOrder));
      // Dispatch clearCart to the Redux cart slice
      dispatch(clearCart());
      // Navigate to the confirmation page
      navigate('/order-confirmation');

    } catch (error) {
      // 6. On Failure:
      console.error('Failed to place order:', error);
      dispatch(placeOrderFailed(error.toString()));
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Checkout
      </Typography>
      <form onSubmit={handlePlaceOrder}>
        <Grid container spacing={4}>
          {/* --- Customer Details --- */}
          <Grid item xs={12} md={7}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h5" gutterBottom>
                Shipping Information
              </Typography>
              <TextField
                label="Full Name"
                name="name"
                value={customer.name}
                onChange={handleChange}
                error={!!formErrors.name}
                helperText={formErrors.name}
                fullWidth
                margin="normal"
                required
              />
              <TextField
                label="Email Address"
                name="email"
                type="email"
                value={customer.email}
                onChange={handleChange}
                error={!!formErrors.email}
                helperText={formErrors.email}
                fullWidth
                margin="normal"
                required
              />
              <TextField
                label="Shipping Address"
                name="address"
                value={customer.address}
                onChange={handleChange}
                error={!!formErrors.address}
                helperText={formErrors.address}
                fullWidth
                margin="normal"
                required
                multiline
                rows={3}
              />
            </Paper>
          </Grid>

          {/* --- Order Summary --- */}
          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h5" gutterBottom>
                Your Order
              </Typography>
              <Box>
                {cartItems.map((item) => (
                  <Box
                    key={item.id}
                    sx={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    <Typography>
                      {item.name} (x{item.quantity})
                    </Typography>
                    <Typography>
                      {formatPrice(item.price * item.quantity)}
                    </Typography>
                  </Box>
                ))}
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box
                sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}
              >
                <Typography variant="h6">Total</Typography>
                <Typography variant="h6" color="primary">
                  {formatPrice(total)}
                </Typography>
              </Box>
              
              {orderError && (
                <Alert severity="error" sx={{ mb: 2 }}>{orderError}</Alert>
              )}

              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                disabled={orderStatus === 'loading' || cartItems.length === 0}
              >
                {orderStatus === 'loading' ? (
                  <CircularProgress size={24} />
                ) : (
                  'Place Order'
                )}
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </form>
    </Container>
  );
};

export default CheckoutPage;