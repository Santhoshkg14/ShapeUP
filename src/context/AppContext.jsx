import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { readStorage, writeStorage, removeStorage, STORAGE_KEYS } from '../utils/storage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.USER, null));
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showBMIModal, setShowBMIModal] = useState(false);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const loginUser = useCallback(
    (profile) => {
      setUser(profile);
      writeStorage(STORAGE_KEYS.USER, profile);
      showToast(`Welcome back, ${profile.name.split(' ')[0]}!`);
    },
    [showToast]
  );

  const updateUser = useCallback((partial) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...partial };
      writeStorage(STORAGE_KEYS.USER, updated);
      const db = readStorage(STORAGE_KEYS.USERS_DB, {});
      if (db[updated.email]) {
        db[updated.email] = { ...db[updated.email], ...partial };
        writeStorage(STORAGE_KEYS.USERS_DB, db);
      }
      return updated;
    });
  }, []);

  const logoutUser = useCallback(() => {
    setUser(null);
    removeStorage(STORAGE_KEYS.USER);
    showToast('Signed out cleanly.', 'info');
  }, [showToast]);

  // Keep user state synced across tabs
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEYS.USER) {
        setUser(readStorage(STORAGE_KEYS.USER, null));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const value = {
    user,
    loginUser,
    updateUser,
    logoutUser,
    showBookingModal,
    openBookingModal: () => setShowBookingModal(true),
    closeBookingModal: () => setShowBookingModal(false),
    showBMIModal,
    openBMIModal: () => setShowBMIModal(true),
    closeBMIModal: () => setShowBMIModal(false),
    toasts,
    showToast,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
