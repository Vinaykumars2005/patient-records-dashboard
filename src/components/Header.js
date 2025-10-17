import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="app-header">
      <div className="logo">Jarurat Care</div>
      <nav>
        <a href="#home">Home</a>
        <a href="#patients">Patients</a>
        <a href="#about">About</a>
      </nav>
    </header>
  );
};

export default Header;