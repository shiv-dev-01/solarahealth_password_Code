import React, { useContext, useEffect, useRef, useState } from "react";
import "./Navbar.css";
import images from "../../constants/images";
import { AuthContext } from "../../context/authContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import NotificationPopup from "../notificationpopup/NotificationPopup";
import { useSidebar } from "../../context/SidebarContext";

const Navbar = () => {
  const { user, error } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const { toggleSidebar } = useSidebar();

  const notifications = [
    {
      image: "https://via.placeholder.com/40",
      title: "Hey, it’s time for Appointment",
      time: "40 minutes ago",
    },
    {
      image: "https://via.placeholder.com/40",
      title: "Hey, it’s time for Appointment",
      time: "2 hours ago",
    },
    {
      image: "https://via.placeholder.com/40",
      title: "Hey, it’s time for Appointment",
      time: "3 hours ago",
    },
    {
      image: "https://via.placeholder.com/40",
      title: "Hey, it’s time for Appointment",
      time: "4 hours ago",
    },
  ];

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };
  const popupRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setShowPopup(false);
      }
    };

    if (showPopup) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPopup]);

  return (
    <header className="header">
      <div className="navbar_first_wrapp">
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          ☰
        </button>
        <div className="navbar_first_wrapp_texts">
          <h3>Welcome {user.first_name}</h3>
          {/* <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p> */}
        </div>
      </div>
      <div className="header-actions">
        <div className="notification_count_wrapp">
          <p>0</p>
        </div>
        <div className="header-notifications">
          <button
            onClick={togglePopup}
            // onClick={() => {
            //   navigate("/NotificationPage");
            // }}
          >
            <img src={images.notification_logo} alt="" />
          </button>
          {showPopup && (
            <div ref={popupRef}>
              <NotificationPopup notifications={notifications} />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
