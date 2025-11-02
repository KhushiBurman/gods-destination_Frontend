import React from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!loggedInUser) {
    // If no logged-in user, redirect to login page
    return <Navigate to="/login" replace />;
  }

  return children; // Allow access if logged in
}
