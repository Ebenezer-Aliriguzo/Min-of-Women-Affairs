import React from 'react';
import { Container, Typography, Card, CardContent, CardMedia } from '@mui/material';
import './HonourableCommissioner.css';
import commissioner1 from '../assets/commissioner1.jpg';

const HonourableCommissioner = () => {
  return (
    <Container className="commissioner-container">
      <Typography variant="h3" gutterBottom> The Honourable Commissioner</Typography>
      <Card className="commissioner-card">
        <CardMedia
          component="img"
          alt="Honourable Commissioner"
          height="400"
          image={commissioner1}
          title="Honourable Commissioner"
        />
        <CardContent>
          <Typography variant="h5" component="div">
            Hon. Commissioner Mrs. Nkechi Ukwu
          </Typography>
          <Typography variant="body1" paragraph>
            Hon. Commissioner Mrs. Nkechi Ukwu is the Honourable Commissioner of the Imo State Ministry of Women Affairs and Social Welfare. She is dedicated to promoting gender equality, protecting women's rights, and enhancing social welfare services across the state.
          </Typography>
          <Typography variant="body1" paragraph>
            With a deep commitment to empowering women and supporting vulnerable groups, Mrs. Ukwu has implemented numerous initiatives aimed at improving the lives of women and children in Imo State. Her leadership and vision continue to drive the Ministry's mission forward.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default HonourableCommissioner;