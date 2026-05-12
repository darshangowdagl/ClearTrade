import { ArrowRight } from "lucide-react";

export default function Education() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 mb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex justify-center md:justify-start">
          <img
            src="media/images/education.svg"
            alt="Education"
            className="w-[70%]"
          />
        </div>
        <div>
          <h1 className="mb-6 text-3xl font-semibold text-gray-800">
            Free and open market education
          </h1>

          <p className="text-gray-600 mb-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a
            href="#"
            className="flex items-center text-blue-600 hover:text-gray-800 font-medium transition-colors"
          >
            Varsity <ArrowRight className="w-4 h-4 ml-2" />
          </a>

          <p className="mt-10 text-gray-600 mb-4">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a
            href="#"
            className="flex items-center text-blue-600 hover:text-gray-800 font-medium transition-colors"
          >
            TradingQ&A <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </div>
      </div>
    </div>
  );
}
