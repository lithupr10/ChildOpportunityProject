import { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import { ViewState, Child } from './types';
import { INITIAL_CHILDREN } from './data';

export default function App() {
  const [view, setView] = useState<ViewState>('login');
  const [parentEmail, setParentEmail] = useState('');
  const [childrenList, setChildrenList] = useState<Child[]>(INITIAL_CHILDREN);

  const handleLoginSuccess = (email: string) => {
    setParentEmail(email);
    setView('dashboard');
  };

  const handleRegisterSuccess = (
    email: string,
    initialChildren: Omit<Child, 'id' | 'avatarColor'>[]
  ) => {
    // Generate full Child objects for newly onboarded kids
    const AVATAR_COLORS = [
      'bg-rose-100 text-rose-600 border-rose-200',
      'bg-sky-100 text-sky-600 border-sky-200',
      'bg-emerald-100 text-emerald-600 border-emerald-200',
      'bg-amber-100 text-amber-600 border-amber-200',
      'bg-purple-100 text-purple-600 border-purple-200',
    ];

    const mappedChildren: Child[] = initialChildren.map((ch, idx) => ({
      id: `child-reg-${Date.now()}-${idx}`,
      name: ch.name,
      age: ch.age,
      interests: ch.interests,
      avatarColor: AVATAR_COLORS[idx % AVATAR_COLORS.length]
    }));

    // Merge onboarded kids with defaults
    setChildrenList([...childrenList, ...mappedChildren]);
    setParentEmail(email);
    setView('dashboard');
  };

  const handleLogOut = () => {
    setView('login');
    setParentEmail('');
  };

  return (
    <main className="min-h-screen text-slate-800 antialiased" id="main-app-viewport">
      {view === 'login' && (
        <Login 
          onLoginSuccess={handleLoginSuccess} 
          onNavigate={(nextView) => setView(nextView)} 
        />
      )}
      
      {view === 'register' && (
        <Register 
          onRegisterSuccess={handleRegisterSuccess} 
          onNavigate={(nextView) => setView(nextView)} 
        />
      )}

      {view === 'dashboard' && (
        <Dashboard 
          parentEmail={parentEmail}
          initialChildrenList={childrenList}
          onLogOut={handleLogOut}
        />
      )}
    </main>
  );
}

