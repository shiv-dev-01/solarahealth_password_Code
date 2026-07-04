import React from "react";

const FormStep3 = () => {
  return (
    <div>
      <div className="form_contry_sec_wrapp mb-1">
        <p>Full Name</p>
        <input
          type="text"
          className="form_contry_select_box"
          placeholder="Enter Full Name"
        />
      </div>

      <div className="form_s3_terms_wrapp">
        <input type="checkbox" className="form_s3_terms_accept_box" />
        <p>
          By Checking Here... You agree to receive doctor correspondence,
          transactional and/or marketing messaging from LevelUp Meds, to the
          email address that you provided above.
        </p>
      </div>
    </div>
  );
};

export default FormStep3;
