import { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  deleteDoc, 
  doc,
} from 'firebase/firestore';
import { auth, db, signInWithGoogle } from '../lib/firebase';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trash2, 
  LogOut, 
  Mail, 
  User as UserIcon, 
  Calendar, 
  MessageSquare, 
  ShieldCheck,
  X,
  ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { GlassCard, Badge } from './ui';
import { ContactTable, Contact } from './ContactTable';
import { SEO } from './SEO';

export function AdminPortal() {
  const [user, setUser] = useState<User | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const ADMIN_EMAIL = ['imayubalam@gmail.com', 'alamayub85@gmail.com'];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser && ADMIN_EMAIL.includes(currentUser.email ?? '')) {
        // Fetch contacts
        const q = query(collection(db, 'contacts'), orderBy('createdAt', 'desc'));
        const unsubFirestore = onSnapshot(q, (snapshot) => {
          const docs = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          })) as Contact[];
          setContacts(docs);
          setLoading(false);
        }, (err) => {
            console.error(err);
            setError("Permission denied or error fetching contacts.");
            setLoading(false);
        });
        return () => unsubFirestore();
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setError(null);
    try {
      if (!import.meta.env.VITE_FIREBASE_API_KEY) {
        throw new Error("Firebase configuration is missing. Please check your environment variables.");
      }
      await signInWithGoogle();
    } catch (err: unknown) {
      console.error("Login detail:", err);
      const errorObj = err as { code?: string; message?: string };
      if (errorObj.code === 'auth/internal-error' || errorObj.message?.includes('Cross-Origin-Opener-Policy')) {
        setError("Sign-in failed due to browser restrictions. Please try opening the app in a new tab using the 'Open in New Tab' icon in the top right.");
      } else {
        setError(errorObj.message || "Login failed.");
      }
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setContacts([]);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      try {
        await deleteDoc(doc(db, 'contacts', id));
        if (selectedContact?.id === id) setSelectedContact(null);
      } catch (err) {
        setError("Failed to delete.");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!user || !ADMIN_EMAIL.includes(user.email ?? '')) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4 sm:p-6">
        <SEO title="Admin Access Control" noIndex={true} />
        <GlassCard className="max-w-md w-full p-6 sm:p-8 text-center border-indigo-500/20">
          <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="text-indigo-500" size={32} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight">Admin Portal</h1>
          <p className="text-neutral-400 mb-6 text-sm font-medium">
            This area is restricted. Please sign in with the administrator account to continue.
          </p>
          <button 
            onClick={handleLogin}
            className="w-full py-3 sm:py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-wider text-xs rounded-xl transition-all shadow-xl shadow-indigo-600/20"
          >
            Sign in with Google
          </button>
          {error && <p className="mt-4 text-red-500 text-sm font-bold">{error}</p>}
          <div className="mt-5">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={14} /> Back to Portfolio
            </Link>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-4 sm:p-6 md:p-10">
      <SEO title="Admin Control Center" noIndex={true} />
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <Badge variant="indigo">Admin</Badge>
              <span className="text-neutral-500 text-xs font-semibold uppercase tracking-wider">Control Center</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Contact Submissions</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <Link 
              to="/" 
              className="px-3.5 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-all text-xs font-semibold uppercase tracking-wider flex items-center gap-2 text-neutral-300 hover:text-white"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="hidden md:block text-right mr-3">
              <p className="text-sm font-bold">{user.displayName}</p>
              <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-semibold">{user.email}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-all group"
              title="Logout"
            >
              <LogOut size={18} className="text-neutral-400 group-hover:text-white transition-colors" />
            </button>
          </div>
        </header>

        {/* Info Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <GlassCard className="p-4 sm:p-6 border-indigo-500/10">
            <p className="text-neutral-500 text-xs font-semibold uppercase tracking-wider mb-1.5">Total Inquiries</p>
            <p className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums text-white">{contacts.length}</p>
          </GlassCard>
          
          <div className="lg:col-span-3 flex items-center bg-indigo-500/5 rounded-2xl border border-indigo-500/10 p-4 sm:p-6">
            <div>
              <p className="text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-1.5">System Status</p>
              <p className="text-xs sm:text-sm text-neutral-400 font-medium leading-relaxed max-w-xl">
                All messages are secured and stored in the cloud. You can search, sort by any field, or delete entries directly from the table below.
              </p>
            </div>
          </div>
        </div>

        {/* Specialized Contact Table */}
        <ContactTable 
          contacts={contacts} 
          onDelete={handleDelete}
          onSelect={setSelectedContact}
        />
      </div>

      {/* Message Modal */}
      <AnimatePresence>
        {selectedContact && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14, ease: "easeOut" }}
              onClick={() => setSelectedContact(null)}
              className="absolute inset-0 bg-neutral-950/85"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-neutral-900 border border-white/10 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl will-change-transform"
            >
              <div className="p-5 sm:p-6 md:p-8 border-b border-white/5">
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 bg-indigo-600 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shrink-0">
                      <UserIcon size={22} />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-white leading-tight tracking-tight">{selectedContact.name}</h2>
                      <p className="text-indigo-400 font-semibold text-xs sm:text-sm">{selectedContact.email}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedContact(null)} className="p-1.5 text-neutral-500 hover:text-white transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <div className="px-3 py-1.5 bg-white/5 rounded-lg flex items-center gap-2">
                    <Calendar size={13} className="text-neutral-500" />
                    <span className="text-xs font-semibold font-mono tabular-nums text-neutral-400 uppercase tracking-wider">
                      {selectedContact.createdAt?.toDate().toLocaleString()}
                    </span>
                  </div>
                  <div className="px-3 py-1.5 bg-indigo-500/10 rounded-lg flex items-center gap-2 border border-indigo-500/20">
                    <Badge variant="indigo" className="text-[10px] font-semibold">{selectedContact.projectType}</Badge>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 md:p-8 bg-black/20">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare size={16} className="text-indigo-500" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">The Message</span>
                </div>
                <div className="p-4 sm:p-5 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-sm sm:text-base text-neutral-200 leading-relaxed font-medium italic">
                    "{selectedContact.message}"
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-6 flex gap-3">
                <button 
                  onClick={() => handleDelete(selectedContact.id)}
                  className="flex-1 py-3 border border-red-500/20 text-red-500 hover:bg-red-500/5 transition-all rounded-xl font-semibold uppercase text-xs tracking-wider flex items-center justify-center gap-2"
                >
                  <Trash2 size={16} /> Delete
                </button>
                <a 
                  href={`mailto:${selectedContact.email}?subject=RE: ${selectedContact.projectType} Inquiry`}
                  className="flex-[2] py-3 bg-indigo-600 hover:bg-indigo-700 text-white transition-all rounded-xl font-semibold uppercase text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
                >
                  <Mail size={16} /> Reply via Email
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
