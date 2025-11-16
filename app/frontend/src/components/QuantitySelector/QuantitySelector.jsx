import React from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { Add, Remove } from '@mui/icons-material';

const QuantitySelector = ({ quantity, onIncrement, onDecrement, maxStock }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <IconButton
        onClick={onDecrement}
        disabled={quantity <= 1}
        aria-label="decrease quantity"
      >
        <Remove />
      </IconButton>
      <Typography variant="h6" sx={{ mx: 2 }}>
        {quantity}
      </Typography>
      <IconButton
        onClick={onIncrement}
        disabled={quantity >= maxStock}
        aria-label="increase quantity"
      >
        <Add />
      </IconButton>
    </Box>
  );
};

export default QuantitySelector;