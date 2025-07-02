import "./index.css";
import { Button, Input } from "antd";
import { HamburgerMenu } from "../HamburgerMenu";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { hide } from "../../State/Reducer";
import { Notification } from "../Notification";
import { Mail } from "../Mail";

const { Search } = Input;

export const Header = () => {
  const showmenus = useSelector((state) => state.showSideMenu);
  const dispatch = useDispatch();

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    function showmenu() {
      if (window.innerWidth < 800) {
        dispatch(hide());
      }
    }
    showmenu();
  }, [dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="header-container">
      <div className="header-left">
        {!showmenus && <HamburgerMenu />}
        <img
          src="/mlogo.png"
          alt="Logo"
          className="logo-img"
          draggable={false}
        />
      </div>

      <div className="header-center">
        <Search
          placeholder="Search the Knowledge Base"
          allowClear
          enterButton
          size="large"
          style={{ width: "100%", maxWidth: 500 }}
        />
        <div className="datetime">
          {currentTime.toLocaleDateString()} | {currentTime.toLocaleTimeString()}
        </div>
      </div>

      <div className="header-right">
        <Button type="text" className="login-btn">
          Logout
        </Button>
        <Mail />
        <Notification />
      </div>
    </div>
  );
};
