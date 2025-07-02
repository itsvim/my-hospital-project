import React from "react";
import SideMenu from "../Components/SideMenu";
import { Header } from "../Components/Header";
import DashBoard from "./Dashboard"; // adjust path if needed
import "./DashboardWrapper.css"; // if you use custom layout styles

const DashboardWrapper = () => {
  return (
    <div className="dashboard-container">
      <Header /> {/* ✅ Header at the top always */}
      <div className="main-layout">
        <SideMenu /> {/* ✅ Sidebar on the left */}
        <div className="content-area">
          <DashBoard />
        </div>
      </div>
    </div>
  );
};

export default DashboardWrapper;
