import { ArrowRight } from "lucide-react";

interface RightSectionProps {
  imageURL: string;
  productName: string;
  productDescription: string;
  learnMore: string;
}

export default function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}: RightSectionProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 mb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="p-4 md:p-8 order-2 md:order-1">
          <h1 className="text-3xl font-semibold text-gray-800 mb-6">
            {productName}
          </h1>
          <p className="text-gray-600 leading-relaxed mb-8">
            {productDescription}
          </p>
          <div>
            <a
              href={learnMore}
              className="flex items-center text-blue-600 hover:text-gray-800 font-medium transition-colors"
            >
              Learn More <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <img src={imageURL} alt={productName} className="w-full h-auto" />
        </div>
      </div>
    </div>
  );
}
