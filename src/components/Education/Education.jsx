import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 font-sans bg-skills-gradient clip-path-custom-3 relative"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      {/* Section Title */}
      <div className="text-center mb-10 sm:mb-16 relative z-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-purple-500 mx-auto mt-3 sm:mt-4 rounded-full" />
        <p className="text-gray-400 mt-3 sm:mt-4 text-base sm:text-lg font-semibold">
          My education has been a journey of learning and development. Here are the details of my academic background
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative z-10">
        {/* Vertical line - desktop centered */}
        <div className="hidden sm:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-amber-500/50 via-orange-500 to-purple-500/50" />
        
        {/* Mobile vertical line - left side */}
        <div className="sm:hidden absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-500/50 via-orange-500 to-purple-500/50" />

        {/* Education Entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative mb-12 sm:mb-16 ${index % 2 === 0 ? "sm:pr-[55%]" : "sm:pl-[55%]"} sm:pl-0`}
            style={{ animationDelay: `${index * 200}ms` }}
          >
            {/* Timeline Circle - desktop centered, mobile left */}
            <div className="absolute sm:left-1/2 left-8 transform -translate-x-1/2 sm:-translate-x-1/2 z-10">
              <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 border-4 border-[#050414] flex items-center justify-center shadow-lg shadow-amber-500/25">
                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/20" />
              </div>
              {/* Pulse ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 opacity-0 animate-pulse-ring" />
            </div>

            {/* Content Section */}
            <div
              className={`relative w-full sm:max-w-md p-5 sm:p-6 rounded-2xl bg-gray-900/80 backdrop-blur-xl border border-white/10 shadow-2xl shadow-amber-500/10 hover:shadow-amber-500/20 transition-all duration-500 hover:-translate-y-1 ${index % 2 === 0 ? "sm:mr-4" : "sm:ml-4"}`}
            >
              {/* School badge */}
              <div className="absolute -top-3 left-5 sm:left-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                {edu.school.split(',')[0]}
              </div>
              
              {/* Flex container for image and text */}
              <div className="flex items-start space-x-4 sm:space-x-5">
                {/* School Logo/Image */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/5 rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Degree, School Name, and Date */}
                <div className="flex flex-col justify-between min-w-0 flex-1">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-amber-300 font-medium mb-1">{edu.school}</p>
                    <p className="text-xs text-gray-500 mt-1">{edu.date}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div className="bg-amber-500/20 text-amber-300 px-3 py-1 rounded-lg text-sm font-medium border border-amber-500/30">
                  Grade: {edu.grade}
                </div>
              </div>
              
              <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;