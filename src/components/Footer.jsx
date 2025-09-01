import React from 'react';
import { Hammer, Star, Sword, Shield, Globe, Target, Zap, Mail, MapPin, Calendar } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <Hammer className="h-12 w-12 text-red-500" />
              <Star className="h-10 w-10 text-yellow-400" />
              <div className="text-4xl font-bold">
                <span className="text-red-500">MARXIST</span>
                <span className="text-yellow-400">NOW!</span>
              </div>
            </div>
            <p className="text-lg mb-4 font-semibold">
              <strong>REVOLUTIONARY EDUCATION FOR THE WORKING CLASS</strong>
            </p>
            <p className="text-base mb-6">
              Empowering workers through comprehensive Marxist education, socialist theory, and communist principles. 
              <strong> UNITE, EDUCATE, LIBERATE!</strong>
            </p>
            <div className="flex items-center space-x-4">
              <Globe className="h-6 w-6 text-red-500" />
              <Target className="h-6 w-6 text-yellow-400" />
              <Zap className="h-6 w-6 text-red-500" />
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-red-500">QUICK LINKS</h3>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-red-500 font-semibold">✊ HOME</a></li>
              <li><a href="/about" className="hover:text-red-500 font-semibold">🚩 ABOUT US</a></li>
              <li><a href="/resources" className="hover:text-red-500 font-semibold">📚 RESOURCES</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-400">CONTACT</h3>
            <div className="space-y-2">
              <p className="flex items-center"><Mail className="mr-2 h-5 w-5" /> nilecomun@gmail.com</p>
              <p className="flex items-center"><MapPin className="mr-2 h-5 w-5" /> International</p>
              <p className="flex items-center"><Calendar className="mr-2 h-5 w-5" /> Est. 2024</p>
            </div>
          </div>
        </div>

        <div className="border-t border-red-900 mt-8 pt-8 text-center">
          <p className="text-lg font-bold">
            <span className="text-red-500">WORKERS OF THE WORLD, UNITE!</span> ✊ 
            <span className="text-yellow-400"> © 2024 MarxistNow! Educational Platform</span>
          </p>
          <div className="flex justify-center items-center mt-4 space-x-4">
            <Hammer className="h-6 w-6 text-red-500" />
            <Star className="h-6 w-6 text-yellow-400" />
            <Sword className="h-6 w-6 text-red-500" />
            <Shield className="h-6 w-6 text-yellow-400" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;