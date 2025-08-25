import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import profile from '../assets/Abdul.jpg'

const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-gradient-to-br from-indigo-400 via-purple-600 to-pink-600 text-white  px-4 font-medium">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold text-gray-800 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          About Me
        </motion.h2>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
          {/* Profile Image with Hover Effect */}
          <motion.div
            className="w-48 h-48 rounded-full overflow-hidden border-4 border-indigo-600 shadow-xl"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={profile}
              alt="Abdul Samad"
              className="w-48 h-70 flex align-items-center object-cover rounded-full"
            />
          </motion.div>

          {/* Introduction Text */}
          <motion.div
            className="max-w-lg text-left"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xl text-white mb-6">
              Hello! I'm Abdul Samad, a passionate web developer with a focus on
              building dynamic and interactive web applications. I enjoy
              solving complex problems and bringing creative solutions to life.
            </p>
            <p className="text-xl text-white mb-6">
              With a background in both frontend and backend technologies, I
              love creating seamless user experiences and scalable systems. My
              skills span across JavaScript, React, Node.js, and various other
              modern web technologies.
            </p>
            <p className="text-xl text-white mb-6">
              When I'm not coding, I enjoy exploring new technologies, taking
              on personal projects, and constantly improving my skills.
            </p>
          </motion.div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-8 mt-10">
          <motion.a
            href="https://www.linkedin.com/in/abdul-samad-4b0602220"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl text-indigo-600 hover:text-indigo-800"
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.3 }}
          >
            <i className="fab fa-linkedin"></i>
          </motion.a>
          <motion.a
            href="https://github.com/Abdul-samad-1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl text-gray-800 hover:text-black"
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.3 }}
          >
            <i className="fab fa-github"></i>
          </motion.a>
          <motion.a
            href="https://x.com/samad_2021"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl text-blue-400 hover:text-blue-600"
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.3 }}
          >
            <i className="fab fa-twitter"></i>
          </motion.a>
        </div>

        {/* Skills and Projects Navigation */}
        <div className="mt-12">
          <Link
            to="/skills"
            className="text-xl text-black hover:text-indigo-800 mx-4"
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.3 }}
          >
            View My Skills
          </Link>
          <Link
            to="/projects"
            className="text-xl text-black hover:text-indigo-800 mx-4"
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.3 }}
          >
            View My Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
