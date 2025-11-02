import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
import './Parastatals.css';

const parastatals = [
  {
    name: 'Women Development Center',
    description: 'The Women Development Center focuses on providing training and resources to empower women in various skills and trades.',
    image: 'path/to/women-development-center.jpg',
  },
  {
    name: 'Child Protection Agency',
    description: 'The Child Protection Agency is dedicated to safeguarding the rights and welfare of children in Imo State.',
    image: 'path/to/child-protection-agency.jpg',
  },
  {
    name: 'Social Welfare Board',
    description: 'The Social Welfare Board provides support and services to vulnerable groups, including the elderly and disabled.',
    image: 'path/to/social-welfare-board.jpg',
  },
  // Add more parastatals as needed
];

const Parastatals = () => {
  return (
    <Container className="parastatals-container">
      <Typography variant="h3" gutterBottom>Our Parastatals</Typography>
      <Typography variant="body1" paragraph>
        The Imo State Ministry of Women Affairs and Social Welfare oversees several parastatals, each dedicated to specific areas of social development and support.
      </Typography>
      <Grid container spacing={4}>
        {parastatals.map((parastatal, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card className="parastatal-card">
              <CardMedia
                component="img"
                alt={parastatal.name}
                height="200"
                image={parastatal.image}
                title={parastatal.name}
              />
              <CardContent>
                <Typography variant="h5" component="div">
                  {parastatal.name}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {parastatal.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Parastatals;