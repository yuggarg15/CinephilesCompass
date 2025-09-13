import React from 'react';

const Logo = ({ className = "w-auto h-10" }) => (
  <svg
    className={className}
    viewBox="0 0 206 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Cinephile's Compass Logo"
  >
    <path
      d="M24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4Z"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      d="M24 44L14.636 30.364L4 24L14.636 17.636L24 4L33.364 17.636L44 24L33.364 30.364L24 44Z"
      stroke="currentColor"
      strokeWidth="4"
    />
    <text
      x="56"
      y="32"
      fontFamily="Arial, sans-serif"
      fontSize="28"
      fontWeight="bold"
      fill="currentColor"
    >
      Cinephile
    </text>
  </svg>
);

export default Logo;