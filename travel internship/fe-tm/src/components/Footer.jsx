import React from 'react';
import './Footer.css';
const Footer = () => (
  <footer id="footer">
    <h1><span>T</span>ravel</h1>
    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
    <div className="social-links">
      <i className="fa-brands fa-twitter"></i>
      <i className="fa-brands fa-facebook"></i>
      <i className="fa-brands fa-instagram"></i>
      <i className="fa-brands fa-youtube"></i>
      <i className="fa-brands fa-pinterest-p"></i>
    </div>
    <div className="credit">
      <p>Designed By <a href="#">Divya Sree</a></p>
    </div>
    <div className="copyright">
      <p>&copy; Copyright Divya. All Rights Reserved</p>
    </div>
  </footer>
);
export default Footer;

