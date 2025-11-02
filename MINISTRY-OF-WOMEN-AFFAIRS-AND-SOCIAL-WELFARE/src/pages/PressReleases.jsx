import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
import './PressReleases.css';

const pressReleases = [
  {
    title: 'Imo State Joins Global Community to Commemorate International Day of Zero Tolerance for FGM',
    description: `The Ministry of Women Affairs and Social Welfare (MWASW), in collaboration with the Office of the Imo First Lady and supported by the United Nations Population Fund (UNFPA), has joined other states in Nigeria to commemorate the International Day of Zero Tolerance for Female Genital Mutilation (FGM).

Speaking at a town hall meeting in Ikeduru Local Government, the Honorable Commissioner for Women and Social Welfare, Lady Nkechinyere Ugwu (UNJP), emphasized that FGM is a harmful practice that affects millions of girls and women worldwide, causing severe physical and emotional harm.

"Today, we come together with a shared purpose to raise our voices, raise awareness, and reaffirm our collective commitment to eradicating FGM," Commissioner Ugwu said. "FGM is a health issue, a violation of human rights, and an assault on the dignity and well-being of women and girls."

Commissioner Ugwu expressed her gratitude to the Imo First Family for their continuous commitment and resolve to eradicate FGM. She also thanked partners, including UNFPA, UNICEF, and civil society organizations, for their support.

Dr. Uche Odom, of the Imo State Primary Health Development Agency, highlighted the consequences of FGM, including prolonged labor and severe effects on women's sexual and reproductive health.

Mrs. Chinwe Adimmadu, from the Ministry of Education, appealed to parents to take an active role in their children's education and to serve as good role models.

The event featured presentations, dances, and the distribution of certificates and bags to students. Dignitaries in attendance included HRH Eze Geo Anika, directors from the Ministry of Women Affairs and Social Welfare, and representatives from local schools and communities.
By Nneka Nwogu, Information Officer`,
    image: '/src/assets/press-release-1.jpg',
    date: '2025-02-06'
  },
  // Add more press releases as needed
];

const PressReleases = () => {
  return (
    <Container className="press-releases-container">
      <Typography variant="h3" gutterBottom>Press Releases</Typography>
      <Grid container spacing={4}>
        {pressReleases.map((release, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card className="press-release-card">
              <CardMedia
                component="img"
                alt={release.title}
                height="200"
                image={release.image}
                title={release.title}
              />
              <CardContent>
                <Typography variant="h5" component="div">
                  {release.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {release.description}
                </Typography>
                <Typography variant="body2" color="textSecondary" className="press-release-date">
                  {new Date(release.date).toDateString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default PressReleases;