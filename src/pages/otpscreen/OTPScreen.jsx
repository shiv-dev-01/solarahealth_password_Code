import React, { useContext, useState } from "react";
import "./OTPScreen.css";
import images from "../../constants/images";
import { MdLockOutline, MdMailOutline, MdPassword } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import useNotification from "../../utils/useNotification";
import { forgot_password, verify_email_otp } from "../../utils/Constant";
import axios from "axios";
import { Loading } from "../../common";

const OTPScreen = () => {
  const regEx =
    /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  const regexpMobile = /^[0-9\b]+$/;
  const [email, setemail] = useState("");
  const [otp, setotp] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const { notifySuccess, notifyError } = useNotification();
  const navigate = useNavigate();
  const [getloading, setloading] = useState(false);
  const [getEmailValid, setEmailValid] = useState(false);
  const [getuserId, setuserId] = useState(false);
  const [gettempPassword, setTempPassword] = useState("");

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleOtpChange = (e) => {
    const value = e.target.value;
    // Allow only numbers and limit input length to 4 characters
    if (/^\d*$/.test(value) && value.length <= 4) {
      setotp(value);
    }
  };

  const getOTP = () => {
    // e.preventDefault();
    var params = {
      email: email,
    };
    if (email == "") {
      notifyError("Please enter your email ID!");
      return;
    } else if (regEx.test(email) == false) {
      notifyError("Please enter valid email id!");
      return;
    } else {
      setloading(true);

      axios
        .post(forgot_password, params)
        .then((res) => {
          setloading(false);
          console.log("res", res.data);
          if (res.data.status == 1) {
            // setData(res.data.user_details);
            notifySuccess(res.data.message);
            navigate("/");
            // setEmailValid(true);
            // setuserId(res.data.user_id);
            // setTempPassword(res.data.temp_password);
            // navigate("/change-password", {
            //   state: {
            //     user_id: res.data.user_id,
            //     temp_password: res.data.data.data.temp_password,
            //   },
            // });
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

  const setOTP = () => {
    // e.preventDefault();
    var params = {
      user_id: getuserId,
      otp: otp,
    };
    if (otp == "") {
      notifyError("Please enter your OTP");
      return;
    } else if (otp.length < 4) {
      notifyError("Please enter valid OTP!");
      return;
    } else {
      setloading(true);

      axios
        .post(verify_email_otp, params)
        .then((res) => {
          setloading(false);
          console.log("res", res.data);
          if (res.data.status == 1) {
            // setData(res.data.user_details);
            notifySuccess(res.data.message);
            // setEmailValid(true);
            navigate("/change-password", {
              state: {
                user_id: getuserId,
              },
            });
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

          <p className="mx-1-5 f-20 f-black fw-900">Forgot Password</p>

          <div className="login_inputs_wrapp">
            <label htmlFor="email" className="login_label">
              Email Address
            </label>
            {/* single input */}
            <div className="login_single_input_wrapp mb-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setemail(e.target.value)}
                name="email"
                placeholder="Enter your email"
                // disabled={getEmailValid}
              />
              <button className="input_yellow_btn">
                <MdMailOutline size={22} color="var(--clr-white)" />
              </button>
            </div>

            {getEmailValid && (
              <>
                <label htmlFor="otp" className="login_label">
                  OTP
                </label>
                {/* single input */}
                <div className="login_single_input_wrapp">
                  <input
                    type="tel"
                    value={otp}
                    onChange={handleOtpChange}
                    name="otp"
                    placeholder="Enter your OTP"
                  />
                  <button
                    className="input_yellow_btn"
                    onClick={togglePasswordVisibility}
                  >
                    <MdPassword size={22} color="var(--clr-black)" />
                  </button>
                </div>
              </>
            )}
            {/* <button className="login_forgaot_btn">Forgot Password?</button> */}
          </div>

          <button
            className="btn mt-1 w-90"
            onClick={() => {
              // navigate("/dashboard");
              {
                getOTP();
              }
            }}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default OTPScreen;
