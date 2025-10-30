import React from "react";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  return (
    <div className="position-fixed m-3 ">
      <div className="d-flex flex-column gap-3">
        <img className="logo-text" src="src/assets/Ig text.png" alt="" />
        <div className="popup">
          <i className="bi bi-house-door"></i>Home
        </div>
        <div className="popup">
          <i className="bi bi-search"></i>Search
        </div>
        <div className="popup">
          <i className="bi bi-compass"></i>Explore
        </div>
        <div className="popup">
          <i className="bi bi-play-btn"></i>Reels
        </div>
        <div className="popup">
          <i className="bi bi-chat-dots"></i>Messages
        </div>
        <div className="popup">
          <i className="bi bi-heart"></i>Notifications
        </div>
        <div className="popup">
          <i className="bi bi-plus-square"></i>Create
        </div>
        <div
          className="popup"
          onClick={() => {
            navigate("/profile");
          }}
        >
          <i className="bi bi-person-circle "></i>Profile
        </div>
      </div>
      <div className="position-fixed bottom-0 d-flex flex-column gap-3 mb-3">
        <div className="popup">
          <i className="bi bi-list"></i>More
        </div>
        <div className="popup">
          <i className="bi bi-grid-3x3-gap"></i>Also from Meta
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
