import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-gray-200 mb-16">
      <div className="py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold text-gray-800 mb-4">
          Technology
        </h1>
        <h3 className="text-xl text-gray-600 mb-6">
          Sleek, modern and intuitive trading platforms
        </h3>
        <p className="text-gray-700">
          Check out our{" "}
          <a
            href="#"
            className="inline-flex items-center text-blue-600 hover:text-gray-800 font-medium transition-colors"
          >
            investment offerings <ArrowRight className="w-4 h-4 ml-1" />
          </a>
        </p>
      </div>
    </div>
  );
}
