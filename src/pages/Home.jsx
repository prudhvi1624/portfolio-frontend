import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="w-full">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <div className="bg-[#f4f7f5] min-h-screen flex flex-col md:flex-row items-center justify-between px-10 py-16">

        <div className="max-w-xl">
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
            A link in bio built for you.
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Share everything you create in one simple link. Build your personal
            brand with ease.
          </p>

          <div className="mt-6 flex gap-3">
            <input
              type="text"
              placeholder="linktree/yourname"
              className="px-4 py-3 rounded-full w-64 border border-gray-300 outline-none"
            />
            <button className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800">
              Get started
            </button>
          </div>
        </div>

        {/* HERO IMAGE */}
        <img
          src="/images/hero.jpg"
          alt="hero"
          className="w-[380px] mt-10 md:mt-0 rounded-2xl shadow-lg"
        />
      </div>

      {/* SECTION 2 */}
      <div className="bg-[#e8f0fe] text-gray-900 py-20 px-10 flex flex-col md:flex-row items-center justify-between">

        <img
          src="/images/section1.jpg"
          className="w-[320px] mb-8 md:mb-0 rounded-xl shadow-md"
        />

        <div className="max-w-xl">
          <h2 className="text-4xl font-bold">
            Create and customize your page
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Connect all your content across platforms and drive more clicks.
          </p>

          <button className="mt-6 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800">
            Get started for free
          </button>
        </div>
      </div>

      {/* SECTION 3 */}
      <div className="bg-[#fdecec] text-gray-900 py-20 px-10 flex flex-col md:flex-row items-center justify-between">

        <div className="max-w-xl">
          <h2 className="text-4xl font-bold">
            Share your link anywhere
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Add your link to social media and grow your audience.
          </p>

          <button className="mt-6 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800">
            Get started
          </button>
        </div>

        <img
          src="/images/section2.jpg"
          className="w-[320px] mt-8 md:mt-0 rounded-xl shadow-md"
        />
      </div>

      {/* USERS SECTION */}
      <div className="bg-white py-20 text-center">

        <h2 className="text-3xl font-bold mb-12 text-gray-900">
          Trusted by creators worldwide
        </h2>

        <div className="flex justify-center gap-8 flex-wrap">

          <img src="/images/profile1.jpg"
            className="w-32 h-32 rounded-full object-cover shadow-lg" />

          <img src="/images/profile2.jpg"
            className="w-32 h-32 rounded-full object-cover shadow-lg" />

          <img src="/images/profile3.jpg"
            className="w-32 h-32 rounded-full object-cover shadow-lg" />

          <img src="/images/profile4.jpg"
            className="w-32 h-32 rounded-full object-cover shadow-lg" />

        </div>

      </div>
      <Footer />

    </div>
  );
};

export default Home;