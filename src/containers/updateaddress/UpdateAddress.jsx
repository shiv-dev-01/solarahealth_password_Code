import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useNotification from "../../utils/useNotification";
import axios from "axios";
import {
  cheke_state,
  update_order_contact_and_address,
} from "../../utils/Constant";
import { FaArrowLeftLong } from "react-icons/fa6";
import { Loading } from "../../common";

const UpdateAddress = ({ order_id, user_id, handleBack, getaddressdata }) => {
  const regEx =
    /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  const regexpMobile = /^[0-9\b]+$/;
  const [isloading, setIsLoading] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState(getaddressdata.shipping_address);
  const [city, setCity] = useState("");
  const [country, setCountry] = useState(getaddressdata.shipping_country);
  const [getstate, setState] = useState([]);
  const [postalCode, setPostalCode] = useState(
    getaddressdata.shipping_postcode
  );
  const [phoneNumber, setPhoneNumber] = useState(getaddressdata.phone);
  const [email, setEmail] = useState(getaddressdata.email);
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(false);
  const [shippingMethod, setShippingMethod] = useState("FREE SHIPPING");

  const [getallCitys, setAllCitys] = useState([]);
  const [getselectedStatecondition, setSelectedStatecondition] = useState("");
  const [getselectedState, setSelectedState] = useState({
    name: "",
    state_code: "",
  });
  const [getselectedStateCode, setSelectedStateCode] = useState({
    name: "",
    state_code: "",
  });

  const { notifySuccess, notifyError } = useNotification();

  const handleStateChange = async (value) => {
    // setIsLoading(true);
    var params = {
      state_name: value,
    };
    await axios
      .post(cheke_state, params)
      .then((res) => {
        // setIsLoading(false);
        const data = res.data;
        if (data.status === 0) {
          setSelectedState({
            name: "",
            state_code: "",
          });
          setSelectedStatecondition("");
          setSelectedStateCode({
            name: "",
            state_code: "",
          });
          setAllCitys([]);
          notifyError(data.message);
        } else {
          AllCitys(value);
        }
      })
      .catch((err) => {
        console.log("err", err);
        // setIsLoading(false);
      });
  };

  const AllCitys = async (state) => {
    await axios
      .post("https://countriesnow.space/api/v0.1/countries/state/cities", {
        country: "United States",
        state: state,
      })
      .then((res) => {
        const data = res.data.data;
        console.log("citys", res.data.data);
        setAllCitys(data);
      })
      .catch((err) => {
        console.log("err", err);
      });
  };

  const AddAddress = async () => {
    console.log("getselectedStateCode.state_code", getselectedStateCode);
    // if (firstName === "" || firstName === null) {
    //   notifyError("Please enter First Name.");
    //   return;
    // } else if (lastName === "" || lastName === null) {
    //   notifyError("Please enter Last Name.");
    //   return;
    // } else
    if (address === "" || address === null) {
      notifyError("Please enter Address.");
      return;
    } else if (address.length > 34) {
      notifyError("Address cannot exceed 34 characters.");
      return;
    } else if (getselectedStateCode.name === "") {
      notifyError("Please select State.");
      return;
    } else if (city === "" || city === null) {
      notifyError("Please select City.");
      return;
    } else if (postalCode === "" || postalCode === null) {
      notifyError("Please enter Postal Code.");
      return;
    } else if (phoneNumber == "") {
      notifyError("Please enter your phone number!");
      return;
    } else if (email == "") {
      notifyError("Please enter your email ID!");
      return;
    } else if (regEx.test(email) == false) {
      notifyError("Please enter valid email id!");
      return;
    } else {
      setIsLoading(true);
      const param = {
        order_id: order_id,
        // first_name: firstName,
        // last_name: lastName,
        address: address,
        city_name: city,
        state_name: getselectedStateCode,
        country: "US",
        phone_number: phoneNumber,
        zip_code: postalCode,
        user_id: user_id,
        email: email,
      };

      console.log("123", param);

      await axios
        .post(update_order_contact_and_address, param)
        .then((Response) => {
          setIsLoading(false);
          if (Response.data.status == 1) {
            setIsLoading(false);
            // navigate("/SuccessPage");
            notifySuccess(Response.data.message);
            window.location.reload();
            handleBack();
          } else {
            notifyError(Response.data.message);
            setIsLoading(false);
          }
          console.log("====================================");
          console.log(
            "club_get_all_partner_with_benifit res =>",
            Response.data
          );
          console.log("====================================");
        })
        .catch((error) => {
          setIsLoading(false);
          console.log("eeror------>", error);
        });
    }
  };

  const fetchStates = async () => {
    try {
      const res = await axios.post(
        "https://countriesnow.space/api/v0.1/countries/states",
        {
          country: "United States",
        }
      );
      console.log("sfsdcs---->", res.data);
      setState(res.data.data.states);
    } catch (err) {
      console.error("Error fetching states:", err);
    }
  };

  useEffect(() => {
    fetchStates();

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    console.log("getaddressdata", getaddressdata);
  }, []);

  if (isloading) {
    return <Loading />;
  }

  return (
    <>
      <div className="dashbord_main_wrapp" style={{ position: "relative" }}>
        <div className="dashbord_base_wrapp">
          {/* <div className="user_modal_wrapp"> */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              flexWrap: "wrap",
              borderBottom: "1px solid",
              marginBottom: "1rem",
            }}
          >
            <button
              onClick={handleBack}
              style={{ height: "20px", margin: "1rem 0px" }}
            >
              <FaArrowLeftLong color="#000" size={20} />
            </button>
            <h2 className="f-20 fw-500">Delivery Address</h2>
          </div>
          <div className="user_modal_wrapp_inner">
            {/* <div className="form_contry_sec_wrapp " style={{ width: "48%" }}>
              <p>Enter First Name</p>
              <input
                type="text"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                }}
                placeholder="First Name"
                className="form_contry_select_box"
                style={{ width: "100%" }}
              />
            </div>
            <div className="form_contry_sec_wrapp " style={{ width: "48%" }}>
              <p>Enter Last Name</p>
              <input
                type="text"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                }}
                placeholder="Last Name"
                className="form_contry_select_box"
                style={{ width: "100%" }}
              />
            </div> */}
            <div className="form_contry_sec_wrapp " style={{ width: "48%" }}>
              <p>Enter Address</p>
              <input
                type="text"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                }}
                placeholder="Address"
                className="form_contry_select_box"
                style={{ width: "100%" }}
              />
            </div>
            <div className="form_contry_sec_wrapp " style={{ width: "48%" }}>
              <p>Country</p>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="form_contry_select_box"
                style={{ width: "100%" }}
              >
                <option>United States</option>
              </select>
            </div>
            <div className="form_contry_sec_wrapp " style={{ width: "48%" }}>
              <p>Select state</p>
              <select
                value={getselectedState.name}
                onChange={(e) => {
                  const selectedState = JSON.parse(e.target.value);
                  setSelectedState(selectedState.name);
                  setSelectedStatecondition(selectedState.name);
                  setSelectedStateCode(selectedState.state_code);
                  handleStateChange(selectedState.name);
                  console.log("getselectedStateCode", getselectedStateCode);
                }}
                className="form_contry_select_box"
                style={{ width: "100%" }}
              >
                <option value={""}>Select state</option>
                {getstate &&
                  getstate.map((states, index) => {
                    return (
                      <option
                        key={states.state_code}
                        value={JSON.stringify({
                          name: states.name,
                          state_code: states.state_code,
                        })}
                      >
                        {states.name}
                      </option>
                    );
                  })}
              </select>
            </div>
            <div className="form_contry_sec_wrapp " style={{ width: "48%" }}>
              <p>Select city</p>
              <select
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                }}
                className="form_contry_select_box"
                style={{ width: "100%" }}
              >
                <option value={""}>Select city</option>
                {getallCitys.map((city, index) => {
                  return <option value={city}>{city}</option>;
                })}
              </select>
            </div>
            <div className="form_contry_sec_wrapp " style={{ width: "48%" }}>
              <p>Enter Postal Code</p>
              <input
                type="number"
                value={postalCode}
                onChange={(e) => {
                  setPostalCode(e.target.value);
                }}
                placeholder="postal code"
                className="form_contry_select_box"
                style={{ width: "100%" }}
              />
            </div>
            <div className="form_contry_sec_wrapp " style={{ width: "48%" }}>
              <p>Enter Phone Number</p>
              <input
                type="number"
                value={phoneNumber}
                onChange={(e) => {
                  const input = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters
                  if (input.length <= 10) {
                    setPhoneNumber(input);
                  }
                }}
                placeholder="phone number"
                className="form_contry_select_box"
                style={{ width: "100%" }}
              />
            </div>
            <div className="form_contry_sec_wrapp " style={{ width: "48%" }}>
              <p>Enter Email</p>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                name="email"
                className="form_contry_select_box"
                placeholder="Enter your email"
                style={{ width: "100%" }}
              />
            </div>

            <button
              style={{ maxWidth: "100%" }}
              className="btn"
              onClick={AddAddress}
            >
              Update Delivery Address
            </button>
          </div>
          {/* </div> */}
        </div>
      </div>
    </>
  );
};

export default UpdateAddress;
