import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design Homepage UI', category: 'Design', completed: false },
    { id: 2, title: 'Setup Firebase Auth', category: 'Backend', completed: true },
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [category, setCategory] = useState('Design');

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    
    const newTask = {
      id: Date.now(),
      title: newTitle,
      category,
      completed: false
    };
    setTasks([newTask, ...tasks]);
    setNewTitle(''); // Reset input
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-8">Workspace Tasks</h2>

      {/* Interactive Quick Add Form */}
      <motion.form 
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        onSubmit={handleAddTask}
        className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 mb-8 flex flex-col md:flex-row gap-4 items-end"
      >
        <div className="flex-1 w-full">
          <label className="block text-xs text-slate-400 mb-1 ml-1">Task Title</label>
          <input 
            type="text" 
            required 
            value={newTitle} 
            onChange={(e) => setNewTitle(e.target.value)} 
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" 
            placeholder="What needs to be done?" 
          />
        </div>
        <div className="w-full md:w-48">
          <label className="block text-xs text-slate-400 mb-1 ml-1">Category</label>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
          >
            <option value="Design">Design</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Management">Management</option>
          </select>
        </div>
        <button type="submit" className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-2.5 rounded-xl text-sm transition-colors shadow-md">
          Add Task
        </button>
      </motion.form>

      {/* Task List Container with AnimatePresence for smooth deletions */}
      <div className="space-y-3">
        <AnimatePresence>
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              layout
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                task.completed ? 'bg-slate-900/30 border-slate-800/50' : 'bg-slate-900/80 border-slate-700 hover:border-indigo-500/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => toggleTask(task.id)}
                  className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors border ${
                    task.completed ? 'bg-indigo-500 border-indigo-500' : 'border-slate-500 hover:border-indigo-400'
                  }`}
                >
                  {task.completed && <span className="text-white text-sm">✓</span>}
                </button>
                <span className={`text-base font-medium ${task.completed ? 'text-slate-500 line-through' : 'text-white'}`}>
                  {task.title}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs px-3 py-1 bg-slate-800 text-slate-300 rounded-lg">
                  {task.category}
                </span>
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="text-slate-500 hover:text-red-400 transition-colors p-1"
                  title="Delete Task"
                >
                  🗑️
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}