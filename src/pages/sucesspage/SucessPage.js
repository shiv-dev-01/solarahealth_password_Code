import React from "react";
import { Link } from "react-router-dom";
import "./SuccessPage.css"; // Importing the CSS file
import { images } from "../../constants";

const SuccessPage = () => {
  return (
    <>
      <main className="success-wrapper page-100">
        <section>
          <img src={images.white_logo} alt="" className="login_black_logo" />
          <h1>Thank You</h1>
          <h3>for your order</h3>
          <a href="https://member.gettrim.com" className="product-button">
            Go to Home Page
          </a>
        </section>
      </main>
    </>
  );
};

export default SuccessPage;
