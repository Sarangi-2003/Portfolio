import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaEnvelope, FaUser, FaFileAlt, FaCommentDots } from "react-icons/fa";

/*
 * EMAILJS SETUP REQUIRED:
 * 1. Go to https://www.emailjs.com/ and create an account
 * 2. Add an Email Service (Gmail, Outlook, etc.) → Get SERVICE_ID
 * 3. Create an Email Template → Get TEMPLATE_ID
 * 4. Get your PUBLIC_KEY from Account → API Keys
 * 5. Replace the values in sendEmail() function below:
 *    - service_15iegoo → YOUR_SERVICE_ID
 *    - template_atjvyb7 → YOUR_TEMPLATE_ID
 *    - 1TEA9kJQgZNW1D87R → YOUR_PUBLIC_KEY
 * 6. Template should use these variables: {{user_email}}, {{user_name}}, {{subject}}, {{message}}
 */

const Contact = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    user_email: '',
    user_name: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs
      .sendForm(
        "service_15iegoo",
        "template_atjvyb7",
        form.current,
        "1TEA9kJQgZNW1D87R"
      )
      .then(
        () => {
          setIsSubmitting(false);
          form.current.reset();
          setFormData({ user_email: '', user_name: '', subject: '', message: '' });
          toast.success("Message sent successfully! ✅", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        },
        (error) => {
          setIsSubmitting(false);
          console.error("EmailJS Error:", error);
          console.error("Error details:", error.text || error.message || error);
          toast.error(`Failed: ${error.text || error.message || "Please check credentials"}`, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        }
      );
  };

  const inputs = [
    { name: "user_email", placeholder: "Your Email", type: "email", icon: FaEnvelope },
    { name: "user_name", placeholder: "Your Name", type: "text", icon: FaUser },
    { name: "subject", placeholder: "Subject", type: "text", icon: FaFileAlt },
  ];

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 font-sans relative"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      {/* Toast Container */}
      <ToastContainer />

      {/* Section Title */}
      <div className="text-center mb-10 sm:mb-16 relative z-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">CONTACT</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 mx-auto mt-3 sm:mt-4 rounded-full" />
        <p className="text-gray-400 mt-3 sm:mt-4 text-base sm:text-lg font-semibold">
          I'd love to hear from you—reach out for any opportunities or questions!
        </p>
      </div>

      {/* Contact Form */}
      <div className="relative z-10 max-w-2xl mx-auto w-full">
        <div className="bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl shadow-purple-500/10 overflow-hidden">
          {/* Form Header */}
          <div className="p-6 sm:p-8 border-b border-white/10 bg-gradient-to-r from-purple-500/10 to-pink-500/10">
            <h3 className="text-xl sm:text-2xl font-bold text-white text-center flex items-center justify-center gap-2">
              <FaEnvelope className="text-purple-400" />
              Connect With Me
            </h3>
            <p className="text-gray-400 text-center mt-2">Let's build something amazing together</p>
          </div>

          <form ref={form} onSubmit={sendEmail} className="p-6 sm:p-8 space-y-5">
            {/* Input Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {inputs.map((input) => (
                <div key={input.name} className="relative">
                  <label htmlFor={input.name} className="absolute -top-2 left-3 text-xs text-gray-400 bg-gray-900/80 px-1 pointer-events-none">
                    {input.placeholder}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <input.icon size={18} />
                    </div>
                    <input
                      type={input.type}
                      name={input.name}
                      id={input.name}
                      value={formData[input.name]}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:bg-white/10 transition-all duration-300"
                      placeholder=" "
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Message Field */}
            <div className="relative">
              <label htmlFor="message" className="absolute -top-2 left-3 text-xs text-gray-400 bg-gray-900/80 px-1 pointer-events-none">
                Message
              </label>
              <div className="relative">
                <div className="absolute top-3.5 left-3 text-gray-400">
                  <FaCommentDots size={18} />
                </div>
                <textarea
                  name="message"
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  className="w-full pl-10 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:bg-white/10 transition-all duration-300 resize-none"
                  placeholder=" "
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 hover:from-purple-600 hover:via-pink-600 hover:to-blue-600 text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Send Message
                </>
              )}
            </button>

            {/* Contact Info */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <a
                href="mailto:sarangilachake2003@gmail.com"
                className="flex flex-col items-center gap-1 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
              >
                <FaEnvelope className="text-purple-400 w-4 h-4" />
                <span className="text-xs text-gray-400">Email</span>
              </a>
              <a
                href="https://github.com/Sarangi-2003"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
              >
                <svg className="text-purple-400 w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.305-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                <span className="text-xs text-gray-400">GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/sarangi-lachake-12031b233"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
              >
                <svg className="text-purple-400 w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                <span className="text-xs text-gray-400">LinkedIn</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;