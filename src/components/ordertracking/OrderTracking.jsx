import React from "react";
import "./OrderTracking.css";

const OrderTracking = ({ steps }) => {
  return (
    <div className="order-tracking">
      <h2 className="order_status_heading mb-2">Status:</h2>
      <div className="timeline">
        {steps.map((step, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-icon-container">
              <div className={`timeline-icon ${step.status}`}></div>
              {index < steps.length - 1 && (
                <div className={`timeline-line ${step.status}`}></div>
              )}
            </div>
            <div className="timeline-content">
              <h3>{step.title}</h3>
              {/* <p>{step.description}</p> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderTracking;
