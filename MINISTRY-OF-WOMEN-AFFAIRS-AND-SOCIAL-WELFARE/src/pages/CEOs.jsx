import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
import './CEOs.css';

const CEOs = () => {
  const ceos = [
    {
      name: 'Ja...',
      title: 'CEO of Women Empowerment',
      image: 'path/to/jane-doe.jpg',
      description: 'Jane Doe has been at the forefront of women empowerment initiatives in Imo State, leading various programs that support economic independence for women.',
    },
    {
      name: 'J...',
      title: 'CEO of Social Welfare',
      image: 'path/to/john-smith.jpg',
      description: 'John Smith has dedicated his career to enhancing social welfare services, ensuring that vulnerable groups receive the support they need to thrive.',
    },
    // Add more CEOs as needed
  ];

  return (
    <Container className="ceos-container">
      <Typography variant="h3" gutterBottom>Our CEOs</Typography>
      <Typography variant="body1" paragraph>
        The Imo State Ministry of Women Affairs and Social Welfare is led by a team of dedicated CEOs who are committed to our mission of empowering women and supporting vulnerable groups.
      </Typography>
      <Grid container spacing={4}>
        {ceos.map((ceo, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card className="ceo-card">
              <CardMedia
                component="img"
                alt={ceo.name}
                height="200"
                image={ceo.image}
                title={ceo.name}
              />
              <CardContent>
                <Typography variant="h5" component="div">
                  {ceo.name}
                </Typography>
                <Typography variant="subtitle1" color="textSecondary">
                  {ceo.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {ceo.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default CEOs;