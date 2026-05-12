import { ArrowRight } from "lucide-react";

interface LeftSectionProps {
  imageURL: string;
  productName: string;
  productDescription: string;
  tryDemo?: string;
  learnMore: string;
  googlePlay?: string;
  appStore?: string;
}

export default function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}: LeftSectionProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 mb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <img src={imageURL} alt={productName} className="w-full h-auto" />
        </div>
        <div className="p-4 md:p-8">
          <h1 className="text-3xl font-semibold text-gray-800 mb-6">
            {productName}
          </h1>
          <p className="text-gray-600 leading-relaxed mb-8">
            {productDescription}
          </p>
          <div className="flex flex-wrap gap-8 mb-8">
            {tryDemo && (
              <a
                href={tryDemo}
                className="flex items-center text-blue-600 hover:text-gray-800 font-medium transition-colors"
              >
                Try Demo <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            )}
            <a
              href={learnMore}
              className="flex items-center text-blue-600 hover:text-gray-800 font-medium transition-colors"
            >
              Learn More <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
          {(googlePlay || appStore) && (
            <div className="flex gap-6 mt-4">
              {googlePlay && (
                <a href={googlePlay}>
                  <img
                    src="media/images/googlePlayBadge.svg"
                    alt="Get it on Google Play"
                    className="h-10"
                  />
                </a>
              )}
              {appStore && (
                <a href={appStore}>
                  <img
                    src="media/images/appstoreBadge.svg"
                    alt="Download on the App Store"
                    className="h-10"
                  />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
