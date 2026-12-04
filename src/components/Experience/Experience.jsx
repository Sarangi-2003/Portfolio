import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 font-sans bg-skills-gradient clip-path-custom-2 relative"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>

      {/* Section Title */}
      <div className="text-center mb-10 sm:mb-16 relative z-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 mx-auto mt-3 sm:mt-4 rounded-full" />
        <p className="text-gray-400 mt-3 sm:mt-4 text-base sm:text-lg font-semibold">
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative z-10">
        {/* Vertical line - desktop centered */}
        <div className="hidden sm:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-purple-500/50 via-purple-500 to-emerald-500/50" />
        
        {/* Mobile vertical line - left side */}
        <div className="sm:hidden absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/50 via-purple-500 to-emerald-500/50" />

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`relative mb-12 sm:mb-16 ${index % 2 === 0 ? "sm:pr-[55%]" : "sm:pl-[55%]"} sm:pl-0`}
            style={{ animationDelay: `${index * 200}ms` }}
          >
            {/* Timeline Circle - desktop centered, mobile left */}
            <div className="absolute sm:left-1/2 left-8 transform -translate-x-1/2 sm:-translate-x-1/2 z-10">
              <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-purple-500 to-emerald-500 border-4 border-[#050414] flex items-center justify-center shadow-lg shadow-purple-500/25">
                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/20" />
              </div>
              {/* Pulse ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 to-emerald-500 opacity-0 animate-pulse-ring" />
            </div>

            {/* Content Section */}
            <div
              className={`relative w-full sm:max-w-md p-5 sm:p-6 rounded-2xl bg-gray-900/80 backdrop-blur-xl border border-white/10 shadow-2xl shadow-purple-500/10 hover:shadow-purple-500/20 transition-all duration-500 hover:-translate-y-1 ${index % 2 === 0 ? "sm:mr-4" : "sm:ml-4"}`}
            >
              {/* Company badge */}
              <div className="absolute -top-3 left-5 sm:left-6 bg-gradient-to-r from-purple-500 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                {experience.company}
              </div>
              
              {/* Flex container for image and text */}
              <div className="flex items-start space-x-4 sm:space-x-5">
                {/* Company Logo/Image */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/5 rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Role, Company Name, and Date */}
                <div className="flex flex-col justify-between min-w-0 flex-1">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                      {experience.role}
                    </h3>
                    <p className="text-sm text-purple-300 font-medium mb-1">{experience.company}</p>
                    <p className="text-sm text-gray-400">{experience.date}</p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">{experience.desc}</p>
              
              <div className="mt-4">
                <h5 className="font-medium text-gray-400 text-sm mb-2">Skills:</h5>
                <div className="flex flex-wrap gap-2">
                  {experience.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="bg-white/5 hover:bg-white/10 text-gray-200 px-3 py-1 text-xs rounded-lg border border-white/10 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;




