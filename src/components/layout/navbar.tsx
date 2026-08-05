import { useAuthStore } from "../../store/authStore";

const Navbar = () => {
  const logout = useAuthStore((state) => state.logout);
  const handleLogout = () => {
    logout();
  };

  return (
    <header className="navbar">
      <div />

      <button className="logout-button" onClick={handleLogout}>
        Logout
      </button>
    </header>
  );
};
export default Navbar;
