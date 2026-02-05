import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-20">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-8">
        
        <h1 className="text-4xl font-bold text-center">
          About <span className="text-red-600">Akshat Rajput</span>
        </h1>

        <p className="text-gray-700 text-lg">
          Welcome! I’m <span className="font-semibold text-red-600">Akshat Rajput</span>, 
          a passionate developer building modern, user-friendly eCommerce experiences.
          This project showcases my skills in React, state management, routing, and clean UI design.
        </p>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-red-600">My Mission</h2>
          <p className="text-gray-700 text-base">
            My mission is to create fast, responsive, and scalable web applications
            that provide real value to users. I focus on clean code, smooth UX,
            and practical functionality that solves real problems.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-red-600">Why This Project?</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Built using React, Context API, and React Router</li>
            <li>Real-world eCommerce features (products, cart, filters)</li>
            <li>Clean UI with Tailwind CSS</li>
            <li>Scalable structure for future enhancements</li>
          </ul>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-red-600">Vision</h2>
          <p className="text-gray-700 text-base">
            I aim to grow as a full-stack developer and build products that combine
            performance, simplicity, and great design. This project is a step
            toward that journey.
          </p>
        </div>

        <div className="text-center mt-10">
          <h3 className="text-xl font-semibold text-red-600 mb-2">
            Explore the Project
          </h3>
          <p className="text-gray-700 mb-4">
            Check out the products and features implemented in this eCommerce app.
          </p>

          <Link to="/products">
            <button className="bg-red-600 text-white px-6 py-2 rounded-xl hover:bg-red-700 transition duration-300">
              View Products
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default About;
