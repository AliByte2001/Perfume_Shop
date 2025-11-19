export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-8">
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left */}
        <div>
          <h3 className="font-semibold mb-2">Company</h3>
          <ul className="text-sm space-y-1">
            <li>Support</li>
            <li>About Us</li>
            <li>Terms & Service</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Middle */}
        <div>
          <h3 className="font-semibold mb-2">Subscribe</h3>
          <p className="text-sm mb-2">Subscribe for email notifications</p>
          <form className="flex gap-2">
            <input
              className="px-3 py-2 rounded-l text-gray-900"
              placeholder="Enter your email"
            />
            <button className="bg-brand-500 px-4 py-2 rounded-r text-white">
              Subscribe
            </button>
          </form>
        </div>

        {/* Right */}
        <div>
          <h3 className="font-semibold mb-2">Order</h3>
          <ul className="text-sm space-y-1 mb-2">
            <li>Track</li>
            <li>Policy</li>
          </ul>

          <div className="flex gap-3 mt-2">
            <a>IG</a>
            <a>FB</a>
            <a>TW</a>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-gray-400 py-3">
        © {new Date().getFullYear()} Your Brand — All rights reserved
      </div>
    </footer>
  );
}
