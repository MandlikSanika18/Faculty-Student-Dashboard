import { useContext, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from '../api/api';
import { AuthContext } from '../context/AuthContext';
import FacultySidebar from './FacultySidebar';

function FacultyDashboard() {
  const token = localStorage.getItem("token");
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get('/opportunities/faculty', {
          headers: { Authorization: `Bearer ${token}` }
        });
        console.log("Fetched Opportunities:", res.data);
        setPosts(res.data);
        setFilteredPosts(res.data);
      } catch (error) {
        console.error("Error fetching opportunities:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [token]);

  // Enhanced filter posts with search functionality
  useEffect(() => {
    let result = posts;
    
    if (searchQuery) {
      result = result.filter(post => 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.skillsRequired?.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    if (filterType !== 'all') {
      result = result.filter(post => post.type === filterType);
    }
    
    if (filterStatus !== 'all') {
      result = result.filter(post => post.status === filterStatus);
    }
    
    if (filterCategory !== 'all') {
      result = result.filter(post => post.category === filterCategory);
    }
    
    setFilteredPosts(result);
  }, [filterType, filterStatus, filterCategory, posts, searchQuery]);

  // Calculate days remaining until deadline
  const getDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? `${diffDays} days left` : 'Expired';
  };

  // Get status badge color with enhanced styling
  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border border-emerald-200';
      case 'Filled': return 'bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 border border-blue-200';
      default: return 'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border border-gray-200';
    }
  };

  // Get type badge color with enhanced styling
  const getTypeColor = (type) => {
    switch (type) {
      case 'internship': return 'bg-gradient-to-r from-purple-100 to-violet-100 text-purple-800 border border-purple-200';
      case 'placement': return 'bg-gradient-to-r from-indigo-100 to-blue-100 text-indigo-800 border border-indigo-200';
      default: return 'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border border-gray-200';
    }
  };

  // Get category badge color with enhanced styling
  const getCategoryColor = (category) => {
    switch (category) {
      case 'Full-Time': return 'bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 border border-orange-200';
      case 'Part-Time': return 'bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-800 border border-teal-200';
      case 'Remote': return 'bg-gradient-to-r from-pink-100 to-rose-100 text-pink-800 border border-pink-200';
      default: return 'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border border-gray-200';
    }
  };

  // Get deadline urgency color
  const getDeadlineUrgency = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 0) return 'text-red-600 font-medium';
    if (diffDays <= 3) return 'text-orange-600 font-medium';
    if (diffDays <= 7) return 'text-yellow-600 font-medium';
    return 'text-gray-600';
  };

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="animate-pulse space-y-6">
      <div className="bg-white/50 rounded-2xl p-6">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-10 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="bg-white/50 rounded-2xl p-6">
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
   <div className="flex h-screen bg-gray-50">
      {/* Sidebar Component */}
      <FacultySidebar 
        sidebarCollapsed={sidebarCollapsed} 
        setSidebarCollapsed={setSidebarCollapsed} 
        posts={posts} 
      />

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto">
        {/* Header Section */}
        <div className="bg-white/70 backdrop-blur-md border-b border-white/20 sticky top-0 z-10">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-800 to-indigo-800 bg-clip-text text-transparent">
                  Faculty Dashboard
                </h1>
                <p className="text-gray-600 mt-1">Manage your opportunities and track applications</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search opportunities..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-80 pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white/80 backdrop-blur-sm placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  />
                </div>
        
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-8 py-8">
          {isLoading ? (
            <LoadingSkeleton />
          ) : (
            <>
              {/* Enhanced Filter Section */}
              <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-8 mb-8 border border-white/20">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 flex items-center">
                    <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z" />
                    </svg>
                    Filter & Sort
                  </h3>
                  <button
                    onClick={() => {
                      setFilterType('all');
                      setFilterStatus('all');
                      setFilterCategory('all');
                      setSearchQuery('');
                    }}
                    className="text-gray-500 hover:text-gray-700 text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-lg transition-all duration-200"
                  >
                    Clear All
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Type</label>
                    <select 
                      value={filterType} 
                      onChange={(e) => setFilterType(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/80 backdrop-blur-sm transition-all duration-200 hover:border-gray-300"
                    >
                      <option value="all">All Types</option>
                      <option value="internship">Internship</option>
                      <option value="placement">Placement</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Status</label>
                    <select 
                      value={filterStatus} 
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/80 backdrop-blur-sm transition-all duration-200 hover:border-gray-300"
                    >
                      <option value="all">All Statuses</option>
                      <option value="Open">Open</option>
                      <option value="Filled">Filled</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">Category</label>
                    <select 
                      value={filterCategory} 
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/80 backdrop-blur-sm transition-all duration-200 hover:border-gray-300"
                    >
                      <option value="all">All Categories</option>
                      <option value="Full-Time">Full-Time</option>
                      <option value="Part-Time">Part-Time</option>
                      <option value="Remote">Remote</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Enhanced Stats Section */}
              {posts.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-3xl font-bold mb-1">{posts.length}</div>
                        <div className="text-blue-100 font-medium">Total Opportunities</div>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-3xl font-bold mb-1">
                          {posts.reduce((sum, post) => sum + post.applicants.length, 0)}
                        </div>
                        <div className="text-emerald-100 font-medium">Total Applications</div>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A2.987 2.987 0 0017.06 7H16.5c-.83 0-1.5.67-1.5 1.5v2c0 .83-.67 1.5-1.5 1.5H12V7c0-.83-.67-1.5-1.5-1.5S9 6.17 9 7v13h11z"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-3xl font-bold mb-1">
                          {posts.filter(post => post.status === 'Open').length}
                        </div>
                        <div className="text-purple-100 font-medium">Open Opportunities</div>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-3xl font-bold mb-1">
                          {posts.length > 0 ? Math.round(posts.reduce((sum, post) => sum + post.applicants.length, 0) / posts.length) : 0}
                        </div>
                        <div className="text-orange-100 font-medium">Avg. Applications</div>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Enhanced Opportunities Section */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <h3 className="text-2xl font-bold text-gray-800">Your Opportunities</h3>
                    <div className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 text-sm font-semibold px-4 py-2 rounded-full border border-blue-200">
                      {filteredPosts.length} {filteredPosts.length === 1 ? 'Opportunity' : 'Opportunities'}
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 bg-gray-100 px-4 py-2 rounded-lg">
                    Showing {filteredPosts.length} of {posts.length} opportunities
                  </div>
                </div>

                {filteredPosts.length === 0 ? (
                  /* Enhanced Empty State */
                  <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl p-16 text-center border border-white/20">
                    <div className="text-gray-300 text-8xl mb-6">
                      {posts.length === 0 ? '📋' : '🔍'}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-700 mb-3">
                      {posts.length === 0 ? 'No Opportunities Posted Yet' : 'No Opportunities Match Your Filters'}
                    </h3>
                    <p className="text-gray-500 mb-8 text-lg max-w-md mx-auto">
                      {posts.length === 0 
                        ? 'Start by creating your first opportunity to connect with talented students.'
                        : 'Try adjusting your filters or search terms to find what you\'re looking for.'
                      }
                    </p>
                    {posts.length === 0 && (
                      <button
                        onClick={() => navigate('/faculty/create-opportunity')}
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 inline-flex items-center space-x-3 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        <span>Create Your First Opportunity</span>
                      </button>
                    )}
                  </div>
                ) : (
                  /* Enhanced Opportunities Grid */
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {filteredPosts.map((post) => (
                      <div key={post._id} className="group bg-white/70 backdrop-blur-md rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-white/20 hover:border-blue-300/50 transform hover:-translate-y-2 flex flex-col h-full">
                        <div className="p-8 flex-1">
                          {/* Enhanced Header */}
                          <div className="flex justify-between items-start mb-6">
                            <div className="flex flex-wrap gap-2">
                              <span className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm ${getTypeColor(post.type)}`}>
                                {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
                              </span>
                              <span className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm ${getStatusColor(post.status)}`}>
                                {post.status}
                              </span>
                              <span className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm ${getCategoryColor(post.category)}`}>
                                {post.category}
                              </span>
                            </div>
                            <div className="flex items-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-3 py-2 rounded-xl text-sm font-semibold shadow-lg">
                              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A2.987 2.987 0 0017.06 7H16.5c-.83 0-1.5.67-1.5 1.5v2c0 .83-.67 1.5-1.5 1.5H12V7c0-.83-.67-1.5-1.5-1.5S9 6.17 9 7v13h11z"/>
                              </svg>
                              {post.applicants.length}
                            </div>
                          </div>
                          
                          {/* Enhanced Title and Description */}
                          <h4 className="text-xl font-bold text-gray-800 line-clamp-2 mb-3 group-hover:text-blue-800 transition-colors duration-300">
                            {post.title}
                          </h4>
                          
                          <p className="text-gray-600 text-sm line-clamp-3 mb-6 leading-relaxed">
                            {post.description}
                          </p>

                          {/* Enhanced Skills */}
                          {post.skillsRequired && post.skillsRequired.length > 0 && (
                            <div className="mb-6">
                              <div className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Skills Required</div>
                              <div className="flex flex-wrap gap-2">
                                {post.skillsRequired.slice(0, 3).map((skill, index) => (
                                  <span key={index} className="px-3 py-1.5 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-lg text-xs font-medium border border-gray-200 hover:shadow-sm transition-all duration-200">
                                    {skill}
                                  </span>
                                ))}
                                {post.skillsRequired.length > 3 && (
                                  <span className="px-3 py-1.5 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 rounded-lg text-xs font-medium border border-blue-200">
                                    +{post.skillsRequired.length - 3} more
                                  </span>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Enhanced Deadline */}
                          <div className={`flex items-center text-sm mb-4 ${getDeadlineUrgency(post.deadline)}`}>
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="font-medium">
                              {new Date(post.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • {getDaysRemaining(post.deadline)}
                            </span>
                          </div>
                        </div>

                        {/* Enhanced Footer */}
                        <div className="px-8 py-6 bg-gradient-to-r from-gray-50 to-blue-50 border-t border-gray-200/50">
                          <div className="flex items-center justify-between">
                            <div className="text-sm font-semibold text-gray-700">
                              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                                {post.applicants.length} {post.applicants.length === 1 ? 'Applicant' : 'Applicants'}
                              </span>
                            </div>
                            
                            <div className="flex space-x-3">
                              <button className="text-blue-600 hover:text-white hover:bg-blue-600 text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 border border-blue-600 hover:shadow-lg transform hover:-translate-y-0.5">
                                View Details
                              </button>
                              <button className="text-gray-600 hover:text-white hover:bg-gray-600 text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 border border-gray-600 hover:shadow-lg transform hover:-translate-y-0.5">
                                Edit
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default FacultyDashboard;