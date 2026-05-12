import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#fbfbfb] border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1">
            <img src="/images/logo.svg" alt="Zerodha" className="w-32 mb-6" />
            <p className="text-sm text-gray-500">
              &copy; 2010 - 2024, Not Zerodha Broking Ltd.
              <br /> All rights reserved.
            </p>
          </div>

          <div className="col-span-1 flex flex-col space-y-3">
            <p className="text-lg font-medium text-gray-800 mb-2">Company</p>
            <Link
              to="/about"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              About
            </Link>
            <Link
              to="/product"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Products
            </Link>
            <Link
              to="/pricing"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Pricing
            </Link>
            <Link
              to="/"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Referral programme
            </Link>
            <Link
              to="/"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Careers
            </Link>
            <Link
              to="/"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Zerodha.tech
            </Link>
            <Link
              to="/"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Press & media
            </Link>
            <Link
              to="/"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Zerodha cares (CSR)
            </Link>
          </div>

          <div className="col-span-1 flex flex-col space-y-3">
            <p className="text-lg font-medium text-gray-800 mb-2">Support</p>
            <Link
              to="/support"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>
            <Link
              to="/support"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Support portal
            </Link>
            <Link
              to="/"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Z-Connect blog
            </Link>
            <Link
              to="/"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              List of charges
            </Link>
            <Link
              to="/"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Downloads & resources
            </Link>
          </div>

          <div className="col-span-1 flex flex-col space-y-3">
            <p className="text-lg font-medium text-gray-800 mb-2">Account</p>
            <Link
              to="/signup"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Open an account
            </Link>
            <Link
              to="/"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              Fund transfer
            </Link>
            <Link
              to="/"
              className="text-gray-500 hover:text-blue-600 transition-colors"
            >
              60 day challenge
            </Link>
          </div>
        </div>

        <div className="text-xs text-gray-400 space-y-4 leading-relaxed">
          <p>
            Zerodha Broking Ltd.: Member of NSE​ &​ BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>
          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>
          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>
          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
        </div>
      </div>
    </footer>
  );
}
