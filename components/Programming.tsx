import React from "react";
import { Code, Database, Globe, Smartphone, Brain, Zap } from "lucide-react";

export default function Programming() {
  const skills = [
    { name: "Python Basics", level: 75, icon: Code },
    { name: "Data Analysis", level: 60, icon: Database },
    { name: "Web Development", level: 40, icon: Globe },
    { name: "Mobile Apps", level: 30, icon: Smartphone },
  ];

  const projects = [
    {
      title: "Healthcare Data Analysis",
      description: "Using Python to analyze patient data and identify trends in healthcare outcomes.",
      status: "In Progress",
      technologies: ["Python", "Pandas", "Matplotlib"],
    },
    {
      title: "Nursing Schedule Optimizer",
      description: "A Python application to help optimize nursing schedules and improve patient care.",
      status: "Planning",
      technologies: ["Python", "Flask", "SQLite"],
    },
    {
      title: "Patient Education Portal",
      description: "A web application to provide educational resources for patients and their families.",
      status: "Ideation",
      technologies: ["Python", "Django", "HTML/CSS"],
    },
  ];

  return (
    <section id="programming" className="section-padding bg-gray-900">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-100 mb-4">My Programming Journey</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Exploring the intersection of healthcare and technology through Python programming.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-semibold text-gray-100 mb-6">Current Skills</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <skill.icon className="w-5 h-5 text-primary-400" />
                      <span className="font-medium text-gray-100">{skill.name}</span>
                    </div>
                    <span className="text-sm text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-gray-100 mb-6">Learning Goals</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Brain className="w-6 h-6 text-primary-400 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-100">Machine Learning in Healthcare</h4>
                  <p className="text-gray-300 text-sm">
                    Understanding how AI can improve diagnosis and treatment outcomes.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Database className="w-6 h-6 text-primary-400 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-100">Healthcare Data Management</h4>
                  <p className="text-gray-300 text-sm">
                    Learning to work with electronic health records and patient data.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Zap className="w-6 h-6 text-primary-400 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-100">Automation & Efficiency</h4>
                  <p className="text-gray-300 text-sm">
                    Creating tools to streamline healthcare processes and reduce administrative burden.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-100 mb-8 text-center">Future Projects</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-700"
              >
                <div className="mb-4">
                  <h4 className="text-xl font-semibold text-gray-100 mb-2">{project.title}</h4>
                  <p className="text-gray-300 text-sm mb-4">{project.description}</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === "In Progress"
                        ? "bg-green-900 text-green-300 border border-green-700"
                        : project.status === "Planning"
                        ? "bg-yellow-900 text-yellow-300 border border-yellow-700"
                        : "bg-gray-700 text-gray-300 border border-gray-600"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-primary-900 text-primary-300 text-xs rounded border border-primary-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
