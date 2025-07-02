import {
  AppstoreOutlined,
  ShopOutlined,
} from "@ant-design/icons";
import {
  AiOutlineGlobal,
  AiOutlineBell,
  AiOutlineTeam,
} from "react-icons/ai";
import { VscFeedback } from "react-icons/vsc";
import { Menu } from "antd";
import { useNavigate } from "react-router-dom";
import "./index.css";

const SideMenu = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      key: "/dashboard",
      icon: <AppstoreOutlined />,
      label: "Dashboard",
    },
    {
      key: "/hospital-monitoring",
      icon: <ShopOutlined />,
      label: "Hospital Monitoring",
    },
    {
      key: "/emergency-alerts",
      icon: <AiOutlineBell />,
      label: "Emergency Alerts",
    },
    {
      key: "/tn-hospital-map-view",
      icon: <AiOutlineGlobal />,
      label: "TN Hospital Map View",
    },
    {
      key: "/Doctor-Nurse-Availability",
      icon: <AiOutlineTeam />,
      label: "Doctor-Nurse Availability",
    },
    {
      key: "/feedback",
      icon: <VscFeedback />,
      label: "Feedback & Complaints",
    },
  ];

  return (
    <div className="sidemenu-container">
      <Menu
        mode="inline"
        className="sidemenu"
        onClick={(e) => navigate(e.key)}
        defaultSelectedKeys={["/dashboard"]}
        items={menuItems}
      />
    </div>
  );
};

export default SideMenu;
