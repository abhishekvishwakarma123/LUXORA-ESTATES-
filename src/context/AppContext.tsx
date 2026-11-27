import React, { createContext, useContext, useEffect, useState } from 'react';
import { Agent, Property, UserAccount } from '../types/realEstate';

interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info';
}

interface AppContextValue {
  wishlist: string[];
  toggleWishlist: (propertyId: string, propertyTitle?: string) => void;
  isWishlisted: (propertyId: string) => boolean;
  user: UserAccount | null;
  loginUser: (account: UserAccount) => void;
  logoutUser: () => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  siteVisitModalOpen: boolean;
  siteVisitProperty: Property | null;
  openSiteVisitModal: (property?: Property | null) => void;
  closeSiteVisitModal: () => void;
  searchModalOpen: boolean;
  setSearchModalOpen: (open: boolean) => void;
  advisorModalAgent: Agent | null;
  setAdvisorModalAgent: (agent: Agent | null) => void;
  legalModalType: 'privacy' | 'terms' | null;
  setLegalModalType: (type: 'privacy' | 'terms' | null) => void;
  showToast: (text: string, tone?: 'success' | 'info') => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const WISHLIST_STORAGE_KEY = 'luxora_wishlist_v1';
const USER_STORAGE_KEY = 'luxora_user_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : ['prop-1', 'prop-4'];
    } catch {
      return ['prop-1', 'prop-4'];
    }
  });

  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [siteVisitModalOpen, setSiteVisitModalOpen] = useState(false);
  const [siteVisitProperty, setSiteVisitProperty] = useState<Property | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [advisorModalAgent, setAdvisorModalAgent] = useState<Agent | null>(null);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  const showToast = (text: string, tone: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const toggleWishlist = (propertyId: string, propertyTitle?: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(propertyId);
      const next = exists ? prev.filter((id) => id !== propertyId) : [...prev, propertyId];
      showToast(
        exists
          ? `Removed ${propertyTitle ?? 'residence'} from saved collection`
          : `Saved ${propertyTitle ?? 'residence'} to your collection`,
        exists ? 'info' : 'success'
      );
      return next;
    });
  };

  const isWishlisted = (propertyId: string) => wishlist.includes(propertyId);

  const loginUser = (account: UserAccount) => {
    setUser(account);
    setAuthModalOpen(false);
    showToast(`Welcome, ${account.name}`, 'success');
  };

  const logoutUser = () => {
    setUser(null);
    showToast('Signed out of LUXORA Private Portal', 'info');
  };

  const openSiteVisitModal = (property: Property | null = null) => {
    setSiteVisitProperty(property);
    setSiteVisitModalOpen(true);
  };

  const closeSiteVisitModal = () => {
    setSiteVisitModalOpen(false);
    setSiteVisitProperty(null);
  };

  return (
    <AppContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isWishlisted,
        user,
        loginUser,
        logoutUser,
        authModalOpen,
        setAuthModalOpen,
        siteVisitModalOpen,
        siteVisitProperty,
        openSiteVisitModal,
        closeSiteVisitModal,
        searchModalOpen,
        setSearchModalOpen,
        advisorModalAgent,
        setAdvisorModalAgent,
        legalModalType,
        setLegalModalType,
        showToast,
      }}
    >
      {children}

      {/* Non-intrusive toast notification stack */}
      <div
        aria-live="polite"
        className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-sm"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto bg-[#101C2C] text-white border border-[#C6A66B]/40 px-4 py-3 shadow-xl text-sm flex items-center gap-3"
          >
            <span
              className={`w-1.5 h-1.5 shrink-0 ${
                toast.tone === 'success' ? 'bg-[#C6A66B]' : 'bg-white/60'
              }`}
            />
            <span>{toast.text}</span>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
