import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import './Carousel.css';
import img1 from '../assets/image1.jpg';
import img2 from '../assets/image2.jpg';
import img3 from '../assets/image3.jpg';
import img4 from '../assets/image4.jpg';
import img5 from '../assets/image5.jpg';
import img6 from '../assets/image6.jpg';
import img7 from '../assets/image7.jpg';

const ImageCarousel = () => {
  return (
    <div className="carousel-container">
      <Carousel
        autoPlay
        interval={4000}
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        showIndicators={true}
        swipeable={true}
        emulateTouch={true}
      >
        <div>
          <img src={img1} alt="Image 1" />
          <p className="carousel-caption">The Executive Governor with the Honourable Commissioner</p>
        </div>
        <div>
          <img src={img2} alt="Image 2" />
          <p className="carousel-caption">The First Lady Championing Women Affairs</p>
        </div>
        <div>
          <img src={img3} alt="Image 3" />
          <p className="carousel-caption">The Wife of the Governor Handling Women Affairs</p>
        </div>
        <div>
          <img src={img4} alt="Image 4" />
          <p className="carousel-caption">The Honourable Commissioner in Action</p>
        </div>
        <div>
          <img src={img5} alt="Image 5" />
          <p className="carousel-caption">Office of the First Lady</p>
        </div>
        <div>
          <img src={img6} alt="Image 6" />
          <p className="carousel-caption">The First Lady in Action</p>
        </div>
        <div>
          <img src={img7} alt="Image 7" />
          <p className="carousel-caption">The Executive Governor for Women Affairs</p>
        </div>
      </Carousel>
      <div className="carousel-center-text">
        Imo State Ministry of Women Affairs and Social Welfare
      </div>
    </div>
  );
};

export default ImageCarousel;