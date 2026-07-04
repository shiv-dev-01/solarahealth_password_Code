import React, { createContext, useEffect, useReducer } from "react";
import { LOGIN_BEGIN, LOGIN_FAILURE, LOGIN_SUCCESS, LOGOUT } from "../Actions";
import authReducer from "../reducer/authReducer";
import axios from "axios";
import useNotification from "../utils/useNotification";
// import { useNavigate } from "react-router-dom";

// Initial state
const initialState = {
  isAuthenticated: !!localStorage.getItem("isAuthenticated"),
  user: JSON.parse(localStorage.getItem("user")) || null,
  userId: JSON.parse(localStorage.getItem("user_id")) || null,
  // first_name: JSON.parse(localStorage.getItem("first_name")) || null,
  error: null,
  email: "",
  loding: false,
};

// Create context
const AuthContext = createContext(initialState);

// Provider component
const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const { notifySuccess, notifyError } = useNotification();
  //   const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      dispatch({ type: "LOGIN_SUCCESS", payload: user });
    }
  }, []);

  // Actions
  const setLogin = async (params, url, navigate) => {
    console.log("params", params);

    dispatch({ type: LOGIN_BEGIN });
    try {
      // Simulate an API call
      const response = await axios.post(url, params);
      var logindata = response.data;
      console.log("logindata", logindata);
      if (logindata.status == 1) {
        localStorage.setItem("user", JSON.stringify(logindata));
        localStorage.setItem("userId", JSON.stringify(logindata.user_id));
        localStorage.setItem("email", JSON.stringify(logindata.email));
        localStorage.setItem("isAuthenticated", JSON.stringify(true));
        if (logindata.gender !== "") {
          localStorage.setItem("gender", JSON.stringify(logindata?.gender));
        }
        if (logindata.month !== "") {
          localStorage.setItem("month", JSON.stringify(logindata?.month));
        }
        if (logindata.day !== "") {
          localStorage.setItem("day", JSON.stringify(logindata?.day));
        }
        if (logindata.year !== "") {
          localStorage.setItem("year", JSON.stringify(logindata?.year));
        }
        // localStorage.setItem("day", JSON.stringify(logindata?.day));
        // localStorage.setItem("year", JSON.stringify(logindata?.year)); // localStorage.setItem("first_name", JSON.parse(logindata.first_name));

        dispatch({ type: LOGIN_SUCCESS, payload: logindata });
        notifySuccess(logindata.message + "");
        navigate("/dashboard");
        return logindata;
      } else {
        notifyError(logindata.message + "");
      }
    } catch (error) {
      notifyError(error.message + "");
      dispatch({ type: LOGIN_FAILURE, payload: error.message });
    }
  };

  const logout = (navigate) => {
    dispatch({ type: LOGOUT });
    localStorage.clear();
    navigate("/");
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        error: state.error,
        setLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
