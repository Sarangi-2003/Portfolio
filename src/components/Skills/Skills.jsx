import React from 'react'
import { SkillsInfo } from '../../constants'
import Tilt from "react-parallax-tilt";

const categoryStyles = {
  Frontend: {
    borderColor: 'border-emerald-500/50',
    hoverBorder: 'hover:border-emerald-400',
    titleColor: 'text-emerald-400',
    skillBorder: 'border-emerald-500/30',
    skillHover: 'hover:border-emerald-400 hover:bg-emerald-500/10',
    iconBg: 'bg-emerald-500/10',
  },
  Backend: {
    borderColor: 'border-blue-500/50',
    hoverBorder: 'hover:border-blue-400',
    titleColor: 'text-blue-400',
    skillBorder: 'border-blue-500/30',
    skillHover: 'hover:border-blue-400 hover:bg-blue-500/10',
    iconBg: 'bg-blue-500/10',
  },
  Languages: {
    borderColor: 'border-amber-500/50',
    hoverBorder: 'hover:border-amber-400',
    titleColor: 'text-amber-400',
    skillBorder: 'border-amber-500/30',
    skillHover: 'hover:border-amber-400 hover:bg-amber-500/10',
    iconBg: 'bg-amber-500/10',
  },
  Tools: {
    borderColor: 'border-purple-500/50',
    hoverBorder: 'hover:border-purple-400',
    titleColor: 'text-purple-400',
    skillBorder: 'border-purple-500/30',
    skillHover: 'hover:border-purple-400 hover:bg-purple-500/10',
    iconBg: 'bg-purple-500/10',
  },
};

const Skills = () => {
  return (
    <section id="skills" className='py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 font-sans bg-skills-gradient clip-path-custom relative'>
      {/* Section Title */}
      <div className='text-center'>
        <h2 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-white'>SKILLS</h2>
        <div className='w-20 h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 mx-auto mt-2 rounded-full'>
        </div>
        <p className='text-gray-400 mt-4 text-base sm:text-lg font-semibold'>A collection of my technical skills and expertise honed through varous projects and experiences</p>
      </div>

      {/* Skills Category */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 py-10'>
        {SkillsInfo.map((category)=> {
          const styles = categoryStyles[category.title] || categoryStyles.Tools;
          return (
            <div
               key={category.title}
               className={`relative bg-gray-900/80 backdrop-blur-xl p-4 sm:p-6 rounded-2xl border ${styles.borderColor} ${styles.hoverBorder} shadow-[0_0_30px_-10px_rgba(130,69,236,0.3)] flex flex-col h-full transition-all duration-300 hover:shadow-[0_0_40px_-5px_rgba(130,69,236,0.5)] hover:-translate-y-1 overflow-hidden group`}
            >
              {/* Decorative top border */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${styles.titleColor.replace('text-', 'from-').replace('400', '500')} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              {/* Category Header */}
              <div className='relative z-10 mb-5'>
                <h3 className={`font-semibold mb-2 text-center ${styles.titleColor}`}>
                  {category.title}
                </h3>
                <div className={`w-12 h-0.5 mx-auto bg-gradient-to-r ${styles.titleColor.replace('text-', 'from-').replace('400', '500')} to-transparent rounded-full`} />
              </div>

              {/* Skill Items */}
              <Tilt
              key={category.title}
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              perspective={1000}
              scale={1.02}
              transitionSpeed={800}
              gyroscope={true}
            >

              <div className='grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 flex-1'>
               {category.skills.map((skill, index) => (
                <div key={skill.name}
                className={`relative flex flex-col items-center justify-center space-y-1.5 bg-gray-800/50 border rounded-2xl py-3 px-2 text-center min-h-[75px] transition-all duration-300 ${styles.skillBorder} ${styles.skillHover} group overflow-hidden`}
                style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Skill Icon Container */}
                  <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center ${styles.iconBg} transition-transform duration-300 group-hover:scale-110`}>
                    <img src={skill.logo} alt={`${skill.name} logo`} 
                    className='w-6 h-6 sm:w-7 sm:h-7 filter grayscale hover:grayscale-0 transition-all duration-300'
                    />
                    {/* Glow effect */}
                    <div className={`absolute inset-0 rounded-xl ${styles.iconBg.replace('bg-', 'bg-').replace('/10', '/20')} opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300`} />
                  </div>
                  
                  {/* Skill Name */}
                  <span className='text-xs sm:text-sm text-gray-200 truncate max-w-full font-medium leading-tight'>
                   {skill.name}
                  </span>
                  
                  {/* Hover indicator */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${styles.titleColor.replace('text-', 'from-').replace('400', '500')} to-transparent scale-x-0 group-hover:scale-x-100 transform transition-transform duration-300 origin-center`} />
                </div>
               ))}
              </div>
              </Tilt>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Skills