export default function Hero() {
  return (
    <section className="bg-[#387ed1] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <h4 className="text-xl font-medium">Support Portal</h4>
          <a
            href="#"
            className="text-white hover:text-gray-200 underline underline-offset-4"
          >
            Track Tickets
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h1 className="text-2xl font-medium mb-6">
              Search for an answer or browse help topics to create a ticket
            </h1>
            <input
              type="text"
              placeholder="Eg. how do I activate F&O"
              className="w-full px-4 py-3 rounded text-gray-800 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <div className="flex flex-wrap gap-4 text-sm">
              <a href="#" className="underline hover:text-gray-200">
                Track account opening
              </a>
              <a href="#" className="underline hover:text-gray-200">
                Track segment activation
              </a>
              <a href="#" className="underline hover:text-gray-200">
                Intraday margins
              </a>
              <a href="#" className="underline hover:text-gray-200">
                Kite user manual
              </a>
            </div>
          </div>

          <div className="md:pl-12">
            <h1 className="text-2xl font-medium mb-6">Featured</h1>
            <ol className="list-decimal pl-5 space-y-4 text-white">
              <li>
                <a
                  href="#"
                  className="underline hover:text-gray-200 leading-relaxed"
                >
                  Current Takeovers and Delisting - January 2024
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="underline hover:text-gray-200 leading-relaxed"
                >
                  Latest Intraday leverages - MIS & CO
                </a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
