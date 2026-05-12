import Navbar from "../Navbar";
import Footer from "../Footer";

export default function Signup() {
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-semibold text-gray-800 mb-6">
          Join 1+ Crore investors & traders
        </h1>
        <p className="text-gray-600 mb-8 text-center max-w-lg">
          Open a trading and Demat account online and start investing for free.
        </p>
        {/* Form elements will go here */}
      </div>
      <Footer />
    </>
  );
}
