import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ModalUI() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <button 
        onClick={() => setIsModalOpen(true)}
        className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2.5 rounded-lg font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all"
      >
        Launch Modal ✨
      </button>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 flex justify-center items-center z-50">
            {/* Background Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
            />
            
            {/* Modal Box with Spring Animation */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative bg-white p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center border border-gray-100"
            >
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                🎉
              </div>
              <h2 className="text-2xl font-bold mb-2 text-gray-800">Awesome!</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Your pro-level modal is looking absolutely stunning with smooth spring animations.
              </p>
              
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-md"
              >
                Got it, Thanks!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}