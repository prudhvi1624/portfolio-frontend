import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/api";

const templates = [
  {
    name: "Artemis",
    bg: "/images/template1.jpg",
    user: "Hydra Juice",
    links: ["Our drinks", "Find us"],
  },
  {
    name: "Balcombe",
    bg: "/images/template2.jpg",
    user: "Katy Delma",
    links: ["Travel Blog", "Tips"],
  },
];

const TemplatePreview = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const template = templates[id];

  const [name, setName] = useState(template.user);
  const [links, setLinks] = useState(template.links);
  const [image, setImage] = useState(null);

  const addLink = () => {
    setLinks([...links, ""]);
  };

  const updateLink = (value, index) => {
    const updated = [...links];
    updated[index] = value;
    setLinks(updated);
  };

  const saveTemplate = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    const res = await api.post("/user/template", {
      userId: user._id,
      template: template.name,
      name,
      links,
    });

    localStorage.setItem("user", JSON.stringify(res.data));

    alert("Saved ✅");
    navigate("/dashboard");
  };

  const uploadImage = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    const formData = new FormData();
    formData.append("image", image);

    const res = await api.post(`/user/upload/${user._id}`, formData);

    localStorage.setItem("user", JSON.stringify(res.data));
  };

  return (
    <div className="min-h-screen flex gap-10 p-10 bg-gray-100">

      {/* PREVIEW */}
      <div
        className="w-[300px] h-[550px] rounded-[40px] p-6"
        style={{
          backgroundImage: `url(${template.bg})`,
          backgroundSize: "cover",
        }}
      >
        <div className="bg-white/70 p-4 rounded-xl text-center">

          <img
            src={`http://localhost:5000/uploads/${JSON.parse(localStorage.getItem("user"))?.profileImage}`}
            className="w-16 h-16 rounded-full mx-auto mb-2"
          />

          <h2>{name}</h2>

          {links.map((l, i) => (
            <div key={i} className="bg-white p-2 mt-2 rounded">
              {l}
            </div>
          ))}
        </div>
      </div>

      {/* EDIT */}
      <div className="bg-white p-6 rounded w-[350px]">

        <h2 className="text-xl mb-4">Edit</h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 mb-3"
        />

        {links.map((l, i) => (
          <input
            key={i}
            value={l}
            onChange={(e) => updateLink(e.target.value, i)}
            className="w-full border p-2 mb-2"
          />
        ))}

        <button onClick={addLink} className="bg-gray-200 w-full py-2">
          + Add Link
        </button>

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          className="mt-3"
        />

        <button
          onClick={uploadImage}
          className="bg-blue-500 text-white w-full py-2 mt-2"
        >
          Upload Image
        </button>

        <button
          onClick={saveTemplate}
          className="bg-black text-white w-full py-2 mt-4"
        >
          Save
        </button>

      </div>

    </div>
  );
};

export default TemplatePreview;