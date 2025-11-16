import React from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';

const AboutUsPage = () => {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        About Designer Costume
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography variant="body1" paragraph>
          Welcome to Designer Costume, your number one source for all things
          fantastical and fun! We're dedicated to giving you the very best of
          costumes, with a focus on quality, customer service, and uniqueness.
        </Typography>
        <Typography variant="body1" paragraph>
          Founded in 2025 by a team of passionate developers and designers,
          Designer Costume has come a long way from its beginnings as a simple
          MERN stack project. We now serve customers all over the world (in
          theory) and are thrilled to be a part of the quirky wing of the
          e-commerce industry.
        </Typography>
        <Typography variant="body1" paragraph>
          We hope you enjoy our products as much as we enjoy offering them to
          you. If you have any questions or comments, please don't hesitate to
          contact us.
        </Typography>
        <Typography variant="h6" sx={{ mt: 3 }}>
          Sincerely,
        </Typography>
        <Typography variant="h6">The Designer Costume Team</Typography>
      </Paper>
    </Container>
  );
};

export default AboutUsPage;