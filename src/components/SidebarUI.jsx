import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getAuth, signOut } from 'firebase/auth';

// Icons represent conceptual categories
const menuGroups = [
  {
    group: 'Main',
    items: [
      { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    ]
  },
  {
    group: 'Project Hub',
    items: [
      { path: '/projects', label: 'Projects', icon: '📁' },
      { path: '/tasks', label: 'Team Tasks', icon: '✅' },
    ]
  },
  {
    group: 'Client Relation',
    items: [
      { path: '/leads', label: 'Leads & Marketing', icon: '🎯' },
    ]
  },
  {
    group: 'Inventory',
    items: [
      { path: '/inventory', label: 'Inventory', icon: '📦' },
    ]
  },
  {
    group: 'Payments',
    items: [
      { path: '/payments', label: 'Payments History', icon: '💳' },
    ]
  },
  {
    group: 'System',
    items: [
      { path: '/admin', label: 'Admin Panel', icon: '🛡️' },
      { path: '/settings', label: 'Settings', icon: '⚙️' },
    ]
  }
];

export default function SidebarUI({ isOpen, setIsOpen, currentTheme }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(getAuth());
    navigate('/');
  };

  const sidebarVariants = {
    open: { x: 0 },
    closed: { x: '-100%' }
  };

  return (
    <>
      {/* Mobile Backdrop Overlay (agar sidebar khula ho) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed md:hidden inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <motion.aside
        initial="closed"
        animate={isOpen ? 'open' : (window.innerWidth < 768 ? 'closed' : 'open')}
        variants={sidebarVariants}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed left-0 top-0 h-screen w-64 bg-slate-950/90 backdrop-blur-xl border-r border-slate-800 z-50 flex flex-col md:translate-x-0"
      >
        {/* Logo & Close Button (on mobile) */}
        <div className="p-6 flex items-center justify-between border-b border-slate-800">
          <Link to="/dashboard" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="font-bold text-white text-xl">NX</span>
            </div>
            <span className="text-xl font-bold text-white whitespace-nowrap">NexeFlow CRM</span>
          </Link>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-slate-400 hover:text-white">
            ✖
          </button>
        </div>

        {/* Scrollable Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <div className="space-y-6">
            {menuGroups.map((group, groupIdx) => (
              <div key={groupIdx}>
                <p className="text-xs text-slate-500 mb-3 font-semibold uppercase tracking-wider pl-3">
                  {group.group}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => window.innerWidth < 768 && setIsOpen(false)} // Mobile par menu close
                      className={`group flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        location.pathname === item.path
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <span className="text-xl flex-shrink-0 opacity-80">{item.icon}</span>
                      <span className="whitespace-nowrap">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </nav>

        {/* User / Sign Out Area */}
        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full p-3.5 rounded-xl bg-slate-800/50 hover:bg-red-500/10 text-red-400 transition-colors"
          >
            <span className="text-xl flex-shrink-0">🚪</span>
            <span className="whitespace-nowrap font-medium">Log Out</span>
          </button>
        </div>
      </motion.aside>
    </>
  );
}