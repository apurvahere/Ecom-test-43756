import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] px-4 text-center">
      <h1 className="text-7xl font-extrabold text-indigo-600 mb-4 tracking-tighter">
        404
      </h1>
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-4 tracking-tight">
        Page Not Found
      </h2>
      <p className="text-slate-500 mb-8 max-w-md text-base leading-relaxed">
        Oops! The page you are looking for doesn't exist or has been moved.
        Let's get you back on track.
      </p>
      <Link
        to="/"
        className="px-8 py-3.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all duration-200 shadow-[0_0_15px_rgba(79,70,229,0.2)] hover:shadow-[0_0_20px_rgba(79,70,229,0.4)]"
      >
        Go Back Home
      </Link>
    </div>
  );
};
