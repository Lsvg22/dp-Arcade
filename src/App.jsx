import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Session from './pages/Session.jsx';
import Profile from './pages/Profile.jsx';
import { useRoute } from './lib/router.js';
import { findSession } from './sessions/index.js';

export default function App() {
  const [page, a, b] = useRoute();
  let screen;
  if (page === 'login') screen = <Login />;
  else if (page === 'profile') screen = <Profile />;
  else if (page === 'level' && findSession(a)) screen = <Session session={findSession(a)} gameId={b} />;
  else screen = <Home />;

  return (
    <div className="app">
      <Header />
      <main className="main">{screen}</main>
      <footer className="footer">Louann's Digital Platforms Arcade · ESSEC · Semester 2026</footer>
    </div>
  );
}
