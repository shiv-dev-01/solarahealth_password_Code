import React, { useEffect, useState } from "react";
import "./ChangePasswordScreen.css";
import images from "../../constants/images";
import { useParams } from "react-router-dom";
import useNotification from "../../utils/useNotification";
import { FiEye, FiEyeOff } from "react-icons/fi";
import axios from "axios";
import { Loading } from "../../common";

const ChangePasswordScreen = () => {
  const { notifySuccess, notifyError } = useNotification();
  const getParam = useParams();
  const [getloading, setloading] = useState(false);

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

  useEffect(() => {
    console.log("params", getParam.id);
    console.log("params", getParam.temp_pass);
  }, []);

  const genaratePassword = () => {
    // e.preventDefault();
    var params = {
      email: getParam.id,
      temp_password: getParam.temp_pass,
      password: password,
      confirm_password: password2,
    };
    if (password == "") {
      notifyError("Please enter password");
      return;
    } else if (password.length < 8) {
      notifyError("Password must be at least 8 characters");
      return;
    } else if (password2 == "") {
      notifyError("Please enter confirm password");
      return;
    } else if (password !== password2) {
      notifyError("Your password and confirm password do not match");
      return;
    } else {
      setloading(true);
      
      axios
        .post(
          "https://panel.whitelabelmd.com/solarahealth/api/password_change_new",
          params
        )
        .then((res) => {
          setloading(false);
          console.log("res", res.data);
          if (res.data.status == 1) {
            notifySuccess(res.data.message);
            window.location.assign(`https://member.keptide.com`);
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
    <div className="login_img_wrapp">
      <div className="section-center login_inner_werapp">
        <div className="login_white_wrapp">
          <img
            src={images.keptide}
            alt=""
            className="login_black_logo"
          />

          <p className="mx-1-5 f-20 f-black fw-900">Set Password</p>

          <div className="login_inputs_wrapp">
            <label htmlFor="password" className="login_label">
              Password
            </label>
            {/* single input */}
            <div className="login_single_input_wrapp mb-1">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                name="password"
                placeholder="Enter your password"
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
              Confirm Password
            </label>
            <div className="login_single_input_wrapp mb-1">
              <input
                type={showPassword2 ? "text" : "password"}
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                name="confirm_password"
                placeholder="Enter your password"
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
          </div>

          <button
            className="btn mt-1 w-90"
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

export default ChangePasswordScreen;
