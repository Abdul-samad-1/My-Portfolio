import React from "react";
import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDatabase } from "react-icons/fa"; // For skill icons

const skills = [
  { name: "HTML", level: 90, icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS", level: 85, icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "JavaScript", level: 80, icon: <FaJs className="text-yellow-500" /> },
  { name: "React", level: 65, icon: <FaReact className="text-cyan-500" /> },
  { name: "Node.js", level: 60, icon: <FaNodeJs className="text-green-500" /> },
  { name: "MongoDB", level: 60, icon: <FaDatabase className="text-green-600" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white px-4">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold text-gray-800 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          My Skills
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center bg-gray-100 p-6 rounded-lg shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * index, duration: 0.8 }}
            >
              {/* Skill Icon */}
              <motion.div
                className="text-5xl mb-4"
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
              >
                {skill.icon}
              </motion.div>

              {/* Skill Name */}
              <h3 className="text-xl font-semibold text-gray-800 mb-4">{skill.name}</h3>

              {/* Progress Bar */}
              <motion.div
                className="w-full h-2 bg-gray-200 rounded-full mb-6"
                whileHover={{ backgroundColor: "#f3f4f6" }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  className="h-2 bg-indigo-600 rounded-full"
                  style={{ width: `${skill.level}%` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 20,
                    duration: 1.2,
                  }}
                />
              </motion.div>

              {/* Skill Level */}
              <span className="text-gray-600">{skill.level}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
