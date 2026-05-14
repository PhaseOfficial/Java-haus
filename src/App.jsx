import { Routes, Route, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Collection from "./pages/Collection";
import ProductDetail from "./pages/ProductDetail";
import Profile from "./pages/Profile";
import Voice from "./pages/Voice";
import Header from "./components/common/Header";
import BottomNav from "./components/common/BottomNav";
import Footer from "./components/common/Footer";
import CookieConsent from "./components/Cookies";
import { useEffect } from "react";
import TagManager from "react-gtm-module";
import { setupGlobalClickSound } from "./utils/audio";

const tagManagerArgs = {
  gtmId: "GTM-PKXK7LPV",
};

TagManager.initialize(tagManagerArgs);

const App = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const cleanup = setupGlobalClickSound();
    return cleanup;
  }, []);

  return (
    <div className="bg-background min-h-screen font-body-md selection:bg-primary selection:text-white relative">
      {/* Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      {/* Floating Global Motifs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0] 
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] -left-10 text-primary/5 select-none"
        >
          <span className="material-symbols-outlined text-[300px]" style={{ fontVariationSettings: "'FILL' 1" }}>eco</span>
        </motion.div>
        <motion.div 
          animate={{ 
            y: [0, 30, 0],
            rotate: [0, -10, 0] 
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[10%] -right-20 text-tertiary/5 select-none"
        >
          <span className="material-symbols-outlined text-[400px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
        </motion.div>
      </div>

      <Header />
      
      <main className="min-h-screen relative z-10">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/voice" element={<Voice />} />
            
            <Route
              path="*"
              element={
                <div className="text-center mt-40 text-2xl font-headline-lg text-primary uppercase tracking-widest">
                  404 - Piece Not Found
                </div>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      <BottomNav />
      <CookieConsent />
    </div>
  );
};

export default App;
