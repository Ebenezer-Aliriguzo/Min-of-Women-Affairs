import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
import galleryImage from '../assets/gallery-image.jpg'; // Corrected path
import './Media.css';

const mediaItems = [
  {
    title: 'Gallery',
    description: 'Explore photos from our various events and initiatives.',
    image: galleryImage, // Use imported image
    link: '/gallery'
  },
  {
    title: 'Videos',
    description: 'Watch videos highlighting our programs and activities.',
    image: 'path/to/videos-image.jpg', // Assuming you have this image as well
    link: '/videos'
  }
];

const Media = () => {
  return (
    <Container className="media-container">
      <Typography variant="h3" gutterBottom>Media</Typography>
      <Typography variant="body1" paragraph>
        Discover more about the Imo State Ministry of Women Affairs and Social Welfare through our media resources. Explore our gallery and watch videos to learn more about our programs, events, and initiatives.
      </Typography>
      <Grid container spacing={4}>
        {mediaItems.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card className="media-card">
              <CardMedia
                component="img"
                alt={item.title}
                height="200"
                image={item.image}
                title={item.title}
              />
              <CardContent>
                <Typography variant="h5" component="div">
                  {item.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {item.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Typography variant="h4" gutterBottom className="video-title">
        Featured Video
      </Typography>
      <div className="video-container">
        <iframe 
          width="560" 
          height="315" 
          src="https://www.youtube.com/embed/5Ft_72QCXWs" 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </div>
    </Container>
  );
};

export default Media;