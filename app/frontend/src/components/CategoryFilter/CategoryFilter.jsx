import React from 'react';
import {
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Box, // <-- THIS WAS ADDED
} from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { setCategoryFilter } from '../../features/products/productSlice';
import { getCategories } from '../../data/products';

const categories = ['All Products', ...getCategories()];

const CategoryFilter = () => {
  const dispatch = useDispatch();
  const currentCategory = useSelector((state) => state.products.categoryFilter);

  const handleCategoryClick = (category) => {
    dispatch(setCategoryFilter(category));
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Categories
      </Typography>
      <List component="nav">
        {categories.map((category) => (
          <ListItemButton
            key={category}
            selected={currentCategory === category}
            onClick={() => handleCategoryClick(category)}
          >
            <ListItemText primary={category} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
};

export default CategoryFilter;