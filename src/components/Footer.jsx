import { FaInstagram, FaYoutube, FaTiktok, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-[#0f172a] text-gray-300 mt-20">

      <div className="max-w-7xl mx-auto px-10 py-16">

        {/* TOP GRID */}
        <div className="grid md:grid-cols-4 gap-10">

          {/* COMPANY */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Blog</li>
              <li className="hover:text-white cursor-pointer">Marketplace</li>
              <li className="hover:text-white cursor-pointer">What's New</li>
              <li className="hover:text-white cursor-pointer">About</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* COMMUNITY */}
          <div>
            <h3 className="text-white font-semibold mb-4">Community</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">For Creators</li>
              <li className="hover:text-white cursor-pointer">Reports</li>
              <li className="hover:text-white cursor-pointer">Charities</li>
              <li className="hover:text-white cursor-pointer">Directory</li>
              <li className="hover:text-white cursor-pointer">Templates</li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Help Center</li>
              <li className="hover:text-white cursor-pointer">Getting Started</li>
              <li className="hover:text-white cursor-pointer">Features</li>
              <li className="hover:text-white cursor-pointer">FAQs</li>
              <li className="hover:text-white cursor-pointer">Report Issue</li>
            </ul>
          </div>

          {/* LEGAL */}
          <div>
            <h3 className="text-white font-semibold mb-4">Trust & Legal</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Terms</li>
              <li className="hover:text-white cursor-pointer">Privacy</li>
              <li className="hover:text-white cursor-pointer">Cookies</li>
              <li className="hover:text-white cursor-pointer">Transparency</li>
              <li className="hover:text-white cursor-pointer">Law Policy</li>
            </ul>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-12 gap-6">

          {/* BUTTONS */}
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600">
              Log in
            </button>
            <button className="px-5 py-2 bg-lime-400 text-black rounded-md hover:bg-lime-300 font-medium">
              Get started for free
            </button>
          </div>

          {/* STORE BUTTONS */}
          <div className="flex gap-3">
            <div className="bg-gray-800 px-4 py-2 rounded-md text-sm">
              App Store
            </div>
            <div className="bg-gray-800 px-4 py-2 rounded-md text-sm">
              Google Play
            </div>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 text-lg">
            <FaInstagram className="cursor-pointer hover:text-white transition" />
            <FaYoutube className="cursor-pointer hover:text-white transition" />
            <FaTiktok className="cursor-pointer hover:text-white transition" />
            <FaTwitter className="cursor-pointer hover:text-white transition" />
          </div>

        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-sm text-gray-500 pb-6">
        © 2026 Portfolio. All rights reserved.
      </div>

    </div>
  );
};

export default Footer;