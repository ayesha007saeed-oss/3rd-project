import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function ProjectList() {
  const [projects, setProjects] = useState([
    { id: 1, name: 'E-Commerce Redesign', status: 'In Progress', progress: 75, team: 4, dueDate: 'May 28, 2026' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('Planning');
  const [progress, setProgress] = useState(10);

  const openModal = (project = null) => {
    if (project) {
      setEditId(project.id); setName(project.name); setStatus(project.status); setProgress(project.progress);
    } else {
      setEditId(null); setName(''); setStatus('Planning'); setProgress(10);
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editId) {
      setProjects(projects.map(p => p.id === editId ? { ...p, name, status, progress: Number(progress) } : p));
    } else {
      setProjects([...projects, { id: Date.now(), name, status, progress: Number(progress), team: Math.floor(Math.random() * 5) + 1, dueDate: 'Flexible' }]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => setProjects(projects.filter(p => p.id !== id));

  return (
    <div className="p-6 md:p-8 relative min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white">Active Projects</h2>
        <button onClick={() => openModal()} className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg font-medium shadow-[0_0_15px_rgba(79,70,229,0.4)] transition-all">
          + New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {projects.map((project) => (
            <motion.div key={project.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl relative group">
              
              {/* Edit & Delete Actions (Show on hover) */}
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => openModal(project)} className="p-1.5 bg-slate-800 text-slate-300 rounded hover:text-indigo-400 transition-colors" title="Edit">✏️</button>
                <button onClick={() => handleDelete(project.id)} className="p-1.5 bg-slate-800 text-slate-300 rounded hover:text-red-400 transition-colors" title="Delete">🗑️</button>
              </div>

              <div className="flex justify-between items-start mb-4 pr-16">
                <h3 className="text-lg font-bold text-white truncate">{project.name}</h3>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${project.status === 'In Progress' ? 'bg-blue-500/10 text-blue-400' : project.status === 'Review' ? 'bg-yellow-500/10 text-yellow-400' : 'bg-slate-500/10 text-slate-400'}`}>
                {project.status}
              </span>
              
              <div className="my-4">
                <div className="flex justify-between text-sm text-slate-400 mb-2"><span>Progress</span><span>{project.progress}%</span></div>
                <div className="w-full bg-slate-800 rounded-full h-2"><div className="bg-indigo-500 h-2 rounded-full transition-all duration-500" style={{ width: `${project.progress}%` }}></div></div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-slate-800/50 text-sm text-slate-400">
                <span>👥 {project.team} Members</span><span>📅 {project.dueDate}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Reusable Modal for Add & Edit */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10">
              <h3 className="text-xl font-bold text-white mb-4">{editId ? 'Edit Project' : 'Create New Project'}</h3>
              <form onSubmit={handleSave} className="space-y-4">
                <div><label className="block text-xs text-slate-400 mb-1">Project Name</label><input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" /></div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white">
                    <option value="Planning">Planning</option><option value="In Progress">In Progress</option><option value="Review">Review</option>
                  </select>
                </div>
                <div><label className="block text-xs text-slate-400 mb-1">Progress ({progress}%)</label><input type="range" min="0" max="100" value={progress} onChange={(e) => setProgress(e.target.value)} className="w-full accent-indigo-500 bg-slate-800 rounded-lg h-2 cursor-pointer" /></div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-2 rounded-xl">Cancel</button>
                  <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-xl">{editId ? 'Save Changes' : 'Create'}</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}