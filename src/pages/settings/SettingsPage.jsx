import { motion } from 'framer-motion';
import { useState } from 'react';

export default function SettingsPage({ currentTheme, onChangeTheme }) {
  // User Profile States
  const [profile, setProfile] = useState({
    name: 'Ayesha Saeed',
    email: 'ayesha@nexeflow.com',
    company: 'Nexe Internship',
    role: 'Frontend Developer'
  });

  const themes = [
    { id: 'midnight slate', name: 'Midnight Slate', color: 'bg-slate-900', border: 'border-slate-500' },
    { id: 'royal amethyst', name: 'Royal Amethyst', color: 'bg-purple-900', border: 'border-purple-500' },
    { id: 'emerald matrix', name: 'Emerald Matrix', color: 'bg-emerald-900', border: 'border-emerald-500' },
    { id: 'crimson dawn', name: 'Crimson Dawn', color: 'bg-rose-900', border: 'border-rose-500' }
  ];

  const handleSave = (e) => {
    e.preventDefault();
    // Yahan aage ja kar database save update ka function lag sakta hai
    alert("Profile settings saved successfully!");
  };

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-8">System Settings</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Profile Customization Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl border border-slate-800"
        >
          <h3 className="text-lg font-bold text-white mb-4">Edit Profile & Workspace</h3>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Display Name</label>
              <input 
                type="text" 
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors" 
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Email Address</label>
              <input 
                type="email" 
                value={profile.email}
                onChange={(e) => setProfile({...profile, email: e.target.value})}
                className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors" 
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Company Name</label>
              <input 
                type="text" 
                value={profile.company}
                onChange={(e) => setProfile({...profile, company: e.target.value})}
                className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors" 
                placeholder="Enter company name"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Your Role</label>
              <select 
                value={profile.role}
                onChange={(e) => setProfile({...profile, role: e.target.value})}
                className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors appearance-none"
              >
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Project Manager">Project Manager</option>
                <option value="Administrator">Administrator</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 rounded-lg transition-colors mt-2">
              Save Profile Changes
            </button>
          </form>
        </motion.div>

        {/* Theme Appearance Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl border border-slate-800"
        >
          <h3 className="text-lg font-bold text-white mb-4">Appearance</h3>
          <p className="text-sm text-slate-400 mb-6">Select your preferred workspace theme color. Changes apply instantly across the app.</p>
          
          <div className="grid grid-cols-2 gap-4">
            {themes.map((t) => (
              <div 
                key={t.id}
                onClick={() => onChangeTheme(t.id)}
                className={`cursor-pointer rounded-xl p-4 border-2 transition-all flex flex-col items-center gap-3 ${
                  currentTheme === t.id ? t.border + ' bg-white/5' : 'border-transparent bg-slate-800/50 hover:bg-slate-800'
                }`}
              >
                <div className={`w-10 h-10 rounded-full ${t.color} border-2 border-white/20 shadow-inner`}></div>
                <span className="text-xs font-medium text-center text-slate-300">{t.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
        
      </div>
    </div>
  );
}