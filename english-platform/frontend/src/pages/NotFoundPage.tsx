import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
      <div className="max-w-lg w-full text-center space-y-8">

        {/* Animated number */}
        <div className="relative">
          <div className="text-[180px] font-extrabold leading-none select-none"
               style={{
                 background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',
                 WebkitBackgroundClip: 'text',
                 WebkitTextFillColor: 'transparent',
                 filter: 'drop-shadow(0 8px 32px rgba(99,102,241,0.3))'
               }}>
            404
          </div>
          {/* Floating emoji */}
          <div className="absolute top-6 right-8 text-6xl animate-bounce">🤔</div>
        </div>

        <div className="soft-ui-box p-10 space-y-6">
          <h1 className="text-3xl font-extrabold text-gray-800">Page not found</h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            Looks like this lesson doesn't exist yet — or you wandered off the curriculum! Let's get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              onClick={() => navigate(-1)}
              className="soft-ui-box px-8 py-4 font-bold text-gray-600 hover:text-primary-600 transition-colors"
            >
              ← Go Back
            </button>
            <Link
              to="/"
              className="px-8 py-4 bg-primary-600 text-white font-bold rounded-2xl shadow-lg hover:bg-primary-700 hover:-translate-y-1 transition-all"
            >
              🏠 Back to Dashboard
            </Link>
          </div>
        </div>

        {/* Quick nav chips */}
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            { to: '/modules', label: '📚 A1 Modules' },
            { to: '/booking', label: '📅 Book a Class' },
            { to: '/profile', label: '👤 My Profile' },
          ].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="soft-ui-box px-5 py-3 text-sm font-bold text-gray-500 hover:text-primary-600 transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
