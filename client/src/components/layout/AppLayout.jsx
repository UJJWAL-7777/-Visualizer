import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';

export default function AppLayout({ children, defaultSidebarOpen = false }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(defaultSidebarOpen);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fbfb] dark:bg-[#071015] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
      />
      <div className="flex flex-1">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <main className="flex-1 min-w-0 flex flex-col">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
