import React from 'react';
import './Gallery.css'; 

import g1 from '../images/g1.png';
import g2 from '../images/g2.png';
import g3 from '../images/g3.png';
import g4 from '../images/g4.png';
import g5 from '../images/g5.png';
import g6 from '../images/g6.png';

const images = [g1, g2, g3, g4, g5, g6];

const Gallery = () => {
  return (
    <section className="gallary" id="gallary">
      <div className="container">
        <div className="main-txt">
          <h1><span></span>Gallary</h1>
        </div>

        <div className="row" style={{ marginTop: '30px' }}>
          {images.map((img, index) => (
            <div className="col-md-4 py-3 py-md-0" key={index}>
              <div className="card">
                <img src={img} alt={`Gallery ${index + 1}`} height="230px" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
