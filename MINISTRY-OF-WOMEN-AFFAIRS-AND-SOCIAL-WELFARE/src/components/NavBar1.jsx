import React from 'react';
import { AppBar, Toolbar, Typography, InputBase, IconButton, Box, Button } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import { FaFacebookF, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { SiX } from 'react-icons/si';
import './NavBar1.css';
import logo from '../assets/ismwasw-logo1.png';

const NavBar1 = () => {
  return (
    <AppBar position="static">
      <Toolbar className="navbar1-toolbar">
        <img src={logo} alt="Logo" className="navbar1-logo" />
        <Typography variant="h6" className="navbar1-title">
          Ministry of Women Affairs and Social Welfare
        </Typography>
        <Box className="social-search-container">
          <div className="social-icons">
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
          <div className="search">
            <div className="search-icon">
              <SearchIcon />
            </div>
            <InputBase
              placeholder="Search…"
              classes={{
                root: 'input-root',
                input: 'input-input',
              }}
              inputProps={{ 'aria-label': 'search' }}
            />
            <Button variant="contained" className="search-button">Search</Button>
          </div>
        </Box>
      </Toolbar>
      <marquee className="navbar-marquee">
        We received in audience Nigerian Air Force Officers Wives Association and Airmen Wives Association (NAFOWA), who came to familiarize with the ministry yesterday.
      </marquee>
    </AppBar>
  );
};

export default NavBar1;