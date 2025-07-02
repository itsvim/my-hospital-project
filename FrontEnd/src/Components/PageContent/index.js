import React from "react";
import AppRoutes from "../AppRoutes"; // ✅ Correct import path

const PageContent = () => {
  return (
    <div className="page-content" style={{ marginLeft: 200, padding: 20 }}>
      <AppRoutes />
    </div>
  );
};

export default PageContent;