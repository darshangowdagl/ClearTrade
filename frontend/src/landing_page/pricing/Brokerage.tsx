export default function Brokerage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row py-16 border-t border-gray-200 gap-8">
        <div className="w-full md:w-2/3">
          <a
            href="#"
            className="text-blue-600 hover:text-blue-800 mb-6 inline-block"
          >
            <h3 className="text-xl font-medium">Brokerage calculator</h3>
          </a>
          <ul className="list-disc pl-5 text-xs text-gray-500 space-y-4 leading-relaxed">
            <li>
              Call & Trade and RMS auto-squareoff: Additional charges of ₹50 +
              GST per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
        </div>
        <div className="w-full md:w-1/3 text-center md:text-left">
          <a
            href="#"
            className="text-blue-600 hover:text-blue-800 inline-block"
          >
            <h3 className="text-xl font-medium">List of charges</h3>
          </a>
        </div>
      </div>
    </div>
  );
}
