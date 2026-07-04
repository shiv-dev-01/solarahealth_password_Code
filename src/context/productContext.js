import React, { createContext, useEffect, useReducer } from "react";
import axios from "axios";
import useNotification from "../utils/useNotification";
import {
  CART_PRODUCT_DATA_BEGIN,
  CART_PRODUCT_DATA_FAILURE,
  CART_PRODUCT_DATA_SUCCESS,
  FULLBODY_STATUS_DATA_BEGIN,
  FULLBODY_STATUS_DATA_FAILURE,
  FULLBODY_STATUS_DATA_SUCCESS,
  PRODUCT_DATA_BEGIN,
  PRODUCT_DATA_FAILURE,
  PRODUCT_DATA_SUCCESS,
  PRODUCT_STATUS_DATA_BEGIN,
  PRODUCT_STATUS_DATA_FAILURE,
  PRODUCT_STATUS_DATA_SUCCESS,
  SINGLE_PRODUCT_DETAIL_BEGIN,
  SINGLE_PRODUCT_DETAIL_FAILURE,
  SINGLE_PRODUCT_DETAIL_SUCCESS,
  USER_FORM_DATA_BEGIN,
  USER_FORM_DATA_FAILURE,
  USER_FORM_DATA_SUCCESS,
} from "../Actions";
import productReducer from "../reducer/productReducer";
// import { useNavigate } from "react-router-dom";

// Initial state
const initialState = {
  loding: false,
  listProductloding: false,
  Productloding: false,
  allproducts: [],
  userstatus: "",
  fullbodyuploadstatus: "",
  userData: null,
  cartProductDetail: [],
  singleProductDetail: [],
  intakeStatus: "",
};

// Create context
const ProductContext = createContext(initialState);

// Provider component
const ProductProvider = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);
  const { notifySuccess, notifyError } = useNotification();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      dispatch({ type: "LOGIN_SUCCESS", payload: user });
    }
  }, []);

  const fetchProducts = async (url, params) => {
    dispatch({ type: PRODUCT_DATA_BEGIN });
    // try {
    //   const response = await axios.post(url, params);
    //   const homeData = response.data;
    //   dispatch({ type: PRODUCT_DATA_SUCCESS, payload: homeData.product });
    //   return response.data;
    // } catch (error) {
    //   // notifyError(error.message + "");
    //   return error;
    // }
    await axios
      .post(url, params)
      .then((res) => {
        const homeData = res.data;
        dispatch({ type: PRODUCT_DATA_SUCCESS, payload: homeData });
        return homeData;
      })
      .catch((error) => {
        dispatch({ type: PRODUCT_DATA_FAILURE });
        console.log("error", error);
      });
  };

  const checkProductsStatus = async (url, params) => {
    dispatch({ type: PRODUCT_STATUS_DATA_BEGIN });
    try {
      const response = await axios.post(url, params);
      const productstatus = response.data.is_completed;
      dispatch({
        type: PRODUCT_STATUS_DATA_SUCCESS,
        payload: productstatus,
      });
      return response.data;
    } catch (error) {
      // notifyError(error.message + "");
      dispatch({ type: PRODUCT_STATUS_DATA_FAILURE });
      return error;
    }
  };

  const checkFullBodyStatus = async (url, params) => {
    dispatch({ type: FULLBODY_STATUS_DATA_BEGIN });
    try {
      const response = await axios.post(url, params);
      const fullbodystatus = response.data;
      dispatch({
        type: FULLBODY_STATUS_DATA_SUCCESS,
        payload: fullbodystatus,
      });
      return response.data;
    } catch (error) {
      // notifyError(error.message + "");
      dispatch({ type: FULLBODY_STATUS_DATA_FAILURE });
      return error;
    }
  };

  const SubmitUserForm = async (url, params) => {
    dispatch({ type: USER_FORM_DATA_BEGIN });
    try {
      const response = await axios.post(url, params);
      const userdata = response.data;
      dispatch({
        type: USER_FORM_DATA_SUCCESS,
        payload: userdata,
      });
      return response.data;
    } catch (error) {
      // notifyError(error.message + "");
      dispatch({ type: USER_FORM_DATA_FAILURE });
      return error;
    }
  };

  const fetchcartProduct = async (url, params) => {
    dispatch({ type: CART_PRODUCT_DATA_BEGIN });
    try {
      const response = await axios.post(url, params);
      const cartProductDetail = response.data.product;
      dispatch({
        type: CART_PRODUCT_DATA_SUCCESS,
        payload: cartProductDetail,
      });
      return response.data;
    } catch (error) {
      // notifyError(error.message + "");
      dispatch({ type: CART_PRODUCT_DATA_FAILURE });
      return error;
    }
  };

  const fetchcartSingleProduct = async (url, params) => {
    dispatch({ type: SINGLE_PRODUCT_DETAIL_BEGIN });
    try {
      const response = await axios.post(url, params);
      const singleProductDetail = response.data.product;
      console.log("singleProductDetail", singleProductDetail);
      localStorage.setItem("patient_id", singleProductDetail[0].patient_id);
      localStorage.setItem("token", singleProductDetail[0].token);
      localStorage.setItem("order_id", singleProductDetail[0].order_id);
      dispatch({
        type: SINGLE_PRODUCT_DETAIL_SUCCESS,
        payload: singleProductDetail,
      });
      return response.data;
    } catch (error) {
      // notifyError(error.message + "");
      dispatch({ type: SINGLE_PRODUCT_DETAIL_FAILURE });
      return error;
    }
  };

  return (
    <ProductContext.Provider
      value={{
        ...state,
        fetchProducts,
        checkProductsStatus,
        SubmitUserForm,
        fetchcartProduct,
        fetchcartSingleProduct,
        checkFullBodyStatus,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export { ProductContext, ProductProvider };
