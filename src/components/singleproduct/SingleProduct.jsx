import React from "react";
import "./SingleProduct.css";
import { images } from "../../constants";
import moment from "moment/moment";

const SingleProduct = ({
  product,
  navigate,
  userstatus,
  openModal,
  setFormId,
}) => {
  console.log("product", product);
  console.log("userstatus", userstatus);
  return (
    <div className="spc_main_wrapp">
      <img src={product.product_img[0]?.img_video} alt="" />
      <div className="spc_inner_text_btn_wrapp">
        <div className="spc_inner_text_wrapp">
          <div className="spc_inner_heading_wrapp">
            <h4>{product.product_name}</h4>
            {/* <p>-</p> */}
          </div>
          <p className="spc_inner_text_detail">
            <span>Category: </span>
            {product.product_category_name}
            {/* <span>Duration: </span>- */}
          </p>
          {/* <p className="spc_inner_text_detail">
            <span>Quantity: </span>-
          </p>
          <p className="spc_inner_text_detail">
            <span>Status: </span>-
          </p> */}
          <p className="spc_inner_text_detail">
            <span>Order Date: </span>
            {moment(product.time).format("DD-MM-YYYY")}
          </p>
          <p className="spc_inner_text_detail">
            <span>Price: </span> ${product.product_price}
          </p>
        </div>
        <button
          className="btn"
          // style={{ display: "none" }}
          onClick={() => {
            if (userstatus == 0) {
              openModal();
              setFormId(product.form_id);
            } else {
              setFormId(product.form_id);
              navigate("/InakeForm", {
                state: {
                  form_id: product.form_id,
                },
              });
            }

            // navigate("/InakeForm", {
            //   state: {
            //     form_id: product.form_id,
            //   },
            // });
          }}
        >
          {/* {userstatus == 0
            ? "Complete Case"
            : userstatus == 1
            ? "Complete Intake"
            : "View"} */}
          Complete Intake
        </button>
      </div>
    </div>
  );
};

export default SingleProduct;
