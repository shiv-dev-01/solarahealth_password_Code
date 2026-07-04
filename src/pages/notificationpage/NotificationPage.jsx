import React from "react";
import "./NotificationPage.css";
import { images } from "../../constants";

const NotificationPage = () => {
  return (
    <div className="dashbord_main_wrapp">
      <div className="dashbord_base_wrapp">
        <div className="notification_main_wrapp">
          <div className="single_notification_wrapp">
            {/* <div className="notification_img_wrapp">
              <img src={images.notification_logo} alt="" />
            </div> */}
            <div className="notification_text_wrapp">
              <h4>No Notification Yet!</h4>
              {/* <p>About 1 minutes ago</p> */}
            </div>
          </div>
          {/* <div className="single_notification_wrapp">
            <div className="notification_img_wrapp">
              <img src={images.notification_logo} alt="" />
            </div>
            <div className="notification_text_wrapp">
              <h4>Hey, it’s time for Appointment</h4>
              <p>About 1 minutes ago</p>
            </div>
          </div>
          <div className="single_notification_wrapp">
            <div className="notification_img_wrapp">
              <img src={images.notification_logo} alt="" />
            </div>
            <div className="notification_text_wrapp">
              <h4>Hey, it’s time for Appointment</h4>
              <p>About 1 minutes ago</p>
            </div>
          </div>
          <div className="single_notification_wrapp">
            <div className="notification_img_wrapp">
              <img src={images.notification_logo} alt="" />
            </div>
            <div className="notification_text_wrapp">
              <h4>Hey, it’s time for Appointment</h4>
              <p>About 1 minutes ago</p>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default NotificationPage;
