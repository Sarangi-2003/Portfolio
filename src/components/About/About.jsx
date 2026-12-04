import { TypeAnimation } from "react-type-animation";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/profile.png";

const About = () => {
  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 font-sans mt-16 sm:mt-20 lg:mt-24 relative"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
      </div>
      
      <div className="relative flex flex-col-reverse sm:flex-row justify-between items-center">
        {/* Left Side */}
        <div className="sm:w-1/2 text-center sm:text-left mt-10 sm:mt-0 z-10">
          {/* Greetings */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 leading-tight bg-gradient-to-r from-white via-gray-200 to-purple-300 bg-clip-text text-transparent">
            Sarangi Lachake
          </h2>
          {/* Typing Effect */}
          <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-6 text-[#8245ec] leading-tight min-h-[2.5rem]">
            <span className="text-white">I am a</span>
            <TypeAnimation
              sequence={[
                " Mern Stack Developer",
                2000,
                " Web Developer",
                2000,
                " Frontend Developer",
                2000,
                " Backend Developer",
                2000,
                " React Developer",
                2000,
                " Coder",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-[#8245ec]"
              cursor={true}
            />
          </h3>
          {/* About me paragraph */}
          <p className="text-sm sm:text-base lg:text-lg text-gray-400 mb-8 mt-6 leading-relaxed max-w-xl sm:max-w-none">
            I am a mern-stack web developer dedicated to building robust,
            scalable, and user-centric digital solutions. With strong expertise
            spanning both frontend and backend technologies, I seamlessly bridge
            the gap between elegant user interfaces and powerful server-side
            logic.
          </p>
          {/* Resume Button */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://drive.google.com/file/d/15_C3iPdKHn50Cob5oyEfd7Wjtm7s5ygN/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-white py-3 px-8 rounded-xl text-base sm:text-lg font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
              style={{
                background: "linear-gradient(90deg, #8245ec, #a855f7)",
                boxShadow: "0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec",
              }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 text-white py-3 px-8 rounded-xl text-base sm:text-lg font-bold transition-all duration-300 hover:bg-white/10 hover:scale-105 border border-white/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h12M8 12l-5 5M8 12l-5-5" />
              </svg>
              Contact Me
            </a>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/10">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-white">Fresher</p>
              <p className="text-xs text-gray-400">Experience Level</p>
            </div>
            <div className="border-l border-white/10 px-4">
              <p className="text-2xl sm:text-3xl font-bold text-white">4</p>
              <p className="text-xs text-gray-400">Projects Built</p>
            </div>
            <div className="border-l border-white/10 px-4">
              <p className="text-2xl sm:text-3xl font-bold text-white">10+</p>
              <p className="text-xs text-gray-400">Technologies</p>
            </div>
          </div>
        </div>
        {/* Right side */}
        <div className="sm:w-1/2 flex justify-center sm:justify-end z-10">
          <Tilt
            className="w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 rounded-full"
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={1000}
            scale={1.02}
            transitionSpeed={800}
            gyroscope={true}
          >
            <div className="relative w-full h-full rounded-full overflow-hidden">
              {/* Outer glow ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-purple-500 to-blue-500 animate-spin" style={{ animationDuration: '20s' }} />
              <div className="absolute inset-[4px] bg-[#050414] rounded-full" />
              <img
                src={profileImage}
                alt="Sarangi Lachake"
                className="relative w-full h-full rounded-full object-cover"
              />
            </div>
          </Tilt>
          {/* Floating badges */}
          <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 hidden lg:block">
            <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-xl animate-float" style={{ animationDelay: '0s' }}>
              <p className="text-white font-bold">React</p>
              <p className="text-xs text-gray-400">Expert</p>
            </div>
          </div>
          <div className="absolute bottom-[-60px] -left-4 sm:bottom-[-80px] sm:-left-6 hidden lg:block">
            <div className="bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-xl animate-float" style={{ animationDelay: '1s' }}>
              <p className="text-white font-bold">Node.js</p>
              <p className="text-xs text-gray-400">Advanced</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
