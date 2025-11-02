import React from 'react';
import { IconButton } from '@mui/material';
import { FaFacebookF, FaWhatsapp, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { SiX } from 'react-icons/si';
import logo from '../assets/ismwasw-logo1.png';
import './Footer2.css';

const Footer2 = () => {
  return (
    <footer className="footer2">
      <div className="footer2-content">
        <div className="footer2-logo-container">
          <img src={logo} alt="ISMWSW Logo" className="footer2-logo" />
          <p className="footer2-logo-text">Imo State Ministry of Women Affairs and Social Welfare</p>
        </div>
        <div className="footer2-center">
          <div className="contact-info">
            <div className="contact-item">
              <FaEnvelope />
              <p>ministryofwomenaffairs@gmail.com</p>
            </div>
            <div className="contact-item">
              <FaPhoneAlt />
              <p>+2348063505414</p>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt />
              <p>Block 7, Imo State Secretariat, Port Harcourt Road, PMB 460281,<br /> Port Harcourt Road, Owerri, Imo State</p>
            </div>
          </div>
          <div className="social-media-icons">
            <IconButton component="a" href="https://web.facebook.com/imostatemwa" target="_blank" rel="noopener noreferrer" className="social-icon facebook">
              <FaFacebookF />
            </IconButton>
            <IconButton component="a" href="https://x.com/imostatemwa?lang=en" target="_blank" rel="noopener noreferrer" className="social-icon x">
              <SiX />
            </IconButton>
            <IconButton component="a" href="https://wa.me/08063505414" target="_blank" rel="noopener noreferrer" className="social-icon whatsapp">
              <FaWhatsapp />
            </IconButton>
            <IconButton component="a" href="https://mail.google.com/" target="_blank" rel="noopener noreferrer" className="social-icon gmail">
              <FaEnvelope />
            </IconButton>
          </div>
        </div>
        <div className="footer2-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/about-us">About Us</a></li>
            <li><a href="/agencies">Agencies</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/programmes">Programmes</a></li>
            <li><a href="/partners">Partners</a></li>
            <li><a href="/media">Media</a></li>
            <li><a href="/press-releases">Press Releases</a></li>
            <li><a href="/news">News</a></li>
            <li><a href="/downloads">Downloads</a></li>
            <li><a href="/report-case">Report Case</a></li>
          </ul>
        </div>
      </div>
      <p>&copy; 2025 | Imo State Ministry of Women Affairs and Social Welfare | All Rights Reserved</p>
    </footer>
  );
};

export default Footer2;