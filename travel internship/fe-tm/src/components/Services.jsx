import React from "react";
import "./Services.css"; // Custom CSS
const Services = () => {
  const serviceItems = [
    { icon: "fas fa-hotel", title: "Affordable Hotel", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. A, eaque." },
    { icon: "fas fa-utensils", title: "Food & Drinks", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. A, eaque." },
    { icon: "fas fa-bullhorn", title: "Safty Guide", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. A, eaque." },
    { icon: "fas fa-globe-asia", title: "Around The World", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. A, eaque." },
    { icon: "fas fa-plane", title: "Fastest Travel", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. A, eaque." },
    { icon: "fas fa-hiking", title: "Adventures", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. A, eaque." },
  ];
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="main-txt">
          <h1><span>S</span>ervices</h1>
        </div>

        <div className="row-group">
          {serviceItems.map((item, index) => (
            <div className="card-wrapper" key={index}>
              <div className="card">
                <i className={item.icon}></i>
                <div className="card-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Services;


