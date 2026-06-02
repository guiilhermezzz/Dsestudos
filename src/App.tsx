// =============================================
// DSestudos — App principal
// Roteamento simulado entre telas com useState
// Gerenciamento de tema dark/light
// =============================================

import { useState, useEffect } from 'react';
import { Screen, User } from './types';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import DashboardScreen from './screens/DashboardScreen';
import ProfileScreen from './screens/ProfileScreen';
import SupportScreen from './screens/SupportScreen';

interface RegisteredUser extends User {
  password: string;
}

const LOCAL_STORAGE_USERS_KEY = 'dsestudos-registered-users';
const LOCAL_STORAGE_CURRENT_USER_KEY = 'dsestudos-current-user';

const INITIAL_USERS: RegisteredUser[] = [
  {
    id: 'user-001',
    name: 'Daniel Silva',
    email: 'daniel@dsestudos.com',
    bio: 'Estudante apaixonado por tecnologia e inovação.',
    password: '123456',
  },
];

export default function App() {
  // ─── Estado de tema ────────────────────────────────────────────────────────
  const [darkMode, setDarkMode] = useState(() => {
    // Persiste a preferência do usuário em localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('dsestudos-theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Aplica/remove classe .dark no <html> para o Tailwind CSS v4
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('dsestudos-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  // ─── Estado de navegação ───────────────────────────────────────────────────
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [user, setUser] = useState<User | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>(INITIAL_USERS);

  const navigate = (screen: Screen) => {
    setCurrentScreen(screen);
    // Scroll para o topo ao navegar entre telas
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const stored = localStorage.getItem(LOCAL_STORAGE_USERS_KEY);
    if (stored) {
      try {
        setRegisteredUsers(JSON.parse(stored));
      } catch {
        setRegisteredUsers(INITIAL_USERS);
        localStorage.setItem(LOCAL_STORAGE_USERS_KEY, JSON.stringify(INITIAL_USERS));
      }
    } else {
      setRegisteredUsers(INITIAL_USERS);
      localStorage.setItem(LOCAL_STORAGE_USERS_KEY, JSON.stringify(INITIAL_USERS));
    }

    const storedUser = localStorage.getItem(LOCAL_STORAGE_CURRENT_USER_KEY);
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem(LOCAL_STORAGE_CURRENT_USER_KEY);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(LOCAL_STORAGE_USERS_KEY, JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  

  const handleLogout = () => {
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(LOCAL_STORAGE_CURRENT_USER_KEY);
    }
    navigate('login');
  };

  // ─── Roteamento ────────────────────────────────────────────────────────────
  const sharedProps = {
    darkMode,
    onToggleTheme: toggleTheme,
    onNavigate: navigate,
  };

  switch (currentScreen) {
    case 'login':
      return (
        <LoginScreen
          {...sharedProps}
          onSetUser={setUser}
        />
      );

    case 'register':
      return (
        <RegisterScreen
          {...sharedProps}
          onSetUser={setUser}
        />
      );

    case 'forgot-password':
      return (
        <ForgotPasswordScreen
          {...sharedProps}
        />
      );

    case 'dashboard':
      if (!user) return <LoginScreen {...sharedProps} onSetUser={setUser} />;
      return (
        <DashboardScreen
          {...sharedProps}
          user={user}
          onLogout={handleLogout}
        />
      );

    case 'profile':
      if (!user) return <LoginScreen {...sharedProps} onSetUser={setUser} />;
      return (
        <ProfileScreen
          {...sharedProps}
          user={user}
          onUpdateUser={setUser}
        />
      );

    case 'support':
      if (!user) return <LoginScreen {...sharedProps} onSetUser={setUser} />;
      return (
        <SupportScreen
          {...sharedProps}
          userEmail={user.email}
        />
      );

    default:
      return (
        <LoginScreen
          {...sharedProps}
          onSetUser={setUser}
        />
      );
  }
}
