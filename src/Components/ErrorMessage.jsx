import React from 'react';
import { Link } from 'react-router';

const ErrorMessage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-900 to-black text-white px-4">
      <div className="text-center max-w-lg">
        
        {/* Big Error Code */}
        <h1 className="text-8xl font-extrabold text-red-500 drop-shadow-lg">
          404
        </h1>

        {/* Title */}
        <h2 className="mt-4 text-2xl md:text-3xl font-semibold">
          Oops! Page not found
        </h2>

        {/* Description */}
        <p className="mt-3 text-gray-400">
          The page you’re looking for doesn’t exist or has been moved.
        </p>

        {/* Button */}
        <Link to="/">
          <button className="mt-6 px-6 py-3 bg-red-500 hover:bg-red-600 transition-all duration-300 rounded-2xl shadow-lg hover:scale-105">
            Go Back Home
          </button>
        </Link>

        {/* Optional extra vibe */}
        <p className="mt-6 text-sm text-gray-500">
          Lost in the code? Let’s get you back on track 🚀
        </p>

      </div>
    </div>
  );
};

export default ErrorMessage;
