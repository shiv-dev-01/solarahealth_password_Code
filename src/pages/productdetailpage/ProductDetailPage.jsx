import React, { useContext, useEffect, useState } from "react";
import "./ProductDetailPage.css";
// import SingleProduct from "../../components/singleproduct/SingleProduct";
// import { images } from "../../constants";
import {
  CountdownTimer,
  DocumentUploader,
  OrderTracking,
} from "../../components";
import {
  ChatSection,
  ChatSectionLarge,
  UpdateAddress,
  UpdateBillingAddress,
} from "../../containers";
import {
  cancel_user_cart_product,
  get_billing_address,
  get_user_cart_product_details,
  get_user_cart_products,
  get_user_conform_cart_product,
  re_fileUpload_req,
  update_user_skip_month,
} from "../../utils/Constant";
import { AuthContext } from "../../context/authContext";
import { ProductContext } from "../../context/productContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import moment from "moment";
import { FaPrescriptionBottleAlt } from "react-icons/fa";
import axios from "axios";
import { Loading } from "../../common";
import useNotification from "../../utils/useNotification";
import { IoArrowBack, IoOpenOutline } from "react-icons/io5";

const steps = [
  {
    title: "Order Confirm",
    description: "Lorem Ipsum Dolor Sit Amet, Consectetur.",
    status: "active",
  },
  {
    title: "Order Sent to Doctor",
    description: "Lorem Ipsum Dolor Sit Amet, Consectetur.",
    status: "active",
  },
  {
    title: "Order Ready To Be Shipped",
    description: "Lorem Ipsum Dolor Sit Amet, Consectetur.",
    status: "pending",
  },
  {
    title: "Order Shipped",
    description: "Lorem Ipsum Dolor Sit Amet, Consectetur.",
    status: "pending",
  },
  {
    title: "Order Received",
    description: "Lorem Ipsum Dolor Sit Amet, Consectetur.",
    status: "pending",
  },
];

const ProductDetailPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, userId, error } = useContext(AuthContext);
  const { notifySuccess, notifyError } = useNotification();
  const [is_upolad, setis_upolad] = useState(0);
  const [getaddressModel, setAddressModel] = useState(false);
  const [getaddressModel2, setAddressModel2] = useState(false);
  const [getskipModel, setSkipModel] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState("");
  const [openchatModel, setOpenChatModel] = useState(false);

  const {
    fetchProducts,
    fetchcartProduct,
    allproducts,
    singleProductDetail,
    fetchcartSingleProduct,
  } = useContext(ProductContext);
  console.log("user", user);

  const [loading, setloading] = useState(false);
  const [getaddressdata, setAddressData] = useState({});
  const order_id = location.state.order_id;
  // const order_id = localStorage.getItem("order_id");

  // file status api

  const GetFileRequre = async () => {
    const param = {
      user_id: userId,
    };

    await axios
      .post(re_fileUpload_req, param)
      .then((res) => {
        console.log("res", res.data);
        setis_upolad(res.data.is_upolad);
      })
      .catch((err) => {
        console.log("err", err);
      });
  };

  const cancleOrder = async () => {
    setloading(true);
    const param = {
      user_cart_product_id: location.state.user_cart_product_id,
    };
    await axios
      .post(cancel_user_cart_product, param)
      .then((res) => {
        console.log("res", res);
        if (res.data.status == 1) {
          fetchcartSingleProduct(get_user_cart_product_details, param);
          notifySuccess(res.data.message);
        }
        setloading(false);
        notifyError(res.data.message);
      })
      .catch((err) => {
        setloading(false);
        notifyError(err);
      });
  };

  const SkipNextMonth = async () => {
    setSkipModel(false);
    setloading(true);
    const param = {
      order_id: order_id,
    };
    await axios
      .post(update_user_skip_month, param)
      .then((res) => {
        console.log("res", res);

        if (res.data.status == 1) {
          // fetchcartSingleProduct(get_user_cart_product_details, param);
          notifySuccess(res.data.message);
          window.location.reload();
        }
        setloading(false);
        notifyError(res.data.message);
      })
      .catch((err) => {
        setloading(false);
        notifyError(err);
      });
  };

  const getAddressData = async () => {
    setloading(true);
    const param = {
      order_id: order_id,
    };
    await axios
      .post(get_billing_address, param)
      .then((res) => {
        console.log("res", res);
        setloading(false);
        if (res.data.status == 1) {
          // fetchcartSingleProduct(get_user_cart_product_details, param);
          setAddressData(res.data);
          console.log(res.data);
          // notifySuccess(res.data.message);
        } else {
          notifyError(res.data.message);
        }
      })
      .catch((err) => {
        setloading(false);
        notifyError(err);
      });
  };

  const handleBack = () => {
    setAddressModel(false);
  };

  const handleBack2 = () => {
    setAddressModel2(false);
  };

  const openSkipModal = () => {
    setSkipModel(true);
  };

  useEffect(() => {
    console.log("userId", userId);
    console.log("location 112", location.state);
    const params = {
      // user_id: 73,
      user_cart_product_id: location.state.user_cart_product_id,
    };
    fetchcartSingleProduct(get_user_cart_product_details, params);
    GetFileRequre();
    getAddressData();
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (getaddressModel) {
    return (
      <UpdateAddress
        order_id={order_id}
        user_id={userId}
        handleBack={handleBack}
        getaddressdata={getaddressdata}
      />
    );
  }

  if (getaddressModel2) {
    return (
      <UpdateBillingAddress
        order_id={order_id}
        user_id={userId}
        handleBack2={handleBack2}
        getaddressdata={getaddressdata}
      />
    );
  }

  // large chat section
  if (openchatModel) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          width: "100%",
          alignItems: "flex-start",
          padding: "1rem",
          height: "100%",
        }}
      >
        <button
          onClick={() => {
            setOpenChatModel(false);
          }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "20px",
            fontWeight: "500",
          }}
        >
          <IoArrowBack size={24} /> Back
        </button>
        <ChatSectionLarge />
      </div>
    );
  }

  return (
    <div className="" style={{ padding: "1rem", position: "relative" }}>
      <div
        className="product_detail_grid_container"
        // style={{ minHeight: "80vh" }}
      >
        {singleProductDetail && singleProductDetail.length > 0
          ? singleProductDetail.map((item, index) => {
              console.log("item", item);
              return (
                <>
                  <div
                    className="product_detail_left-side"
                    style={{ width: "100%", gridTemplateRows: "1fr" }}
                  >
                    {/* <SingleProduct /> */}
                    <div className="spc_main_wrapp">
                      <img src={item.product_img[0]?.img_video} alt="" />
                      <div className="spc_inner_text_btn_wrapp">
                        <div className="spc_inner_text_wrapp">
                          <div className="spc_inner_heading_wrapp">
                            <h4>{item?.product_name} </h4>
                            {/* <p>-</p> */}
                          </div>
                          <p className="spc_inner_text_detail">
                            <span>Category: </span>
                            {item?.product_category_name}
                            {/* <span>Duration: </span>- */}
                          </p>

                          <p className="spc_inner_text_detail">
                            <span>Order Date: </span>
                            {moment(item?.time).format("DD-MM-YYYY")}
                          </p>
                          <p className="spc_inner_text_detail">
                            <span>Price: </span> ${item?.product_price}
                          </p>
                          <p className="spc_inner_text_detail">
                            <span>Next Billing Date: </span>
                            {moment(item?.next_billing_date).format("ll")}
                          </p>
                          {/* <p className="spc_inner_text_detail">
                            <span>Time for nect checkin: </span>
                            <CountdownTimer
                              nextBillingDate={item?.next_billing_date}
                            />
                          </p> */}
                        </div>
                        <button
                          // style={{
                          //   background:
                          //     item.order_status == 4 ? "#555" : "#ff1010",
                          //   color: "#fff",
                          // }}
                          className="btn"
                          disabled
                        >
                          Time for next checkin:&nbsp;&nbsp;
                          <CountdownTimer nextBillingDate={item?.time} />{" "}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="product_detail_right-side">
                    <div className="product_detail_grid_inner_section">
                      <p className="f-20 fw-500 mb-1">Options:</p>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "10px",
                        }}
                      >
                        <button
                          style={{
                            // background: "var(--clr-yellow)",
                            // color: "#fff",
                            width: "100%",
                          }}
                          className="btn-3"
                          onClick={() => {
                            // console.log("item", item.order_id);
                            setAddressModel(true);
                          }}
                          // disabled={item.order_status == 4}
                        >
                          Update Delivery Address
                        </button>
                        <button
                          style={{
                            // background: "var(--clr-yellow)",
                            // color: "#fff",
                            width: "100%",
                          }}
                          className="btn-3"
                          onClick={() => {
                            // console.log("item", item.order_id);
                            setAddressModel2(true);
                          }}
                          // disabled={item.order_status == 4}
                        >
                          Update Billing Address
                        </button>

                        <button
                          style={{
                            background:
                              item?.next_billing_status != 0 && "#555",
                            // color: "#fff",
                          }}
                          className="btn-3"
                          onClick={() => {
                            if (item?.next_billing_status == 0) {
                              openSkipModal();
                              // SkipNextMonth(item.order_id);
                            }
                          }}
                          disabled={item?.next_billing_status != 0}
                        >
                          Skip Next Billing
                        </button>

                        <button
                          // style={{
                          //   background: "#555",
                          //   color: "#fff",
                          // }}
                          className="btn-3"
                          onClick={() => {
                            // console.log("item", item.order_id);
                            // navigate(
                            //   `/index2.html?id=${item.product_id}&product_id=${item.order_id}`
                            // );
                            window.location.assign(
                              `https://member.gettrim.com/checkout/index2.html?id=${item.product_id}&order_id=${item.order_id}`
                            );
                          }}
                          // disabled={item.order_status == 4}
                        >
                          Update Payment Details
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              );
            })
          : null}
      </div>

      <div className="product_detail_secound_part_wrapp">
        <OrderTracking steps={steps} />

        <div>
          <div className="product_detail_chat_name_wrapp">
            <h2 style={{ width: "80%" }}>
              You will find message from your doctor here below
            </h2>
            <button
              onClick={() => {
                setOpenChatModel(true);
              }}
            >
              <IoOpenOutline size={20} />
            </button>
          </div>
          <ChatSection />
        </div>
        {is_upolad == 1 && (
          <div>
            <h2 className="">
              Please upload the required documents / images we need to process
              your order id: {order_id}
            </h2>
            <DocumentUploader userId={userId} />
          </div>
        )}
      </div>
      {getskipModel && (
        <div className="skip_modal_main_wrapp">
          <div className="skip_white_part_wrapp">
            <p className="f-16 fw-500 mb-1">
              Are you sure you want to skip the next billing?
            </p>
            <div>
              <button
                className="skip_modal_btn2"
                onClick={() => {
                  // setSkipModel(false);
                  SkipNextMonth();
                }}
              >
                YES
              </button>
              <button
                className="skip_modal_btn1"
                onClick={() => {
                  setSkipModel(false);
                  // SkipNextMonth();
                }}
              >
                NO
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
