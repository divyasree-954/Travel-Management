import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import './PackageDetails.css';
import BookTour from './BookTour';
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

const PackageDetails = () => {
  const { title } = useParams();
const pkg = packagesData.find((p) => p.title === decodeURIComponent(title));

  const [rating, setRating] = useState(0);

  if (!pkg) {
    return <div className="text-danger">Package not found</div>;
  }

  return (
    <div className="package-detail container my-5">
      <h1 className="mb-4">{pkg.title}</h1>
      <img src={pkg.img} alt={pkg.title} className="img-fluid mb-3" />
      <p><strong>Price:</strong> ${pkg.price}</p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestias, officiis
        necessitatibus. Lorem ipsum dolor sit amet.
      </p>

      <div className="rating my-3">
        <h5>Rate this destination:</h5>
        {[1, 2, 3, 4, 5].map((star) => (
          <i
            key={star}
            className={`fa-star fa ${rating >= star ? 'fa-solid checked' : 'fa-regular'}`}
            onClick={() => setRating(star)}
            style={{ cursor: 'pointer', fontSize: '24px', marginRight: '5px' }}
          ></i>
        ))}
      </div>

      <h3 className="mt-5">Book Your Tour</h3>
      <BookTour defaultDestination={pkg.title} />
    </div>
  );
};
export default PackageDetails;
