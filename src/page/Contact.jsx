import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white px-4 py-20 px-6 md:px-20"
    >
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold text-gray-800 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Get In Touch
        </motion.h2>

        <motion.p
          className="text-lg text-gray-50 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Got a question, project, or just want to say hi? Drop a message below and let's connect!
        </motion.p>

        {/* Contact Form */}
        <motion.form
          action="https://formspree.io/f/your-form-id" // Replace with your Formspree or Netlify form handler
          method="POST"
          className="grid grid-cols-1 gap-6"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          ></textarea>
          <button
            type="submit"
            className="bg-indigo-600 text-white py-3 rounded-full font-semibold hover:bg-indigo-700 transition"
          >
            Send Message
          </button>
        </motion.form>

        {/* Email Link (Optional) */}
        <p className="mt-6 text-gray-100">
          Or email me directly at {"abdul.samad.cs.2021@mitmeerut.ac.in "}
          <a
            href="mailto:yourname@example.com"
            className="text-indigo-100 font-medium hover:underline"
          >
            abdul.samad@example.com
          </a>
        </p>
      </div>
    </section>
  );
};

export default Contact;
// This