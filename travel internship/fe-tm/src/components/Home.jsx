import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <section className="home" id="home">
      <div className="content">
        <h5>Welcome To World</h5>
        <h1>Visit <span className="changecontent">Place</span></h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae, nisi.</p>
        <a href="#book" className="btn">Book Place</a>
      </div>
    </section>
  );
};

export default Home;


