import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { MainLayout } from './components/MainLayout';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  console.log({isLoggedIn})

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return <MainLayout />;
}
