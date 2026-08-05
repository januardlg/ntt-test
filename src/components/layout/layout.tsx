import "./layout.css";
import Sidebar from "./sidebar";
import Navbar from "./navbar";

const Layout = ({ children }: { children: React.ReactElement }) => {
  return (
    <div className="layout">
      <Sidebar />

      <div className="layout-content">
        <Navbar />

        <main className="layout-main">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
