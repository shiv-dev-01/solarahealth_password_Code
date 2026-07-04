import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { chack_user_submitted_form } from "../utils/Constant";
import { useLocation } from "react-router-dom";
import { AuthContext } from "../context/authContext";
import { Loading } from "../common";

const InakeForm = () => {
  const { user, userId, error } = useContext(AuthContext);
  const gender = localStorage.getItem("gender");
  const month = localStorage.getItem("month");
  const day = localStorage.getItem("day");
  const year = localStorage.getItem("year");
  const location = useLocation();
  const [status, setstatus] = useState();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios
      .post(chack_user_submitted_form, {
        user_id: user.user_id,
        form_id: location.state.form_id,
      })
      .then((res) => {
        console.log("12344", res.data);
        setstatus(res.data.status);
      })
      .catch((err) => {
        console.log("err", err);
      });
    console.log("location.state", location.state);
  }, []);

  useEffect(() => {
    // Set a timeout to hide the loading indicator after 3 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    // Cleanup the timeout if the component is unmounted before the timer ends
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="dashbord_main_wrapp">
      <div className="dashbord_base_wrapp">
        {status == 0 ? (
          <div
            style={{
              width: "100%",
              height: "50vh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <p>You have already submitted form</p>
          </div>
        ) : (
          <iframe
            id="inlineFrameExample"
            title="Inline Frame Example"
            width="100%"
            height="600"
            src={`https://forms.whitelabelmd.com/${
              location.state.form_id
            }/?user_id=${encodeURIComponent(
              user.user_id
            )}&first_name[0]=${encodeURIComponent(
              user.first_name
            )}&first_name[1]=${encodeURIComponent(
              user.last_name
            )}&email=${encodeURIComponent(
              user.email
            )}&phone_number=${encodeURIComponent(
              user.phone_number
            )}&sex=${encodeURIComponent(gender)}&dob[0]=${encodeURIComponent(
              month
            )}&dob[1]=${encodeURIComponent(day)}&dob[2]=${encodeURIComponent(
              year
            )}`}
          ></iframe>
        )}
      </div>
    </div>
  );
};

export default InakeForm;
