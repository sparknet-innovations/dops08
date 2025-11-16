import React, { useEffect } from 'react';
import { Container, Typography, Paper, Box, Button, Divider } from '@mui/material';
import { CheckCircleOutline } from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { selectOrderDetails } from '../features/order/orderSelectors';
import { clearOrder } from '../features/order/orderSlice';
import { formatPrice } from '../utils/helpers';

const OrderConfirmationPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const order = useSelector(selectOrderDetails);

  // If there's no order in state (e.g., user refreshed or navigated directly),
  // redirect them to the home page.
  useEffect(() => {
    if (!order) {
      navigate('/');
    }
  }, [order, navigate]);

  const handleContinueShopping = () => {
    // Clear the order from state before navigating away
    dispatch(clearOrder());
    navigate('/shop');
  };
  
  // This will prevent a crash if the component renders before the redirect
  if (!order) {
    return null;
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <CheckCircleOutline color="success" sx={{ fontSize: 80, mb: 2 }} />
        <Typography variant="h3" component="h1" gutterBottom>
          Thank You For Your Order!
        </Typography>
        <Typography variant="h6">
          Your order has been placed successfully.
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Order ID: {order._id}
        </Typography>
        <Divider sx={{ my: 2 }} />

        {/* Order Summary */}
        <Box sx={{ textAlign: 'left', mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Order Summary
          </Typography>
          {order.items.map((item) => (
            <Box
              key={item.id}
              sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}
            >
              <Typography>
                {item.name} (x{item.quantity})
              </Typography>
              <Typography>{formatPrice(item.price * item.quantity)}</Typography>
            </Box>
          ))}
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h6">Total</Typography>
            <Typography variant="h6">{formatPrice(order.total)}</Typography>
          </Box>
        </Box>
        
        {/* Shipping Details */}
        <Box sx={{ textAlign: 'left', mb: 3 }}>
           <Typography variant="h6" gutterBottom>
            Shipping To
          </Typography>
          <Typography>{order.customer.name}</Typography>
          <Typography>{order.customer.email}</Typography>
          <Typography>{order.customer.address}</Typography>
        </Box>

        <Button
          variant="contained"
          size="large"
          onClick={handleContinueShopping}
        >
          Continue Shopping
        </Button>
      </Paper>
    </Container>
  );
};

export default OrderConfirmationPage;