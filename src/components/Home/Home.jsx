import React from "react";
import "./Home.css";
import Slider from "react-slick";
import { FaCaretRight } from "react-icons/fa";

// Slick CSS import
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Home = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="home">
      <div className="carousel-container">
        <Slider {...settings}>
          <div className="card1 card">
            <div className="text">
            <h3>Just In: Air Max Muse & Air Superfly</h3>
            <h1>LEADERS OF THE PACK</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat, asperiores!
            </p>
            <div className="buttons">
              <button>Shop</button>
              <button>Watch <FaCaretRight className="icon" /></button>
            </div>
            </div>
          </div>
          <div className="card2 card">
             <div className="text">
            <h3>Just In: Air Max Muse & Air Superfly</h3>
            <h1>LEADERS OF THE PACK</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat, asperiores!
            </p>
            <div className="buttons">
              <button>Shop</button>
              <button>Watch <FaCaretRight className="icon" /></button>
            </div>
            </div>
          </div>
          <div className="card3 card">
             <div className="text">
            <h3>Just In: Air Max Muse & Air Superfly</h3>
            <h1>LEADERS OF THE PACK</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat, asperiores!
            </p>
            <div className="buttons">
              <button>Shop</button>
              <button>Watch <FaCaretRight className="icon" /></button>
            </div>
            </div>
          </div>
        </Slider>
      </div>
    </div>
  );
};

export default Home;
