import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
  FileText,
  Upload,
  Download,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  X,
} from "lucide-react";

const ApplyForm = () => {
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { opportunityId } = useParams();
  const { state } = useLocation();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!resume) {
    setMessage("error:Please upload your resume.");
    return;
  }

  setIsSubmitting(true);
  setMessage("");

  try {
    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("resume", resume);

    const response = await axios.post(
      `/api/applications/${opportunityId}/apply`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    // ✅ axios automatically throws on non-2xx status, so if we reach here it’s success
    setMessage("success:Application submitted successfully!");
    setResume(null);
    document.getElementById("resume-input").value = "";
    fetchOpportunity();
  } catch (error) {
    console.error("❌ Application error:", error);
    setMessage(
      `error:${
        error.response?.data?.message ||
        error.message ||
        "Error submitting application."
      }`
    );
  } finally {
    setIsSubmitting(false);
  }
};


  if (!user || user.role !== "student") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Access Denied
          </h2>
          <p className="text-gray-600 mb-6">
            You are not authorized to apply for this opportunity.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-xl transition-all duration-200"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const isSuccess = message.startsWith("success:");
  const isError = message.startsWith("error:");
  const displayMessage = message.replace("success:", "").replace("error:", "");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-600 hover:text-blue-800 font-medium transition-all duration-200"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Opportunities
          </button>
          <div className="bg-white rounded-xl px-4 py-2 shadow-sm">
            <p className="text-sm text-gray-600">
              Applying as:{" "}
              <span className="font-semibold text-blue-700">
                {user.name || user.email}
              </span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Opportunity Details */}
          <div className="bg-white rounded-2xl shadow-xl p-6 h-full">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {state?.opportunity_title || "Opportunity"}
              </h1>
              <div className="flex items-center space-x-4">
                <span className="bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full">
                  Application Form
                </span>
                <span className="text-sm text-gray-500">
                  ID: {opportunityId}
                </span>
              </div>
            </div>

            {/* PDF Viewer */}
            {state?.opportunity_des && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-blue-600" />
                    Opportunity Details
                  </h3>
                  <a
                    href={
                      state.opportunity_des.replace(
                        "/upload/",
                        "/raw/upload/"
                      ) + "?fl_attachment=true"
                    }
                    download
                    className="flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium transition-all duration-200"
                  >
                    <Download className="w-4 h-4 mr-1" />
                    Download PDF
                  </a>
                </div>

                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm h-96">
                  <iframe
                    src={state.opportunity_des.replace(
                      "/upload/",
                      "/raw/upload"
                    )}
                    width="100%"
                    height="100%"
                    title="Opportunity Description"
                    className="border-0"
                  ></iframe>
                </div>
              </div>
            )}

            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <h4 className="font-semibold text-blue-800 mb-2 flex items-center">
                <AlertCircle className="w-5 h-5 mr-2" />
                Before you apply
              </h4>
              <ul className="text-sm text-blue-700 list-disc pl-5 space-y-1">
                <li>Ensure your resume is up to date</li>
                <li>Tailor your application to this specific opportunity</li>
                <li>Double check all information before submitting</li>
              </ul>
            </div>
          </div>

          {/* Right Column - Application Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6 h-full">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Submit Your Application
              </h2>
              <p className="text-gray-600">
                Upload your resume to apply for this position.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* File Upload Area */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Upload Resume (PDF/DOC)
                </label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 transition-colors duration-200">
                  <div className="space-y-1 text-center">
                    {resume ? (
                      <div className="flex flex-col items-center">
                        <CheckCircle className="w-12 h-12 text-green-500 mb-2" />
                        <p className="text-sm text-gray-900 font-medium">
                          {resume.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {(resume.size / 1024).toFixed(1)} KB
                        </p>
                        <button
                          type="button"
                          onClick={() => setResume(null)}
                          className="mt-2 text-sm text-red-600 hover:text-red-800 flex items-center"
                        >
                          <X className="w-4 h-4 mr-1" />
                          Remove file
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="mx-auto h-12 w-12 text-gray-400" />
                        <div className="flex text-sm text-gray-600">
                          <label
                            htmlFor="resume-upload"
                            className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-800 focus-within:outline-none"
                          >
                            <span>Upload a file</span>
                            <input
                              id="resume-upload"
                              name="resume-upload"
                              type="file"
                              className="sr-only"
                              accept=".pdf,.doc,.docx"
                              onChange={(e) =>
                                setResume(e.target.files[0] || null)
                              }
                              required
                            />
                          </label>
                          <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">
                          PDF, DOC, DOCX up to 10MB
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Message Display */}
              {message && (
                <div
                  className={`rounded-xl p-4 ${
                    isSuccess
                      ? "bg-green-50 text-green-800 border border-green-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  <div className="flex items-center">
                    {isSuccess ? (
                      <CheckCircle className="w-5 h-5 mr-2" />
                    ) : (
                      <AlertCircle className="w-5 h-5 mr-2" />
                    )}
                    <p className="font-medium">{displayMessage}</p>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting || !resume}
                  className={`w-full py-3 px-4 rounded-xl font-semibold text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 ${
                    isSubmitting || !resume
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  }`}
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>

            {/* Additional Information */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                What happens next?
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-sm">1</span>
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">
                      Application Review
                    </p>
                    <p className="text-sm text-gray-600">
                      The recruiter will review your application and resume.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-sm">2</span>
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">
                      Interview Process
                    </p>
                    <p className="text-sm text-gray-600">
                      If selected, you'll be contacted for further interviews.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-sm">3</span>
                    </div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">
                      Final Decision
                    </p>
                    <p className="text-sm text-gray-600">
                      You'll receive notification about the final decision.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyForm;
