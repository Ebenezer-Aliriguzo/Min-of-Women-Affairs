import React from 'react';
import { Container, Typography, List, ListItem, ListItemText } from '@mui/material';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <Container>
      <Typography variant="h3" gutterBottom>About Us</Typography>
      <Typography variant="body1" paragraph>
        The Imo State Ministry of Women Affairs and Social Welfare is a government agency committed to promoting gender equality, protecting women's rights, and enhancing social welfare services across the state. Our mission is to empower women, support vulnerable individuals, and create a just society where everyone has equal opportunities for growth and development.
      </Typography>
    </Container>
  );
};

export default AboutUs;