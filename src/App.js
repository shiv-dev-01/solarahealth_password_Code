import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ChangePasswordScreen } from "./pages";

const App = () => {
  return (
    <BrowserRouter basename="setpassword">
      <Routes>
        <Route path="/:id/:temp_pass" element={<ChangePasswordScreen />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
