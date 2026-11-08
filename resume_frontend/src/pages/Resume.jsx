import React from "react";
import { Navigate } from "react-router";

// Old placeholder page - resumes are now created and shown on /generate-resume
function Resume() {
  return <Navigate to="/generate-resume" replace />;
}

export default Resume;
