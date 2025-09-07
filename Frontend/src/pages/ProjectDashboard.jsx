import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentSidebar from './StudentSidebar';
import FacultySidebar from './FacultySidebar';

const ProjectDashboard = ({ userRole }) => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    technologies: '',
    search: ''
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    filterProjects();
  }, [projects, filters]);

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/projects/all', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch projects');
      }
      
      const data = await response.json();
      setProjects(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const filterProjects = () => {
    let result = [...projects];
    
    // Filter by technology
    if (filters.technologies) {
      result = result.filter(project => 
        project.technologies.some(tech => 
          tech.toLowerCase().includes(filters.technologies.toLowerCase())
        )
      );
    }
    
    // Filter by search term
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      result = result.filter(project => 
        project.title.toLowerCase().includes(searchTerm) || 
        project.description.toLowerCase().includes(searchTerm)
      );
    }
    
    setFilteredProjects(result);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete project');
      }
      
      // Remove project from state
      setProjects(projects.filter(project => project._id !== projectId));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return (
    <div className="flex h-screen bg-gray-50">
      {userRole === 'student' ? (
        <StudentSidebar sidebarCollapsed={sidebarCollapsed} setSidebarCollapsed={setSidebarCollapsed} />
      ) : (
        <FacultySidebar sidebarCollapsed={sidebarCollapsed} setSidebarCollapsed={setSidebarCollapsed} />
      )}
      <div className="flex-1 flex items-center justify-center">
        <div className="text-gray-500">Loading projects...</div>
      </div>
    </div>
  );

  if (error) return (
    <div className="flex h-screen bg-gray-50">
      {userRole === 'student' ? (
        <StudentSidebar sidebarCollapsed={sidebarCollapsed} setSidebarCollapsed={setSidebarCollapsed} />
      ) : (
        <FacultySidebar sidebarCollapsed={sidebarCollapsed} setSidebarCollapsed={setSidebarCollapsed} />
      )}
      <div className="flex-1 flex items-center justify-center">
        <div className="text-red-500">Error: {error}</div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      {userRole === 'student' ? (
        <StudentSidebar sidebarCollapsed={sidebarCollapsed} setSidebarCollapsed={setSidebarCollapsed} />
      ) : (
        <FacultySidebar sidebarCollapsed={sidebarCollapsed} setSidebarCollapsed={setSidebarCollapsed} />
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-200/50 sticky top-0 z-10">
          <div className="px-8 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {userRole === 'student' ? 'Available Projects' : 'My Projects'}
                </h2>
                <p className="text-gray-600 mt-1">
                  {userRole === 'student' 
                    ? 'Browse and explore research opportunities' 
                    : 'Manage your research projects'
                  }
                </p>
              </div>
              
              {userRole === 'faculty' && (
                <button
                  onClick={() => navigate('/project-upload')}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium px-6 py-3 rounded-xl transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span>New Project</span>
                </button>
              )}
            </div>

            {/* Filters */}
            <div className="mt-6 flex gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange({...filters, search: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="w-64">
                <input
                  type="text"
                  placeholder="Filter by technology..."
                  value={filters.technologies}
                  onChange={(e) => handleFilterChange({...filters, technologies: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="px-8 py-8">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map(project => (
                <ProjectCard 
                  key={project._id} 
                  project={project} 
                  view={userRole}
                  onDelete={handleDeleteProject}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-gray-600 mb-2">No projects found</h3>
              <p className="text-gray-500">
                {filters.search || filters.technologies 
                  ? 'Try adjusting your search filters' 
                  : userRole === 'student' 
                    ? 'Check back later for new opportunities' 
                    : 'Get started by creating your first project'
                }
              </p>
              {userRole === 'faculty' && (!filters.search && !filters.technologies) && (
                <button
                  onClick={() => navigate('/project-upload')}
                  className="mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium px-4 py-2 rounded-xl transition-all duration-200"
                >
                  Create Project
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ProjectCard = ({ project, view, onDelete }) => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getFileIcon = (fileUrl) => {
    const extension = fileUrl.split('.').pop().toLowerCase();
    if (['pdf'].includes(extension)) return '📄';
    if (['doc', 'docx'].includes(extension)) return '📝';
    if (['jpg', 'jpeg', 'png', 'gif'].includes(extension)) return '🖼️';
    return '📎';
  };

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  const handleEdit = () => {
    // Navigate to edit page or open modal
    console.log('Edit project:', project._id);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200/50 hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-800 line-clamp-2">{project.title}</h3>
          {view === 'faculty' && (
            <div className="flex space-x-2">
              <button 
                onClick={handleEdit}
                className="text-blue-600 hover:text-blue-800 p-1 rounded-full hover:bg-blue-50 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button 
                onClick={() => onDelete(project._id)}
                className="text-red-600 hover:text-red-800 p-1 rounded-full hover:bg-red-50 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <div className="mb-4">
          <p className={`text-gray-600 ${expanded ? '' : 'line-clamp-3'}`}>
            {project.description}
          </p>
          {project.description.length > 150 && (
            <button 
              onClick={toggleExpand}
              className="text-blue-600 text-sm mt-1 hover:underline"
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>

        {project.technologies && project.technologies.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span 
                  key={index} 
                  className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {project.resources && project.resources.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Resources:</h4>
            <div className="space-y-1">
              {project.resources.map((resource, index) => (
                <a 
                  key={index}
                  href={resource} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800 text-sm"
                >
                  <span className="mr-2">{getFileIcon(resource)}</span>
                  <span className="truncate">Resource {index + 1}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between items-center text-sm text-gray-500 pt-4 border-t border-gray-100">
          <span>
            Posted by: {view === 'student' ? project.postedBy?.name || 'Faculty' : 'You'}
          </span>
          <span>{formatDate(project.createdAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectDashboard;