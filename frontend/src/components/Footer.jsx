export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10 pt-10 ">

      {/* TOP SECTION */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 px-6 pb-10">

        {/* Get to Know Us */}
        <div>
          <h3 className="text-white font-semibold mb-3">Get to Know Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Press Releases</li>
            <li className="hover:text-white cursor-pointer">Our Blog</li>
          </ul>
        </div>

        {/* Connect With Us */}
        <div>
          <h3 className="text-white font-semibold mb-3">Connect With Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Facebook</li>
            <li className="hover:text-white cursor-pointer">Instagram</li>
            <li className="hover:text-white cursor-pointer">Twitter</li>
          </ul>
        </div>

        {/* Make Money With Us */}
        <div>
          <h3 className="text-white font-semibold mb-3">Make Money With Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Sell on Ekart</li>
            <li className="hover:text-white cursor-pointer">Affiliate Program</li>
            <li className="hover:text-white cursor-pointer">Advertise Your Products</li>
            <li className="hover:text-white cursor-pointer">Become a Supplier</li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="text-white font-semibold mb-3">Let Us Help You</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Your Account</li>
            <li className="hover:text-white cursor-pointer">Returns Centre</li>
            <li className="hover:text-white cursor-pointer">100% Purchase Protection</li>
            <li className="hover:text-white cursor-pointer">Help</li>
          </ul>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-gray-700"></div>

      {/* Footer Bottom */}
      <div className="flex flex-col sm:flex-row justify-between items-center px-6 py-4 max-w-7xl mx-auto text-sm text-gray-400">
        <p>© {new Date().getFullYear()} Ekart. All Rights Reserved.</p>

        <div className="flex gap-4 mt-3 sm:mt-0">
          <p className="hover:text-white cursor-pointer">Terms</p>
          <p className="hover:text-white cursor-pointer">Privacy</p>
          <p className="hover:text-white cursor-pointer">Cookies</p>
        </div>
      </div>
    </footer>
  );
}
