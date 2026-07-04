import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useNotification from "../../utils/useNotification";
import axios from "axios";
import { change_password } from "../../utils/Constant";
import { Loading } from "../../common";
import { FiEye, FiEyeOff, FiLock } from "react-icons/fi";
import { AuthContext } from "../../context/authContext";

const UpdatePasswordScreen = () => {
  const { notifySuccess, notifyError } = useNotification();
  const navigate = useNavigate();
  const [getloading, setloading] = useState(false);
  const { userId } = useContext(AuthContext);

  const [oldpassword, setOldPassword] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const togglePasswordVisibility2 = () => {
    setShowPassword2(!showPassword2);
  };

  const genaratePassword = () => {
    // e.preventDefault();
    var params = {
      user_id: userId,
      password: password2,
      old_password: oldpassword,
    };
    if (oldpassword == "") {
      notifyError("Please enter old password");
      return;
    } else if (password == "") {
      notifyError("Please enter  password");
      return;
    } else if (password.length < 8) {
      notifyError("Password must be at least 8 characters");
      return;
    } else if (password2 == "") {
      notifyError("Please enter confirm password");
      return;
    } else if (password !== password2) {
      notifyError("Your new password and confirm new password do not match");
      return;
    } else if (oldpassword == password) {
      notifyError("Old password and new password must be different");
      return;
    } else {
      // Create a new FormData instance
      const formData = new FormData();

      // Append each key-value pair from the params object to the formData instance
      for (const key in params) {
        formData.append(key, params[key]);
      }

      setloading(true);

      axios
        .post(change_password, formData)
        .then((res) => {
          setloading(false);
          console.log("res", res.data);
          if (res.data.status == 1) {
            notifySuccess(res.data.message);
            setOldPassword("");
            setPassword("");
            setPassword2("");
            navigate("/dashboard");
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
    }
  };

  if (getloading) {
    return <Loading />;
  }

  return (
    <div className="dashbord_main_wrapp" style={{ position: "relative" }}>
      <div className="dashbord_base_wrapp">
        <p className="mx-1-5 f-20 f-black fw-900">Update Password</p>
        <div
          className="login_inputs_wrapp"
          style={{
            maxWidth: "350px",
            margin: "1rem",
            // background: "#eee",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          <label htmlFor="password" className="login_label">
            Old Password
          </label>
          <div className="login_single_input_wrapp mb-1">
            <input
              type="text"
              value={oldpassword}
              onChange={(e) => setOldPassword(e.target.value)}
              name="password"
              placeholder="Enter old password"
            />
            <button
              className="input_yellow_btn"
              // onClick={togglePasswordVisibility}
            >
              <FiLock size={22} color="var(--clr-white)" />
            </button>
          </div>

          <label htmlFor="password" className="login_label">
            New Password
          </label>
          <div className="login_single_input_wrapp mb-1">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              name="password"
              placeholder="Enter new password"
            />
            <button
              className="input_yellow_btn"
              onClick={togglePasswordVisibility}
            >
              {showPassword ? (
                <FiEyeOff size={22} color="var(--clr-white)" />
              ) : (
                <FiEye size={22} color="var(--clr-white)" />
              )}
            </button>
          </div>

          <label htmlFor="confirm_password" className="login_label">
            Confirm New Password
          </label>
          <div className="login_single_input_wrapp mb-1">
            <input
              type={showPassword2 ? "text" : "password"}
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
              name="confirm_password"
              placeholder="Enter new password"
            />
            <button
              className="input_yellow_btn"
              onClick={togglePasswordVisibility2}
            >
              {showPassword2 ? (
                <FiEyeOff size={22} color="var(--clr-white)" />
              ) : (
                <FiEye size={22} color="var(--clr-white)" />
              )}
            </button>
          </div>

          <button
            className="btn mt-1 w-100"
            onClick={() => {
              genaratePassword();
            }}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdatePasswordScreen;
