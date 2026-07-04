// File: src/components/ThemeRefresher.jsx
import { useEffect } from "react";

const ThemeRefresher = () => {
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);

    // Check if the URL contains 'themeRefresh=1'
    if (urlParams.get("themeRefresh") === "1") {
      // Store a flag in local storage to indicate the refresh
      localStorage.setItem("themeRefresh", "true");

      // Remove 'themeRefresh' from the URL and reload
      urlParams.delete("themeRefresh");
      const newUrl =
        window.location.pathname +
        (urlParams.toString() ? "?" + urlParams.toString() : "");
      window.history.replaceState(null, "", newUrl);

      // Refresh the page
      window.location.reload();
    } else if (localStorage.getItem("themeRefresh")) {
      // After reload, remove the flag from local storage
      localStorage.removeItem("themeRefresh");
    }
  }, []); // Run once on component mount

  return null; // This component doesn't render anything
};

export default ThemeRefresher;
