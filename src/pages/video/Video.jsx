import React, { useState } from "react";
import "./video.css";
import { images } from "../../constants";

const videos = [
  {
    title: "Welcome",
    thumbnail: "https://via.placeholder.com/300x200?text=Video+1", // Replace with actual thumbnail URL
    src: "https://fast.wistia.net/embed/iframe/yigrlcya4v",
  },
  {
    title: "Injection Demo",
    thumbnail: "https://via.placeholder.com/300x200?text=Video+2", // Replace with actual thumbnail URL
    src: "https://fast.wistia.net/embed/iframe/oygwrfrygc",
  },
  {
    title: "Checkin",
    thumbnail: "https://via.placeholder.com/300x200?text=Video+3", // Replace with actual thumbnail URL
    src: "https://fast.wistia.net/embed/iframe/5tswe6u23e",
  },
];

const Video = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const openVideo = (video) => {
    const autoplayVideo = { ...video, src: `${video.src}?autoplay=1` }; // Add autoplay to the video URL
    setActiveVideo(autoplayVideo);
  };

  const closeModal = () => {
    setActiveVideo(null); // Clear activeVideo to stop the iframe
  };

  return (
    <div className="video-container">
      <div className="video-grid">
        {videos.map((video, index) => (
          <div
            key={index}
            className="video-wrapper"
            onClick={() => openVideo(video)}
          >
            <img
              src={images.thumbnail}
              alt={video.title}
              className="video-thumbnail"
            />
            <div className="video-title">{video.title}</div>
          </div>
        ))}
      </div>

      {/* Modal for playing video */}
      {activeVideo && (
        <div className="modal">
          <div className="modal-content">
            <span className="close-button" onClick={closeModal}>
              &times;
            </span>
            <div className="video-title">{activeVideo.title}</div>
            <iframe
              src={activeVideo.src}
              allow="autoplay; fullscreen"
              allowFullScreen
              title={activeVideo.title}
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default Video;
