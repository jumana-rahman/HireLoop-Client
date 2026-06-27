import Link from 'next/link';

export default function ForbiddenPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-6 selection:bg-red-500 selection:text-white">
      <div className="text-center max-w-md">
        {/* Animated/Styled Badge */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-600 mb-6 animate-bounce">
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 15v2m0-8v4m-9 5h18c1.11 0 2-.89 2-2V7c0-1.11-.89-2-2-2H5c-1.11 0-2 .89-2 2v10c0 1.11.89 2 2 2z"
            ></path>
          </svg>
        </div>

        {/* Error Code & Title */}
        <h1 className="text-7xl font-extrabold text-gray-900 tracking-tight mb-2">
          403
        </h1>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Access Denied
        </h2>

        {/* Message */}
        <p className="text-gray-600 mb-8 leading-relaxed">
          Hold up! You don&apos;t have permission to access this page. It&apos;s either restricted or you stumbled into a digital VIP lounge without a pass.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/"
            className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
          >
            Go Back Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex justify-center items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
          >
            Previous Page
          </button>
        </div>
      </div>

      {/* Decorative Footer Accent */}
      <div className="absolute bottom-4 text-center text-xs text-gray-400">
        If you think this is a mistake, please contact your administrator.
      </div>
    </div>
  );
}