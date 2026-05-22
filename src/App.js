import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import app from './FirebaseConfig'; 

// Components & Pages (Make sure yeh files exist karti hon empty bhi)
import Login from './pages/Login'; 
import SidebarUI from './components/SidebarUI';
import Dashboard from './components/Dashboard';
// Skeletons for the pages from your list (inke empty files abhi niche batata hoon kese banane hein)
import ProjectList from './pages/projects/ProjectList';
import TaskList from './pages/tasks/TaskList';
import LeadList from './pages/leads/LeadList';
import InventoryView from './pages/inventory/InventoryView';
import PaymentsList from './pages/payments/PaymentsList';
import AdminPanel from './pages/admin/AdminPanel';
import SettingsPage from './pages/settings/SettingsPage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  
  // 4 Color Theme State (midnight slate, royal amethyst, emerald matrix, crimson dawn)
  const [theme, setTheme] = useState('midnight slate');

  // Mobile Sidebar State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const auth = getAuth(app);
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Theme Base Backgrounds
  const themeClasses = {
    'midnight slate': 'bg-[#020617] text-white',      
    'royal amethyst': 'bg-[#090514] text-white',   
    'emerald matrix': 'bg-[#020a05] text-white',     
    'crimson dawn': 'bg-[#0f0202] text-white',    
  };

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <Router>
      {/* Yeh div poori app ka theme control karega */}
      <div className={`min-h-screen flex font-sans transition-colors duration-500 ${themeClasses[theme]}`}>
        
        {/* Public Route */}
        <Routes>
          <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
        </Routes>

        {/* Protected CRM Layout */}
        {isAuthenticated && (
          <>
            {/* Sidebar (Mobile par hidden, Desktop par fixed) */}
            <SidebarUI 
              isOpen={isSidebarOpen} 
              setIsOpen={setIsSidebarOpen} 
              currentTheme={theme} 
              onChangeTheme={setTheme} 
            />

            {/* Main Content Area */}
            <div className={`flex-1 transition-all duration-300 md:ml-64 ${themeClasses[theme]}`}>
              <Routes>
                <Route 
                  path="/dashboard" 
                  element={<Dashboard currentTheme={theme} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />} 
                />
                <Route path="/projects" element={<ProjectList />} />
                <Route path="/tasks" element={<TaskList />} />
                <Route path="/leads" element={<LeadList />} />
                <Route path="/inventory" element={<InventoryView />} />
                <Route path="/payments" element={<PaymentsList />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/settings" element={<SettingsPage onChangeTheme={setTheme} currentTheme={theme} />} />
                
                {/* Default redirect inside app */}
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </div>
          </>
        )}

      </div>
    </Router>
  );
}

export default App;