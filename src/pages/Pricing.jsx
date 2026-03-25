import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const payWithUPI = (plan, amount) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please login first");
    return;
  }

  // 👉 Open UPI app
  window.location.href = `upi://pay?pa=yourupiid@upi&pn=Portfolio&am=${amount}&cu=INR`;

  // 👉 Update plan in backend (basic method)
  fetch("http://localhost:5000/api/user/plan", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId: user._id,
      plan,
    }),
  });
};

const Pricing = () => {
  return (
    <div className="bg-[#f6f7f5] min-h-screen">

      <Navbar />

      {/* HEADER */}
      <div className="text-center mt-16 px-6">
        <h1 className="text-5xl font-bold text-gray-900">
          Choose your plan
        </h1>
        <p className="mt-4 text-gray-600 text-lg">
          Simple pricing. Powerful features.
        </p>
      </div>

      {/* PRICING CARDS */}
      <div className="grid md:grid-cols-4 gap-8 px-10 py-16 max-w-7xl mx-auto">

        {/* FREE */}
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold">Free</h2>
          <p className="mt-2 text-gray-500">For beginners</p>

          <h1 className="text-4xl font-bold mt-4">₹0</h1>

          <button
            onClick={() => payWithUPI("free", 0)}
            className="mt-6 w-full bg-black text-white py-2 rounded-lg"
          >
            Get Started
          </button>

          <ul className="mt-6 space-y-3 text-gray-600 text-sm">
            <li>✔ Unlimited links</li>
            <li>✔ Social icons & embeds</li>
            <li>✔ Basic analytics</li>
            <li>✔ QR code</li>
            <li>✔ SEO optimized</li>
          </ul>
        </div>

        {/* STARTER */}
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold">Starter</h2>
          <p className="mt-2 text-gray-500">For creators</p>

          <h1 className="text-4xl font-bold mt-4">₹99</h1>

          <button
            onClick={() => payWithUPI("starter", 99)}
            className="mt-6 w-full bg-black text-white py-2 rounded-lg"
          >
            Pay ₹99
          </button>

          <ul className="mt-6 space-y-3 text-gray-600 text-sm">
            <li>✔ Everything in Free</li>
            <li>✔ Custom themes</li>
            <li>✔ Collect emails</li>
            <li>✔ Redirect links</li>
            <li>✔ Scheduling tools</li>
          </ul>
        </div>

        {/* PRO (Highlighted) */}
        <div className="bg-black text-white p-8 rounded-2xl shadow-xl scale-105">
          <h2 className="text-xl font-semibold">Pro</h2>
          <p className="mt-2 text-gray-300">Most Popular</p>

          <h1 className="text-4xl font-bold mt-4">₹299</h1>

          <button
            onClick={() => payWithUPI("pro", 299)}
            className="mt-6 w-full bg-white text-black py-2 rounded-lg"
          >
            Pay ₹299
          </button>

          <ul className="mt-6 space-y-3 text-gray-300 text-sm">
            <li>✔ Everything in Starter</li>
            <li>✔ Custom branding</li>
            <li>✔ Advanced analytics</li>
            <li>✔ Priority links</li>
            <li>✔ Email integrations</li>
          </ul>
        </div>

        {/* PREMIUM */}
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold">Premium</h2>
          <p className="mt-2 text-gray-500">For businesses</p>

          <h1 className="text-4xl font-bold mt-4">₹999</h1>

          <button
            onClick={() => payWithUPI("premium", 999)}
            className="mt-6 w-full bg-black text-white py-2 rounded-lg"
          >
            Pay ₹999
          </button>

          <ul className="mt-6 space-y-3 text-gray-600 text-sm">
            <li>✔ Everything in Pro</li>
            <li>✔ Unlimited posts</li>
            <li>✔ Team collaboration</li>
            <li>✔ Priority support</li>
            <li>✔ 0% transaction fees</li>
          </ul>
        </div>

      </div>
      <Footer />

    </div>
  );
};

export default Pricing;