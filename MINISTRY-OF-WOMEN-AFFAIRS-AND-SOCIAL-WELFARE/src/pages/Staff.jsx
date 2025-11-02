import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
import './Staff.css';

const staffMembers = [
  {
    name: 'Mrs. Nkechi Ukwu',
    position: 'Honourable Commissioner',
    image: '/src/assets/commissioner.jpg',
  },
  {
    name: 'Mr. John Doe',
    position: 'Permanent Secretary',
    image: '/src/assets/permanent-secretary.jpg',
  },
  {
    name: 'Mrs. Jane Smith',
    position: 'Director of Women Affairs',
    image: '/src/assets/director-women-affairs.jpg',
  },
  {
    name: 'Mr. James Brown',
    position: 'Director of Child Development',
    image: '/src/assets/director-child-development.jpg',
  },
  {
    name: 'Mrs. Clara Johnson',
    position: 'Director of Social Welfare',
    image: '/src/assets/director-social-welfare.jpg',
  },
  // Add more staff members as needed
];

const Staff = () => {
  return (
    <Container className="staff-container">
      <Typography variant="h3" gutterBottom>Our Staff</Typography>
      <Typography variant="body1" paragraph>
        Meet the dedicated team of professionals at the Imo State Ministry of Women Affairs and Social Welfare. Our staff members are committed to promoting gender equality, protecting women's rights, and enhancing social welfare services across the state.
      </Typography>
      <Grid container spacing={4}>
        {staffMembers.map((member, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card className="staff-card">
              <CardMedia
                component="img"
                alt={member.name}
                height="200"
                image={member.image}
                title={member.name}
              />
              <CardContent>
                <Typography variant="h5" component="div">
                  {member.name}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {member.position}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Staff;