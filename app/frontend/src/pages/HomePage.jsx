import React from 'react';
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard/ProductCard';
import { selectFilteredAndSortedProducts } from '../features/products/productSelectors';

// Helper to get top rated products
const getTopRated = (products) => {
  return [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
};

// Helper to get latest arrivals (just using first 4 for this mock)
const getLatest = (products) => {
  return [...products].slice(0, 4);
};

const HomePage = () => {
  const allProducts = useSelector(selectFilteredAndSortedProducts);
  const topRatedProducts = getTopRated(allProducts);
  const latestProducts = getLatest(allProducts);

  return (
    <>
      {/* --- Hero Section --- */}
      <Box
        sx={{
          height: '60vh',
          backgroundImage:
            'url(https://placehold.co/1920x1080/4A235A/FFFFFF?text=Welcome+to+Designer+Costume)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          color: 'white',
          textAlign: 'center',
          p: 3,
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom>
          Find Your Perfect Look
        </Typography>
        <Typography variant="h5" sx={{ mb: 7 }}>
          {/* High-Quality Costumes for Every Occasion */}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          component={Link}
          to="/shop"
        >
          Shop Now
        </Button>
      </Box>

      {/* --- Main Content --- */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Top Rated Products */}
        <Typography variant="h4" component="h2" gutterBottom align="center">
          Top Rated Costumes
        </Typography>
        <Grid container spacing={4} sx={{ mb: 4 }}>
          {topRatedProducts.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={3}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>

        {/* Latest Arrivals */}
        <Typography variant="h4" component="h2" gutterBottom align="center">
          Latest Arrivals
        </Typography>
        <Grid container spacing={4}>
          {latestProducts.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={3}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
};

export default HomePage;