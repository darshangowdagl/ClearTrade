export default function Hero() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 mb-12">
      <div className="flex flex-col items-center text-center">
        <img
          src="media/images/homeHero.png"
          alt="Hero Image"
          className="mb-12 max-w-full h-auto w-[800px]"
        />
        <h1 className="mt-4 text-4xl md:text-5xl font-semibold text-gray-800">
          Invest in everything
        </h1>
        <p className="mt-4 text-xl text-gray-600 mb-8">
          Online platform to invest in stocks, derivatives, mutual funds, and
          more
        </p>
        <button className="px-8 py-3 bg-[#387ed1] hover:bg-[#2b64a8] text-white font-medium text-lg rounded transition-colors w-full sm:w-auto">
          Signup Now
        </button>
      </div>
    </div>
  );
}
