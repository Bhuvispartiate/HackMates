import { Chrome } from 'lucide-react';

export function LoginPage() {
  const handleGoogleLogin = () => {
    // In a real app, this would integrate with Google OAuth
    console.log('Google login initiated');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/50 via-indigo-50/30 to-purple-50/50 relative flex items-center justify-center">
      {/* Animated background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md px-4 relative z-10">
        <div className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-3xl shadow-2xl p-8 sm:p-10 hover:shadow-3xl transition-all duration-300">
          {/* Logo and Branding */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 rounded-3xl shadow-xl flex items-center justify-center hover:scale-110 transition-transform duration-300 mb-4">
              <span className="text-white font-semibold text-3xl">TC</span>
            </div>
            <h1 className="text-gray-900 text-2xl sm:text-3xl font-semibold mb-2">Welcome to TechClub Hub</h1>
            <p className="text-gray-600 text-sm sm:text-base text-center">
              Your professional platform for tech clubs, hackathons, and collaboration
            </p>
          </div>

          {/* Divider */}
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/60"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-4 bg-white/60 backdrop-blur-md text-gray-500 rounded-full">
                Sign in to continue
              </span>
            </div>
          </div>

          {/* Google Sign In Button */}
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white/80 backdrop-blur-md border border-white/60 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 hover:scale-105 group"
          >
            <Chrome className="w-6 h-6 text-blue-600 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-gray-800 font-semibold text-base sm:text-lg">Continue with Google</span>
          </button>

          {/* Footer Info */}
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500">
              By signing in, you agree to our{' '}
              <a href="#" className="text-blue-700 hover:text-blue-900 underline transition-colors">
                Terms of Service
              </a>
              {' '}and{' '}
              <a href="#" className="text-blue-700 hover:text-blue-900 underline transition-colors">
                Privacy Policy
              </a>
            </p>
          </div>

          {/* Features Info */}
          <div className="mt-8 space-y-3">
            <div className="flex items-start gap-3 text-sm text-gray-700">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
              <span>Access club announcements and updates</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-gray-700">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
              <span>Showcase your projects and collaborate</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-gray-700">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
              <span>Discover hackathons and events</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
