import { useEffect } from 'react';
import Lenis from 'lenis';
import BackgroundMesh from './BackgroundMesh';
import Cursor from './Cursor';

export default function Layout({ children }) {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <>
      <BackgroundMesh />
      <Cursor />
      <main className="relative z-10">
        {children}
      </main>
    </>
  );
}