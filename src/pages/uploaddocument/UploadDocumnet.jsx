import React, { useState, useCallback, useContext } from "react";
import { useDropzone } from "react-dropzone";
import images from "../../constants/images";
import "./UploadDocumnet.css";
import { add_full_body_file, get_submission_data } from "../../utils/Constant";
import { useNavigate } from "react-router-dom";
import useNotification from "../../utils/useNotification";
import { ProductContext } from "../../context/productContext";
import { AuthContext } from "../../context/authContext";
import axios from "axios";
import { Loading } from "../../common";

const UploadDocumnet = () => {
  const navigate = useNavigate();
  const { notifySuccess, notifyError } = useNotification();

  const { user, userId } = useContext(AuthContext);
  const {
    fetchProducts,
    checkProductsStatus,
    checkFullBodyStatus,
    allproducts,
    userstatus,
    loding,
    Productloding,
    SubmitUserForm,
    fullbodyuploadstatus,
  } = useContext(ProductContext);

  const [selectedType, setSelectedType] = useState("image");
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [error, setError] = useState("");
  const [getloading, setloading] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles) => {
      if (!selectedType) {
        alert("Please select a document type first.");
        return;
      }

      const selectedFile = acceptedFiles[0];
      if (selectedFile) {
        const isValid = validateFileType(selectedFile);
        if (isValid) {
          setFile(selectedFile);
          setError("");
          generatePreview(selectedFile);
        } else {
          setFile(null);
          setError(`Invalid file type. Please upload a ${selectedType} file.`);
        }
      }
    },
    [selectedType]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept:
      selectedType === "image"
        ? "image/*"
        : selectedType === "pdf"
        ? "application/pdf"
        : "",
    disabled: !selectedType,
    maxSize: 25 * 1024 * 1024, // 25 MB
  });

  const handleTypeChange = (event) => {
    setSelectedType(event.target.value);
    setFile(null);
    setFilePreview(null);
    setError("");
  };

  const validateFileType = (file) => {
    if (selectedType === "image" && file.type.startsWith("image/")) {
      return true;
    } else if (selectedType === "pdf" && file.type === "application/pdf") {
      return true;
    }
    return false;
  };

  const generatePreview = (file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setFilePreview(reader.result);
    };
    if (selectedType === "image") {
      reader.readAsDataURL(file);
    } else if (selectedType === "pdf") {
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      setError("Please select a file before submitting.");
      return;
    }
    // alert(`Submitting file: ${file.name}`);
    console.log("Submitting file:", file);
    setloading(true);

    const formdata = new FormData();
    formdata.append("user_id", user.user_id);
    formdata.append("file", file);
    const param = {
      user_id: user.user_id,
    };
    await axios
      .post(add_full_body_file, formdata)
      .then((response) => {
        setloading(false);
        console.log("response", response);
        if (response.data.status == 1) {
          checkFullBodyStatus(get_submission_data, param);
          navigate("/OrderStatusPage", {
            replace: true,
          });
          notifySuccess(response.data.message);
        }
      })
      .catch((error) => {
        setloading(false);
        console.log("error", error);
      });
  };

  const removeFile = () => {
    setFile(null);
    setFilePreview(null);
    setError("");
  };

  if (getloading) {
    return <Loading />;
  }

  return (
    <div className="dashbord_main_wrapp" style={{ height: "auto" }}>
      <div className="dashbord_base_wrapp">
        <span className="dashbord_hello_icon">👋</span>
        <h1>Dear {user.first_name},</h1>
        <h2 className="dashbord_document_text w-70 mt-2 mb-2">
          Please upload your full body image
        </h2>

        <div className="file-upload">
          {/* <select
            className="document_upload_select"
            value={selectedType}
            onChange={handleTypeChange}
          >
            <option value="">Select Document Type</option>
            <option value="image">Image</option>
            <option value="pdf">PDF</option>
          </select> */}

          {!file ? (
            <div {...getRootProps({ className: "dropzone" })}>
              <input {...getInputProps()} />
              <div className="file-upload-icon">
                <img src={images.file_logo} alt="upload icon" />
              </div>
              <p>
                <br />
                <span className="upload-text">Click to Upload</span> or drag and
                drop
                <br />
                <small>(Max. File size: 25 MB)</small>
              </p>
            </div>
          ) : (
            <div className="file-preview-container">
              {filePreview && selectedType === "image" && (
                <img
                  src={filePreview}
                  alt="Preview"
                  className="file-preview"
                  style={{ maxHeight: "150px" }}
                />
              )}
              {filePreview && selectedType === "pdf" && (
                <iframe
                  src={filePreview}
                  title="PDF Preview"
                  className="file-preview"
                  frameBorder="0"
                />
              )}
              <button onClick={removeFile} className="remove-button">
                Remove File
              </button>
            </div>
          )}

          {error && <p className="error">{error}</p>}

          <button className="btn mt-2" disabled={!file} onClick={handleSubmit}>
            Submit
          </button>
        </div>

        {/* <img src={images.hipaa_logo} alt="" className="hipaa_logo mt-2" /> */}
      </div>
    </div>
  );
};

export default UploadDocumnet;
