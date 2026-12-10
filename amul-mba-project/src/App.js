
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import AboutAmul from "./pages/AboutAmul";
import Products from "./pages/Products";
import ConsumerBehaviour from "./pages/ConsumerBehaviour";
import BrandLoyalty from "./pages/BrandLoyalty";
import ResearchMethodology from "./pages/ResearchMethodology";
import Survey from "./pages/Survey";
import Analysis from "./pages/Analysis";
import Conclusion from "./pages/Conclusion";
import Contact from "./pages/Contact";
import StudentProfile from "./pages/StudentProfile";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>

        {/* Main Dashboard */}
        <Route index element={<Dashboard />} />

        {/* Research Pages */}
        <Route path="/about" element={<AboutAmul />} />

        <Route path="/products" element={<Products />} />

        <Route
          path="/consumer-behaviour"
          element={<ConsumerBehaviour />}
        />

        <Route
          path="/brand-loyalty"
          element={<BrandLoyalty />}
        />

        <Route
          path="/methodology"
          element={<ResearchMethodology />}
        />

        {/* Survey and Analysis */}
        <Route path="/survey" element={<Survey />} />

        <Route path="/analysis" element={<Analysis />} />

        {/* Findings and Conclusion */}
        <Route path="/conclusion" element={<Conclusion />} />

        {/* Student Profile */}
        <Route path="/profile" element={<StudentProfile />} />

        {/* Contact */}
        <Route path="/contact" element={<Contact />} />

        {/* Redirect old Home URL to Dashboard */}
        <Route path="/home" element={<Navigate to="/" replace />} />

        {/* Invalid routes */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Route>
    </Routes>
  );
}
