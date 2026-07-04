import React, { useEffect } from "react";
import "./ThankYouPage.css";
import { useParams } from "react-router-dom";

const ThankYouPage = () => {
  const { id1, id2, id3 } = useParams();

  useEffect(() => {
    console.log("id1", id1);
    console.log("id2", id2);
    console.log("id3", id3);
  }, [id1, id2, id3]);

  return (
    <div className="" style={{ padding: "1rem" }}>
      <div className="thank_you_wrapp">
        <img
          src="https://mdmedica.com/wp-content/uploads/2024/03/MD-Medica-Final-Logo.png"
          alt=""
          className="thank_you_logo"
        />

        <h2 className="thank_you_h2">Thank You</h2>
        <p className="thank_you_p">for your order</p>
      </div>
    </div>
  );
};

export default ThankYouPage;
