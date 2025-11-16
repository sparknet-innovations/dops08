import React from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  TextField,
  Paper,
} from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredAndSortedProducts } from '../features/products/productSelectors';
import { setSearchQuery } from '../features/products/productSlice';
import ProductCard from '../components/ProductCard/ProductCard';
import CategoryFilter from '../components/CategoryFilter/CategoryFilter';
import SortDropdown from '../components/SortDropdown/SortDropdown';

const ShopNowPage = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectFilteredAndSortedProducts);
  const searchQuery = useSelector((state) => state.products.searchQuery);

  const handleSearchChange = (event) => {
    dispatch(setSearchQuery(event.target.value));
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Shop
      </Typography>
      <Grid container spacing={4}>
        {/* --- Filters Column --- */}
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2 }}>
            <TextField
              label="Search Products"
              variant="outlined"
              fullWidth
              value={searchQuery}
              onChange={handleSearchChange}
              sx={{ mb: 2 }}
            />
            <CategoryFilter />
          </Paper>
        </Grid>

        {/* --- Products Column --- */}
        <Grid item xs={12} md={9}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 2,
            }}
          >
            <Typography variant="body1">
              Showing {products.length} products
            </Typography>
            <SortDropdown />
          </Box>
          <Grid container spacing={4}>
            {products.length > 0 ? (
              products.map((product) => (
                <Grid item key={product.id} xs={12} sm={6} md={4}>
                  <ProductCard product={product} />
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Typography variant="h6" align="center">
                  No products found.
                </Typography>
              </Grid>
            )}
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ShopNowPage;