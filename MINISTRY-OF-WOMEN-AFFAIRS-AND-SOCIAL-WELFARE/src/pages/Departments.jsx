import React from 'react';
import { Container, Typography, Grid, Card, CardContent, Link } from '@mui/material';
import './Downloads.css';

const Downloads = () => {
  const downloads = [
    {
      name: 'Annual Report 2024',
      url: 'path/to/annual-report-2024.pdf',
      backgroundColor: 'green-bg'
    },
    {
      name: 'Gender Equality Policy',
      url: 'path/to/gender-equality-policy.pdf',
      backgroundColor: 'gold-bg'
    },
    {
      name: 'Child Protection Guidelines',
      url: 'path/to/child-protection-guidelines.pdf',
      backgroundColor: 'green-bg'
    },
    {
      name: 'Social Welfare Programs Overview',
      url: 'path/to/social-welfare-programs-overview.pdf',
      backgroundColor: 'gold-bg'
    },
    // Add more downloadable resources as needed
  ];

  return (
    <Container className="downloads-container">
      <Typography variant="h3" gutterBottom className="downloads-title">
        Downloads
      </Typography>
      <Typography variant="body1" paragraph className="downloads-description">
        Here you can find and download important documents and resources related to the Imo State Ministry of Women Affairs and Social Welfare.
      </Typography>
      <Grid container spacing={4} className="downloads-grid">
        {downloads.map((download, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card className={`downloads-card ${download.backgroundColor}`}>
              <CardContent>
                <Typography variant="h6" className="downloads-card-title">{download.name}</Typography>
                <Link href={download.url} target="_blank" rel="noopener noreferrer" className="download-link">
                  {download.url}
                </Link>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Downloads;