import React from 'react';
import { Box, Container, Typography, Link } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto', // Pushes footer to the bottom
        backgroundColor: (theme) =>
          theme.palette.mode === 'light'
            ? theme.palette.grey[200]
            : theme.palette.grey[800],
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="body1" align="center">
          Designer Costume &copy; {new Date().getFullYear()}
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center">
          {'Built with React, Node.js, and MUI by a helpful AI.'}
          <Link color="inherit" href="https://github.com" sx={{ ml: 1 }}>
            View Source (Mock)
          </Link>
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;