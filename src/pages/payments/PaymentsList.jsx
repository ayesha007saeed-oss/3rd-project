import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function PaymentsList() {
  const [payments, setPayments] = useState([{ id: 1, txn: 'TXN-98231', client: 'TechNova', amount: 'Rs. 450,000', status: 'Completed', method: 'Bank Transfer' }]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPay, setNewPay] = useState({ client: '', amount: '', status: 'Completed', method: 'Bank Transfer' });

  const handleAdd = (e) => {
    e.preventDefault();
    setPayments([{ ...newPay, id: Date.now(), txn: `TXN-${Math.floor(10000 + Math.random() * 90000)}` }, ...payments]);
    setIsModalOpen(false); setNewPay({ client: '', amount: '', status: 'Completed', method: 'Bank Transfer' });
  };

  return (
    <div className="p-6 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white">Payments History</h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg shadow-[0_0_15px_rgba(79,70,229,0.4)] transition-all">+ Log Payment</button>
      </div>
      
      <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-800 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead><tr className="bg-slate-800/50 text-slate-300 text-sm uppercase border-b border-slate-700"><th className="p-4">TXN ID</th><th className="p-4">Client</th><th className="p-4">Method</th><th className="p-4">Amount</th><th className="p-4">Status</th><th className="p-4 text-right">Delete</th></tr></thead>
          <tbody className="text-slate-300">
            <AnimatePresence>
              {payments.map((p) => (
                <motion.tr key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-b border-slate-800/50">
                  <td className="p-4 text-indigo-400 font-medium">{p.txn}</td><td className="p-4 text-white">{p.client}</td><td className="p-4">{p.method}</td><td className="p-4 font-bold text-white">{p.amount}</td>
                  <td className="p-4"><span className={`px-2 py-1 rounded text-xs border ${p.status === 'Completed' ? 'text-emerald-400 bg-emerald-500/10' : 'text-blue-400 bg-blue-500/10'}`}>{p.status}</span></td>
                  <td className="p-4 text-right"><button onClick={() => setPayments(payments.filter(item => item.id !== p.id))} className="text-red-400 hover:text-red-300 text-xl">🗑️</button></td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Add Payment Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 relative z-10">
              <h3 className="text-xl font-bold text-white mb-4">Log New Payment</h3>
              <form onSubmit={handleAdd} className="space-y-4">
                <input type="text" required placeholder="Client Name" value={newPay.client} onChange={e => setNewPay({...newPay, client: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                <input type="text" required placeholder="Amount (e.g. Rs. 50,000)" value={newPay.amount} onChange={e => setNewPay({...newPay, amount: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                <div className="flex gap-4">
                  <select value={newPay.method} onChange={e => setNewPay({...newPay, method: e.target.value})} className="w-1/2 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white">
                    <option value="Bank Transfer">Bank Transfer</option><option value="Credit Card">Credit Card</option><option value="Cash">Cash</option>
                  </select>
                  <select value={newPay.status} onChange={e => setNewPay({...newPay, status: e.target.value})} className="w-1/2 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white">
                    <option value="Completed">Completed</option><option value="Pending">Pending</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-slate-800 text-white py-2 rounded-xl">Cancel</button>
                  <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded-xl">Save Payment</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}