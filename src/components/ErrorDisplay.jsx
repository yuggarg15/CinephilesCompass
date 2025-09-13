import React from 'react';

const ErrorDisplay = ({ message }) => {
  return (
    <div className="flex justify-center items-center h-full py-10">
      <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg" role="alert">
        <strong className="font-bold">Error: </strong>
        <span className="block sm:inline">{message || 'Something went wrong.'}</span>
      </div>
    </div>
  );
};

export default ErrorDisplay;