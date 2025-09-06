import React from "react";
import { BookOpen, Users, Award, Target, Code } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="bg-gray-800 section-padding">
      <div className="container-max">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-100">About Me</h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-300">
            A passionate healthcare professional combining clinical expertise with technological curiosity to make a
            difference in patient care.
          </p>
        </div>

        <div className="grid gap-12 items-center mb-16 lg:grid-cols-2">
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-gray-100">My Journey</h3>
            <p className="text-lg leading-relaxed text-gray-300">
              As a dedicated nurse, I've always been passionate about providing the best possible care to my patients.
              My journey in healthcare has led me to pursue advanced studies at the University of Central Lancashire,
              where I'm working towards a postgraduate top-up degree in nursing.
            </p>
            <p className="text-lg leading-relaxed text-gray-300">
              Recently, I've discovered a new passion for programming, particularly in Python. I believe that combining
              my healthcare expertise with programming skills will allow me to contribute to innovative solutions in
              healthcare technology and improve patient outcomes through technology.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 text-center rounded-xl bg-primary-900 border border-primary-800">
              <BookOpen className="mx-auto mb-4 w-12 h-12 text-primary-400" />
              <h4 className="mb-2 font-semibold text-gray-100">Education</h4>
              <p className="text-sm text-gray-400">Postgraduate Nursing Studies</p>
            </div>
            <div className="p-6 text-center rounded-xl bg-secondary-900 border border-secondary-800">
              <Users className="mx-auto mb-4 w-12 h-12 text-secondary-400" />
              <h4 className="mb-2 font-semibold text-gray-100">Experience</h4>
              <p className="text-sm text-gray-400">Nursing Professional</p>
            </div>
            <div className="p-6 text-center bg-green-900 rounded-xl border border-green-800">
              <Code className="mx-auto mb-4 w-12 h-12 text-green-400" />
              <h4 className="mb-2 font-semibold text-gray-100">Skills</h4>
              <p className="text-sm text-gray-400">Python Programming</p>
            </div>
            <div className="p-6 text-center bg-purple-900 rounded-xl border border-purple-800">
              <Target className="mx-auto mb-4 w-12 h-12 text-purple-400" />
              <h4 className="mb-2 font-semibold text-gray-100">Goal</h4>
              <p className="text-sm text-gray-400">Healthcare Innovation</p>
            </div>
          </div>
        </div>

        <div className="p-8 bg-gray-700 rounded-2xl border border-gray-600">
          <h3 className="mb-6 text-2xl font-semibold text-center text-gray-100">Why I'm Learning Programming</h3>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="flex justify-center items-center mx-auto mb-4 w-16 h-16 rounded-full bg-primary-800">
                <span className="text-2xl">🏥</span>
              </div>
              <h4 className="mb-2 font-semibold text-gray-100">Healthcare Technology</h4>
              <p className="text-sm text-gray-300">
                Understanding how technology can improve patient care and healthcare delivery.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center items-center mx-auto mb-4 w-16 h-16 rounded-full bg-secondary-800">
                <span className="text-2xl">💡</span>
              </div>
              <h4 className="mb-2 font-semibold text-gray-100">Innovation</h4>
              <p className="text-sm text-gray-300">
                Creating solutions that bridge the gap between healthcare and technology.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center items-center mx-auto mb-4 w-16 h-16 bg-green-800 rounded-full">
                <span className="text-2xl">📈</span>
              </div>
              <h4 className="mb-2 font-semibold text-gray-100">Career Growth</h4>
              <p className="text-sm text-gray-300">
                Expanding my skill set to open new opportunities in healthcare technology.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
