import React, { useState } from 'react';
import { Container, Typography, TextField, Button } from '@mui/material';
import './ContactUs.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  return (
    <Container className="contact-us-container">
      <Typography variant="h3" gutterBottom>Contact Us</Typography>
      <Typography variant="body1" paragraph>
        We would love to hear from you! Please fill out the form below and we will get in touch with you shortly.
      </Typography>
      <form onSubmit={handleSubmit} className="contact-form">
        <TextField
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          fullWidth
          margin="normal"
          multiline
          rows={4}
          required
        />
        <Button variant="contained" type="submit" className="submit-button">
          Send
        </Button>
      </form>
    </Container>
  );
};

export default ContactUs;