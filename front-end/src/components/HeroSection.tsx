import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <div className="grid mb-2 gap-3">
      <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
        Web3 Identity Explorer
      </h1>
      <p className="text-base md:text-lg lg:text-xl text-gray-700">
        Discover cross-platform profiles linked to any blockchain address
      </p>
    </div>
  );
};

export default HeroSection;