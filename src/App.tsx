import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap,
  CheckCircle,
  XCircle,
  School,
  Globe,
  Brain
} from 'lucide-react';
import EnergyLab from './components/EnergyLab';
import TransportLab from './components/TransportLab';
import AISimulator from './components/AISimulator';

const SCHOOL_NAME = '서울대학교사범대학부설여자중학교';
const TITLE_NAME = '기술·가정 ② [AI 시대의 기술과 인간 / 미래 기술] 통합 실습 포털';

export default function App() {
  // Main Unit Switcher: 'ai' | 'energy' | 'transport'
  const [currentUnit, setCurrentUnit] = useState<'ai' | 'energy' | 'transport'>('ai');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Global preferences
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Show toast utility
  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className={`min-h-screen flex flex-col bg-bg text-text transition-all duration-300 ${reducedMotion ? 'motion-reduce' : ''}`}>
      
      {/* Global Header */}
      <header className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-border px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue/10 rounded-2xl">
            <School className="text-blue w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold text-blue-dark tracking-widest uppercase block">
              {SCHOOL_NAME}
            </span>
            <h1 className="text-base sm:text-lg font-black text-text tracking-tight flex items-center gap-1.5">
              🎓 {TITLE_NAME}
            </h1>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setReducedMotion(!reducedMotion)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1 border cursor-pointer ${
              reducedMotion
                ? 'bg-blue/10 border-blue text-blue-dark'
                : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
            }`}
          >
            🏃 {reducedMotion ? '애니메이션 켜기' : '동작 줄이기'}
          </button>
          
          <button
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              showToast(soundEnabled ? '효과음이 꺼졌습니다.' : '효과음이 켜졌습니다.', 'success');
            }}
            className={`p-2 rounded-full transition-all border cursor-pointer ${
              soundEnabled
                ? 'bg-amber-100 border-amber-300 text-amber-700'
                : 'bg-white border-gray-200 text-gray-400 hover:bg-gray-50'
            }`}
            title="효과음 토글"
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>
        </div>
      </header>

      {/* Main Layout Area */}
      <div className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        
        {/* Main Unit Selection Hub */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-border shadow-md flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="text-blue w-5 h-5 animate-float" />
              <h2 className="text-xs sm:text-sm font-black text-text-light uppercase tracking-widest">
                학습 대단원 실습관 선택
              </h2>
            </div>
            <span className="text-[11px] font-black text-blue bg-blue/5 border border-blue/10 px-3 py-1 rounded-full">
              현재 위치: {currentUnit === 'ai' ? '🤖 AI 2차시 특강' : currentUnit === 'energy' ? '⚡ 1소단원' : '🚀 2소단원'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Unit AI Special (NEW) */}
            <button
              onClick={() => setCurrentUnit('ai')}
              className={`p-5 rounded-2xl border-2 text-left transition-all duration-300 flex items-start gap-3 cursor-pointer group relative overflow-hidden ${
                currentUnit === 'ai'
                  ? 'bg-gradient-to-br from-indigo-900/90 to-slate-900 border-cyan-400 text-white shadow-xl ring-4 ring-cyan-500/20 scale-[1.01]'
                  : 'bg-transparent border-gray-200 hover:border-indigo-400 hover:bg-indigo-50/20'
              }`}
            >
              <div className="p-3 bg-cyan-500/20 text-cyan-400 rounded-xl shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-cyan-400/30">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest block">⭐ 중2 기술 2차시</span>
                <h3 className="font-headline font-black text-sm sm:text-base mt-0.5">
                  🤖 AI 시대 기술과 인간
                </h3>
                <span className="text-[11px] opacity-80 font-semibold block mt-1 leading-relaxed">
                  [17개 슬라이드 완벽 시뮬레이터] AI 신경망·이중진자 카오스·맥락적 사고·3대 미래역량 탐구
                </span>
              </div>
            </button>

            {/* Unit 1: Energy */}
            <button
              onClick={() => setCurrentUnit('energy')}
              className={`p-5 rounded-2xl border-2 text-left transition-all duration-300 flex items-start gap-3 cursor-pointer group relative overflow-hidden ${
                currentUnit === 'energy'
                  ? 'bg-gradient-to-br from-emerald-50/70 to-teal-50/30 border-emerald-500 shadow-md ring-4 ring-emerald-100/30 scale-[1.01]'
                  : 'bg-transparent border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/10'
              }`}
            >
              <div className="p-3 bg-emerald-100 text-primary rounded-xl shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <Zap className="w-6 h-6 fill-current text-emerald-700" />
              </div>
              <div>
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest block">1소단원 학습관</span>
                <h3 className="font-headline font-black text-sm sm:text-base text-text mt-0.5">
                  ⚡ 에너지와 신재생
                </h3>
                <span className="text-[11px] text-text-light font-semibold block mt-1 leading-relaxed">
                  에너지 분류 체험 &amp; 물리적 변환 실험 &amp; 3대 신재생 발전소 조정실
                </span>
              </div>
            </button>

            {/* Unit 2: Transport */}
            <button
              onClick={() => setCurrentUnit('transport')}
              className={`p-5 rounded-2xl border-2 text-left transition-all duration-300 flex items-start gap-3 cursor-pointer group relative overflow-hidden ${
                currentUnit === 'transport'
                  ? 'bg-gradient-to-br from-purple-50/70 to-indigo-50/30 border-purple-500 shadow-md ring-4 ring-purple-100/30 scale-[1.01]'
                  : 'bg-transparent border-gray-200 hover:border-purple-300 hover:bg-purple-50/10'
              }`}
            >
              <div className="p-3 bg-purple-100 text-purple rounded-xl shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <span className="text-xl font-bold block leading-none">🚀</span>
              </div>
              <div>
                <span className="text-[10px] font-black text-purple-600 uppercase tracking-widest block">2소단원 학습관</span>
                <h3 className="font-headline font-black text-sm sm:text-base text-text mt-0.5">
                  🚀 수송 기술의 세계
                </h3>
                <span className="text-[11px] text-text-light font-semibold block mt-1 leading-relaxed">
                  수송 개념·시스템·역사 발달사 타임라인 &amp; 3가지 체험 실습실
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Selected Unit Panel */}
        <div className="flex-grow">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentUnit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentUnit === 'ai' ? (
                <AISimulator
                  soundEnabled={soundEnabled}
                  reducedMotion={reducedMotion}
                  showToast={showToast}
                />
              ) : currentUnit === 'energy' ? (
                <EnergyLab
                  soundEnabled={soundEnabled}
                  reducedMotion={reducedMotion}
                  showToast={showToast}
                />
              ) : (
                <TransportLab
                  soundEnabled={soundEnabled}
                  reducedMotion={reducedMotion}
                  showToast={showToast}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Global Toast Alert */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -80, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -80, scale: 0.9 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] pointer-events-none"
          >
            <div className={`px-6 py-3.5 rounded-full shadow-2xl text-white font-headline font-black flex items-center gap-3 border-2 ${
              toast.type === 'success' ? 'bg-emerald-600 border-emerald-300' : 'bg-red border-red-300'
            }`}>
              {toast.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
              <span>{toast.message}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Footer */}
      <footer className="w-full bg-white border-t border-border py-6 px-8 text-center text-xs font-bold text-text-light">
        © 2026 {SCHOOL_NAME} 기술교과실 • 에너지 & 수송 기술 통합 교육 시뮬레이터 포털
      </footer>
    </div>
  );
}
