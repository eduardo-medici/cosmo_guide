import React from 'react';

export default function CosmoButton({ children, onClick, disabled, className = "" }) {
  return (
    <button 
      className={`cosmo-button ${className}`} 
      onClick={onClick} 
      disabled={disabled}
    >
      {children}
    </button>
  );
}