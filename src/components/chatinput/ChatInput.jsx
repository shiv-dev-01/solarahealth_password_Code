import React, { useState } from "react";
import "./ChatInput.css";
import { IoIosAttach } from "react-icons/io";
import axios from "axios";
import { images } from "../../constants";
import { FiSend } from "react-icons/fi";

const ChatInput = ({ onSendMessage, SendMessage, addFiles, Token }) => {
  const [messageText, setMessageText] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Upload the image and get file_id
  const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append("name", file.name);
    formData.append("file", file);

    try {
      const response = await axios.post(
        `https://api.mdintegrations.com/v1/partner/files`,
        formData,
        {
          headers: {
            Authorization: "Bearer " + Token,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data.file_id;
    } catch (error) {
      console.error("Image upload failed:", error);
      alert("Failed to upload image. Please try again.");
      return null;
    }
  };

  // Handle image selection and upload
  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setSelectedFile(file);

    const fileId = await uploadImage(file);
    if (fileId) {
      addFiles([fileId]);
      await SendMessageWithFile(fileId); // Send the file as a message
      setSelectedFile(null); // Clear the selected file
    }
  };

  // Send a message with the uploaded file
  const SendMessageWithFile = async (fileId) => {
    const payload = {
      channel: "patient",
      files: [{ id: fileId }],
    };

    try {
      const response = await axios.post(
        `https://api.mdintegrations.com/v1/partner/patients/${localStorage.getItem(
          "patient_id"
        )}/messages`,
        payload,
        {
          headers: {
            Authorization: "Bearer " + Token,
          },
        }
      );
      console.log("File sent successfully:", response.data);
      onSendMessage({
        text: "",
        sender: "user",
        time: new Date().toLocaleTimeString(),
      });
    } catch (error) {
      console.error("Failed to send image message:", error);
    }
  };

  // Handle text message sending
  const handleSend = async () => {
    if (messageText.trim()) {
      const newMessage = {
        id: Date.now(),
        text: messageText,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: "user",
      };
      onSendMessage(newMessage);
      await SendMessage(messageText);
      setMessageText("");
    }
  };

  return (
    <div className="chat-input-container">
      <input
        type="text"
        placeholder="Type a message..."
        value={messageText}
        onChange={(e) => setMessageText(e.target.value)}
        onKeyPress={(e) => e.key === "Enter" && handleSend()}
      />
      <input
        type="file"
        accept="*"
        style={{ display: "none" }}
        id="fileInput"
        onChange={handleImageUpload}
      />
      <label htmlFor="fileInput">
        <IoIosAttach size={24} color="#fff" style={{ cursor: "pointer" }} />
      </label>

      <button onClick={handleSend}>
        {/* <img src={images.msg_send_icon} alt="Send" /> */}
        <FiSend size={24} color="#fff" style={{ cursor: "pointer" }} />
      </button>
    </div>
  );
};

export default ChatInput;
