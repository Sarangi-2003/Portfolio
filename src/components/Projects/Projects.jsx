import { useState, useEffect } from "react";
import { projects } from "../../constants";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  // Handle body overflow when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 font-sans relative"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Section Title */}
      <div className="text-center mb-10 sm:mb-16 relative z-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 mx-auto mt-3 sm:mt-4 rounded-full" />
        <p className="text-gray-400 mt-3 sm:mt-4 text-base sm:text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="relative z-10 grid gap-4 sm:gap-6 md:gap-8 lg:gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="group relative bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden cursor-pointer hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:-translate-y-2"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Image with overlay */}
            <div className="relative aspect-[4/3] sm:aspect-video overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Action buttons on hover */}
              <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                <button className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl text-white hover:bg-white/20 transition-colors flex items-center justify-center">
                  <FaGithub size={18} />
                </button>
                <button className="w-10 h-10 bg-purple-500/90 rounded-xl text-white hover:bg-purple-500 transition-colors flex items-center justify-center">
                  <FaExternalLinkAlt size={18} />
                </button>
              </div>
            </div>
            
            <div className="p-5 sm:p-6">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-4 line-clamp-3 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 6).map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="inline-block bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-medium rounded-full px-3 py-1 border border-white/10 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 6 && (
                  <span className="inline-block bg-white/5 text-gray-500 text-xs font-medium rounded-full px-3 py-1 border border-white/10">
                    +{project.tags.length - 6}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Container */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-2 sm:p-4 animate-fadeIn"
          onClick={handleCloseModal}
        >
          <div 
            className="relative bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-purple-500/20 lg:w-full w-[95%] max-w-4xl overflow-hidden max-h-[90vh] flex flex-col animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10">
              <h3 className="text-xl sm:text-2xl font-bold text-white">{selectedProject.title}</h3>
              <button
                onClick={handleCloseModal}
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-xl text-white text-2xl font-bold transition-colors flex items-center justify-center"
              >
                &times;
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
              {/* Project Image */}
              <div className="relative aspect-video rounded-xl overflow-hidden mb-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-gray-300 mb-6 text-base sm:text-lg leading-relaxed">
                {selectedProject.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-300 text-xs font-medium rounded-full px-3 py-1 border border-purple-500/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-1/2 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-gray-300 px-6 py-3 rounded-xl text-base sm:text-lg font-semibold transition-all duration-300 border border-white/10"
                >
                  <FaGithub size={20} />
                  View Code
                </a>
                <a
                  href={selectedProject.vercel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-1/2 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 py-3 rounded-xl text-base sm:text-lg font-semibold transition-all duration-300 shadow-lg shadow-purple-500/25"
                >
                  <FaExternalLinkAlt size={20} />
                  View Live
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;