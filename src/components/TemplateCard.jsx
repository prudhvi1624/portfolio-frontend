import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="w-full flex justify-center mt-4">
      <div className="w-[90%] bg-white rounded-full px-6 py-3 flex justify-between items-center shadow-lg">
        
        <h1 className="font-bold text-lg">Linktree*</h1>

        <div className="hidden md:flex gap-6 text-sm">
          <span>Products</span>
          <span>Templates</span>
          <span>Marketplace</span>
          <span>Learn</span>
          <span>Pricing</span>
        </div>

        <div className="flex gap-3">
          <button className="px-4 py-1 bg-gray-200 rounded-full text-sm">
            Log in
          </button>
          <button className="px-4 py-1 bg-black text-white rounded-full text-sm">
            Sign up free
          </button>
        </div>

      </div>
    </div>
  );
};

export default Navbar;