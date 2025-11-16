import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Badge,
  Container,
} from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { selectCartItemCount } from '../../features/cart/cartSelectors';

// Custom NavLink component to integrate with MUI
const StyledNavLink = ({ to, children }) => (
  <Typography
    component={NavLink}
    to={to}
    sx={{
      color: 'white',
      textDecoration: 'none',
      marginLeft: 2,
      '&.active': {
        fontWeight: 'bold',
        textDecoration: 'underline',
      },
      '&:hover': {
        color: 'grey.300',
      },
    }}
  >
    {children}
  </Typography>
);

const Navbar = () => {
  const itemCount = useSelector(selectCartItemCount);

  return (
    <AppBar position="static">
      <Container maxWidth="lg">
        <Toolbar>
          {/* Logo/Title */}
          <Typography
            variant="h6"
            component={NavLink}
            to="/"
            sx={{
              flexGrow: 1,
              color: 'white',
              textDecoration: 'none',
              fontWeight: 'bold',
            }}
          >
            Designer Costume
          </Typography>

          {/* Navigation Links */}
          <Box>
            <StyledNavLink to="/">Home</StyledNavLink>
            <StyledNavLink to="/shop">Shop</StyledNavLink>
            <StyledNavLink to="/about">About Us</StyledNavLink>
            <StyledNavLink to="/contact">Contact</StyledNavLink>
          </Box>

          {/* Cart Icon */}
          <IconButton
            component={NavLink}
            to="/cart"
            aria-label="show cart items"
            color="inherit"
            sx={{ marginLeft: 2 }}
          >
            <Badge badgeContent={itemCount} color="secondary">
              <ShoppingCart />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;