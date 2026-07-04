import React from "react";
import "./NotificationPopup.css";
import { images } from "../../constants";

const NotificationPopup = ({ notifications }) => {
  return (
    <div className="notification-popup">
      <div className="notification-header">
        <span>Notifications</span>
      </div>
      <div className="notification-list">
        {/* {notifications.map((notification, index) => ( */}
        <div className="notification-item">
          {/* <img
            src={images.notification_logo}
            alt=""
            className="notification-image"
          /> */}
          <div className="notification-text">
            <p className="notification-title">No Notifications Yet!</p>
            {/* <p className="notification-title">{notification.title}</p> */}
            {/* <p className="notification-time">{notification.time}</p> */}
          </div>
        </div>
        {/* ))} */}
      </div>
    </div>
  );
};

export default NotificationPopup;
