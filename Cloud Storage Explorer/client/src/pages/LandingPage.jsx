import React from 'react';
import { Link } from 'react-router-dom';
import { MdCloud, MdSecurity, MdSpeed, MdDevices } from 'react-icons/md';

const features = [
  { icon: MdCloud, title: 'AWS S3 Storage', desc: 'Store files securely in Amazon S3 with enterprise-grade reliability.' },
  { icon: MdSecurity, title: 'Secure & Private', desc: 'JWT authentication and encrypted storage keep your files safe.' },
  { icon: MdSpeed, title: 'Fast Uploads', desc: 'Multi-file drag & drop uploads with real-time progress tracking.' },
  { icon: MdDevices, title: 'Access Anywhere', desc: 'Fully responsive design works on desktop, tablet, and mobile.' },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Gradient background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-xl flex items-center justify-center">
            <MdCloud className="text-white text-xl" />
          </div>
          <span className="font-bold text-lg">Cloud Storage Explorer</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="btn-secondary text-sm">Sign In</Link>
          <Link to="/register" className="btn-primary text-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 text-center px-6 pt-20 pb-24 max-w-4xl mx-auto animate-slide-up">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 text-violet-300 text-sm mb-6">
          <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse" />
          Powered by Amazon S3
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
          Your Files,{' '}
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            Anywhere
          </span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Upload, organize, preview, and share your files securely in the cloud. Built with React, Node.js, and AWS S3.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register" className="btn-primary text-base px-8 py-3">
            Start for Free
          </Link>
          <Link to="/login" className="btn-secondary text-base px-8 py-3">
            Sign In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-6 pb-24 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card p-6 hover:border-white/20 transition-all duration-300 hover:scale-[1.02]">
              <div className="w-11 h-11 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                <Icon className="text-white text-xl" />
              </div>
              <h3 className="text-white font-semibold mb-2">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 border-t border-white/5 text-gray-600 text-sm">
        © {new Date().getFullYear()} Cloud Storage Explorer — Built with React & AWS S3
      </footer>
    </div>
  );
};

export default LandingPage;
