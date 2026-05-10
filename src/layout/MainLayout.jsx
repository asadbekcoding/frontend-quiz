//react router dom imports
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
const MainLayout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet></Outlet>
      </main>
      {/* Footer */}
    </>
  );
};

export default MainLayout;
