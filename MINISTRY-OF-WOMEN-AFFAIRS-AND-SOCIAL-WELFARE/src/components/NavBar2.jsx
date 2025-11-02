import React, { useState } from 'react';
import { AppBar, Toolbar, Menu, MenuItem, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import './NavBar2.css';

const NavBar2 = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [currentMenu, setCurrentMenu] = useState(null);
  const [subMenuAnchorEl, setSubMenuAnchorEl] = useState(null);

  const handleClick = (event, menu) => {
    setAnchorEl(event.currentTarget);
    setCurrentMenu(menu);
  };

  const handleSubMenuClick = (event) => {
    setSubMenuAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setCurrentMenu(null);
    setSubMenuAnchorEl(null);
  };

  return (
    <AppBar position="static" className="navbar2">
      <Toolbar className="navbar2-toolbar">
        <div className="navbar2-links">
          <Link to="/">Home</Link>
          <div className="navbar2-dropdown">
            <Link to="/about-us" onClick={(e) => handleClick(e, 'about-us')}>About Us</Link>
            <IconButton onClick={(e) => handleClick(e, 'about-us')} className="navbar2-dropdown-icon">
              <ArrowDropDownIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl) && currentMenu === 'about-us'}
              onClose={handleClose}
            >
              <MenuItem onClick={handleClose}><Link to="/about-us/who-we-are">Who We Are</Link></MenuItem>
              <MenuItem onClick={handleClose}><Link to="/about-us/honourable-commissioner">Honourable Commissioner</Link></MenuItem>
              <MenuItem onClick={handleClose}><Link to="/about-us/our-structure">Our Structure</Link></MenuItem>
              <MenuItem onClick={handleClose}>
                <div className="submenu">
                  <Link to="/about-us/ceos">CEOs</Link>
                  <IconButton onClick={handleSubMenuClick} className="submenu-icon">
                    <ArrowRightIcon />
                  </IconButton>
                  <Menu
                    anchorEl={subMenuAnchorEl}
                    open={Boolean(subMenuAnchorEl) && currentMenu === 'about-us'}
                    onClose={handleClose}
                    className="nested-menu"
                  >
                    <MenuItem onClick={handleClose}><Link to="/about-us/ceos/permanent-secretary">Permanent Secretary</Link></MenuItem>
                  </Menu>
                </div>
              </MenuItem>
              <MenuItem onClick={handleClose}><Link to="/about-us/head-of-departments">Head Of Departments</Link></MenuItem>
              <MenuItem onClick={handleClose}><Link to="/about-us/staff">Staff</Link></MenuItem>
            </Menu>
          </div>
          <div className="navbar2-dropdown">
            <Link to="/departments" onClick={(e) => handleClick(e, 'departments')}>Departments</Link>
            <IconButton onClick={(e) => handleClick(e, 'departments')} className="navbar2-dropdown-icon">
              <ArrowDropDownIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl) && currentMenu === 'departments'}
              onClose={handleClose}
            >
              <MenuItem onClick={handleClose}><Link to="/departments/department-of-child">Department of Child</Link></MenuItem>
              <MenuItem onClick={handleClose}><Link to="/departments/department-of-women-affairs">Department of Women Affairs</Link></MenuItem>
              <MenuItem onClick={handleClose}><Link to="/departments/accounts-department">Accounts Department</Link></MenuItem>
              <MenuItem onClick={handleClose}><Link to="/departments/admin-department">Admin Department</Link></MenuItem>
              <MenuItem onClick={handleClose}><Link to="/departments/department-of-social-welfare">Department of Social Welfare</Link></MenuItem>
              <MenuItem onClick={handleClose}><Link to="/departments/department-of-rehabilitation">Department of Rehabilitation</Link></MenuItem>
            </Menu>
          </div>
          <Link to="/agencies">Agencies</Link>
          <Link to="/services">Services</Link>
          <Link to="/programmes">Programmes</Link>
          <Link to="/partners">Partners</Link>
          <Link to="/media">Media</Link>
          <Link to="/press-releases">Press Releases</Link>
          <Link to="/news">News</Link>
          <Link to="/downloads">Downloads</Link>
          <Link to="/contact-us">Contact Us</Link>
          <Link to="/report-case">Report Case</Link>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar2;