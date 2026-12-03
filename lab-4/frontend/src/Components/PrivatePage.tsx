import useAuth from "../hooks/useAuth";

export default function PrivatePage() {
  const { currentUser, handleLogOut } = useAuth();
  return (
    <div>
      <h2>This is a Private Page</h2>
      <p>{`Welcome, ${currentUser?.username}`}</p>
      <button onClick={() => handleLogOut()}>Log out</button>
    </div>
  );
}
