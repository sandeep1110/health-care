// src/components/Sidebar.jsx
import React from 'react';
import '../styles/Sidebar.css';
import { navigationLinks, bottomLinks,bottomLink } from '../data/navigation';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="logo">Health<span>care.</span></div>

      <nav className="nav">
        {navigationLinks.map((link, index) => (
          <div key={index} className={`nav-item ${link.active ? 'active' : ''}`}>
            <link.icon className="icon" />
            <span>{link.label}</span>
          </div>
        ))}
      </nav>

      <div className="bottom-links">
        <p>Tools</p>
        {bottomLinks.map((link, index) => (
          <div key={index} className="nav-item">
            <link.icon className="icon" />
            <span>{link.label}</span>
          </div>
          
        ))}
      </div>
      <div className="bottom-link">
       
        {bottomLink.map((link, index) => (
          <div key={index} className="nav-item">
            <link.icon className="icon" />
            <span>{link.label}</span>
          </div>
          
        ))}
      </div>
    </aside>

  );
};

export default Sidebar;
