import React from 'react';
import { Container, Typography, Grid, Card, CardContent } from '@mui/material';
import './OurStructure.css';

const OurStructure = () => {
  return (
    <Container className="our-structure-container">
      <Typography variant="h2" gutterBottom className="our-structure-title">
        Our Structure
      </Typography>
      <Grid container spacing={4} className="our-structure-grid">
        <Grid item xs={12} md={4}>
          <Card className="our-structure-card">
            <CardContent>
              <Typography variant="h5" className="our-structure-card-title">Commissioner</Typography>
              <Typography variant="body2">
                The Commissioner oversees the entire ministry and ensures that all policies and programs are effectively implemented.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card className="our-structure-card">
            <CardContent>
              <Typography variant="h5" className="our-structure-card-title">Permanent Secretary</Typography>
              <Typography variant="body2">
                The Permanent Secretary supports the Commissioner and manages the day-to-day administrative functions of the ministry.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card className="our-structure-card">
            <CardContent>
              <Typography variant="h5" className="our-structure-card-title">Directors</Typography>
              <Typography variant="body2">
                Directors head various departments within the ministry, each focusing on specific areas such as social welfare, women empowerment, and child protection.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={12}>
          <Typography variant="h4" gutterBottom className="our-structure-subtitle">
            Departments
          </Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card className="our-structure-card">
            <CardContent>
              <Typography variant="h6" className="our-structure-card-title">Department of Social Welfare</Typography>
              <Typography variant="body2">
                Provides support and services to orphans, widows, and vulnerable children.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card className="our-structure-card">
            <CardContent>
              <Typography variant="h6" className="our-structure-card-title">Department of Women Empowerment</Typography>
              <Typography variant="body2">
                Focuses on programs and initiatives aimed at empowering women economically, socially, and politically.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card className="our-structure-card">
            <CardContent>
              <Typography variant="h6" className="our-structure-card-title">Department of Child Protection</Typography>
              <Typography variant="body2">
                Works to prevent and respond to cases of child abuse and domestic violence.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card className="our-structure-card">
            <CardContent>
              <Typography variant="h6" className="our-structure-card-title">Department of Disability Services</Typography>
              <Typography variant="body2">
                Enhances the rights and well-being of people with disabilities.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default OurStructure;