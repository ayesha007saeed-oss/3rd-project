import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function AdminPanel() {
  const [users, setUsers] = useState([{ id: 1, name: 'Ayesha Saeed', email: 'ayesha@nexeflow.com', role: 'Super Admin', status: 'Active' }]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Viewer' });

  const handleAdd = (e) => {
    e.preventDefault();
    setUsers([{ ...newUser, id: Date.now(), status: 'Active' }, ...users]);
    setIsModalOpen(false); setNewUser({ name: '', email: '', role: 'Viewer' });
  };

  return (
    <div className="p-6 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white">System Users</h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-5 py-2.5 rounded-lg shadow-lg shadow-purple-500/25">+ Add User</button>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-800 overflow-x-auto shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead><tr className="bg-slate-800/30 text-slate-300 text-sm uppercase border-b border-slate-700"><th className="p-4">User Details</th><th className="p-4">Role</th><th className="p-4">Status</th><th className="p-4 text-right">Revoke Access</th></tr></thead>
          <tbody className="text-slate-300">
            <AnimatePresence>
              {users.map((user) => (
                <motion.tr key={user.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                  <td className="p-4"><p className="font-bold text-white">{user.name}</p><p className="text-xs text-slate-400">{user.email}</p></td>
                  <td className="p-4"><span className="px-2.5 py-1 rounded text-xs font-bold border bg-blue-500/10 text-blue-400 border-blue-500/30">{user.role}</span></td>
                  <td className="p-4 text-emerald-400 text-xs font-medium">{user.status}</td>
                  <td className="p-4 text-right"><button onClick={() => setUsers(users.filter(u => u.id !== user.id))} className="text-red-400 hover:text-red-300 font-medium">Revoke</button></td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Add User Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 relative z-10">
              <h3 className="text-xl font-bold text-white mb-4">Grant Access to User</h3>
              <form onSubmit={handleAdd} className="space-y-4">
                <input type="text" required placeholder="Full Name" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                <input type="email" required placeholder="Email Address" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                <select value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white">
                  <option value="Viewer">Viewer</option><option value="Editor">Editor</option><option value="Super Admin">Super Admin</option>
                </select>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-slate-800 text-white py-2 rounded-xl">Cancel</button>
                  <button type="submit" className="flex-1 bg-purple-600 hover:bg-purple-500 text-white py-2 rounded-xl">Add User</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}