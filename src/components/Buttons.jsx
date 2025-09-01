import React from 'react';
import { Link } from 'react-router-dom';

export const PrimaryButton = ({ children, to, href, onClick, className, icon }) => {
  const baseClasses = "bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold transition-all duration-300 flex items-center justify-center";
  
  if (to) {
    return (
      <Link to={to} className={`${baseClasses} ${className}`}>
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${className}`} target="_blank" rel="noopener noreferrer">
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClasses} ${className}`}>
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

export const SecondaryButton = ({ children, to, href, onClick, className, icon }) => {
  const baseClasses = "border-2 border-white hover:bg-white hover:text-black text-white px-6 py-3 rounded-lg font-bold transition-all duration-300 flex items-center justify-center";
  
  if (to) {
    return (
      <Link to={to} className={`${baseClasses} ${className}`}>
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${className}`} target="_blank" rel="noopener noreferrer">
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClasses} ${className}`}>
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};