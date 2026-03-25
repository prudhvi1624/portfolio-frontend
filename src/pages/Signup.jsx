import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const nav = useNavigate();

  const isValid = data.name && data.email && data.password;

  const submit = async () => {
    try {
      if (!isValid) return;

      await api.post("/auth/signup", data);

      alert("Signup successful ✅");
      nav("/login");
    } catch (err) {
      console.log(err);
      alert("Signup failed ❌");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f6f7f5]">
      <div className="bg-white p-8 rounded-2xl shadow-sm w-96 text-center">

        <h2 className="text-2xl font-semibold mb-2">Join Portfolio</h2>
        <p className="text-sm text-gray-500 mb-6">Sign up for free</p>

        <input
          placeholder="Name"
          className="w-full mb-3 px-4 py-2 border rounded-lg"
          onChange={e => setData({ ...data, name: e.target.value })}
        />

        <input
          placeholder="Email"
          className="w-full mb-3 px-4 py-2 border rounded-lg"
          onChange={e => setData({ ...data, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-4 py-2 border rounded-lg"
          onChange={e => setData({ ...data, password: e.target.value })}
        />

        <button
          onClick={submit}
          disabled={!isValid}
          className={`w-full py-2 rounded-lg ${
            isValid
              ? "bg-black text-white hover:bg-gray-800"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          Continue
        </button>

        <p className="text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <span
            className="text-blue-500 cursor-pointer"
            onClick={() => nav("/login")}
          >
            Log in
          </span>
        </p>

      </div>
    </div>
  );
}

export default Signup;