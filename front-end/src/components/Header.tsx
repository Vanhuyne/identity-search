import React from 'react';
import logo from '../assets/logo.jpg'; // Adjust the path as necessary

// Header Component with Image Logo
const Header = () => {
  return (
    <header className="flex items-center py-4">
      <div className="flex items-center">
        <img 
          src={logo} 
          alt="WEB3 ID Logo" 
          className="w-16 h-16 rounded-full object-cover" // Increased size and made circular
        />
      </div>
    </header>
  );
};

export default Header;
