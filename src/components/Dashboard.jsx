import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard({ toggleSidebar, currentTheme }) {
  // Chart Data (Yeh baad mein real database se connect ho sakta hai)
  const chartData = [
    { name: 'Jan', users: 400 },
    { name: 'Feb', users: 800 },
    { name: 'Mar', users: 600 },
    { name: 'Apr', users: 1200 },
    { name: 'May', users: 1500 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen pb-10">
      {/* Pro Dashboard Header */}
      <header className="p-5 md:p-8 flex items-center justify-between sticky top-0 bg-inherit/90 backdrop-blur-md z-30 border-b border-slate-800/50">
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="md:hidden text-slate-300 hover:text-white focus:outline-none bg-slate-800 p-2 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Dashboard Overview</h1>
            <p className="text-xs md:text-sm text-slate-400 mt-1">Welcome back to your workspace.</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col text-right">
            <span className="text-sm font-bold text-white">NEXE Intern</span>
            <span className="text-xs text-indigo-400 font-medium uppercase tracking-wider">{currentTheme}</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/30 cursor-pointer hover:scale-105 transition-transform">
            NX
          </div>
        </div>
      </header>

      {/* Main Content */}
      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="p-5 md:p-8 space-y-8"
      >
        {/* Top Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Users', value: '1,245', icon: '👥', color: 'from-blue-500 to-cyan-400', trend: '+12%' },
            { label: 'Active Projects', value: '34', icon: '🚀', color: 'from-purple-500 to-pink-500', trend: '+5%' },
            { label: 'Revenue', value: '$8,400', icon: '💰', color: 'from-emerald-500 to-teal-400', trend: '+18%' },
            { label: 'Support Tickets', value: '12', icon: '🎫', color: 'from-amber-500 to-orange-400', trend: '-2%' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden group"
            >
              {/* Background Glow Effect */}
              <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${stat.color} rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500`}></div>
              
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl shadow-lg`}>
                  {stat.icon}
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trend.includes('+') ? 'text-emerald-400 bg-emerald-500/10' : 'text-red-400 bg-red-500/10'}`}>
                  {stat.trend}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-400">{stat.label}</p>
              <p className="text-3xl font-extrabold text-white mt-1">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Full Width Chart Section */}
        <motion.div variants={itemVariants} className="w-full bg-slate-900/60 backdrop-blur-xl p-6 rounded-3xl border border-slate-800 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-white">System Growth (2026)</h3>
            <select className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-lg px-3 py-1.5 focus:outline-none">
              <option>This Year</option>
              <option>Last 6 Months</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#818cf8' }}
                />
                <Area type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </motion.main>
    </div>
  );
}