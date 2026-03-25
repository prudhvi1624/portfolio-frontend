import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

function Profile() {
  const { username } = useParams();
  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    const res = await api.get(`/user/${username}`);
    setUser(res.data);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (!user) return <div className="text-center mt-20">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#f4f6f5]">

      {/* PROFILE */}
      <div className="text-center">
        <img
            src={`http://localhost:5000/uploads/${user.profilePic}`}
            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
        />
      </div>

      {/* LINKS */}
      <div className="mt-8 w-full max-w-sm space-y-4">
        {user.links?.map((link, i) => (
          <a
            key={i}
            href={link.url}
            target="_blank"
            className="block bg-white text-center py-3 rounded-full shadow hover:scale-105 transition"
          >
            {link.title}
          </a>
        ))}
      </div>

    </div>
  );
}

export default Profile;