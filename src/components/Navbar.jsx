import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const navLink = (path) =>
    `cursor-pointer transition ${
      location.pathname === path
        ? "text-black font-semibold"
        : "text-gray-600 hover:text-black"
    }`;

  return (
    <div className="w-full bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/">
          <h1 className="font-bold text-xl cursor-pointer">
            Portfolio
          </h1>
        </Link>

        {/* MENU */}
        <div className="hidden md:flex gap-8 text-sm">

          <Link to="/dashboard">
            <span className={navLink("/products")}>Dashboard</span>
          </Link>

          <Link to="/templates">
            <span className={navLink("/templates")}>Templates</span>
          </Link>

          {/*<Link to="/marketplace">
            <span className={navLink("/marketplace")}>Marketplace</span>
          </Link>

          <Link to="/learn">
            <span className={navLink("/learn")}>Learn</span>
          </Link>*/}

          <Link to="/pricing">
            <span className={navLink("/pricing")}>Pricing</span>
          </Link>

        </div>

        {/* BUTTONS */}
        <div className="flex gap-4">

          <Link to="/login">
            <button className="px-4 py-2 bg-gray-100 rounded-md text-sm cursor-pointer hover:bg-gray-200 transition">
              Log in
            </button>
          </Link>

          <Link to="/signup">
            <button className="px-5 py-2 bg-black text-white rounded-md text-sm cursor-pointer hover:bg-gray-800 transition">
              Sign up free
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
};

export default Navbar;