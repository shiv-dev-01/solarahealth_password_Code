import React, { useContext, useEffect } from "react";
import "./OrderStatusPage.css";
import { ProductContext } from "../../context/productContext";
import { get_user_conform_cart_product } from "../../utils/Constant";
import moment from "moment";
import { AuthContext } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import { Loading } from "../../common";

const orders = [
  {
    id: 1532,
    date: "Jan 30, 2024",
    status: "Delivered",
    trackingId: 153200345672,
  },
  {
    id: 1531,
    date: "Jan 27, 2024",
    status: "Canceled",
    trackingId: 153200345672,
  },
  {
    id: 1530,
    date: "Jan 24, 2024",
    status: "Delivered",
    trackingId: 153200345672,
  },
  {
    id: 1529,
    date: "Jan 21, 2024",
    status: "Pending",
    trackingId: 153200345672,
  },
  {
    id: 1528,
    date: "Jan 18, 2024",
    status: "Delivered",
    trackingId: 153200345672,
  },
  {
    id: 1527,
    date: "Jan 15, 2024",
    status: "Pending",
    trackingId: 153200345672,
  },
];

const OrderStatusPage = () => {
  const { user, userId, error } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    fetchProducts,
    fetchcartProduct,
    allproducts,
    cartProductDetail,
    listProductloding,
    loding,
  } = useContext(ProductContext);
  useEffect(() => {
    // console.log("userId", userId);
    const params = {
      // user_id: 73,
      user_id: user.user_id,
    };
    fetchcartProduct(get_user_conform_cart_product, params);
  }, []);

  if (loding || listProductloding) {
    return <Loading />;
  }

  if (cartProductDetail && cartProductDetail.length == 0) {
    return (
      <div className="dashbord_main_wrapp">
        <p
          className="mt-2"
          style={{
            color: "#000",
            fontSize: "2rem",
            fontWeight: "400",
            marginLeft: "1rem",
          }}
        >
          No Orders Found
        </p>
      </div>
    );
  }

  return (
    <div className="dashbord_main_wrapp" style={{ marginLeft: "20px" }}>
      <div className="orders-container">
        <div className="orders-header">
          <h1 className="orders-table-title">Orders Status</h1>
          <div className="header-controls">
            {/* <select>
              <option>Jan 2024</option>
            </select> */}
            {/* <button className="create-order-button">Create order</button> */}
          </div>
        </div>
        <div className="orders-table-wrapper">
          <table className="orders-table">
            <thead>
              <tr>
                {/* <th>
                <input type="checkbox" />
              </th> */}
                <th>Order ID</th>
                <th>Date</th>
                <th>Status</th>
                <th>Tracking ID</th>
                {/* <th>Details</th> */}
              </tr>
            </thead>
            <tbody>
              {cartProductDetail && cartProductDetail.length > 0
                ? cartProductDetail.map((order, index) => {
                    console.log("order", order);
                    return (
                      <tr
                        key={order.order_id}
                        className={index % 2 === 0 ? "even" : "odd"}
                        onClick={() => {
                          navigate("/ProductDetailPage", {
                            state: {
                              user_cart_product_id: order.user_cart_product_id,
                              order_id: order.order_id,
                            },
                          });
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        {/* <td>
                  <input type="checkbox" />
                </td> */}
                        <td
                          style={{
                            textDecoration: "underline",
                            color: "#4688ee",
                            fontWeight: "500",
                          }}
                        >
                          #{order.order_id}
                        </td>
                        <td>{moment(order.time).format("MMM DD YYYY")}</td>
                        <td>
                          {order.order_status == 2 ? (
                            <span className={`status delivered`}>
                              {/* <span className={`status ${order.status.toLowerCase()}`}> */}
                              script requested
                            </span>
                          ) : order.order_status == 4 ? (
                            <span className={`status canceled`}>canceled</span>
                          ) : (
                            ""
                          )}
                        </td>
                        <td> ------- </td>
                        {/* <td>#{order.tracking_id}</td> */}
                        {/* <td>
                  <button className="edit-button">✏️</button>
                  <button className="delete-button">🗑️</button>
                </td> */}
                      </tr>
                    );
                  })
                : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrderStatusPage;
