import { ArrowRight } from "lucide-react";

export default function Pricing() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="w-full md:w-5/12">
          <h1 className="mb-6 text-3xl font-semibold text-gray-800">
            Unbeatable pricing
          </h1>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a
            href="#"
            className="flex items-center text-blue-600 hover:text-gray-800 font-medium transition-colors"
          >
            See Pricing <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </div>

        <div className="hidden md:block w-1/12"></div>

        <div className="w-full md:w-6/12 mb-12">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-8 border border-gray-200 rounded flex flex-col justify-center">
              <h1 className="mb-4 text-4xl font-semibold text-[#ffb000]">₹0</h1>
              <p className="text-gray-600 text-sm">
                Free equity delivery and
                <br />
                direct mutual funds
              </p>
            </div>
            <div className="p-8 border border-gray-200 rounded flex flex-col justify-center">
              <h1 className="mb-4 text-4xl font-semibold text-gray-800">₹20</h1>
              <p className="text-gray-600 text-sm">Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
