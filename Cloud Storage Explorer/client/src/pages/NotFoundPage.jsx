import React from 'react';
import { Link } from 'react-router-dom';
import { MdCloud } from 'react-icons/md';

const NotFoundPage = () => (
  <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 text-center">
    <div className="animate-slide-up">
      <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-violet-500/30">
        <MdCloud className="text-white text-4xl" />
      </div>
      <h1 className="text-white text-8xl font-extrabold mb-4 bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
        404
      </h1>
      <p className="text-white text-2xl font-bold mb-2">Page Not Found</p>
      <p className="text-gray-400 mb-8">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="btn-primary px-8 py-3 text-base">
        Go Home
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
