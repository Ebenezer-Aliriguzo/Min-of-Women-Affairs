import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
import './Partners.css';

const partners = [
  {
    name: 'Alliance for Africa',
    image: '/src/assets/alliance-for-africa.png',
  },
  {
    name: 'Caritas',
    image: '/src/assets/caritas.png',
  },
  {
    name: 'Human Rights',
    image: '/src/assets/human-rights.png',
  },
  {
    name: 'UNICEF',
    image: '/src/assets/unicef.png',
  },
  {
    name: 'United Nations',
    image: '/src/assets/united-nations.png',
  },
  // Add more partners as needed
];

const Partners = () => {
  return (
    <Container className="partners-container">
      <Typography variant="h3" gutterBottom>Our Partners</Typography>
      <Typography variant="body1" paragraph>
        We are proud to collaborate with various organizations that share our commitment to promoting gender equality, protecting women's rights, and enhancing social welfare services. Our partners play a vital role in supporting our initiatives and helping us achieve our mission.
      </Typography>
      <Grid container spacing={4}>
        {partners.map((partner, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card className="partner-card">
              <CardMedia
                component="img"
                alt={partner.name}
                height="200"
                image={partner.image}
                title={partner.name}
              />
              <CardContent>
                <Typography variant="h5" component="div">
                  {partner.name}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Partners;