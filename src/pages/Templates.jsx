import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { FaInstagram, FaYoutube, FaTiktok, FaTwitter } from "react-icons/fa";

const templates = [
  {
    name: "Artemis",
    bg: "/images/template1.jpg",
    user: "Hydra Juice",
    links: ["Our drinks", "Find us", "Wellbeings", "Podcast"],
  },
  {
    name: "Balcombe",
    bg: "/images/template2.jpg",
    user: "Katy Delma",
    links: ["Travel Blog", "Travel Tips", "Hiking Gear", "Camera Gear"],
  },
  {
    name: "Boulton",
    bg: "/images/template3.jpg",
    user: "Matthew Hugh",
    links: ["YouTube", "TikTok", "Instagram"],
  },
  {
    name: "Athlete",
    bg: "/images/template4.jpg",
    user: "Dena Presley",
    links: ["Running Tracks", "Trail Routes", "Diet Routine"],
  },
  {
    name: "Creator",
    bg: "/images/template5.jpg",
    user: "Lowell Silvia",
    links: ["Skate Parks", "Book Me", "Affiliate Links"],
  },
  {
    name: "Bakery",
    bg: "/images/template6.jpg",
    user: "Bake House",
    links: ["Menu", "Special Offers", "Order Now"],
  },
];

const Templates = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#f4f6f5] min-h-screen">

      <Navbar />

      {/* HEADER */}
      <div className="text-center mt-16 px-6">
        <h1 className="text-5xl font-bold text-gray-900">
          Explore Templates
        </h1>
        <p className="mt-4 text-gray-600 text-lg">
          Choose a design that fits your brand
        </p>
      </div>

      {/* FILTERS */}
      <div className="flex justify-center gap-4 mt-8 flex-wrap px-6">
        {["All", "Creator", "Business", "Music", "Fitness", "Travel"].map(
          (item, i) => (
            <button
              key={i}
              className="px-5 py-2 bg-white border rounded-full text-sm hover:bg-black hover:text-white transition cursor-pointer"
            >
              {item}
            </button>
          )
        )}
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-12 px-10 py-16 max-w-7xl mx-auto">

        {templates.map((t, index) => (
          <div
            key={index}
            className="text-center cursor-pointer"
            onClick={() => navigate(`/template/${index}`)}
          >

            {/* PHONE CARD */}
            <div
              className="w-[270px] h-[540px] mx-auto rounded-[40px] overflow-hidden shadow-2xl relative p-6 flex flex-col items-center hover:scale-105 transition duration-300"
              style={{
                backgroundImage: `url(${t.bg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div>

              {/* CONTENT */}
              <div className="relative z-10 w-full text-center text-gray-900">

                {/* PROFILE */}
                <div className="w-16 h-16 bg-white rounded-full mx-auto mb-3 shadow-md border"></div>

                <h2 className="font-bold text-lg">{t.user}</h2>

                {/* LINKS */}
                <div className="mt-6 space-y-3">
                  {t.links.map((link, i) => (
                    <div
                      key={i}
                      className="bg-white/80 backdrop-blur px-4 py-2 rounded-full text-sm shadow hover:bg-white transition"
                    >
                      {link}
                    </div>
                  ))}
                </div>

                {/* SOCIAL ICONS */}
                <div className="flex justify-center gap-4 mt-6 text-lg">
                  <FaInstagram className="hover:scale-110 transition" />
                  <FaYoutube className="hover:scale-110 transition" />
                  <FaTiktok className="hover:scale-110 transition" />
                  <FaTwitter className="hover:scale-110 transition" />
                </div>

              </div>

            </div>

            {/* TEMPLATE NAME */}
            <h3 className="mt-4 font-semibold text-gray-800">
              {t.name}
            </h3>

          </div>
        ))}

      </div>
      <Footer />
    </div>
    
  );
};

export default Templates;