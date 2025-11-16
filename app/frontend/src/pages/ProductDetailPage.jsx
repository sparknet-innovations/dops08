import React, { useState } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  Rating,
  Chip,
  Divider,
} from '@mui/material';
import { AddShoppingCart } from '@mui/icons-material';
import { useParams, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from '../features/cart/cartSlice';
import { formatPrice } from '../utils/helpers';
import QuantitySelector from '../components/QuantitySelector/QuantitySelector';
import MessageDialog from '../components/MessageDialog/MessageDialog';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((state) =>
    state.products.items.find((p) => p.id === id)
  );

  const [quantity, setQuantity] = useState(1);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  if (!product) {
    // If no product found, redirect to shop
    return <Navigate to="/shop" replace />;
  }

  const handleAddToCart = () => {
    dispatch(addItem({ ...product, quantity }));
    setSnackbarOpen(true);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Product Image */}
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={product.imageUrl}
            alt={product.name}
            sx={{ width: '100%', height: 'auto', borderRadius: 2 }}
          />
        </Grid>

        {/* Product Details */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" component="h1" gutterBottom>
            {product.name}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Rating value={product.rating} precision={0.5} readOnly />
            <Typography sx={{ ml: 1 }}>({product.rating} stars)</Typography>
          </Box>
          <Typography variant="h3" color="primary" gutterBottom>
            {formatPrice(product.price)}
          </Typography>
          <Chip
            label={product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            color={product.stock > 0 ? 'success' : 'error'}
            sx={{ mb: 2 }}
          />
          <Typography variant="body1" paragraph>
            {product.description}
          </Typography>
          
          <Divider sx={{ my: 2 }} />

          {/* Add to Cart Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mt: 2 }}>
            <QuantitySelector
              quantity={quantity}
              onIncrement={() => setQuantity((q) => Math.min(q + 1, product.stock))}
              onDecrement={() => setQuantity((q) => Math.max(q - 1, 1))}
              maxStock={product.stock}
            />
            <Button
              variant="contained"
              size="large"
              startIcon={<AddShoppingCart />}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              Add to Cart
            </Button>
          </Box>
        </Grid>
      </Grid>
      
      <MessageDialog
        open={snackbarOpen}
        handleClose={() => setSnackbarOpen(false)}
        message="Item added to cart!"
        severity="success"
      />
    </Container>
  );
};

export default ProductDetailPage;