import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <div className="grid mb-6 gap-3 mx-auto">
      <h1 className="text-2xl md:text-6xl font-bold text-gray-900 mb-3 ">
        Web3 Identity Explorer
      </h1>
      <p className="text-lg text-gray-700 ml-2">
        Discover cross-platform profiles linked to any blockchain address
      </p>
    </div>
  );
};

export default HeroSection;