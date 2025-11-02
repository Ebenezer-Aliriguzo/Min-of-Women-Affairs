import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { LoadingProvider } from './context/LoadingContext';
import NavBar1 from './components/NavBar1';
import NavBar2 from './components/NavBar2';
import Footer1 from './components/Footer1';
import Footer2 from './components/Footer2';
import Spinner from './components/Spinner';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Departments from './pages/Departments';
import Parastatals from './pages/Parastatals';
import Agencies from './pages/Agencies';
import Affiliations from './pages/Affiliations';
import Services from './pages/Services';
import Programmes from './pages/Programmes';
// import Partners from './pages/Partners';
// import Media from './pages/Media';
import PressReleases from './pages/PressReleases';
import News from './pages/News';
import Downloads from './pages/Downloads';
import ContactUs from './pages/ContactUs';
import WhoWeAre from './pages/WhoWeAre';
import HonourableCommissioner from './pages/HonourableCommissioner';
import OurStructure from './pages/OurStructure';
import CEOs from './pages/CEOs';
import PermanentSecretary from './pages/PermanentSecretary';
import HeadOfDepartments from './pages/HeadOfDepartments';
import Staff from './pages/Staff';
import ReportCase from './components/ReportCase';
import ImageCarousel from './components/Carousel';

import './App.css';

function App() {
  return (
    <LoadingProvider>
      <Router>
        <NavBar1 />
        <NavBar2 />
        <Spinner />
        <ImageCarousel />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/about-us/who-we-are" element={<WhoWeAre />} />
          <Route path="/about-us/honourable-commissioner" element={<HonourableCommissioner />} />
          <Route path="/about-us/our-structure" element={<OurStructure />} />
          <Route path="/about-us/ceos" element={<CEOs />} />
          <Route path="/about-us/ceos/permanent-secretary" element={<PermanentSecretary />} />
          <Route path="/about-us/head-of-departments" element={<HeadOfDepartments />} />
          <Route path="/about-us/staff" element={<Staff />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/parastatals" element={<Parastatals />} />
          <Route path="/agencies" element={<Agencies />} />
          <Route path="/affiliations" element={<Affiliations />} />
          <Route path="/services" element={<Services />} />
          <Route path="/programmes" element={<Programmes />} />
          {/* <Route path="/partners" element={<Partners />} /> */}
          {/* <Route path="/media" element={<Media />} /> */}
          <Route path="/press-releases" element={<PressReleases />} />
          <Route path="/news/:id" element={<News />} />
          <Route path="/downloads" element={<Downloads />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/report-case" element={<ReportCase />} />
        </Routes>
        <Footer1 />
        <Footer2 />
      </Router>
    </LoadingProvider>
  );
}

export default App;