import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { motion, AnimatePresence } from 'framer-motion';
import app from '../FirebaseConfig'; 

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const auth = getAuth(app);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    }
  };

  return (
    // w-full se yeh ab bilkul screen ke center mein aayega
    <div className="w-full min-h-screen flex items-center justify-center bg-[#020617] px-4 overflow-hidden relative">
      
      {/* Background Animations */}
      <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }} transition={{ duration: 10, repeat: Infinity }} className="absolute top-10 left-10 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <motion.div animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0] }} transition={{ duration: 12, repeat: Infinity }} className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Main Form - Wapas max-w-md kar diya hai taake standard size rahay */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-md w-full bg-slate-900/40 backdrop-blur-2xl p-8 rounded-3xl shadow-[0_0_50px_-12px_rgba(99,102,241,0.3)] border border-slate-800/50 z-10"
      >
        <div className="text-center mb-8">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: "spring" }} className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-2xl">NX</span>
          </motion.div>
          <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            NexeFlow
          </h2>
          <p className="mt-2 text-sm text-slate-400">Pro Task Management Workspace</p>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-6 p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg text-center">
            {error}
          </motion.div>
        )}

        <div className="flex bg-slate-800/50 p-1 rounded-xl mb-8 relative">
          <motion.div layout className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-indigo-600 rounded-lg shadow-md" initial={false} animate={{ left: isLogin ? "4px" : "calc(50% + 2px)" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} />
          <button onClick={() => { setIsLogin(true); setError(''); }} className={`flex-1 py-2 text-sm font-semibold z-10 transition-colors ${isLogin ? 'text-white' : 'text-slate-400'}`}>Login</button>
          <button onClick={() => { setIsLogin(false); setError(''); }} className={`flex-1 py-2 text-sm font-semibold z-10 transition-colors ${!isLogin ? 'text-white' : 'text-slate-400'}`}>Sign Up</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode='wait'>
            {!isLogin && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-5 py-3.5 rounded-xl bg-slate-950/50 border border-slate-700/50 text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="Full Name" />
              </motion.div>
            )}
          </AnimatePresence>

          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-3.5 rounded-xl bg-slate-950/50 border border-slate-700/50 text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="Email Address" />
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-5 py-3.5 rounded-xl bg-slate-950/50 border border-slate-700/50 text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="Password" />

          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full py-3.5 mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-indigo-500/25 transition-all">
            {isLogin ? 'Access Workspace' : 'Create Account'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}