import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import StudentSidebar from "./StudentSidebar";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Briefcase,
  FileText,
  ExternalLink,
  Search,
  Filter,
  RefreshCw,
} from "lucide-react";

const StudentDashboard = () => {
  const [opportunities, setOpportunities] = useState([]);
  const [filteredOpportunities, setFilteredOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const navigate = useNavigate();

  const isDeadlinePassed = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    return today > deadlineDate;
  };

  const fetchOpportunities = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://localhost:5000/api/opportunities/open",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("Fetched opportunities:", res.data);
      setOpportunities(res.data);
      setFilteredOpportunities(res.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to fetch opportunities.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpportunities();
  }, []);

  // Enhanced filter opportunities with search functionality
  useEffect(() => {
    let result = opportunities;

    if (searchTerm) {
      result = result.filter(
        (op) =>
          op.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          op.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          op.skillsRequired.some((skill) =>
            skill.toLowerCase().includes(searchTerm.toLowerCase())
          )
      );
    }

    if (filterType !== "all") {
      result = result.filter(
        (op) => op.type.toLowerCase() === filterType.toLowerCase()
      );
    }

    if (filterCategory !== "all") {
      result = result.filter(
        (op) => op.category.toLowerCase() === filterCategory.toLowerCase()
      );
    }

    setFilteredOpportunities(result);
  }, [searchTerm, filterType, filterCategory, opportunities]);

  const getTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case "internship":
        return "bg-gradient-to-r from-purple-100 to-violet-100 text-purple-800 border border-purple-200";
      case "placement":
        return "bg-gradient-to-r from-indigo-100 to-blue-100 text-indigo-800 border border-indigo-200";
      case "part-time":
        return "bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-800 border border-teal-200";
      default:
        return "bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border border-gray-200";
    }
  };

  const getCategoryColor = (category) => {
    switch (category.toLowerCase()) {
      case "full-time":
        return "bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 border border-orange-200";
      case "part-time":
        return "bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-800 border border-teal-200";
      case "remote":
        return "bg-gradient-to-r from-pink-100 to-rose-100 text-pink-800 border border-pink-200";
      default:
        return "bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border border-gray-200";
    }
  };

  // Get deadline urgency color
  const getDeadlineUrgency = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return "text-red-600 font-medium";
    if (diffDays <= 3) return "text-orange-600 font-medium";
    if (diffDays <= 7) return "text-yellow-600 font-medium";
    return "text-gray-600";
  };

  // Calculate days remaining until deadline
  const getDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? `${diffDays} days left` : "Expired";
  };

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="animate-pulse space-y-6">
      <div className="bg-white/50 rounded-2xl p-6">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-10 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white/50 rounded-2xl p-6">
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <StudentSidebar />
        <div className="flex-1 overflow-auto">
          {/* Header Section */}
          <div className="bg-white/70 backdrop-blur-md border-b border-white/20 sticky top-0 z-10">
            <div className="px-8 py-6">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-800 to-indigo-800 bg-clip-text text-transparent">
                Available Opportunities
              </h1>
              <p className="text-gray-600 mt-1">Loading opportunities...</p>
            </div>
          </div>
          <div className="px-8 py-8">
            <LoadingSkeleton />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen bg-gray-50">
        <StudentSidebar />
        <div className="flex-1 overflow-auto">
          <div className="px-8 py-8">
            <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl p-16 text-center border border-white/20">
              <div className="text-red-300 text-8xl mb-6">⚠️</div>
              <h3 className="text-2xl font-bold text-red-700 mb-3">
                Error Loading Opportunities
              </h3>
              <p className="text-red-600 mb-8 text-lg">{error}</p>
              <button
                onClick={fetchOpportunities}
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 inline-flex items-center space-x-3 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                <RefreshCw className="w-6 h-6" />
                <span>Try Again</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <StudentSidebar
        appliedOpportunities={[]} // You can pass actual applied opportunities here
        totalOpportunities={opportunities.length}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header Section */}
        <div className="bg-white/70 backdrop-blur-md border-b border-white/20 sticky top-0 z-10">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-800 to-indigo-800 bg-clip-text text-transparent">
                  Available Opportunities
                </h1>
                <p className="text-gray-600 mt-1">
                  Discover internships and placement opportunities
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search opportunities..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="block w-80 pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white/80 backdrop-blur-sm placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-8 py-8">
          {/* Enhanced Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold mb-1">
                    {opportunities.length}
                  </div>
                  <div className="text-blue-100 font-medium">
                    Total Opportunities
                  </div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <Briefcase className="w-8 h-8" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold mb-1">
                    {
                      opportunities.filter(
                        (op) => op.type.toLowerCase() === "internship"
                      ).length
                    }
                  </div>
                  <div className="text-purple-100 font-medium">Internships</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <Clock className="w-8 h-8" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold mb-1">
                    {
                      opportunities.filter(
                        (op) => op.type.toLowerCase() === "placement"
                      ).length
                    }
                  </div>
                  <div className="text-emerald-100 font-medium">Placements</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <Users className="w-8 h-8" />
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Filter Section */}
          <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-8 mb-8 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center">
                <Filter className="w-6 h-6 mr-2 text-blue-600" />
                Filter & Sort
              </h3>
              <button
                onClick={() => {
                  setFilterType("all");
                  setFilterCategory("all");
                  setSearchTerm("");
                }}
                className="text-gray-500 hover:text-gray-700 text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-lg transition-all duration-200"
              >
                Clear All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Type
                </label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/80 backdrop-blur-sm transition-all duration-200 hover:border-gray-300"
                >
                  <option value="all">All Types</option>
                  <option value="internship">Internship</option>
                  <option value="placement">Placement</option>
                  <option value="part-time">Part-time</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Category
                </label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/80 backdrop-blur-sm transition-all duration-200 hover:border-gray-300"
                >
                  <option value="all">All Categories</option>
                  <option value="full-time">Full-Time</option>
                  <option value="part-time">Part-Time</option>
                  <option value="remote">Remote</option>
                </select>
              </div>
            </div>
          </div>

          {/* Enhanced Opportunities Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <h3 className="text-2xl font-bold text-gray-800">
                  Available Opportunities
                </h3>
                <div className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full border border-blue-200">
                  {filteredOpportunities.length}{" "}
                  {filteredOpportunities.length === 1
                    ? "Opportunity"
                    : "Opportunities"}
                </div>
              </div>
              <div className="text-sm text-gray-500 bg-gray-100 px-4 py-2 rounded-lg">
                Showing {filteredOpportunities.length} of {opportunities.length}{" "}
                opportunities
              </div>
            </div>

            {filteredOpportunities.length === 0 ? (
              /* Enhanced Empty State */
              <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl p-16 text-center border border-white/20">
                <div className="text-gray-300 text-8xl mb-6">
                  {opportunities.length === 0 ? "📋" : "🔍"}
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-3">
                  {opportunities.length === 0
                    ? "No Opportunities Available"
                    : "No Opportunities Match Your Filters"}
                </h3>
                <p className="text-gray-500 mb-8 text-lg max-w-md mx-auto">
                  {opportunities.length === 0
                    ? "Check back later for new opportunities from companies and organizations."
                    : "Try adjusting your filters or search terms to find what you're looking for."}
                </p>
              </div>
            ) : (
              /* Enhanced Opportunities Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredOpportunities.map((op) => (
                  <div
                    key={op._id}
                    className="group bg-white/70 backdrop-blur-md rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-white/20 hover:border-blue-300/50 transform hover:-translate-y-2 flex flex-col h-full"
                  >
                    <div className="p-8 flex-1">
                      {/* Enhanced Header */}
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex flex-wrap gap-2">
                          <span
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm ${getTypeColor(
                              op.type
                            )}`}
                          >
                            {op.type.charAt(0).toUpperCase() + op.type.slice(1)}
                          </span>
                          <span
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm ${getCategoryColor(
                              op.category
                            )}`}
                          >
                            {op.category}
                          </span>
                        </div>
                        <div className="flex items-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-3 py-2 rounded-xl text-sm font-semibold shadow-lg">
                          <Users className="w-4 h-4 mr-2" />
                          {op.applicationCount || 0}
                        </div>
                      </div>

                      {/* Enhanced Title */}
                      <h3 className="text-xl font-bold text-gray-800 line-clamp-2 mb-3 group-hover:text-blue-800 transition-colors duration-300">
                        {op.title}
                      </h3>

                      {/* Company Info */}
                      <div className="mb-4 p-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-200/50">
                        <p className="text-sm font-semibold text-gray-700">
                          {op.postedBy?.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {op.postedBy?.email}
                        </p>
                      </div>

                      {/* Enhanced Deadline */}
                      <div
                        className={`flex items-center text-sm mb-6 ${getDeadlineUrgency(
                          op.deadline
                        )}`}
                      >
                        <Calendar className="w-5 h-5 mr-2" />
                        <span className="font-medium">
                          {new Date(op.deadline).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}{" "}
                          • {getDaysRemaining(op.deadline)}
                        </span>
                      </div>

                      {/* Enhanced Skills */}
                      <div className="mb-6">
                        <div className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">
                          Skills Required
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {op.skillsRequired.slice(0, 3).map((skill, index) => (
                            <span
                              key={index}
                              className="px-3 py-1.5 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-lg text-xs font-medium border border-gray-200 hover:shadow-sm transition-all duration-200"
                            >
                              {skill}
                            </span>
                          ))}
                          {op.skillsRequired.length > 3 && (
                            <span className="px-3 py-1.5 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 rounded-lg text-xs font-medium border border-blue-200">
                              +{op.skillsRequired.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Footer */}
                    <div className="px-8 py-6 bg-gradient-to-r from-gray-50 to-blue-50 border-t border-gray-200/50">
                      <div className="flex items-center justify-between space-x-3">
                        <a
                          href={`https://docs.google.com/viewer?url=${encodeURIComponent(
                            op.description
                          )}&embedded=true`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-gray-600 hover:text-white hover:bg-gray-600 text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 border border-gray-600 hover:shadow-lg transform hover:-translate-y-0.5"
                        >
                          <ExternalLink className="w-4 h-4" />
                          View Details
                        </a>

                        <button
                          onClick={() =>
                            navigate(
                              `/opportunities/${op._id.toString()}/apply`,
                              {
                                state: {
                                  opportunity_des: op.description,
                                  opportunity_title: op.title,
                                },
                              }
                            )
                          }
                          disabled={isDeadlinePassed(op.deadline)}
                          className={`flex items-center gap-2 font-semibold px-4 py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${
                            isDeadlinePassed(op.deadline)
                              ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                              : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                          }`}
                        >
                          <FileText className="w-4 h-4" />
                          {isDeadlinePassed(op.deadline)
                            ? "Expired"
                            : "Apply Now"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
