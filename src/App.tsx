/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Cpu, 
  Layout, 
  Palette, 
  Zap, 
  Code2, 
  FolderTree, 
  Info,
  Copy,
  Check
} from 'lucide-react';
import { SLIDES, TECH_DATA } from './constants';
import { Slide, TechInfo } from './types';

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [copied, setCopied] = useState(false);

  const nextSlide = () => {
    if (currentSlideIndex < SLIDES.length - 1) {
      setDirection(1);
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setDirection(-1);
      setCurrentSlideIndex(currentSlideIndex - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex]);

  const currentSlide = SLIDES[currentSlideIndex];

  const copyJson = () => {
    const json = {
      guia_localizacion_ia: {
        objetivo: "Resolución rápida de problemas frontend y ubicación de componentes",
        tecnologias: Object.values(TECH_DATA).map(t => ({
          tech: t.name,
          ui_path: t.uiPath,
          logic_bridge: t.logicBridge,
          theme_path: t.themePath
        }))
      }
    };
    navigator.clipboard.writeText(JSON.stringify(json, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-emerald-500/30 overflow-hidden flex flex-col">
      {/* Progress Bar */}
      <div className="h-1 bg-zinc-800 w-full fixed top-0 z-50">
        <motion.div 
          className="h-full bg-emerald-500"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlideIndex + 1) / SLIDES.length) * 100}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      </div>

      {/* Navigation Header */}
      <header className="p-6 flex justify-between items-center border-b border-white/5 backdrop-blur-md bg-black/20 z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Cpu size={18} className="text-black" />
          </div>
          <span className="font-mono text-xs tracking-widest uppercase opacity-50">Architecture Map v1.0</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs opacity-40">{currentSlideIndex + 1} / {SLIDES.length}</span>
          <div className="flex gap-2">
            <button 
              onClick={prevSlide}
              disabled={currentSlideIndex === 0}
              className="p-2 rounded-full hover:bg-white/5 disabled:opacity-20 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextSlide}
              disabled={currentSlideIndex === SLIDES.length - 1}
              className="p-2 rounded-full hover:bg-white/5 disabled:opacity-20 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide.id}
            custom={direction}
            initial={{ x: direction > 0 ? 1000 : -1000, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction > 0 ? -1000 : 1000, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="absolute inset-0 p-8 md:p-16 flex flex-col justify-center max-w-7xl mx-auto"
          >
            {currentSlide.type === 'intro' && (
              <div className="space-y-8">
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-6xl md:text-8xl font-bold tracking-tighter leading-none"
                >
                  {currentSlide.title}
                </motion.h1>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-xl md:text-2xl text-zinc-400 max-w-2xl font-light leading-relaxed"
                >
                  {currentSlide.content}
                </motion.p>
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="pt-8 flex gap-4"
                >
                  <button 
                    onClick={nextSlide}
                    className="px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-emerald-400 transition-colors flex items-center gap-2"
                  >
                    Empezar Recorrido <ChevronRight size={18} />
                  </button>
                </motion.div>
              </div>
            )}

            {currentSlide.type === 'tech' && currentSlide.tech && (
              <TechSlide tech={currentSlide.tech} />
            )}

            {currentSlide.type === 'summary' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h2 className="text-5xl font-bold tracking-tight">{currentSlide.title}</h2>
                  <p className="text-zinc-400 text-lg leading-relaxed">
                    {currentSlide.content}
                  </p>
                  <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl space-y-4">
                    <div className="flex items-center gap-3 text-emerald-400">
                      <Info size={20} />
                      <span className="font-semibold">¿Cómo usarlo?</span>
                    </div>
                    <p className="text-sm text-zinc-300">
                      Copia este JSON y pégalo en el prompt de tu IA (Claude, ChatGPT, Gemini) antes de pedirle que genere código. Esto asegurará que los archivos se ubiquen correctamente en tu proyecto.
                    </p>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                  <div className="relative bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden">
                    <div className="flex justify-between items-center p-4 border-b border-white/5 bg-black/20">
                      <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">ai_localization_guide.json</span>
                      <button 
                        onClick={copyJson}
                        className="flex items-center gap-2 text-xs font-medium hover:text-emerald-400 transition-colors"
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? 'Copiado' : 'Copiar JSON'}
                      </button>
                    </div>
                    <pre className="p-6 font-mono text-sm text-emerald-400/80 overflow-x-auto max-h-[400px]">
                      {JSON.stringify({
                        guia_localizacion_ia: {
                          objetivo: "Resolución rápida de problemas frontend y ubicación de componentes",
                          tecnologias: Object.values(TECH_DATA).map(t => ({
                            tech: t.name,
                            ui_path: t.uiPath,
                            logic_bridge: t.logicBridge,
                            theme_path: t.themePath
                          }))
                        }
                      }, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="p-6 border-t border-white/5 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-zinc-600 font-mono">
        <div>© 2026 Frontend Architecture Map</div>
        <div className="hidden md:block">Usa las flechas del teclado para navegar</div>
        <div>Built for AI-Driven Design</div>
      </footer>
    </div>
  );
}

function TechSlide({ tech }: { tech: TechInfo }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 h-full items-start">
      {/* Left Column: Info */}
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-widest uppercase text-zinc-400">
              {tech.company}
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <h2 className="text-6xl font-bold tracking-tighter" style={{ color: tech.color }}>
            {tech.name}
          </h2>
        </div>

        <p className="text-xl text-zinc-300 font-light leading-relaxed italic border-l-2 border-white/10 pl-6">
          "{tech.introduction}"
        </p>

        <div className="grid grid-cols-1 gap-4">
          <InfoCard 
            icon={<Layout size={18} />} 
            title="¿Dónde vive el diseño?" 
            content={tech.uiPath} 
            color={tech.color}
          />
          <InfoCard 
            icon={<Zap size={18} />} 
            title="Conexión con Lógica" 
            content={tech.logicBridge} 
            color={tech.color}
          />
          <InfoCard 
            icon={<Palette size={18} />} 
            title="Temas y Estilos" 
            content={tech.themePath} 
            color={tech.color}
          />
        </div>

        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-widest">
            <Code2 size={14} /> Tip IA
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            {tech.aiTip}
          </p>
        </div>
      </div>

      {/* Right Column: Structure */}
      <div className="lg:col-span-7 h-full flex flex-col">
        <div className="flex-1 bg-zinc-900/50 border border-white/5 rounded-3xl p-8 overflow-hidden relative group">
          <div className="absolute top-6 right-8 text-zinc-700">
            <FolderTree size={40} />
          </div>
          
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-500">Arquitectura Recomendada</h3>
              <p className="text-lg font-medium text-white">{tech.architecture}</p>
            </div>

            <div className="h-px bg-white/5" />

            <div className="space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-500">Estructura de Carpetas</h3>
              <pre className="font-mono text-sm text-zinc-400 leading-relaxed overflow-x-auto">
                {tech.structure}
              </pre>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-br from-transparent to-white/5 rounded-tl-full -mr-32 -mb-32" />
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, title, content, color }: { icon: React.ReactNode, title: string, content: string, color: string }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group">
      <div className="mt-1 p-2 rounded-lg bg-white/5 text-zinc-400 group-hover:text-white transition-colors" style={{ color: color }}>
        {icon}
      </div>
      <div>
        <h4 className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1">{title}</h4>
        <p className="text-sm font-medium text-zinc-200">{content}</p>
      </div>
    </div>
  );
}
