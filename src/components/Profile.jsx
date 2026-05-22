import React from 'react';
import { motion } from 'framer-motion';

export default function Profile() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto p-8"
    >
      <h1 className="text-3xl font-bold mb-8">User Profile</h1>

      <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Cover Photo */}
        <div className="h-40 bg-gradient-to-r from-blue-500 to-purple-600"></div>
        
        <div className="p-8 relative">
          {/* Profile Avatar */}
          <div className="absolute -top-16 left-8 w-32 h-32 bg-white rounded-full border-4 border-white flex items-center justify-center text-5xl shadow-md">
            👩‍💻
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold text-gray-800">Frontend Developer</h2>
            <p className="text-gray-500 font-medium">Nexe-Agent Intern</p>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-400 mb-1">Email</p>
                <p className="font-semibold text-gray-700">intern@nexe-agent.com</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <p className="text-sm text-gray-400 mb-1">Role</p>
                <p className="font-semibold text-gray-700">Frontend Specialist</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}