import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function AccordionUI() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="max-w-md bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      
      {/* Accordion Header */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 bg-gray-50 hover:bg-blue-50 transition-colors flex justify-between items-center text-left"
      >
        <span className="font-bold text-gray-800">What is Nexe-Agent?</span>
        
        {/* Arrow Icon with Rotation */}
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold"
        >
          ↓
        </motion.div>
      </button>

      {/* Accordion Content */}
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="p-5 text-gray-600 bg-white border-t border-gray-100 leading-relaxed">
          We provide AI-powered software solutions to help businesses grow faster, work smarter, and build professional user interfaces.
        </div>
      </motion.div>

    </div>
  );
}