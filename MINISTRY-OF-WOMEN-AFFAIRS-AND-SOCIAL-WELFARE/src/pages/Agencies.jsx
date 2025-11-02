import React from 'react';
import { Container, Typography, Grid, Card, CardContent } from '@mui/material';
import './Agencies.css';

const Agencies = () => {
  const agencies = [
    'Imo State Agency for the Control of AIDS (IMSACA)',
    'Imo State Universal Basic Education Board (IMSUBEB)',
    'Imo State Primary Health Care Development Agency (IMSPHCDA)',
    'Imo State Emergency Management Agency (ISEMA)',
    'National Drug Law Enforcement Agency (NDLEA)',
    'National Orientation Agency (NOA)',
    'National Youth Service Corps (NYSC)'
  ];

  return (
    <Container className="agencies-container">
      <Typography variant="h2" gutterBottom className="agencies-title">
        Agencies
      </Typography>
      <Typography variant="body1" className="agencies-description">
        The Imo State Ministry of Women Affairs and Social Welfare collaborates with various agencies to implement programs and initiatives aimed at empowering women and supporting vulnerable groups. These agencies play a critical role in helping us achieve our mission and vision.
      </Typography>
      <Typography variant="h4" gutterBottom className="agencies-subtitle">
        Our Partner Agencies
      </Typography>
      <Grid container spacing={4} className="agencies-grid">
        {agencies.map((agency, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card className="agencies-card">
              <CardContent>
                <Typography variant="h6" className="agencies-card-title">{agency}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Typography variant="body1" className="agencies-thank-you">
        We are grateful for the support and collaboration of these agencies, which help us to deliver effective programs and services to the people of Imo State.
      </Typography>
    </Container>
  );
};

export default Agencies;