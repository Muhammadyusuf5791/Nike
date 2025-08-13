import React, { useState } from 'react';
import './Navbar.css';
import { MdSportsGymnastics } from "react-icons/md";
import { FaChevronCircleRight, FaRegHeart } from "react-icons/fa";
import { SiNike } from "react-icons/si";
import { IoIosSearch, IoIosClose } from "react-icons/io";
import { GrBasket } from "react-icons/gr";
import { FaBars } from "react-icons/fa";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSearch = () => {
    setSearchActive(!searchActive);
  };

  return (
    <div className='navbar'>
      {/* Top Header Section */}
      <div className="top-header">
        <div className="left">
          <MdSportsGymnastics className='icon' />
          <FaChevronCircleRight className='icon' />
        </div>
        <div className="right">
          <p>Find a Store</p>
          <p>Help</p>
          <p>Join Us</p>
          <p>Sign In</p>
        </div>
      </div>

      {/* Main Header Section */}
      <header className="header">
        <div className="logo">
          <SiNike className='icon' />
        </div>

        {/* Hamburger Menu Button (Mobile) */}
        <div className="hamburger" onClick={toggleMenu}>
          {isMenuOpen ? <IoIosClose className='icon' /> : <FaBars className='icon' />}
        </div>

        {/* Navigation Menu */}
        <nav className={isMenuOpen ? "active" : ""}>
          <ul>
            <li><a href="#">New and Featured</a></li>
            <li><a href="#">Men</a></li>
            <li><a href="#">Women</a></li>
            <li><a href="#">Kids</a></li>
          </ul>
        </nav>

        {/* Search and Icons */}
        <div className={`content ${searchActive ? "search-active" : ""}`}>
          <div className="search-container">
            <IoIosSearch className='search-icon' onClick={toggleSearch} />
            <input 
              type="text" 
              placeholder='Search' 
              className={searchActive ? "active" : ""}
            />
          </div>
          <FaRegHeart className='icon' />
          <GrBasket className='icon' />
        </div>
      </header>
    </div>
  );
};

export default Navbar;