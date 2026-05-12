export default function Team() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-12 border-t border-gray-200">
        <h1 className="text-3xl font-semibold text-center text-gray-800">
          People
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-12 text-gray-600 leading-loose text-lg">
        <div className="flex flex-col items-center text-center">
          <img
            src="media/images/nithinKamath.jpg"
            alt="Nithin Kamath"
            className="rounded-full w-1/2 object-cover"
          />
          <h4 className="mt-8 text-2xl font-medium text-gray-800">
            Nithin Kamath
          </h4>
          <h6 className="text-gray-500">Founder, CEO</h6>
        </div>
        <div className="flex flex-col justify-center">
          <p className="mb-4">
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p className="mb-4">
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p className="mb-4">Playing basketball is his zen.</p>
          <p>
            Connect on{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Homepage
            </a>{" "}
            /{" "}
            <a href="#" className="text-blue-600 hover:underline">
              TradingQnA
            </a>{" "}
            /{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
