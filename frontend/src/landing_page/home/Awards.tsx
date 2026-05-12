export default function Awards() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="p-4 md:p-12">
          <img
            src="media/images/largestBroker.svg"
            alt="Largest Broker"
            className="w-full h-auto"
          />
        </div>
        <div className="p-4 md:p-12 mt-8 md:mt-0">
          <h1 className="text-3xl font-semibold text-gray-800 mb-4">
            Largest stock broker in India
          </h1>
          <p className="mb-8 text-gray-600 text-lg">
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>
          <div className="grid grid-cols-2 gap-4 mb-8 text-gray-700">
            <ul className="space-y-4 list-disc pl-5">
              <li>Futures and Options</li>
              <li>Commodity derivatives</li>
              <li>Currency derivatives</li>
            </ul>
            <ul className="space-y-4 list-disc pl-5">
              <li>Stocks & IPOs</li>
              <li>Direct mutual funds</li>
              <li>Bonds and Govt. Securities</li>
            </ul>
          </div>
          <img
            src="media/images/pressLogos.png"
            alt="Press Logos"
            className="w-[90%] mx-auto md:mx-0 mt-8"
          />
        </div>
      </div>
    </div>
  );
}
