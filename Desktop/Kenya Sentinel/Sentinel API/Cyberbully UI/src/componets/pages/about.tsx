import React from 'react';
import Navbar from '../nav/navbar';
import Footer from '../nav/footer';

const About: React.FC = () => {
  return (
    <>
      <div className="relative z-20">
        <Navbar />
      </div>
      <div className="min-h-screen bg-gray-900 text-white px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">About Kenya Sentinel</h1>
          <p className="text-lg mb-6">
            Kenya Sentinel is an AI-powered tool designed to detect cyberbullying and harmful language in YouTube comments.
            Using advanced sentiment analysis, we help create safer online environments.
          </p>
          <p className="text-lg mb-6">
            Our mission is to empower content creators and moderators with intelligent tools to identify and address abusive content effectively.
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;