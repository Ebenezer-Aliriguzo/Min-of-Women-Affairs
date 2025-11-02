import React from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
import './Programmes.css';

const programmes = [
  {
    title: 'Empowerment of Widows',
    description: 'Widows often face economic hardship and social discrimination. The ministry has developed various empowerment programs to improve their quality of life.',
    image: '/src/assets/empowerment-of-widows.jpg',
    details: [
      'Widows’ Skill Acquisition and Training Programs - Training in tailoring, baking, soap making, and other vocational skills.',
      'Microfinance Support for Widows - Providing grants and soft loans to help widows start businesses.',
      'Housing and Welfare Support - Ensuring widows have access to safe housing and social welfare benefits.',
      'Legal Aid and Advocacy - Protecting widows from property deprivation, inheritance abuse, and discrimination.',
      'Poverty Alleviation Schemes - Creating opportunities for widows to participate in economic activities.',
    ]
  },
  {
    title: 'Elderly and Women Support Programs',
    description: 'This program provides social and financial assistance to senior citizens and women, ensuring their well-being and inclusion in society.',
    image: '/src/assets/elderly-and-women.jpg',
    details: [
      'Elderly Care and Welfare Services - Providing access to healthcare, food support, and social inclusion programs for senior citizens.',
      'Old People’s Home and Community Support - Establishing elderly care centers and supporting families caring for elderly relatives.',
      'Health and Wellness Programs - Conducting medical outreach programs to address common health challenges in older adults.',
      'Financial Assistance for the Elderly - Offering pensions, social security benefits, and emergency financial relief.',
      'Women Empowerment Seminars and Training - Organizing leadership, financial literacy, and business training programs for women.',
    ]
  },
  {
    title: 'Ending Female Genital Mutilation (FGM) in Imo State',
    description: 'FGM remains a harmful traditional practice that violates the rights of girls and women. The ministry has launched an aggressive campaign to eradicate it in Imo State.',
    image: '/src/assets/ending-fgm.jpg',
    details: [
      'Community Awareness and Sensitization Programs - Educating families, traditional leaders, and communities on the dangers of FGM.',
      'Legislation and Law Enforcement - Enforcing strict penalties for individuals who practice or support FGM.',
      'Support for FGM Survivors - Providing medical treatment, counseling, and rehabilitation for victims.',
      'Partnership with NGOs and International Organizations - Collaborating with UNICEF, WHO, and other agencies to fight FGM.',
      'Training of Traditional Birth Attendants (TBAs) - Re-orienting TBAs to abandon FGM and adopt safe childbirth practices.',
    ]
  },
  {
    title: 'Programs for Children',
    description: 'Children are a priority group for the ministry, and various programs have been established to promote their welfare and rights.',
    image: '/src/assets/programs-for-children.jpg',
    details: [
      'Child Protection and Rescue Services  Rescuing abused, abandoned, or trafficked children and placing them in safe homes.',
      'Scholarship and Education Support - Providing scholarships and school supplies to underprivileged children.',
      'Juvenile Rehabilitation and Reintegration - Offering corrective education and counseling for children involved in crime.',
      'Adoption and Foster Care Services - Ensuring orphaned and abandoned children are placed in loving families.',
      'School Feeding and Nutrition Programs - Partnering with stakeholders to provide nutritious meals to schoolchildren.',
      'Child Rights Awareness Campaigns - Educating communities on the importance of child protection and development.',
    ]
  },
  {
    title: 'Empowerment for Persons Living with Disabilities (PWDs)',
    description: 'The ministry is committed to promoting inclusivity and equal opportunities for persons with disabilities.',
    image: '/src/assets/empowerment-pwds.jpg',
    details: [
      'Vocational Training and Employment Programs - Providing skills training and job placement for persons with disabilities.',
      'Access to Microfinance and Business Support - Offering grants and soft loans for businesses owned by PWDs.',
      'Education and Scholarship Support - Ensuring access to quality education for children and youths with disabilities.',
      'Assistive Devices Distribution - Providing wheelchairs, hearing aids, and other mobility aids.',
      'Disability Rights Advocacy and Legal Support - Enforcing disability rights laws and policies to prevent discrimination.',
      'Public Infrastructure Accessibility - Ensuring that public buildings, roads, and transportation systems are disability-friendly.',
    ]
  },
];

const Programmes = () => {
  return (
    <Container className="programmes-container">
      <Typography variant="h3" gutterBottom>Our Programmes</Typography>
      <Grid container spacing={4}>
        {programmes.map((programme, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card className="programme-card">
              <CardMedia
                component="img"
                alt={programme.title}
                height="200"
                image={programme.image}
                title={programme.title}
              />
              <CardContent>
                <Typography variant="h5" component="div">
                  {programme.title}
                </Typography>
                <Typography variant="body1" component="p">
                  {programme.description}
                </Typography>
                <ul>
                  {programme.details.map((detail, idx) => (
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

export default Programmes;