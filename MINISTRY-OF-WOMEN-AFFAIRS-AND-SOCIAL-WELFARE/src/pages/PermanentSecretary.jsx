import React from 'react';
import { Container, Typography, Card, CardContent, CardMedia } from '@mui/material';
import './PermanentSecretary.css';

const PermanentSecretary = () => {
  return (
    <Container className="secretary-container">
      <Typography variant="h3" gutterBottom>Permanent Secretary</Typography>
      <Card className="secretary-card">
        <CardMedia
          component="img"
          alt="Permanent Secretary"
          height="400"
          image="path/to/secretary-photo.jpg"
          title="Permanent Secretary"
        />
        <CardContent>
          <Typography variant="h5" component="div">
             John
          </Typography>
          <Typography variant="body1" paragraph>
             John  is the Permanent Secretary of the Imo State Ministry of Women Affairs and Social Welfare. With an extensive background in public administration and social services, he is committed to driving the Ministry's mission forward.
          </Typography>
          <Typography variant="body1" paragraph>
            His leadership focuses on implementing effective policies and programs that support women, children, and vulnerable groups in Imo State. Dr. Smith's dedication to excellence and community service plays a vital role in the success of the Ministry's initiatives.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};

export default PermanentSecretary;