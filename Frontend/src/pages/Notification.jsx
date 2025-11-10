import React, { useEffect, useState } from "react";
import axios from "../api/api";
import StudentSidebar from "./StudentSidebar";

const NotificationsComponent = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Authentication required");
        setLoading(false);
        return;
      }

      const { data } = await axios.get("/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotifications(data);
    } catch (err) {
      console.error("Error fetching notifications:", err);
      setError("Failed to load notifications");
    } finally {
      setLoading(false);
    }
  };

  // Mark notification as seen
  const markAsSeen = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.patch(`/notifications/${id}/seen`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, seen: data.seen } : n))
      );
    } catch (err) {
      console.error("Error marking as seen:", err);
    }
  };

  // Mark all as seen
  const markAllAsSeen = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch("/notifications/mark-all-seen", {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotifications(prev => prev.map(n => ({ ...n, seen: true })));
    } catch (err) {
      console.error("Error marking all as seen:", err);
    }
  };

  // Count unread notifications
  const unreadCount = notifications.filter(n => !n.seen).length;

  useEffect(() => {
    fetchNotifications();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <StudentSidebar 
          sidebarCollapsed={sidebarCollapsed} 
          setSidebarCollapsed={setSidebarCollapsed} 
        />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading notifications...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Student Sidebar Component */}
      <StudentSidebar 
        sidebarCollapsed={sidebarCollapsed} 
        setSidebarCollapsed={setSidebarCollapsed} 
      />

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto">
        {/* Header Section */}
        <div className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200/50 sticky top-0 z-10">
          <div className="px-8 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Notifications
                </h2>
                <p className="text-gray-600 mt-1">
                  {unreadCount > 0 
                    ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`
                    : 'All caught up!'
                  }
                </p>
              </div>
              
              {/* Action Buttons */}
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsSeen}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-medium px-6 py-3 rounded-xl transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Mark all as read</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-8 py-8">
          {error ? (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-gray-200/50 text-center max-w-md mx-auto">
              <div className="text-red-500 text-6xl mb-4">⚠️</div>
              <h3 className="text-xl font-medium text-gray-700 mb-2">Error Loading Notifications</h3>
              <p className="text-gray-500 mb-6">{error}</p>
              <button
                onClick={fetchNotifications}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-medium px-6 py-3 rounded-xl transition-all duration-200 inline-flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Try Again</span>
              </button>
            </div>
          ) : notifications.length === 0 ? (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-12 text-center border border-gray-200/50 max-w-2xl mx-auto">
              <div className="text-gray-400 text-6xl mb-4">🔔</div>
              <h3 className="text-xl font-medium text-gray-700 mb-2">No notifications yet</h3>
              <p className="text-gray-500 mb-6">You'll see important updates here when they arrive</p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              {/* Notifications List */}
              <div className="space-y-4">
                {notifications.map((notif) => (
                  <div
                    key={notif._id}
                    className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border transition-all duration-300 transform hover:-translate-y-1 ${
                      notif.seen 
                        ? "border-gray-200/50 hover:border-gray-300/50" 
                        : "border-green-200/50 bg-green-50/50 hover:border-green-300/50 ring-1 ring-green-100"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className={`text-lg ${notif.seen ? "text-gray-700" : "text-gray-900 font-semibold"}`}>
                          {notif.message}
                        </p>
                        <div className="flex items-center mt-3 text-sm text-gray-500">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{new Date(notif.createdAt).toLocaleString()}</span>
                        </div>
                      </div>
                      
                      {!notif.seen && (
                        <button
                          onClick={() => markAsSeen(notif._id)}
                          className="ml-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>Mark read</span>
                        </button>
                      )}
                    </div>
                    
                    {/* Notification type indicator */}
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        notif.type === 'application' 
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : notif.type === 'opportunity'
                          ? 'bg-purple-100 text-purple-800 border border-purple-200'
                          : 'bg-gray-100 text-gray-800 border border-gray-200'
                      }`}>
                        {notif.type?.charAt(0).toUpperCase() + notif.type?.slice(1) || 'General'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More Button (if paginated) */}
              {notifications.length >= 10 && (
                <div className="mt-8 text-center">
                  <button className="bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 font-medium px-6 py-3 rounded-xl transition-all duration-200 inline-flex items-center space-x-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    <span>Load more notifications</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationsComponent;