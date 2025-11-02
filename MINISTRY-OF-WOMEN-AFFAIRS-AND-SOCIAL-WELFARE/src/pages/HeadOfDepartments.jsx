import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
import './HeadOfDepartments.css';

const HeadOfDepartments = () => {
  const headsOfDepartments = [
    {
      name: 'A ?',
      title: 'Head of Women Affairs Department',
      image: 'path/to/alice-johnson.jpg',
      description: 'A? leads the Women Affairs Department with a focus on promoting gender equality and empowering women through various initiatives and programs.',
    },
    {
      name: 'M?',
      title: 'Head of Child Development Department',
      image: 'path/to/michael-brown.jpg',
      description: 'M ? is dedicated to the welfare and protection of children, ensuring their rights and well-being through comprehensive programs and policies.',
    },
    // Add more Heads of Departments as needed
  ];

  return (
    <Container className="head-of-departments-container">
      <Typography variant="h3" gutterBottom>Heads of Departments</Typography>
      <Typography variant="body1" paragraph>
        Meet the dedicated leaders of the various departments within the Imo State Ministry of Women Affairs and Social Welfare. These individuals are committed to our mission of empowering women and supporting vulnerable groups.
      </Typography>
      <Grid container spacing={4}>
        {headsOfDepartments.map((head, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card className="head-card">
              <CardMedia
                component="img"
                alt={head.name}
                height="200"
                image={head.image}
                title={head.name}
              />
              <CardContent>
                <Typography variant="h5" component="div">
                  {head.name}
                </Typography>
                <Typography variant="subtitle1" color="textSecondary">
                  {head.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {head.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default HeadOfDepartments;