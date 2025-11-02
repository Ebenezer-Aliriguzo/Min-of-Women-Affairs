import React from 'react';
import { Container, Typography, Grid, Button, List, ListItem, ListItemText } from '@mui/material';
import hopeImage from '../assets/hope1.jpg';
import commissionerImage from '../assets/commissioner1.jpg';
import './WhoWeAre.css';

const WhoWeAre = () => {
  return (
    <Container className="who-we-are-container">
      <div className="welcome-container">
        <Typography variant="h2" gutterBottom className="who-we-are-card-title">
          Welcome to the Imo State Ministry of Women Affairs and Social Welfare
        </Typography>
      </div>
      <Grid container spacing={4} className="who-we-are-grid">
        <Grid item xs={12} md={4}>
          <img src={hopeImage} alt="Hope" className="who-we-are-image" />
        </Grid>
        <Grid item xs={12} md={4}>
          <div className="who-we-are-card">
            <Typography variant="h5" className="who-we-are-card-title">Our Mandate</Typography>
            <Typography variant="body2">
              The mandate of the Ministry is to empower, protect, and advance the social rights of women, children, and other vulnerable persons. It formulates policies, coordinates interventions, and ensures the mainstreaming of their interests in decentralized planning and operations at all levels.
            </Typography>
          </div>
        </Grid>
        <Grid item xs={12} md={4}>
          <img src={commissionerImage} alt="Commissioner" className="who-we-are-image" />
        </Grid>
        <Grid item xs={12} md={12}>
          <div className="who-we-are-card">
            <Typography variant="h5" className="who-we-are-card-title">Our Vision</Typography>
            <Typography variant="body2">
              “A Nigerian society where the social, economic, and political empowerment and rights of women, children, persons with disabilities, and other vulnerable persons are inclusive and strengthened at all levels of governance for sustainable peace and development.”
            </Typography>
          </div>
        </Grid>
        <Grid item xs={12} md={12}>
          <div className="who-we-are-card">
            <Typography variant="h5" className="who-we-are-card-title">Our Mission</Typography>
            <Typography variant="body2">
              To act and coordinate all interventions that promote and strengthen the social, economic, and political empowerment and rights of Nigerian women, children, and other vulnerable groups in society, to build a healthier, peaceful, and thriving nation.
            </Typography>
          </div>
        </Grid>
        <Grid item xs={12} md={12}>
          <div className="who-we-are-card">
            <Typography variant="h4" gutterBottom className="who-we-are-card-title">
              Our Key Responsibilities
            </Typography>
            <List>
              <ListItem>
                <ListItemText primary="Providing social welfare services to orphans, widows, and vulnerable children." />
              </ListItem>
              <ListItem>
                <ListItemText primary="Preventing and responding to cases of domestic violence and child abuse." />
              </ListItem>
              <ListItem>
                <ListItemText primary="Supporting economic empowerment programs for women." />
              </ListItem>
              <ListItem>
                <ListItemText primary="Enhancing the rights and well-being of people with disabilities." />
              </ListItem>
              <ListItem>
                <ListItemText primary="Collaborating with NGOs and international organizations on social development projects." />
              </ListItem>
            </List>
          </div>
        </Grid>
        <Grid item xs={12} md={12}>
          <div className="who-we-are-card">
            <Typography variant="h5" className="who-we-are-card-title">Join Us</Typography>
            <Typography variant="body2">
              Join us in our efforts to empower women and support social welfare by volunteering.
            </Typography>
            <Button variant="contained" href="/about-us" className="learn-more-button">
              Learn More About Us
            </Button>
          </div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default WhoWeAre;