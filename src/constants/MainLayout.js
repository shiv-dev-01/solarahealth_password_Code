import React, { useEffect, useState } from "react";
import { Sidebar } from "../components";
import { Navbar } from "../common";
import { Outlet } from "react-router-dom";
import { useSidebar } from "../context/SidebarContext";

const MainLayout = ({ children }) => {
  // const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  // const [isNotificationCollapsed, setNotificationCollapsed] = useState(false);
  // const [isSidebarVisible, setSidebarVisible] = useState(
  //   window.innerWidth >= 768
  // );
  // const [isNotificationVisible, setNotificationVisible] = useState(
  //   window.innerWidth >= 768
  // );
  // const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);

  // const toggleSidebar = () => {
  //   if (isSmallScreen) {
  //     setSidebarVisible(!isSidebarVisible);
  //   } else {
  //     setSidebarCollapsed(!isSidebarCollapsed);
  //   }
  // };

  // const closeSidebar = () => {
  //   if (isSmallScreen) {
  //     setSidebarVisible(false);
  //   }
  // };

  // // Monitor window size and adjust sidebar visibility for small screens
  // useEffect(() => {
  //   const handleResize = () => {
  //     const isNowSmallScreen = window.innerWidth < 768;
  //     if (isNowSmallScreen !== isSmallScreen) {
  //       setIsSmallScreen(isNowSmallScreen);
  //       setSidebarVisible(!isNowSmallScreen); // Show on larger screens, hide on smaller
  //       setSidebarCollapsed(false); // Ensure sidebar isn't collapsed for small screens
  //     }
  //   };

  //   window.addEventListener("resize", handleResize);
  //   handleResize(); // Check size on mount

  //   return () => {
  //     window.removeEventListener("resize", handleResize);
  //   };
  // }, [isSmallScreen]);

  // const toggleNotification = () => {
  //   if (isSmallScreen) {
  //     setNotificationVisible(!isNotificationVisible);
  //   } else {
  //     setNotificationCollapsed(!isNotificationCollapsed);
  //   }
  // };

  const { isSidebarVisible, isSidebarCollapsed, toggleSidebar } = useSidebar();

  return (
    <div
      className={`main-layout ${
        isSidebarCollapsed ? "sidebar-collapsed" : ""
      } ${!isSidebarVisible ? "sidebar-hidden" : ""}`}
    >
      <Sidebar />
      <Navbar />
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
