
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import profilePic from '../assets/Abdul.jpg';

const Home = () => {
  return (
    
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white px-4"
    >
      <div className="max-w-5xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        
        {/* Text Content */}
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Hey, I'm <span className="text-yellow-300">Abdul Samad</span>
          </h1>

          <motion.p
            className="text-lg md:text-xl font-light mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            I craft interactive websites and seamless user experiences.
          </motion.p>

          <Link
            to="/about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-yellow-300 text-indigo-800 font-semibold px-6 py-3 rounded-full shadow-md hover:bg-white transition"
          >
            Learn More About Me
          </Link>
        </motion.div>

        {/* Illustration or Avatar */}
        <motion.div
          className="w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-yellow-300 shadow-xl"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <img
            src={profilePic} // Replace with your own image if you want
            alt="Abdul avatar"
            className="w-full h-95 object-cover rounded-full"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
