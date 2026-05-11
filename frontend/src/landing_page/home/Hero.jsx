function Hero() {
  return (
    <div className="container mx-auto px-5 py-10">
      <div className="flex flex-col items-center text-center">
        <h1 className="mt-5 text-5xl font-bold">Invest in everything</h1>

        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          Online platform to invest in stocks, derivatives, mutual funds, and
          more.
        </p>

        <button className="mt-6 w-[30%] bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition">
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Hero;
