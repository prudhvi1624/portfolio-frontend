import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
{/*import ProfilePage from "./pages/ProfilePage"; */}
import Products from "./pages/Products";
import Pricing from "./pages/Pricing";
import Templates from "./pages/Templates";
import Profile from "./pages/Profile";
import TemplatePreview from "./pages/TemplatePreview";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* <Route path="/:username" element={<ProfilePage />} /> */}
        <Route path="/products" element={<Products />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/:username" element={<Profile />} />
        <Route path="/template/:id" element={<TemplatePreview />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;