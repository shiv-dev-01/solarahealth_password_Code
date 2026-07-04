import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";
import { images } from "../../constants";
import { FaAngleDown } from "react-icons/fa6";
import { AuthContext } from "../../context/authContext";
import { RiLogoutCircleLine } from "react-icons/ri";
import { BsPersonLock } from "react-icons/bs";
import { useSidebar } from "../../context/SidebarContext";
import { MdOndemandVideo } from "react-icons/md";

const Sidebar = () => {
  const { isSidebarCollapsed, isSidebarVisible, closeSidebar } = useSidebar();

  const navigate = useNavigate();
  const { user, error, logout } = useContext(AuthContext);

  return (
    <div
      className={`sidebar ${isSidebarCollapsed ? "collapsed" : ""} ${
        isSidebarVisible ? "" : "hidden"
      }`}
    >
      <div
        className="sidebar-logo"
        onClick={() => {
          // navigate("/dashboard");
          window.open("https://keptide.com", "_blank");
          closeSidebar();
        }}
      >
        <img
          src={!isSidebarCollapsed ? images.white_logo : images.favicon}
          alt="Logo"
        />
      </div>
      <div className="sidebar-all-lists-wrapp">
        <ul className="sidebar-list">
          <li
            onClick={() => {
              navigate("/dashboard");
              closeSidebar();
            }}
            className="sidebar-item"
          >
            <img src={images.dashbord_logo} alt="Dashboard" />
            <Link className="sidebar-link">
              <span className="sidebar-text">Dashboard</span>
            </Link>
          </li>
          {/* <li
            // onClick={() => {
            //   navigate("/ProductDetailPage");
            // }}
            className="sidebar-item"
          >
            <img src={images.massage_logo} alt="Messages" />
            <Link className="sidebar-link">
              <span className="sidebar-text">Messages</span>
            </Link>
          </li> */}
          <li
            onClick={() => {
              navigate("/OrderStatusPage");
              closeSidebar();
            }}
            className="sidebar-item"
          >
            <img src={images.order_logo} alt="Orders" />
            <Link className="sidebar-link">
              <span className="sidebar-text">Orders</span>
            </Link>
          </li>
          <li
            onClick={() => {
              navigate("/UserDetailsPage");
              closeSidebar();
            }}
            className="sidebar-item"
          >
            <img src={images.user_logo} alt="Account Details" />
            <Link className="sidebar-link">
              <span className="sidebar-text">Account Details</span>
            </Link>
          </li>
          <li
            onClick={() => {
              navigate("/video");
              closeSidebar();
            }}
            className="sidebar-item"
          >
            <MdOndemandVideo size={30} />
            {/* <img src={images.user_logo} alt="Account Details" /> */}
            <Link className="sidebar-link">
              <span className="sidebar-text">Instruction Videos</span>
            </Link>
          </li>
          {/* <li className="sidebar-item">
            <img src={images.setting_logo} alt="Subscriptions" />
            <Link className="sidebar-link">
              <span className="sidebar-text">Subscriptions</span>
            </Link>
          </li> */}
        </ul>
        <div className="sidebar_hr1"></div>
        <ul className="sidebar-list">
          <li
            onClick={() => {
              navigate("/UpdatePasswordScreen");
              closeSidebar();
            }}
            className="sidebar-item"
          >
            <img src={images.lock} alt="Security" />
            <Link className="sidebar-link">
              <span className="sidebar-text">Update Password</span>
            </Link>
          </li>
          {/* <li className="sidebar-item">
            <img src={images.help_logo} alt="Help Centre" />
            <Link className="sidebar-link">
              <span className="sidebar-text">Help Centre</span>
            </Link>
          </li> */}
          <li
            className="sidebar-item"
            onClick={() => {
              logout(navigate);
            }}
          >
            <img src={images.logout_icon} alt="Help Centre" />
            {/* <RiLogoutCircleLine size={30} color="#fff" /> */}
            <Link className="sidebar-link">
              <span className="sidebar-text">Logout</span>
            </Link>
          </li>
        </ul>
      </div>
      <div className="sidebar_user_wrapp">
        <div className="sidebar_user_wrapp_sec1" style={{ marginTop: "auto" }}>
          {/* <img src={images.sidebar_user_img} alt="User" /> */}
          {!isSidebarCollapsed && (
            <Link
              className="sidebar-link"
              onClick={closeSidebar}
              to={"/UserDetailsPage"}
            >
              <p>{user.first_name}</p>
              <p style={{ fontSize: "12px" }}>{user.email}</p>
            </Link>
          )}
        </div>
        {/* <button>
          <FaAngleDown size={20} color="var(--clr-white)" />
        </button> */}
      </div>
    </div>
  );
};

export default Sidebar;
