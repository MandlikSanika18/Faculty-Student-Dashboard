import { useNavigate, useLocation } from 'react-router-dom';

function FacultySidebar({ sidebarCollapsed, setSidebarCollapsed, posts }) {
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
      path: '/faculty-dashboard',
      active: location.pathname === '/faculty-dashboard',
      count: null,
      gradient: 'from-blue-500 to-indigo-600'
    },
    
    {
      id: 'projects',
      label: ' Upload Projects',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      path: '/faculty/projects',
      active: location.pathname.includes('/faculty/projects'),
      count: posts.filter(post => post.type === 'project').length,
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      id: 'applications',
      label: 'Applications',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
        </svg>
      ),
      path: '/faculty/applications',
      active: location.pathname.includes('/faculty/applications'),
      count: posts.reduce((sum, post) => sum + post.applicants.length, 0),
      gradient: 'from-emerald-500 to-green-600'
    },
    {
      id: 'create-opportunity',
      label: 'Create Opportunity',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
      path: '/faculty/create-opportunity',
      active: location.pathname.includes('/faculty/create-opportunity'),
      count: null,
      gradient: 'from-orange-500 to-amber-600'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      path: '/faculty/analytics',
      active: location.pathname.includes('/faculty/analytics'),
      count: null,
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      path: '/faculty/settings',
      active: location.pathname.includes('/faculty/settings'),
      count: null,
      gradient: 'from-gray-500 to-slate-600'
    }
  ];

  const totalApplications = posts.reduce((sum, post) => sum + post.applicants.length, 0);
  const openOpportunities = posts.filter(post => post.status === 'Open').length;

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    // You can also clear any other stored data here
    navigate("/login");
  };

  return (
    <div className={`${sidebarCollapsed ? 'w-20' : 'w-80'} transition-all duration-500 ease-in-out bg-white/70 backdrop-blur-md shadow-2xl border-r border-white/20 flex flex-col relative overflow-hidden`}>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 opacity-50"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
      
      {/* Sidebar Header */}
      <div className="relative p-6 border-b border-white/30 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white">
        <div className="flex items-center justify-between">
          {!sidebarCollapsed && (
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-xl border border-white/30">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div>
                <h2 className="font-bold text-xl bg-white/90 bg-clip-text text-transparent">Faculty Portal</h2>
                <p className="text-blue-100 text-sm font-medium">Academic Excellence Hub</p>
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
              <div className="text-2xl font-bold">{posts.length}</div>
              <div className="text-xs text-blue-100 font-medium">Total Posts</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
              <div className="text-2xl font-bold">{totalApplications}</div>
              <div className="text-xs text-blue-100 font-medium">Applications</div>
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

      {/* Enhanced Sidebar Footer */}
    </div>
  );
}

export default FacultySidebar;