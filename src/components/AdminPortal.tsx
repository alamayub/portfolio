import { useState, useEffect } from 'react';
import {
  collection,
  query,
  orderBy,
  limit,
  onSnapshot,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import {
  auth,
  db,
  signInWithGoogle,
  OperationType,
  handleFirestoreError,
} from '../lib/firebase';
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
  ArrowLeft,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { GlassCard, Badge } from './ui';
import { ContactTable, Contact } from './ContactTable';
import { SEO } from './SEO';

const ADMIN_EMAILS = ['imayubalam@gmail.com', 'alamayub85@gmail.com'];

export function AdminPortal() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const isAdminUser = Boolean(
    user && user.emailVerified && ADMIN_EMAILS.includes(user.email ?? '')
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (!currentUser || !ADMIN_EMAILS.includes(currentUser.email ?? '')) {
        setContacts([]);
        setLoading(false);
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authReady || !isAdminUser) return;

    setLoading(true);
    setError(null);
    const path = 'contacts';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs.map((snapshotDoc) => ({
          id: snapshotDoc.id,
          ...snapshotDoc.data(),
        })) as Contact[];
        setContacts(docs);
        setLoading(false);
      },
      (err) => {
        setError('Permission denied or error fetching contacts.');
        setLoading(false);
        try {
          handleFirestoreError(err, OperationType.LIST, path);
        } catch {
          // Structured error already logged inside handleFirestoreError
        }
      }
    );

    return unsubscribe;
  }, [authReady, isAdminUser]);

  const handleLogin = async () => {
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      console.error('Login detail:', err);
      const errorObj = err as { code?: string; message?: string };
      if (
        errorObj.code === 'auth/internal-error' ||
        errorObj.message?.includes('Cross-Origin-Opener-Policy')
      ) {
        setError(
          "Sign-in failed due to browser restrictions. Please try opening the app in a new tab using the 'Open in New Tab' icon in the top right."
        );
      } else {
        setError(errorObj.message || 'Login failed.');
      }
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setContacts([]);
    setSelectedContact(null);
    setConfirmDeleteId(null);
  };

  const handleDelete = async (id: string) => {
    if (confirmDeleteId !== id) {
      setConfirmDeleteId(id);
      return;
    }
    setConfirmDeleteId(null);
    const path = `contacts/${id}`;
    try {
      await deleteDoc(doc(db, 'contacts', id));
      if (selectedContact?.id === id) setSelectedContact(null);
    } catch (err) {
      setError('Failed to delete message.');
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch {
        // Structured error already logged inside handleFirestoreError
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!user || !isAdminUser) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4 sm:p-6">
        <SEO title="Admin Access Control" noIndex={true} />
        <GlassCard className="max-w-md w-full p-6 sm:p-8 text-center border-zinc-800 bg-zinc-950">
          <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center mx-auto mb-5">
            <ShieldCheck className="text-indigo-400" size={26} />
          </div>
          <h1 className="font-display text-2xl font-semibold text-white mb-2 tracking-tight">
            Admin Portal
          </h1>
          <p className="text-zinc-400 mb-6 text-sm">
            {user && !isAdminUser
              ? `Signed in as ${user.email}, which does not have admin access.`
              : 'This area is restricted. Please sign in with the administrator Google account.'}
          </p>
          {user && !isAdminUser ? (
            <button
              onClick={handleLogout}
              className="w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-sm rounded-md transition-colors cursor-pointer"
            >
              Sign out & switch account
            </button>
          ) : (
            <button
              onClick={handleLogin}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm rounded-md transition-colors cursor-pointer"
            >
              Sign in with Google
            </button>
          )}
          {error && (
            <p className="mt-4 text-rose-400 text-xs font-medium">{error}</p>
          )}
          <div className="mt-5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={13} /> Back to Portfolio
            </Link>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-5 sm:p-8 md:p-10">
      <SEO title="Admin Control Center" noIndex={true} />
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-zinc-800">
          <div>
            <p className="text-xs text-zinc-500 mb-1">Admin · Control Center</p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
              Contact Submissions
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="px-3 py-1.5 border border-zinc-800 hover:border-zinc-600 rounded-md transition-colors text-xs font-medium flex items-center gap-1.5 text-zinc-300 hover:text-white"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="hidden md:block text-right mr-1">
              <p className="text-xs font-medium text-zinc-200">{user.displayName}</p>
              <p className="text-[11px] text-zinc-500">{user.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 border border-zinc-800 hover:border-zinc-600 rounded-md transition-colors text-zinc-400 hover:text-white cursor-pointer"
              title="Logout"
            >
              <LogOut size={15} />
            </button>
          </div>
        </header>

        {error && (
          <div className="mb-6 px-4 py-3 border border-rose-500/30 bg-rose-500/10 rounded-md text-xs text-rose-300">
            {error}
          </div>
        )}

        {/* Info Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 border-y border-zinc-800 divide-y md:divide-y-0 md:divide-x divide-zinc-800 mb-8">
          <div className="py-4 md:pr-6">
            <p className="text-xs text-zinc-500 mb-1">Total Inquiries</p>
            <p className="text-3xl font-semibold font-mono tabular-nums text-white">
              {contacts.length}
            </p>
          </div>

          <div className="md:col-span-3 py-4 md:pl-6 flex items-center">
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-2xl">
              Messages are stored securely in Firestore. Search, filter, inspect,
              or delete entries below. Click Delete twice to confirm removal.
            </p>
          </div>
        </div>

        {/* Contact Table */}
        <ContactTable
          contacts={contacts}
          onDelete={handleDelete}
          onSelect={(c) => {
            setConfirmDeleteId(null);
            setSelectedContact(c);
          }}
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
              transition={{ duration: 0.14, ease: 'easeOut' }}
              onClick={() => {
                setConfirmDeleteId(null);
                setSelectedContact(null);
              }}
              className="absolute inset-0 bg-neutral-950/85"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl will-change-transform"
            >
              <div className="p-5 sm:p-6 border-b border-zinc-800">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-zinc-300 shrink-0">
                      <UserIcon size={18} />
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-semibold text-white leading-tight">
                        {selectedContact.name}
                      </h2>
                      <p className="text-indigo-400 text-xs sm:text-sm">
                        {selectedContact.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setConfirmDeleteId(null);
                      setSelectedContact(null);
                    }}
                    className="p-1.5 text-zinc-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                    <Calendar size={13} className="text-zinc-500" />
                    {selectedContact.createdAt?.toDate().toLocaleString()}
                  </span>
                  <Badge variant="indigo" className="text-[11px]">
                    {selectedContact.projectType}
                  </Badge>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="inline-flex items-center gap-1.5 text-xs text-zinc-500 mb-2">
                  <MessageSquare size={13} />
                  Message
                </p>
                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed whitespace-pre-wrap">
                  {selectedContact.message}
                </p>
              </div>

              <div className="px-5 py-4 sm:px-6 border-t border-zinc-800 flex gap-3">
                <button
                  onClick={() => handleDelete(selectedContact.id)}
                  className="flex-1 py-2 border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 transition-colors rounded-md font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Trash2 size={14} />
                  {confirmDeleteId === selectedContact.id
                    ? 'Confirm Delete'
                    : 'Delete'}
                </button>
                <a
                  href={`mailto:${selectedContact.email}?subject=RE: ${selectedContact.projectType} Inquiry`}
                  className="flex-[2] py-2 bg-indigo-600 hover:bg-indigo-500 text-white transition-colors rounded-md font-medium text-xs flex items-center justify-center gap-1.5"
                >
                  <Mail size={14} /> Reply via Email
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
