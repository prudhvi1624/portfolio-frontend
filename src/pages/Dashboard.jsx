import { useEffect, useState } from "react";
import api from "../api/api";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [links, setLinks] = useState([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [image, setImage] = useState(null);

  const limits = {
    free: 3,
    starter: 10,
    pro: 999,
    premium: 9999,
  };

  // FETCH LINKS
  const fetchLinks = async () => {
    try {
      const res = await api.get(`/links/${user._id}`);

      if (res.data.length === 0 && user?.links) {
        const templateLinks = user.links.map((l, i) => ({
          _id: i.toString(),
          title: l,
          url: "#",
        }));
        setLinks(templateLinks);
      } else {
        setLinks(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  // ADD LINK
  const addLink = async () => {
    if (!title || !url) return;

    if (links.length >= limits[user.plan || "free"]) {
      alert("Upgrade your plan 🚀");
      return;
    }

    await api.post("/links", {
      userId: user._id,
      title,
      url,
    });

    setTitle("");
    setUrl("");
    fetchLinks();
  };

  // DRAG
  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const items = Array.from(links);
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);

    setLinks(items);

    await api.post("/links/reorder", {
      userId: user._id,
      links: items,
    });
  };

  // IMAGE UPLOAD
  const uploadImage = async () => {
    const formData = new FormData();
    formData.append("image", image);

    const res = await api.post(`/user/upload/${user._id}`, formData);

    localStorage.setItem("user", JSON.stringify(res.data));
    alert("Image uploaded ✅");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold mb-6">
        Welcome {user?.name}
      </h1>

      {/* PROFILE */}
      <div className="mb-6">
        <img
          src={`http://localhost:5000/uploads/${user?.profileImage}`}
          alt="profile"
          className="w-20 h-20 rounded-full mb-2"
        />

        <input type="file" onChange={(e) => setImage(e.target.files[0])} />

        <button
          onClick={uploadImage}
          className="bg-blue-500 text-white px-4 py-2 mt-2 rounded"
        >
          Upload Profile
        </button>
      </div>

      {/* ADD LINK */}
      <div className="bg-white p-6 rounded-xl shadow mb-6 max-w-xl">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full border p-2 mb-2"
        />

        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="URL"
          className="w-full border p-2 mb-2"
        />

        <button
          onClick={addLink}
          className="bg-green-600 text-white px-4 py-2 w-full rounded"
        >
          Add Link
        </button>
      </div>

      {/* LINKS */}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="links">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps}>

              {links.map((l, index) => (
                <Draggable key={l._id} draggableId={l._id} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className="bg-white p-4 mb-2 rounded shadow flex justify-between"
                    >
                      <div>
                        <p>{l.title}</p>
                        <p className="text-sm text-gray-500">{l.url}</p>
                      </div>
                      <span>☰</span>
                    </div>
                  )}
                </Draggable>
              ))}

              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

    </div>
  );
}

export default Dashboard;