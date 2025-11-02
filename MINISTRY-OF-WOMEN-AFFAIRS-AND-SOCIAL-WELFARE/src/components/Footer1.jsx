import React from 'react';
import './Footer1.css';
import alliance from '../assets/alliance-for-africa.png';
import caritas from '../assets/caritas.png';
import humanRights from '../assets/human-rights.png';
import unicef from '../assets/unicef.png';
import unitedNations from '../assets/united-nations.png';

const Footer1 = () => {
  return (
    <footer className="footer1">
      <h2 className="footer-title">Our Partners</h2>
      <div className="footer-logos">
      <marquee>
         <img src={alliance} alt="Alliance for Africa" className="footer1-logo" />
        <img src={caritas} alt="Caritas" className="footer1-logo" />
        <img src={humanRights} alt="Human Rights" className="footer1-logo" />
        <img src={unicef} alt="UNICEF" className="footer1-logo" />
        <img src={unitedNations} alt="United Nations" className="footer1-logo" />
        </marquee>
      </div>
    </footer>
  );
};

export default Footer1;
