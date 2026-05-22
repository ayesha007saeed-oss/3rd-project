import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function LeadList() {
  const [leads, setLeads] = useState([{ id: 1, name: 'Ali Khan', company: 'TechNova', email: 'ali@technova.pk', status: 'Hot Lead' }]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', company: '', email: '', status: 'New' });

  const handleAdd = (e) => {
    e.preventDefault();
    setLeads([{ ...newLead, id: Date.now() }, ...leads]);
    setIsModalOpen(false); setNewLead({ name: '', company: '', email: '', status: 'New' });
  };
  
  const handleDelete = (id) => setLeads(leads.filter(l => l.id !== id));

  return (
    <div className="p-6 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white">Lead Management</h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg shadow-[0_0_15px_rgba(79,70,229,0.4)] transition-all">+ Add Lead</button>
      </div>
      
      <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-800 overflow-x-auto shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead><tr className="bg-slate-800/50 text-slate-300 text-sm uppercase border-b border-slate-700"><th className="p-4">Name</th><th className="p-4">Company</th><th className="p-4">Email</th><th className="p-4">Status</th><th className="p-4 text-right">Actions</th></tr></thead>
          <tbody className="text-slate-300">
            <AnimatePresence>
              {leads.map((lead) => (
                <motion.tr key={lead.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                  <td className="p-4 text-white font-medium">{lead.name}</td><td className="p-4">{lead.company}</td><td className="p-4 text-indigo-400">{lead.email}</td>
                  <td className="p-4"><span className="bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded text-xs">{lead.status}</span></td>
                  <td className="p-4 text-right"><button onClick={() => handleDelete(lead.id)} className="text-red-400 hover:text-red-300 text-xl" title="Delete">🗑️</button></td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Add Lead Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 relative z-10">
              <h3 className="text-xl font-bold text-white mb-4">Add New Lead</h3>
              <form onSubmit={handleAdd} className="space-y-4">
                <input type="text" required placeholder="Name" value={newLead.name} onChange={e => setNewLead({...newLead, name: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                <input type="email" required placeholder="Email" value={newLead.email} onChange={e => setNewLead({...newLead, email: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                <input type="text" required placeholder="Company" value={newLead.company} onChange={e => setNewLead({...newLead, company: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                <select value={newLead.status} onChange={e => setNewLead({...newLead, status: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white">
                  <option value="New">New</option><option value="Hot Lead">Hot Lead</option><option value="Contacted">Contacted</option>
                </select>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-slate-800 text-white py-2 rounded-xl">Cancel</button>
                  <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded-xl">Save Lead</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}