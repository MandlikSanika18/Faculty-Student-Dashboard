import React, { useState, useEffect } from 'react';



const StudentDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    technologies: '',
    search: ''
  });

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

  if (loading) return <div className="loading">Loading projects...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="dashboard">
      <h1>Available Project Ideas</h1>
      <FilterBar filters={filters} onFilterChange={handleFilterChange} />
      
      <div className="projects-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map(project => (
            <ProjectCard 
              key={project._id} 
              project={project} 
              view="student"
            />
          ))
        ) : (
          <p>No projects found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;