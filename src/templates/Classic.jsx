function Classic({ user, links }) {
  return (
    <div className="text-center p-5">

      <img src={user.avatar || "https://i.pravatar.cc/100"} 
           className="rounded-full mx-auto"/>

      <h2>{user.username}</h2>

      {links.map(link => (
        <a key={link._id}
           href={link.url}
           className="block bg-green-500 p-3 m-2 rounded">
          {link.title}
        </a>
      ))}

    </div>
  );
}

export default Classic;