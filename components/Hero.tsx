import React from "react";
import { GraduationCap, Heart, Code } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="pt-20 section-padding bg-gradient-to-br from-gray-800 to-gray-900">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-100">
                Hello, I'm <span className="text-primary-400">Nelly Kigen</span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                A dedicated nurse pursuing postgraduate studies at the University of Central Lancashire, with a growing
                passion for programming in Python.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#about" className="btn-primary">
                Learn More About Me
              </a>
              <a href="#contact" className="btn-secondary">
                Get In Touch
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-6 border border-gray-700">
              <div className="flex items-center space-x-4">
                <div className="bg-primary-900 p-3 rounded-full">
                  <Heart className="w-8 h-8 text-primary-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-100">Nursing Professional</h3>
                  <p className="text-gray-400">Dedicated to patient care</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-secondary-900 p-3 rounded-full">
                  <GraduationCap className="w-8 h-8 text-secondary-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-100">Postgraduate Student</h3>
                  <p className="text-gray-400">University of Central Lancashire</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-green-900 p-3 rounded-full">
                  <Code className="w-8 h-8 text-green-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-100">Programming Enthusiast</h3>
                  <p className="text-gray-400">Learning Python development</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
