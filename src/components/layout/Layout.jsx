import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const Layout = () => {

  return (
    <div className="app-container">

      {/* Left Navigation Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="content">

        {/* Outlet renders current page component */}
        <Outlet />

      </main>

    </div>
  );
};

export default Layout;