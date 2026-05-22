import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function InventoryView() {
  const [inventory, setInventory] = useState([{ id: 1, item: 'MacBook Pro M3', sku: 'LAP-001', stock: 45, status: 'In Stock', price: 'Rs. 550,000' }]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newItem, setNewItem] = useState({ item: '', sku: '', stock: 0, price: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    const status = newItem.stock == 0 ? 'Out of Stock' : newItem.stock < 10 ? 'Low Stock' : 'In Stock';
    setInventory([{ ...newItem, id: Date.now(), status }, ...inventory]);
    setIsModalOpen(false); setNewItem({ item: '', sku: '', stock: 0, price: '' });
  };
  
  const handleDelete = (id) => setInventory(inventory.filter(i => i.id !== id));

  return (
    <div className="p-6 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white">Inventory</h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg shadow-[0_0_15px_rgba(79,70,229,0.4)] transition-all">+ Add Item</button>
      </div>
      
      <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-800 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead><tr className="bg-slate-800/50 text-slate-300 text-sm uppercase border-b border-slate-700"><th className="p-4">Item Name</th><th className="p-4">SKU</th><th className="p-4">Price</th><th className="p-4">Stock</th><th className="p-4">Status</th><th className="p-4 text-right">Actions</th></tr></thead>
          <tbody className="text-slate-300">
            <AnimatePresence>
              {inventory.map((prod) => (
                <motion.tr key={prod.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-b border-slate-800/50">
                  <td className="p-4 text-white font-medium">{prod.item}</td><td className="p-4 text-slate-400">{prod.sku}</td><td className="p-4">{prod.price}</td><td className="p-4 font-bold text-white">{prod.stock}</td>
                  <td className="p-4"><span className={`px-2 py-1 rounded text-xs border ${prod.status === 'In Stock' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : prod.status === 'Out of Stock' ? 'text-red-400 bg-red-500/10 border-red-500/20' : 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'}`}>{prod.status}</span></td>
                  <td className="p-4 text-right"><button onClick={() => handleDelete(prod.id)} className="text-red-400 hover:text-red-300 text-xl" title="Delete">🗑️</button></td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Add Item Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 relative z-10">
              <h3 className="text-xl font-bold text-white mb-4">Add Inventory Item</h3>
              <form onSubmit={handleAdd} className="space-y-4">
                <input type="text" required placeholder="Item Name" value={newItem.item} onChange={e => setNewItem({...newItem, item: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                <input type="text" required placeholder="SKU Code" value={newItem.sku} onChange={e => setNewItem({...newItem, sku: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                <div className="flex gap-4">
                  <input type="number" required placeholder="Stock" value={newItem.stock} onChange={e => setNewItem({...newItem, stock: e.target.value})} className="w-1/2 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                  <input type="text" required placeholder="Price (e.g. Rs. 500)" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} className="w-1/2 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white" />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-slate-800 text-white py-2 rounded-xl">Cancel</button>
                  <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded-xl">Save Item</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}