import React, { useContext, useEffect, useState } from "react";
import "./DashbordPage.css";
import "./customDatePickerWidth.css";
import images from "../../constants/images";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/authContext";
import { ProductContext } from "../../context/productContext";
import { SingleProduct } from "../../components";
import {
  check_form,
  check_user_data_completed,
  complete_user_data,
  get_submission_data,
  get_user_cart_products,
} from "../../utils/Constant";
import { Loading } from "../../common";
import useNotification from "../../utils/useNotification";
import moment from "moment/moment";
import axios from "axios";
// import Sidebar from "../../components/sidebar/Sidebar";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import ThemeRefresher from "../../utils/ThemeRefresher";

const DashbordPage = () => {
  const navigate = useNavigate();
  const { notifySuccess, notifyError } = useNotification();
  const { user, userId } = useContext(AuthContext);
  const location = useLocation();

  const {
    fetchProducts,
    checkProductsStatus,
    allproducts,
    userstatus,
    loding,
    Productloding,
    SubmitUserForm,
    checkFullBodyStatus,
    fullbodyuploadstatus,
  } = useContext(ProductContext);

  const [formId, setFormId] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [ssn, setSSN] = useState("111223344");
  const [gender, setGender] = useState("1");
  const [prefix, setPrefix] = useState("Mr");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [pregnancy, setPregnancy] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [face, setFace] = useState("front");
  const [selectedImages, setSelectedImages] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [status, setStatus] = useState(0);

  useEffect(() => {
    const params = { user_id: user?.user_id };

    fetchProducts(get_user_cart_products, params);
    checkFullBodyStatus(get_submission_data, params);

    checkProductsStatus(check_user_data_completed, params);

    axios
      .post(check_form, params)
      .then((res) => {
        setStatus(res.data.status);
      })
      .catch((err) => {
        console.log("Error fetching form status:", err);
      });
    console.log(
      "fullbodyuploadstatus -->",
      fullbodyuploadstatus?.flags_requireimage_fullbody
    );
  }, [user?.user_id]);

  // Check for URL reload parameter and remove it after reload
  const urlParams2 = new URLSearchParams(window.location.search);
  const reload2 = urlParams2.get("reload");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const reload = urlParams.get("reload");

    // Check if reload has been done using sessionStorage
    const hasReloaded = sessionStorage.getItem("hasReloaded");

    if (reload && !hasReloaded) {
      // Remove the reload parameter from the URL BEFORE reloading
      urlParams.delete("reload");
      const newUrl =
        window.location.pathname +
        (urlParams.toString() ? `?${urlParams}` : "");
      window.history.replaceState(null, "", newUrl);

      // Mark the reload as done to prevent the loop
      sessionStorage.setItem("hasReloaded", "true");

      // Now reload the page after URL cleanup
      window.location.reload();
    }
  }, []);

  useEffect(() => {
    const newFilteredProducts = allproducts.filter(
      (product) => ![2, 4].includes(product.order_status)
    );
    setFilteredProducts(newFilteredProducts);
  }, [allproducts]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("refresh") === "true") {
      window.location.reload();
    }
  }, [location]);

  const handleDateChange = (event) => {
    setDateOfBirth(event.target.value);
  };

  const openModal = () => {
    setModalOpen(true);
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages((prevSelectedImages) => [
      ...prevSelectedImages,
      ...files,
    ]);
  };

  const submitUserForm = async () => {
    if (!prefix) {
      notifyError("Please select honorific");
      return;
    } else if (!gender) {
      notifyError("Please select your gender");
      return;
    } else if (gender !== "1" && !pregnancy) {
      notifyError("Please select pregnancy status");
      return;
    } else if (!dateOfBirth) {
      notifyError("Please select date of birth");
      return;
    } else if (selectedImages.length <= 0) {
      notifyError("Please upload driving license");
      return;
    } else if (!face) {
      notifyError("Please select license face");
      return;
    }

    setLoading(true);

    let formData = new FormData();
    formData.append("prefix", prefix);
    formData.append("ssn", ssn);
    formData.append("gender", gender);
    formData.append("date_of_birth", moment(dateOfBirth).format("YYYY-MM-DD"));
    formData.append("phone_type", "2");
    formData.append("metadata", "patient number 200");
    formData.append("pregnancy", gender === "1" ? "false" : pregnancy);
    formData.append("user_id", user?.user_id);
    formData.append("face", face);

    selectedImages.forEach((image, index) => {
      formData.append("file", image);
    });

    const params2 = { user_id: user?.user_id };

    try {
      const response = await axios.post(complete_user_data, formData);
      setLoading(false);

      if (response.data.status === 1) {
        localStorage.setItem("gender", JSON.stringify(response.data.gender));
        localStorage.setItem("month", JSON.stringify(response.data.month));
        localStorage.setItem("day", JSON.stringify(response.data.day));
        localStorage.setItem("year", JSON.stringify(response.data.year));

        navigate("/InakeForm", { state: { form_id: formId } });

        checkProductsStatus(check_user_data_completed, params2);
      } else {
        notifyError("Failed to submit the form.");
      }
    } catch (error) {
      setLoading(false);
      console.error("Error submitting user form:", error);
    }
  };

  const handleOrderPageRedirect = () => {
    navigate("/OrderStatusPage");
  };

  if (loding || Productloding || loading) {
    return <Loading />;
  }

  // if (loading) {
  //   return <Loading />;
  // }
  if (filteredProducts.length === 0) {
    return (
      <div className="dashbord_main_wrapp" style={{ position: "relative" }}>
        <div style={{ marginLeft: "20px" }} className="dashbord_base_wrapp">
          <span className="dashbord_hello_icon">👋</span>
          <h1>Dear {user.first_name},</h1>
          {/* <p className="dashbord_texts mb-2">
            No products available. Please place a new order.
          </p> */}

          {fullbodyuploadstatus?.flags_requireimage_fullbody == 1 ? (
            <button
              className="btn mt-2"
              onClick={() => {
                navigate("/UploadDocumnet");
              }}
            >
              Please Upload Full Body Image
            </button>
          ) : (
            <button className="btn mt-2" onClick={handleOrderPageRedirect}>
              Go to Order Page
            </button>
          )}
        </div>
      </div>
    );
  }

  if (modalOpen) {
    return (
      <div className="dashbord_main_wrapp">
        <div className="user_modal_wrapp_inner">
          {/* <div className="form_contry_sec_wrapp" style={{ width: "48%" }}>
          <p>Please Select Your Honorific</p>
          <select
            className="form_contry_select_box"
            value={prefix}
            onChange={(e) => {
              setPrefix(e.target.value);
            }}
            style={{ width: "100%" }}
          >
            <option value="">Select honorific</option>
            <option value={"Mr"}>Mr</option>
            <option value={"Ms"}>Ms</option>
            <option value={"Dr"}>Dr</option>
          </select>
        </div> */}
          <div className="form_contry_sec_wrapp ">
            <p>Please Select Your Gender</p>
            <select
              value={gender}
              onChange={(e) => {
                setPregnancy("");
                setGender(e.target.value);
              }}
              className="form_contry_select_box"
              style={{ width: "100%" }}
            >
              <option value="">Select gender</option>
              <option value={"1"}>Male</option>
              <option value={"2"}>Female</option>
            </select>
          </div>
          {gender == "1" ? null : (
            <div className="form_contry_sec_wrapp">
              <p>Are You Pregnant?</p>
              <select
                disabled={gender == "1" ? true : false}
                value={pregnancy}
                onChange={(e) => {
                  setPregnancy(e.target.value);
                }}
                className="form_contry_select_box"
                style={{ width: "100%" }}
              >
                <option value="">Select pregnancy</option>
                <option value="false">No</option>
                <option value="true">Yes</option>
              </select>
            </div>
          )}
          {/* <div className="form_contry_sec_wrapp" style={{ width: "48%" }}>
            <p>Select Date of Birth</p>
            <input
              type="date"
              id="date-picker"
              value={dateOfBirth}
              onChange={handleDateChange}
              className="form_contry_select_box"
              style={{
                width: "100%",
                appearance: "none",
                padding: "10px",
                background: "transparent",
                border: "1px solid #ccc",
              }}
            />
          </div> */}

          <div className="form_contry_sec_wrapp customDatePickerWidth">
            <p>Select Date of Birth</p>
            <DatePicker
              selected={dateOfBirth}
              // onChange={(date) => console.log(date)}
              onChange={(date) => setDateOfBirth(date)}
              dateFormat="dd-MM-yyyy"
              maxDate={new Date()}
              post
              showYearDropdown
              scrollableYearDropdown
              yearDropdownItemNumber={50} // Adjust how many years to show in the dropdown
              className="form_contry_select_box"
              style={{
                width: "100%",
                padding: "10px",
                background: "transparent",
                border: "1px solid #ccc",
              }}
              placeholderText="DD-MM-YYYY"
            />
          </div>

          {/* <div className="form_contry_sec_wrapp">
            <p>Enter SSN Number</p>
            <input
              type="number"
              value={getssn}
              onChange={(e) => {
                setssn(e.target.value);
              }}
              placeholder="SSN number"
              className="form_contry_select_box"
              style={{ width: "100%" }}
            />
          </div> */}
          <div className="form_contry_sec_wrapp">
            <label name="file-input1">Upload Photo ID</label>
            <input
              id="file-input1"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="form_contry_select_box"
              style={{ width: "100%" }}
            />
          </div>

          {/* <div className="form_contry_sec_wrapp">
            <p>License Face</p>
            <select
              value={face}
              onChange={(e) => {
                setFace(e.target.value);
              }}
              className="form_contry_select_box"
              style={{ width: "100%" }}
            >
              <option value="">select license face</option>
              <option value="front">front</option>
              <option value="back">back</option>
            </select>
          </div> */}
          <button
            style={{ maxWidth: "100%", marginTop: "1rem" }}
            className="btn"
            onClick={submitUserForm}
          >
            Proceed with Intake
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <ThemeRefresher />
      <div className="dashbord_main_wrapp" style={{ position: "relative" }}>
        <div
          style={{ marginLeft: "20px", width: `calc(100% - 40px)` }}
          className="dashbord_base_wrapp"
        >
          <span className="dashbord_hello_icon">👋</span>
          <h1>Dear {user.first_name},</h1>
          {allproducts && allproducts.length > 0 ? (
            <>
              {status == 0 ? (
                <p className="dashbord_texts mb-2">
                  We have received your order, Please complete your intake below
                  to further process your order.
                </p>
              ) : (
                <p className="dashbord_texts mb-2">
                  Your order is currently being processed in our system. Please
                  bear with us for a moment as this may take between 1 to 5
                  minutes. Thank you for your patience!
                </p>
              )}
            </>
          ) : (
            <Link
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              x
              to="/ProductDetailPage"
              className="btn mt-2"
            >
              View My Order
            </Link>
          )}
          {/* <p className="dashbord_texts mb-2">
          Please complete your intake below to process your order
        </p>
        <p className="dashbord_texts w-70">
          Thank you for choosing LevelUp Meds. The following questions will
          provide important information to your assigned provider so they can
          properly access your condition and prescribe medication if
          appropriate..
        </p>
        <div className="dashbord_terms_line_wrapp">
          By clicking "Start" you consent to our  <a href="">Rightwell,</a> 
          <a href="">Privacy Policy</a> and <a href="">Terms</a>.
        </div> */}

          {/* product list start */}

          <div className="dashbord_products_wrapp">
            {filteredProducts && filteredProducts.length > 0
              ? filteredProducts.map((item, index) => {
                  return (
                    <SingleProduct
                      product={item}
                      userstatus={userstatus}
                      navigate={navigate}
                      openModal={openModal}
                      setFormId={setFormId}
                      Status={status}
                    />
                  );
                })
              : null}
          </div>

          {/* product list end */}

          {/* <button
          className="btn mt-2"
          onClick={() => {
            navigate("/form");
          }}
        >
          Start
        </button> */}
          {/* <img src={images.hipaa_logo} alt="" className="hipaa_logo mt-2" /> */}
        </div>
      </div>
      {/* {modalOpen && <></>} */}
    </>
  );
};

export default DashbordPage;
