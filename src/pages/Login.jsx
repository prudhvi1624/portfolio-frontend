import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const nav = useNavigate();

  const isValid = data.email && data.password;

  const submit = async () => {
  try {
    if (!isValid) return;

    const res = await api.post("/auth/login", data);

    // ✅ make sure backend sends user + token
    localStorage.setItem("user", JSON.stringify(res.data.user));
    localStorage.setItem("token", res.data.token);

    nav("/templates"); // 👉 better flow than dashboard
  } catch (err) {
    alert("Invalid login");
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f6f7f5]">

      <div className="bg-white p-8 rounded-2xl shadow-sm w-96 text-center">

        <h2 className="text-2xl font-semibold mb-2">Join Portfolio</h2>
        <p className="text-sm text-gray-500 mb-6">Sign in for free</p>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 px-4 py-2 border rounded-lg focus:outline-none"
          onChange={e => setData({ ...data, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none"
          onChange={e => setData({ ...data, password: e.target.value })}
        />

        <button
          onClick={submit}
          disabled={!isValid}
          className={`w-full py-2 rounded-lg transition-all duration-200 mb-4 ${
            isValid
              ? "bg-black text-white hover:bg-gray-800"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          Continue
        </button>

        <p className="text-xs text-gray-400 mb-4">OR</p>

        <button className="w-full border py-2 rounded-lg mb-2 hover:bg-gray-50">
          Continue with Google
        </button>

        <button className="w-full border py-2 rounded-lg mb-4 hover:bg-gray-50">
          Continue with Apple
        </button>

        <p className="text-sm text-gray-500">
          Don’t have an account?{" "}
          <span
            className="text-blue-500 cursor-pointer"
            onClick={() => nav("/signup")}
          >
            Sign up
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;