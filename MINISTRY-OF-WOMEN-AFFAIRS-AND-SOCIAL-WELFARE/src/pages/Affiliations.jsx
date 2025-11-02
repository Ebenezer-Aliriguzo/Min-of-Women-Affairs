import React from 'react';
import { Container, Typography, List, ListItem, ListItemText } from '@mui/material';
import './Affiliations.css';

const Affiliations = () => {
  return (
    <Container className="affiliations-container">
      <Typography variant="h3" gutterBottom>Affiliations</Typography>
      <Typography variant="body1" paragraph>
        The Imo State Ministry of Women Affairs and Social Welfare is proud to collaborate with various organizations and institutions to achieve our goals of empowering women and supporting vulnerable groups. Our affiliations help us to implement effective programs and extend our reach to more communities.
      </Typography>
      <Typography variant="h4" gutterBottom>Our Key Affiliations</Typography>
      <List>
        <ListItem>
          <ListItemText primary="United Nations Children's Fund (UNICEF)" />
        </ListItem>
        <ListItem>
          <ListItemText primary="World Health Organization (WHO)" />
        </ListItem>
        <ListItem>
          <ListItemText primary="United Nations Development Programme (UNDP)" />
        </ListItem>
        <ListItem>
          <ListItemText primary="Caritas Nigeria" />
        </ListItem>
        <ListItem>
          <ListItemText primary="Alliance for Africa" />
        </ListItem>
        <ListItem>
          <ListItemText primary="National Agency for the Prohibition of Trafficking in Persons (NAPTIP)" />
        </ListItem>
        <ListItem>
          <ListItemText primary="International Federation of Women Lawyers (FIDA)" />
        </ListItem>
      </List>
      <Typography variant="body1" paragraph>
        We are deeply grateful for the support and collaboration of these organizations, which enable us to make a significant impact in the lives of women and vulnerable groups in Imo State.
      </Typography>
    </Container>
  );
};

export default Affiliations;