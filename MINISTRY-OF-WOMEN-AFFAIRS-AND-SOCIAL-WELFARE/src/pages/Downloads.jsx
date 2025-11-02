import React from 'react';
import { Container, Typography, Link } from '@mui/material';
import './Downloads.css';

const Downloads = () => {
  const downloads = [
    {
      name: 'Annual Report 2024',
      url: 'path/to/annual-report-2024.pdf',
      divName: 'annual-report',
      backgroundColor: 'green-bg'
    },
    {
      name: 'Gender Equality Policy',
      url: 'path/to/gender-equality-policy.pdf',
      divName: 'gender-equality',
      backgroundColor: 'gold-bg'
    },
    {
      name: 'Child Protection Guidelines',
      url: 'path/to/child-protection-guidelines.pdf',
      divName: 'child-protection',
      backgroundColor: 'green-bg'
    },
    {
      name: 'Social Welfare Programs Overview',
      url: 'path/to/social-welfare-programs-overview.pdf',
      divName: 'social-welfare',
      backgroundColor: 'gold-bg'
    },
    // Add more downloadable resources as needed
  ];

  return (
    <Container className="downloads-container">
      <div className="downloads-title-container">
        <Typography variant="h3" gutterBottom className="downloads-title">
          Downloads
        </Typography>
      </div>
      <div className="downloads-description-container">
        <Typography variant="body1" paragraph className="downloads-description">
          Here you can find and download important documents and resources related to the Imo State Ministry of Women Affairs and Social Welfare.
        </Typography>
      </div>
      {downloads.map((download, index) => (
        <div key={index} className={`downloads-box ${download.backgroundColor}`}>
          <div className={download.divName}>
            <Typography variant="h6" className="downloads-card-title">{download.name}</Typography>
            <Link href={download.url} target="_blank" rel="noopener noreferrer" className="download-link">
              {download.url}
            </Link>
          </div>
        </div>
      ))}
    </Container>
  );
};

export default Downloads;