import React, { useContext, useEffect, useState } from "react";
import "./UserDetailsPage.css";
import { images } from "../../constants";
import { user_profile_data } from "../../utils/Constant";
import { Loading } from "../../common";
import axios from "axios";
import { AuthContext } from "../../context/authContext";
import useNotification from "../../utils/useNotification";

const UserDetailsPage = () => {
  const { user, userId, error } = useContext(AuthContext);
  const { notifySuccess, notifyError } = useNotification();
  const [getloading, setloading] = useState(false);
  const [getdata, setData] = useState([]);
  const [getaddressData, setAddressData] = useState([]);

  const getUserData = async () => {
    setloading(true);
    const formdata = new FormData();
    formdata.append("user_id", userId);

    await axios
      .post(user_profile_data, formdata)
      .then((res) => {
        setloading(false);
        console.log("res", res.data.user_details);
        if (res.data.status == 1) {
          setData(res.data.user_details);
          setAddressData(res.data.user_details[0].user_address_data);
        } else {
          notifyError(res.data.message);
        }
        // notifySuccess(res.data.message);
      })
      .catch((err) => {
        console.log("err", err);
        notifyError(err);
        setloading(false);
      });
  };

  useEffect(() => {
    getUserData();
  }, []);

  if (getloading) {
    return <Loading />;
  }

  return (
    <div className="dashbord_main_wrapp" style={{ position: "relative" }}>
      <div className="dashbord_base_wrapp">
        <h3 className="user_titel">User Profile</h3>
        <div className="profile-container">
          {getdata && getdata.length > 0
            ? getdata.map((item, index) => {
                return (
                  <div className="profile-details" key={index}>
                    <h3 className="user_titel">User Information</h3>
                    <hr />
                    <div className="detail-item">
                      <p>
                        <b>First Name:</b> {item.first_name}
                      </p>
                    </div>
                    <div className="detail-item">
                      <p>
                        <b>Last Name:</b> {item.last_name}
                      </p>
                    </div>
                    <div className="detail-item">
                      <p>
                        <b>Email:</b> {item.email}
                      </p>
                    </div>
                    <div className="detail-item">
                      <p>
                        <b>Phone:</b> {item.phone_number}
                      </p>
                    </div>
                  </div>
                );
              })
            : null}

          {getaddressData && getaddressData.length > 0
            ? getaddressData.map((item, index) => {
                return (
                  <div className="profile-details" key={index}>
                    <h3 className="user_titel">Contact Information</h3>
                    <hr />

                    <div className="detail-item">
                      <p>
                        <b>Address:</b> {item.address}
                      </p>
                    </div>

                    <div className="detail-item">
                      <p>
                        <b>Country:</b> {item.country}
                      </p>
                    </div>

                    <div className="detail-item">
                      <p>
                        <b>State:</b> {item.state_name}
                      </p>
                    </div>

                    <div className="detail-item">
                      <p>
                        <b>City:</b> {item.city_name}
                      </p>
                    </div>

                    <div className="detail-item">
                      <p>
                        <b>Postal Code:</b> {item.zip_code}
                      </p>
                    </div>
                  </div>
                );
              })
            : null}
        </div>
      </div>
    </div>
  );
};

export default UserDetailsPage;
