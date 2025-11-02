import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
import './Services.css';

const services = [
  {
    title: 'Women Empowerment and Development',
    description: 'Training women in various trades and businesses to promote self-reliance.',
    image: '/src/assets/women-empowerment.jpg',
    details: [
      'Entrepreneurship and Skill Acquisition Programs',
      'Microfinance and Grants',
      'Leadership and Political Participation Training',
      'Cooperative Society Support',
    ]
  },
  {
    title: 'Child Welfare and Protection Services',
    description: 'Providing shelter, legal aid, and psychological support for vulnerable children.',
    image: '/src/assets/child-welfare.jpg',
    details: [
      'Rescue and Rehabilitation of Abused and Abandoned Children',
      'Adoption and Foster Care Services',
      'Education and Scholarship Support',
      'Prevention of Child Trafficking and Child Labor',
    ]
  },
  {
    title: 'Gender-Based Violence (GBV) Response and Prevention',
    description: 'Providing immediate intervention for survivors of domestic violence, rape, and abuse.',
    image: '/src/assets/gbv-response.jpg',
    details: [
      '24/7 GBV Helpline and Emergency Response',
      'Counseling and Rehabilitation Centers',
      'Legal Aid Services',
      'Community Awareness and Advocacy',
    ]
  },
  {
    title: 'Social Welfare and Rehabilitation Services',
    description: 'Providing financial aid, skill training, and welfare support for vulnerable groups.',
    image: '/src/assets/social-welfare.jpg',
    details: [
      'Support for Widows and Elderly Persons',
      'Rehabilitation of Destitute and Homeless Persons',
      'Substance Abuse and Drug Rehabilitation',
      'Disability Inclusion and Accessibility Programs',
    ]
  },
  {
    title: 'Family and Social Support Services',
    description: 'Providing mediation, relationship counseling, and family support programs.',
    image: '/src/assets/family-support.jpg',
    details: [
      'Marriage and Family Counseling',
      'Parental Guidance and Child Upbringing Workshops',
      'Legal Mediation for Family Disputes',
    ]
  },
  {
    title: 'Support for Orphans and Vulnerable Children (OVC)',
    description: 'Providing safe homes and educational support for orphans and vulnerable children.',
    image: '/src/assets/ovc-support.jpg',
    details: [
      'Orphanage and Shelter Management',
      'Educational and Vocational Training',
      'Health and Nutrition Support',
    ]
  },
  {
    title: 'Advocacy and Policy Development',
    description: 'Ensuring compliance with national and international human rights standards.',
    image: '/src/assets/advocacy-policy.jpg',
    details: [
      'Implementation of Child Rights and Gender Policies',
      'Collaboration with NGOs and International Agencies',
      'Community Engagement and Public Sensitization',
    ]
  },
];

const Services = () => {
  return (
    <Container className="services-container">
      <Typography variant="h3" gutterBottom>Our Services</Typography>
      <Typography variant="body1" paragraph>
        The Imo State Ministry of Women Affairs and Social Welfare is committed to the empowerment, protection, and well-being of women, children, persons with disabilities, and other vulnerable groups. Our services are designed to promote social justice, gender equality, and community development across Imo State. Below are the key services we provide:
      </Typography>
      <Grid container spacing={4}>
        {services.map((service, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card className="service-card">
              <CardMedia
                component="img"
                alt={service.title}
                height="200"
                image={service.image}
                title={service.title}
              />
              <CardContent>
                <Typography variant="h5" component="div">
                  {service.title}
                </Typography>
                <Typography variant="body1" component="p">
                  {service.description}
                </Typography>
                <ul>
                  {service.details.map((detail, idx) => (
                    <li key={idx}>
                      <Typography variant="body2" component="p">
                        {detail}
                      </Typography>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Services;