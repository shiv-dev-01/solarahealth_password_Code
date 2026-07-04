// src/context/SidebarContext.js
import React, { createContext, useState, useContext, useEffect } from "react";

const SidebarContext = createContext();

export const SidebarProvider = ({ children }) => {
  const [isSidebarVisible, setSidebarVisible] = useState(
    window.innerWidth >= 768
  );
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);

  const toggleSidebar = () => {
    if (isSmallScreen) {
      setSidebarVisible(!isSidebarVisible);
    } else {
      setSidebarCollapsed(!isSidebarCollapsed);
    }
  };

  const closeSidebar = () => {
    if (isSmallScreen) {
      setSidebarVisible(false);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      const nowSmallScreen = window.innerWidth < 768;
      if (nowSmallScreen !== isSmallScreen) {
        setIsSmallScreen(nowSmallScreen);
        setSidebarVisible(!nowSmallScreen);
        setSidebarCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isSmallScreen]);

  return (
    <SidebarContext.Provider
      value={{
        isSidebarVisible,
        isSidebarCollapsed,
        toggleSidebar,
        closeSidebar,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};

export const useSidebar = () => useContext(SidebarContext);
