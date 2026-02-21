import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import "./index.css";
import Home from "./pages/Home"
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

ReactDOM.createRoot(document.getElementById("root")).render(
<BrowserRouter>
<Navbar/>
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
   {/* <Route path="/register" element={<Register />} /> */}

  <Route
    path="/music"
    element={
      <ProtectedRoute>
        <Dashboard />
       </ProtectedRoute>
    }
  />

  <Route path="/games" element={<div>Games Coming Soon</div>} />
</Routes>
</BrowserRouter>
);
