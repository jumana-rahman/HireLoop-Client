import Link from 'next/link';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center">
      {/* Visual Indicator / Icon */}
      <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6 shadow-sm border border-red-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-12 h-12"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
          />
        </svg>
      </div>

      {/* Text Content */}
      <h1 className="text-4xl font-extrabold text-slate-100 tracking-tight mb-3">
        Access Denied
      </h1>
      
      <p className="text-slate-300 max-w-md mb-8 leading-relaxed">
        Oops! It looks like you don&apos;t have permission to view this page. You might need to be logged in, or your account doesn&apos;t have the required role.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-xs sm:max-w-md">
        <Link
          href="/login"
          className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm"
        >
          Sign In
        </Link>
        
        <Link
          href="/"
          className="inline-flex justify-center items-center px-6 py-3 border border-slate-200 text-base font-medium rounded-xl text-slate-900 bg-white hover:bg-slate-50 transition-colors shadow-sm"
        >
          Back to Safety
        </Link>
      </div>

      {/* Helpful Hint Footer */}
      <p className="mt-12 text-xs text-slate-400">
        Think this is a mistake? Please contact your administrator or support team.
      </p>
    </div>
  );
}