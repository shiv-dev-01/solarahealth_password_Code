import React, { useContext, useEffect, useState } from "react";
import "./LoginPage.css";
import images from "../../constants/images";
import { MdLockOutline, MdMailOutline } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
// import createNotification from "../../utils/Notification";
import { AuthContext } from "../../context/authContext";
import useNotification from "../../utils/useNotification";
import { FiEye, FiEyeOff } from "react-icons/fi";
import {
  get_user_password,
  magic_link,
  user_login,
} from "../../utils/Constant";
import axios from "axios";
import { Loading } from "../../common";

const LoginPage = () => {
  const regEx =
    /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  const regexpMobile = /^[0-9\b]+$/;
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tostmodal, setTostModal] = useState(false);
  const [megicmodal, setMegicModal] = useState(false);

  const { setLogin, error } = useContext(AuthContext);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const { notifySuccess, notifyError } = useNotification();
  const navigate = useNavigate();
  // const getemail = urlParams.get("email");

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = () => {
    // e.preventDefault();
    var params = {
      email: email,
      password: password,
    };
    if (email == "") {
      notifyError("Please enter your email ID!");
      return;
    } else if (regEx.test(email) == false) {
      notifyError("Please enter valid email id!");
      return;
    } else if (password == "") {
      notifyError("Please enter your password!");
      return;
    } else {
      setLogin(params, user_login, navigate);
    }
  };

  // Fetch password from API using email
  const fetchPassword = async (userEmail) => {
    setLoading(true);
    const param = {
      email: userEmail,
    };
    try {
      const response = await axios.post(get_user_password, param);
      const data = await response.data;
      console.log("data", data.password);
      setLoading(false);

      if (data.status == 1 && data.password) {
        // Automatically log in the user
        setemail(userEmail);
        // setPassword(data.password); // Use the password from API
        // handleLogin(userEmail, data.password);
        const paarma = {
          email: userEmail,
          password: data.password,
          is_magic: 1,
        };
        setLogin(paarma, user_login, navigate);
      } else {
        notifyError(data.message || "Failed to get user password.");
      }
    } catch (error) {
      setLoading(false);
      console.error("Error fetching password:", error);
      notifyError("Error fetching password.");
    }
  };

  // Function to handle login
  const handleLogin = (userEmail, userPassword) => {
    const params = {
      email: userEmail,
      password: userPassword,
      is_magic: 1,
    };
    setLogin(params, user_login, navigate); // Call login API
  };

  // Function to handle megic link
  const handleMegicLink = async () => {
    if (email == "") {
      notifyError("Please enter your email ID!");
      return;
    } else {
      setLoading(true);
      setMegicModal(false);
      const param = {
        email: email,
      };
      try {
        const response = await axios.post(magic_link, param);
        const data = await response.data;
        console.log("data", data.password);
        setLoading(false);

        if (data.status == 1) {
          // notifySuccess("Magic link sent! Please check your email");
          // redirectToEmailProvider(email);
          setTostModal(true);
        } else {
          notifyError(data.message || "Failed to get magic link");
        }
      } catch (error) {
        setLoading(false);

        console.error("Error fetching password:", error);
        notifyError("Error fetching password.");
      }
    }
  };

  // Function to redirect to the user's email provider
  const redirectToEmailProvider = (userEmail) => {
    const emailDomain = userEmail.split("@")[1].toLowerCase(); // Extract the domain

    // Define mapping of email providers to their login URLs
    const emailProviders = {
      "gmail.com": "https://mail.google.com/",
      "yahoo.com": "https://mail.yahoo.com/",
      "outlook.com": "https://outlook.live.com/",
      "hotmail.com": "https://outlook.live.com/",
      "icloud.com": "https://www.icloud.com/mail",
      // Add more providers as needed
    };

    // Redirect to the appropriate URL or show an error if the domain is unknown
    if (emailProviders[emailDomain]) {
      window.open(emailProviders[emailDomain], "_blank");
    } else {
      notifyError(
        "Unable to determine your email provider. Please check your inbox manually."
      );
    }
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const getemail = urlParams.get("email");
    console.log("urlParams", getemail);
    if (getemail) {
      fetchPassword(getemail); // Fetch password if email is present in URL
      urlParams.delete("email"); // Clean up the URL
      const newUrl =
        window.location.pathname +
        (urlParams.toString() ? `?${urlParams}` : "");
      window.history.replaceState(null, "", newUrl);
    }
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="login_img_wrapp">
      <div
        className="section-center login_inner_werapp"
        style={{ position: "relative" }}
      >
        <div className="login_white_wrapp">
          <img src={images.keptide} alt="" className="login_black_logo" />

          <p className="mx-1-5 f-20 f-black fw-900">Login into your account</p>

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
              />
              <button className="input_yellow_btn">
                <MdMailOutline size={22} color="var(--clr-white)" />
              </button>
            </div>
            <label htmlFor="password" className="login_label">
              Password
            </label>
            {/* single input */}
            <div className="login_single_input_wrapp">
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
            <Link to={"/forgot-password"} className="login_forgaot_btn">
              Forgot Password?
            </Link>{" "}
          </div>

          <button
            className="btn mt-1 w-90"
            onClick={() => {
              // navigate("/dashboard");
              handleSubmit();
            }}
          >
            Login
          </button>

          <button
            className="btn mt-1 w-90"
            onClick={() => {
              // navigate("/dashboard");
              // handleMegicLink();
              setMegicModal(true);
            }}
          >
            Sign In With Magic Link
          </button>
        </div>

        {tostmodal && (
          <div className="modal">
            <div className="modal-content" style={{ maxWidth: "500px" }}>
              <img
                src={images.keptide}
                alt=""
                className="login_black_logo mb-1"
              />
              <p>Magic link sent! Please check your email</p>
              <button
                className="btn"
                style={{ width: "60px", marginTop: "2rem" }}
                onClick={() => {
                  setTostModal(false);
                }}
              >
                Ok
              </button>
            </div>
          </div>
        )}

        {/* megic email enter modal */}
        {megicmodal && (
          <div className="modal">
            <div className="modal-content" style={{ maxWidth: "500px" }}>
              {/* <p>Magic link sent! Please check your email</p> */}
              <img
                src={images.keptide}
                alt=""
                className="login_black_logo mb-1"
              />
              <span
                className="close-button"
                onClick={() => {
                  setMegicModal(false);
                }}
              >
                &times;
              </span>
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
                  />
                  <button className="input_yellow_btn">
                    <MdMailOutline size={22} color="var(--clr-black)" />
                  </button>
                </div>
              </div>

              <button
                className="btn"
                style={{ width: "150px", marginTop: "1rem" }}
                onClick={() => {
                  handleMegicLink();
                  setTostModal(false);
                }}
              >
                Proceed
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
