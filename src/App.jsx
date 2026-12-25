import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToHash from './components/ScrollToHash'
import Header from './Layout/Header'
import Footer from './Layout/Footer'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'
import "./App.css";

export default function App() {
  const [loading, setLoading] = useState(true)
 
  useEffect(() => {
  document.documentElement.classList.add('dark');
  
  const timer = setTimeout(() => {
    setLoading(false);
  }, 1000);
  return () => clearTimeout(timer);
}, []);

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-dark z-50">
        <div className="text-center">
          <div className="relative w-24 h-24 mb-4 mx-auto">
            {/* Animación de carga con el logo o iniciales */}
            <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-primary">
              MP {/* Iniciales de "Mi Portafolio" */}
            </div>
          </div>
          <p className="text-light text-xl">Cargando...</p>
        </div>
      </div>
    );
  }
  return (
    <BrowserRouter>
      <ScrollToHash />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/proyecto/:projectId" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
