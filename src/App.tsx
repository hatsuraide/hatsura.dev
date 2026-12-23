import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router';
import { Footer } from './components/Footer.tsx';
import { NavBar } from './components/NavBar.tsx';
import { ToastProvider } from './components/Toast.tsx';
import { applyHead } from './lib/head.ts';
import { Contact } from './pages/Contact.tsx';
import { Hire } from './pages/Hire.tsx';
import { Home } from './pages/Home.tsx';
import { NotFound } from './pages/NotFound.tsx';
import { Projects } from './pages/Projects.tsx';

export function App() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => applyHead(pathname), [pathname]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: `key` re-runs this when the same link is clicked again
  useEffect(() => {
    if (navigationType === 'POP') return; // the browser restores the position itself
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
  }, [pathname, hash, key, navigationType]);

  return (
    <ToastProvider>
      <div className='min-h-screen flex flex-col'>
        <NavBar />
        <main className='flex-grow container mx-auto px-4 py-8'>
          <Routes>
            {['/', '/ja'].map(base => (
              <Route key={base} path={base}>
                <Route index element={<Home />} />
                <Route path='projects' element={<Projects />} />
                <Route path='hire' element={<Hire />} />
                <Route path='contact' element={<Contact />} />
              </Route>
            ))}
            <Route path='*' element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ToastProvider>
  );
}
