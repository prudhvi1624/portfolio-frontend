import { useParams } from "react-router-dom";

function ProfilePage() {

  const { username } = useParams();

  return (
    <div>

      <h2>{username}</h2>

      <p>User public page</p>

    </div>
  );
}

export default ProfilePage;