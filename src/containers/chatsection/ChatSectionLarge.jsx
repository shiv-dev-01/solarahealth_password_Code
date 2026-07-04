import React, { useEffect, useRef, useState } from "react";
import "./ChatSection.css";
import { ChatInput } from "../../components";
import axios from "axios";
import moment from "moment";

const ChatSectionLarge = () => {
  const [messages, setMessages] = useState([]);
  const [fileid, setFileid] = useState([]);
  const messagesEndRef = useRef(null);
  const chatBoxRef = useRef(null); // Ref for the chat-box container
  const [isAtBottom, setIsAtBottom] = useState(true); // Track if the user is at the bottom

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (chatBoxRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = chatBoxRef.current;
      // If the user is near the bottom, update `isAtBottom` to true
      setIsAtBottom(scrollHeight - scrollTop - clientHeight < 50);
    }
  };

  const addMessage = (message) => {
    setMessages([...messages, message]);
  };

  const addFiles = (files) => {
    setFileid([...files, fileid]);
  };

  const Patient_id = localStorage.getItem("patient_id");
  const Token = localStorage.getItem("token");

  const SendMessage = async (text) => {
    const param = {
      channel: "patient",
      text: text,
    };

    try {
      const response = await axios.post(
        `https://api.mdintegrations.com/v1/partner/patients/${Patient_id}/messages`,
        param,
        {
          headers: {
            Authorization: "Bearer " + Token,
          },
        }
      );
      console.log("mall_rating", response.data);
      return response.data;
    } catch (error) {
      console.log("error", error);
    }
  };

  const GetMessage = async () => {
    await axios
      .get(
        `https://api.mdintegrations.com/v1/partner/patients/${Patient_id}/messages?channel=patient`,
        {
          headers: {
            Authorization: "Bearer " + Token,
          },
        }
      )
      .then((response) => {
        console.log("message res", response.data.data);
        setMessages(response.data.data);
      })
      .catch((error) => {
        console.log("error", error);
      });
  };

  useEffect(() => {
    GetMessage();

    const intervalId = setInterval(() => {
      GetMessage();
    }, 3000);

    return () => clearInterval(intervalId);
  }, [Patient_id]);

  useEffect(() => {
    // Scroll to bottom on initial load or if the user is already at the bottom
    if (isAtBottom) {
      scrollToBottom();
    }
  }, [messages]);

  return (
    <div
      className="chat-container"
      style={{ height: "80vh", minHeight: "400px" }}
    >
      <div
        className="chat-box"
        ref={chatBoxRef} // Add ref for the chat-box
        onScroll={handleScroll} // Attach the scroll event handler
      >
        {messages && messages.length > 0 ? (
          messages
            .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
            .map((message) => (
              <div
                key={message.id}
                className={`chat-message ${
                  message?.user_type === "App\\Models\\SupportStaff"
                    ? "doctor"
                    : "user"
                }`}
              >
                {message.text ? (
                  <p>{message.text}</p>
                ) : message.files && message.files.length > 0 ? (
                  message.files.map((file) => {
                    if (file.mime_type.startsWith("image/")) {
                      return (
                        <img
                          key={file.id}
                          src={file.url_thumbnail || file.url}
                          alt={file.name}
                          className="chat-image"
                        />
                      );
                    } else if (file.mime_type.startsWith("video/")) {
                      return (
                        <video key={file.id} controls className="chat-video">
                          <source src={file.url} type={file.mime_type} />
                          Your browser does not support the video tag.
                        </video>
                      );
                    } else {
                      return (
                        <a
                          key={file.id}
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="chat-file-link"
                        >
                          {file.name}
                        </a>
                      );
                    }
                  })
                ) : null}
                <span className="chat-time">
                  {moment(message.created_at).calendar()}
                </span>
              </div>
            ))
        ) : (
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <p>No messages yet. Start the conversation!</p>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <ChatInput
        onSendMessage={addMessage}
        SendMessage={SendMessage}
        addFiles={addFiles}
        Token={Token}
      />
    </div>
  );
};

export default ChatSectionLarge;
