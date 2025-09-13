import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../features/search/components/SearchBar';

const Header = () => {
  return (
    <header className="bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white hover:text-cyan-400 transition-colors">
          Cinephile's Compass
        </Link>
        <div className="w-full max-w-xs">
          <SearchBar />
        </div>
      </div>
    </header>
  );
};

export default Header;