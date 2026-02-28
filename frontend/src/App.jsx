import React from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";
import CreateCapsule from "./pages/CreateCapsule.jsx";
import SuccessPage from "./pages/SuccessPage.jsx";
import MessagesPage from "./pages/MessagesPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/create" element={<CreateCapsule />} />
      <Route path="/success" element={<SuccessPage />} />
      <Route path="/messages" element={<MessagesPage />} />
    </Routes>
  );
}
