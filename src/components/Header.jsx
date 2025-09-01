import React from 'react';
import { Hammer, Star, Flag, Users, BookOpen, Sword, Shield } from 'lucide-react';

const Header = () => {
  return (
    <nav className="bg-black text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4">
            <Hammer className="h-10 w-10 text-red-500" />
            <Star className="h-8 w-8 text-yellow-400" />
            <div className="text-3xl font-bold">
              <span className="text-red-500">MARXIST</span>
              <span className="text-yellow-400">NOW!</span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-xl font-bold hover:text-red-500 transition-colors duration-300 flex items-center">
              <Flag className="mr-2" /> HOME
            </a>
            <a href="/about" className="text-xl font-bold hover:text-red-500 transition-colors duration-300 flex items-center">
              <Users className="mr-2" /> ABOUT
            </a>
            <a href="/resources" className="text-xl font-bold hover:text-red-500 transition-colors duration-300 flex items-center">
              <BookOpen className="mr-2" /> RESOURCES
            </a>
          </div>

          <div className="flex items-center space-x-2">
            <Sword className="h-8 w-8 text-red-500" />
            <Shield className="h-8 w-8 text-yellow-400" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;