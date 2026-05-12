import { ArrowRight } from "lucide-react";

export default function Stats() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 py-12 items-center">
        <div className="p-4 md:p-8">
          <h1 className="text-3xl font-semibold text-gray-800 mb-10">
            Trust with confidence
          </h1>

          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-medium text-gray-800 mb-2">
                Customer-first always
              </h2>
              <p className="text-gray-500">
                That's why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh
                crores worth of equity investments.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-gray-800 mb-2">
                No spam or gimmicks
              </h2>
              <p className="text-gray-500">
                No gimmicks, spam, "gamification", or annoying push
                notifications. High quality apps that you use at your pace, the
                way you like.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-gray-800 mb-2">
                The Zerodha universe
              </h2>
              <p className="text-gray-500">
                Not just an app, but a whole ecosystem. Our investments in 30+
                fintech startups offer you tailored services specific to your
                needs.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-gray-800 mb-2">
                Do better with money
              </h2>
              <p className="text-gray-500">
                With initiatives like Nudge and Kill Switch, we don't just
                facilitate transactions, but actively help you do better with
                your money.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-8 flex flex-col items-center">
          <img
            src="media/images/ecosystem.png"
            alt="Ecosystem"
            className="w-[90%] mb-8"
          />
          <div className="flex flex-col sm:flex-row gap-8 justify-center">
            <a
              href="#"
              className="flex items-center text-blue-600 hover:text-gray-800 font-medium transition-colors"
            >
              Explore our products <ArrowRight className="w-4 h-4 ml-2" />
            </a>
            <a
              href="#"
              className="flex items-center text-blue-600 hover:text-gray-800 font-medium transition-colors"
            >
              Try Kite demo <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
