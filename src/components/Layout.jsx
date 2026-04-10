import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Sidebar from './Sidebar';
import Header from './Header';
export default function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const shouldReduceMotion = useReducedMotion();
    const transition = shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.55, ease: [0.16, 1, 0.3, 1] };
    const pageVariants = shouldReduceMotion
        ? {
            initial: { opacity: 1 },
            animate: { opacity: 1 },
            exit: { opacity: 1 },
        }
        : {
            initial: { opacity: 0, y: 10, filter: "blur(10px)" },
            animate: { opacity: 1, y: 0, filter: "blur(0px)" },
            exit: { opacity: 0, y: -8, filter: "blur(10px)" },
        };
    return (<div className="min-h-screen bg-app isolate flex lg:p-4 lg:gap-4">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)}/>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 lg:glass lg:rounded-3xl lg:overflow-hidden lg:supports-[backdrop-filter]:backdrop-saturate-200">
        <Header onMenuClick={() => setSidebarOpen(true)}/>
        <main className="flex-1 overflow-auto">
          <div className="mx-auto w-full max-w-[1440px] px-4 py-6 lg:px-8 lg:py-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={transition} style={{ willChange: 'transform, opacity, filter' }}>
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
      
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (<motion.div className="fixed inset-0 z-40 lg:hidden bg-foreground/15 backdrop-blur-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={transition} onClick={() => setSidebarOpen(false)} aria-hidden="true"/>)}
      </AnimatePresence>
    </div>);
}
