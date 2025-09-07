import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useParams, useLocation } from "react-router-dom";

const ApplyForm = () => {
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState("");
  const { opportunityId } = useParams();
  const { state } = useLocation(); // <-- get passed state
  const { user } = useAuth();

  console.log(state.opportunity_des)

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resume) {
      setMessage("Please upload your resume.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("resume", resume);

      await axios.post(`/api/applications/${opportunityId}/apply`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("Application submitted successfully.");
      setResume(null);
    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.data?.message || "Error submitting application."
      );
    }
  };

  if (!user || user.role !== "student") {
    return <p>You are not authorized to apply for this opportunity.</p>;
  }

  return (
    <div>
      <h2>Apply for: {state?.opportunity_title}</h2>

      {/* PDF Viewer */}
      {state?.opportunity_des && (
        <div
          style={{
            height: "500px",
            border: "1px solid #ccc",
            marginBottom: "20px",
          }}
        >
          <iframe
            src={state.opportunity_des.replace(
              "/upload/",
              "/raw/upload"
            )}
            width="100%"
            height="500px"
            title="Opportunity Description"
          ></iframe>
        </div>
      )}

      {/* Resume Upload Form */}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Upload Resume (PDF/DOC):</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setResume(e.target.files[0])}
            required
          />
        </div>
        <button type="submit">Apply</button>
        <a
          href={state.opportunity_des.replace("/upload/", "/raw/upload/") + "?fl_attachment=true"}
          download
        >
          Download File
        </a>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default ApplyForm;
