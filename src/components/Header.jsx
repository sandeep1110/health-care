import React from 'react';
import '../styles/Header.css';
import { FaBell } from 'react-icons/fa';
import { FaUserNurse } from "react-icons/fa";
import avtar from '../assets/avtar.png'; 

const Header = () => {
  return (
    <header className="header">
      <div className="search-wrapper">
        <input
          type="text"
          className="search-bar"
          placeholder="Search"
          aria-label="Search"
        />
        <FaBell className="bell-icon" />
      </div>

      <div className="profile-section">
        <img 

          src={avtar}
          alt="User Avatar"
          className="avatar"
          
        />
        <button className="add-btn">+</button>
      </div>
    </header>
  );
};

export default Header;
