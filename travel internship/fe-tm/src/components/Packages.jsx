import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Packages.css';
import uk from '../images/uk.png';
import france from '../images/france.png';
import pakistan from '../images/pakistan.png';
import italy from '../images/italy.png';
import india from '../images/india.png';
import us from '../images/us.png';
const packagesData = [
  { img: uk, title: 'United Kingdom', price: 500 },
  { img: france, title: 'France', price: 500 },
  { img: pakistan, title: 'Pakistan', price: 500 },
  { img: italy, title: 'Italy', price: 500 },
  { img: india, title: 'India', price: 500 },
  { img: us, title: 'United States', price: 500 }
];
const Packages = () => {
  const navigate = useNavigate();

  const handleBookNow = (index) => {
    navigate(`/package/${index}`);
  };

  return (
    <section className="packages" id="packages">
      <div className="container">
        <div className="main-txt">
          <h1><span>P</span>ackages</h1>
        </div>
        <div className="row" style={{ marginTop: '30px' }}>
          {packagesData.map((pkg, index) => (
            <div className="col-md-4 py-3 py-md-0" key={index}>
              <div className="card">
                <img src={pkg.img} alt={pkg.title} />
                <div className="card-body">
                <h3>{pkg.title}</h3>

                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ut, doloribus!</p>
                  <div className="star">
                    <i className="fa-solid fa-star checked"></i>
                    <i className="fa-solid fa-star checked"></i>
                    <i className="fa-solid fa-star checked"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <h6>Price: <strong>${pkg.price}</strong></h6>
   <button onClick={() => navigate(`/package/${encodeURIComponent(pkg.title)}`)} className="btn btn-primary">
  Book Now
</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Packages;
