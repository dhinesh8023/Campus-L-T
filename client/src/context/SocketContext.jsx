import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const SocketContext = createContext(null);

export function SocketProvider({ children }) {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem('clf_token');
    if (!user || !token) return;

    const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace('/api', '');
    const socket = io(apiBase, { auth: { token } });

    socket.on('notification:new', (payload) => {
      setUnreadCount((c) => c + 1);
      addToast(`${payload.title}: ${payload.message}`, payload.type === 'success' ? 'success' : 'info');
    });

    return () => {
      socket.disconnect();
    };
  }, [user, addToast]);

  return (
    <SocketContext.Provider value={{ unreadCount, setUnreadCount }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  return useContext(SocketContext);
}
