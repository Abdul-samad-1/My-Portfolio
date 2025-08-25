import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website built with React, showcasing my projects and skills.",
    image: "https://i.ytimg.com/vi/TwYKwaEjJd4/maxresdefault.jpg", // Placeholder image
    demoLink: "https://yourprojectdemo.com/portfolio",
    githubLink: "https://github.com/yourusername/portfolio-website",
  },
  {
    title: "Task Manager App",
    description:
      "A web-based task management app using React and Firebase for real-time syncing.",
    image: "https://www.proofhub.com/articles/wp-content/uploads/2020/02/Best-Task-Management-App-%E2%80%93-Keep-Your-Business-On-Track.jpg",
    demoLink: "https://yourprojectdemo.com/task-manager",
    githubLink: "https://github.com/yourusername/task-manager-app",
  },
  {
    title: "E-Commerce Site",
    description:
      "An e-commerce platform built with Next.js and Stripe integration for online payments.",
    image: "https://s3-alpha.figma.com/hub/file/5999967984/75c54f8d-8f5e-4b55-b9ce-5608077b752b-cover.png",
    demoLink: "https://yourprojectdemo.com/ecommerce",
    githubLink: "https://github.com/yourusername/e-commerce-site",
  },
  {
    title: "Weather App",
    description:
      "A weather app built using React and OpenWeather API to get real-time weather updates.",
    image: "https://uizard.io/static/2c1e6c05d874974424b93b0066dbb4c8/a8e47/6cceec5e281f54b4d32ce028730c21eef9fefeb0-1440x835.png",
    demoLink: "https://yourprojectdemo.com/weather-app",
    githubLink: "https://github.com/yourusername/weather-app",
  },
  {
    title: "Chat Application",
    description:
      "A real-time chat application built with Socket.io and Node.js, enabling real-time messaging.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTQvkdWGLOg3T1FkdDRCAhbSz9dBvtNxEbZg&s",
    demoLink: "https://yourprojectdemo.com/chat-app",
    githubLink: "https://github.com/yourusername/chat-app",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white px-4">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold text-gray-800 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          My Projects
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white shadow-lg rounded-lg overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex gap-4">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    Demo
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
