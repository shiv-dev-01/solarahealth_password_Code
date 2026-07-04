import React from "react";
import "./formstep.css";

const FormStep1 = ({ formData, setFormData }) => {
  return (
    <div>
      <div className="form_contry_sec_wrapp ">
        <p>Please Select Your Country</p>
        <select
          className="form_contry_select_box"
          value={formData.country}
          onChange={(e) =>
            setFormData({ ...formData, country: e.target.value })
          }
        >
          <option value="India">India</option>
          <option value="USA">USA</option>
        </select>
      </div>
    </div>
  );
};

export default FormStep1;
