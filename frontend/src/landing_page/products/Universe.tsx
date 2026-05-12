export default function Universe() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-12 text-center">
      <h1 className="text-3xl font-semibold text-gray-800 mb-4">
        The Zerodha Universe
      </h1>
      <p className="text-gray-600 mb-16">
        Extend your trading and investment experience even further with our
        partner platforms
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 mb-16">
        {/* Repeating 6 times as in original, mapping an array for cleaner code */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center p-4"
          >
            <img
              src="media/images/smallcaseLogo.png"
              alt="Partner Logo"
              className="w-48 mb-4 opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
            />
            <p className="text-sm text-gray-500">
              Thematic investment platform
            </p>
          </div>
        ))}
      </div>

      <button className="px-8 py-3 bg-[#387ed1] hover:bg-[#2b64a8] text-white font-medium text-lg rounded transition-colors w-full md:w-auto">
        Signup Now
      </button>
    </div>
  );
}
