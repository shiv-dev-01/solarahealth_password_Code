import React, { useState } from "react";
import "./FormPage.css";
import { FormStep1, FormStep2, FormStep3 } from "../../components";
import { images } from "../../constants";

const FormPage = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [formData, setFormData] = useState({
    country: "",
    // Initialize other form fields here
  });
  const maxStep = 3;

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="dashbord_main_wrapp" style={{ height: "auto" }}>
      <div className="dashbord_base_wrapp">
        <div className="form_step_count_wrapp">
          <h2>{step}</h2>/<p>{maxStep}</p>
        </div>

        {/* steps start */}
        {step === 1 && (
          <FormStep1 formData={formData} setFormData={setFormData} />
        )}
        {step === 2 && (
          <FormStep2 formData={formData} setFormData={setFormData} />
        )}
        {step === 3 && (
          <FormStep3 formData={formData} setFormData={setFormData} />
        )}
        {/* steps end */}

        {/* form buttons start */}
        <div className="form_btns_wrapp mt-2">
          <button onClick={prevStep} className="btn-2" disabled={step == 1}>
            Previous
          </button>
          <button onClick={nextStep} className="btn" disabled={step == maxStep}>
            Next
          </button>
        </div>
        {/* form buttons end */}

        <img src={images.hipaa_logo} alt="" className="hipaa_logo mt-2" />
      </div>
    </div>
  );
};

export default FormPage;
