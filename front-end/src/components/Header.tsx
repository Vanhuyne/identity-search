import React from 'react';

// Header Component with Logo
const Header = () => {
  return (
    <header className="flex items-center py-4">
      <div className="bg-black text-white px-4 py-3 rounded-2xl font-bold text-lg flex items-center">
       <span className="mr-1">WEB3</span>
      <span className="text-blue-500">ID</span>
      </div>
      
      {/* Optional tagline */}
      {/* <span className="ml-3 text-sm font-medium text-gray-600 hidden sm:block">
        Blockchain Identity Explorer
      </span> */}
    </header>
  );
};

export default Header;
