import { PlusCircle } from "lucide-react";

export default function CreateTicket() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-12">
      <h1 className="text-2xl font-semibold text-gray-800 mb-12">
        To create a ticket, select a relevant topic
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-8">
        {/* Mapping an array to render the 6 identical columns cleaner */}
        {[...Array(6)].map((_, i) => (
          <div key={i}>
            <h4 className="flex items-center text-xl font-medium text-gray-800 mb-6">
              <PlusCircle className="w-5 h-5 mr-3 text-gray-600" /> Account
              Opening
            </h4>
            <div className="flex flex-col space-y-3">
              <a
                href="#"
                className="text-blue-600 hover:text-gray-800 transition-colors"
              >
                Online Account Opening
              </a>
              <a
                href="#"
                className="text-blue-600 hover:text-gray-800 transition-colors"
              >
                Offline Account Opening
              </a>
              <a
                href="#"
                className="text-blue-600 hover:text-gray-800 transition-colors"
              >
                Company, Partnership and HUF Account
              </a>
              <a
                href="#"
                className="text-blue-600 hover:text-gray-800 transition-colors"
              >
                Opening
              </a>
              <a
                href="#"
                className="text-blue-600 hover:text-gray-800 transition-colors"
              >
                NRI Account Opening
              </a>
              <a
                href="#"
                className="text-blue-600 hover:text-gray-800 transition-colors"
              >
                Charges at Zerodha
              </a>
              <a
                href="#"
                className="text-blue-600 hover:text-gray-800 transition-colors"
              >
                Zerodha IDFC FIRST Bank 3-in-1 Account
              </a>
              <a
                href="#"
                className="text-blue-600 hover:text-gray-800 transition-colors"
              >
                Getting Started
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
