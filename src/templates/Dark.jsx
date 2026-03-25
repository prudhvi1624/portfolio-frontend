function Dark({ user, links }) {
  return (
    <div className="bg-black text-white text-center p-5">

      <h2>{user.username}</h2>

      {links.map(link => (
        <a key={link._id}
           href={link.url}
           className="block border p-3 m-2">
          {link.title}
        </a>
      ))}

    </div>
  );
}

export default Dark;