import { useAuth, useUser } from "reactfire";

const DashboardPage = () => {
  const auth = useAuth();
  const { data: user } = useUser();
  console.log(user);

  const handleLogOut = () => {
    return auth.signOut();
  };
  return (
    <div>
      <h1>DashboardPage</h1>
      <p>Welcome: {user?.displayName}</p>
      <p>Email: {user?.email}</p>
      <button onClick={handleLogOut}> Sign Out </button>
    </div>
  );
};

export default DashboardPage;
