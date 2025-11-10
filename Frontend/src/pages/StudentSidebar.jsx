import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const StudentSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [appliedOpportunities, setAppliedOpportunities] = useState([]);
  const [totalOpportunities, setTotalOpportunities] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch applications data
  // ✅ inside useEffect
useEffect(() => {
  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      const response = await axios.get("/api/applications/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const response_total = await axios.get("/opportunities/open", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data && Array.isArray(response.data)) {
        setAppliedOpportunities(response.data);
        console.log("Fetched applied opportunities:", response.data.length);

      } else {
        setAppliedOpportunities([]);
        setTotalOpportunities(0);
      }
    } catch (error) {
      console.error("Error fetching applications:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchApplications();
}, [navigate]);


  const sidebarItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
      path: '/student/dashboard',
      active: location.pathname === '/student/dashboard',
      count: null,
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      id: 'applications',
      label: 'My Applications',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      path: '/student/applications',
      active: location.pathname.includes('/student/applications'),
      count: appliedOpportunities.length,
      gradient: 'from-emerald-500 to-green-600'
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" />
        </svg>
      ),
      path: '/faculty/projects',
      active: location.pathname.includes('/faculty/projects'),
      count: totalOpportunities,
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      path: '/student/profile',
      active: location.pathname.includes('/student/profile'),
      count: null,
      gradient: 'from-orange-500 to-amber-600'
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM10.97 4.97a.235.235 0 00-.02.022L7.477 9.417 5.384 7.323a.75.75 0 00-1.06 1.061L6.97 11.03a.75.75 0 001.079-.02l3.992-4.99a.75.75 0 00-1.071-1.05z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9z" />
        </svg>
      ),
      path: '/student/notifications',
      active: location.pathname.includes('/student/notifications'),
      count: 3, // You can replace this with actual notification count
      gradient: 'from-cyan-500 to-blue-600'
    },
  ];

  const pendingApplications = appliedOpportunities.filter(app => app.status === 'Applied' || app.status === 'Under Review').length;
  const acceptedApplications = appliedOpportunities.filter(app => app.status === 'Selected').length;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Show loading state if data is being fetched
  if (loading) {
    return (
      <div className="w-80 bg-white/70 backdrop-blur-md shadow-2xl border-r border-white/20 flex flex-col relative overflow-hidden">
        <div className="p-6 flex items-center justify-center h-full">
          <div className="animate-pulse text-gray-500">Loading applications...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${sidebarCollapsed ? 'w-20' : 'w-80'} transition-all duration-500 ease-in-out bg-white/70 backdrop-blur-md shadow-2xl border-r border-white/20 flex flex-col relative overflow-hidden`}>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 opacity-50"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
      
      {/* Sidebar Header */}
      <div className="relative p-6 border-b border-white/30 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-700 text-white">
        <div className="flex items-center justify-between">
          {!sidebarCollapsed && (
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl border border-white/30">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 14l9-5-9-5-9 5 9 5z"/>
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                </svg>
              </div>
              <div>
                <h2 className="font-bold text-xl bg-white/90 bg-clip-text text-transparent">Student Portal</h2>
                <p className="text-purple-100 text-sm font-medium">Career Development Hub</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md hover:bg-white/30 transition-all duration-300 flex items-center justify-center shadow-lg border border-white/30 hover:scale-105 transform"
          >
            <svg 
              className={`w-5 h-5 transition-transform duration-500 ${sidebarCollapsed ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          </button>
        </div>

        {/* Header Stats - Only when expanded */}
        {!sidebarCollapsed && (
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
              <div className="text-2xl font-bold">{appliedOpportunities.length}</div>
              <div className="text-xs text-purple-100 font-medium">Applications</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
              <div className="text-2xl font-bold">{totalOpportunities}</div>
              <div className="text-xs text-purple-100 font-medium">Available</div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-6 space-y-3 relative z-10">
        <div className={`${!sidebarCollapsed ? 'mb-4' : 'mb-2'}`}>
          <h3 className={`text-xs font-bold text-gray-500 uppercase tracking-wider ${sidebarCollapsed ? 'text-center' : ''}`}>
            {sidebarCollapsed ? '•••' : 'Navigation'}
          </h3>
        </div>

        {sidebarItems.map((item) => (
          <button
            key={item.id}
            onClick={() => navigate(item.path)}
            className={`
              w-full group relative overflow-hidden transition-all duration-300
              ${item.active 
                ? `bg-gradient-to-r ${item.gradient} text-white shadow-xl transform scale-105 border border-white/30` 
                : 'text-gray-700 hover:text-white hover:shadow-lg hover:scale-102 transform'
              }
              ${sidebarCollapsed ? 'p-4 rounded-2xl' : 'px-5 py-4 rounded-2xl'}
            `}
          >
            {/* Hover gradient overlay for inactive items */}
            {!item.active && (
              <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`}></div>
            )}
            
            {/* Active indicator */}
            {item.active && !sidebarCollapsed && (
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1.5 h-10 bg-white rounded-r-full shadow-lg"></div>
            )}
            
            <div className={`flex items-center relative z-10 ${sidebarCollapsed ? 'justify-center' : 'justify-between'} w-full`}>
              <div className="flex items-center space-x-4">
                <div className={`${item.active ? 'text-white' : 'text-current group-hover:text-white'} transition-colors duration-300 flex-shrink-0`}>
                  {item.icon}
                </div>
                {!sidebarCollapsed && (
                  <span className="font-semibold text-sm whitespace-nowrap">{item.label}</span>
                )}
              </div>

              {/* Count badges */}
              {!sidebarCollapsed && item.count !== null && item.count > 0 && (
                <div className={`
                  px-2 py-1 rounded-full text-xs font-bold shadow-sm border
                  ${item.active 
                    ? 'bg-white/20 text-white border-white/30' 
                    : 'bg-gray-100 text-gray-700 group-hover:bg-white/20 group-hover:text-white group-hover:border-white/30'
                  }
                  transition-all duration-300
                `}>
                  {item.count > 99 ? '99+' : item.count}
                </div>
              )}
            </div>

            {/* Shimmer effect */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          </button>
        ))}

        {/* Logout Button */}
        <div className="pt-4 border-t border-gray-200/50">
          <button
            onClick={handleLogout}
            className={`
              w-full group relative overflow-hidden transition-all duration-300
              text-red-600 hover:text-white hover:shadow-lg hover:scale-102 transform
              ${sidebarCollapsed ? 'p-4 rounded-2xl' : 'px-5 py-4 rounded-2xl'}
            `}
          >
            {/* Hover gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
            
            <div className={`flex items-center relative z-10 ${sidebarCollapsed ? 'justify-center' : 'justify-start'} w-full`}>
              <div className="flex items-center space-x-4">
                <div className="text-current group-hover:text-white transition-colors duration-300 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </div>
                {!sidebarCollapsed && (
                  <span className="font-semibold text-sm whitespace-nowrap">Logout</span>
                )}
              </div>
            </div>

            {/* Shimmer effect */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default StudentSidebar;