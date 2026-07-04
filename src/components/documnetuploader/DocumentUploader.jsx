import React, { useEffect, useState } from "react";
import "./DocumentUploader.css";
import { VscCloudUpload } from "react-icons/vsc";
import axios from "axios";
import { edit_file, re_fileUpload_req } from "../../utils/Constant";
import useNotification from "../../utils/useNotification";

const DocumentUploader = ({ userId }) => {
  const [selectedType, setSelectedType] = useState("");
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [error, setError] = useState("");

  const { notifySuccess, notifyError } = useNotification();

  const handleTypeChange = (event) => {
    setSelectedType(event.target.value);
    setFile(null); // Clear file if document type changes
    setFilePreview(null); // Clear preview if document type changes
    setError(""); // Clear error if document type changes
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError("");
      generatePreview(selectedFile);
    }
  };

  const generatePreview = (file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setFilePreview(reader.result);
    };
    // if (selectedType === "image") {
    reader.readAsDataURL(file);
    // } else if (selectedType === "pdf") {
    //   setFilePreview(URL.createObjectURL(file));
    // }
  };

  const handleUpload = () => {
    console.log("file", file);
    if (selectedType == "") {
      notifyError("Please select document face");
      return;
    } else if (!file) {
      notifyError("Please select a file before uploading.");
      return;
    }
    // Simulate file upload
    SetFileUpload();
    console.log("Uploading file:", file);
  };

  const clearFile = () => {
    setFile(null);
    setFilePreview(null);
    setError("");
    window.location.reload();
  };

  const SetFileUpload = async () => {
    const formdata = new FormData();
    formdata.append("user_id", userId);
    formdata.append("face", selectedType);
    formdata.append("file", file);

    console.log("file", file);
    console.log("selectedType", selectedType);
    console.log("userId", userId);
    await axios
      .post(edit_file, formdata)
      .then((res) => {
        console.log("res", res.data);
        clearFile();
        notifySuccess(res.data.message);
      })
      .catch((err) => {
        console.log("err", err);
      });
  };

  return (
    <div className="document-uploader">
      <div>
        <select value={selectedType} onChange={handleTypeChange}>
          <option value="">Select Document face</option>
          <option value="front">Front</option>
          <option value="back">Back</option>
        </select>
        {!selectedType == "" && (
          <div className="document_uploader_chose_btn">
            <input
              type="file"
              id="fileInput"
              onChange={handleFileChange}
              accept="image/*"
              // disabled={is_upolad == 0}
            />
            <label htmlFor="fileInput">Upload Image</label>
            <VscCloudUpload color="#fff" size={20} />
          </div>
        )}
      </div>
      {error && <p className="error">{error}</p>}

      {filePreview && (
        <img src={filePreview} alt="Preview" className="file-preview" />
      )}
      {/* {filePreview && selectedType === "pdf" && (
        <iframe
          src={filePreview}
          title="PDF Preview"
          className="file-preview"
          frameBorder="0"
        />
      )} */}
      {file && (
        <button onClick={handleUpload} className="btn w-90" disabled={!file}>
          Submit
        </button>
      )}
    </div>
  );
};

export default DocumentUploader;
