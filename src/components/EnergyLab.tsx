import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Sparkles,
  Zap,
  HelpCircle,
  Play,
  Square,
  Award,
  RefreshCw,
  CheckCircle,
  XCircle,
  ArrowRight,
  Info,
  Sun,
  Wind,
  BatteryCharging,
  Flame
} from 'lucide-react';
import { ENERGY_TYPE_DETAILS, MATCH_ITEMS, ENERGY_CHAINS, RENEWABLE_OPTIONS, QUIZ_QUESTIONS } from '../constants';
import { EnergyType, MatchItem, EnergyChain, RenewableOption, QuizQuestion } from '../types';

interface EnergyLabProps {
  soundEnabled: boolean;
  reducedMotion: boolean;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export default function EnergyLab({ soundEnabled, reducedMotion, showToast }: EnergyLabProps) {
  const [activeTab, setActiveTab] = useState<'forms' | 'conversion' | 'renewable' | 'quiz'>('forms');

  return (
    <div className="flex flex-col gap-6">
      {/* Sub Navigation */}
      <nav className="flex flex-wrap gap-2 p-1.5 bg-white rounded-2xl shadow-sm border border-border">
        {[
          { id: 'forms', label: '🧩 1. 에너지 형태 분류', color: 'border-primary text-primary bg-primary/5' },
          { id: 'conversion', label: '⚙️ 2. 에너지 변환 실험실', color: 'border-blue text-blue bg-blue/5' },
          { id: 'renewable', label: '🔬 3. 신재생 에너지 조정소', color: 'border-teal text-teal bg-teal/5' },
          { id: 'quiz', label: '🏆 4. 개념 정복 퀴즈', color: 'border-accent text-accent bg-accent/5' }
        ].map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 min-w-[160px] py-3.5 px-4 rounded-xl font-headline font-black text-sm transition-all duration-300 border-2 text-center min-h-[44px] cursor-pointer ${
                isSelected
                  ? 'bg-white border-current shadow-md scale-[1.02]'
                  : 'bg-transparent border-transparent text-text-light hover:text-text hover:bg-gray-50'
              } ${tab.id === 'forms' ? 'text-primary' : tab.id === 'conversion' ? 'text-blue' : tab.id === 'renewable' ? 'text-teal' : 'text-accent'}`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Tab Contents */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-border shadow-md relative min-h-[500px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="h-full"
          >
            {activeTab === 'forms' && <ActivityForms showToast={showToast} soundEnabled={soundEnabled} />}
            {activeTab === 'conversion' && <ActivityConversion showToast={showToast} soundEnabled={soundEnabled} reducedMotion={reducedMotion} />}
            {activeTab === 'renewable' && <ActivityRenewable showToast={showToast} soundEnabled={soundEnabled} />}
            {activeTab === 'quiz' && <ActivityQuiz showToast={showToast} soundEnabled={soundEnabled} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ==========================================================================
   Activity 1: 에너지 형태 분류 게임 (Forms Matching Game)
   ========================================================================== */
function ActivityForms({ showToast, soundEnabled }: { showToast: any; soundEnabled: boolean }) {
  const [selectedItem, setSelectedItem] = useState<MatchItem | null>(null);
  const [matchedItems, setMatchedItems] = useState<Record<number, boolean>>({});
  const [wrongSelection, setWrongSelection] = useState<number | null>(null);

  const playSound = (isCorrect: boolean) => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (isCorrect) {
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2); // G5
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, audioCtx.currentTime); // A3
        osc.frequency.setValueAtTime(147, audioCtx.currentTime + 0.15); // D3
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.35);
      }
    } catch (e) {}
  };

  const handleItemSelect = (item: MatchItem) => {
    if (matchedItems[item.id]) return;
    setSelectedItem(item);
  };

  const handleBucketSelect = (targetType: EnergyType) => {
    if (!selectedItem) {
      showToast('먼저 분류할 왼쪽 예시 카드를 하나 선택해 주세요!', 'error');
      return;
    }

    if (selectedItem.energyType === targetType) {
      setMatchedItems((prev) => ({ ...prev, [selectedItem.id]: true }));
      playSound(true);
      showToast(`정답입니다! ${selectedItem.name} ➔ ${ENERGY_TYPE_DETAILS[targetType].name}`, 'success');
      setSelectedItem(null);
    } else {
      playSound(false);
      setWrongSelection(selectedItem.id);
      showToast(`앗, 틀렸습니다! ${selectedItem.name}은(는) ${ENERGY_TYPE_DETAILS[targetType].name}가 아닙니다. 다시 관찰해 보세요!`, 'error');
      setTimeout(() => setWrongSelection(null), 600);
    }
  };

  const handleReset = () => {
    setMatchedItems({});
    setSelectedItem(null);
    showToast('매칭 게임이 초기화되었습니다. 처음부터 다시 도전!', 'success');
  };

  const allMatched = MATCH_ITEMS.every((item) => matchedItems[item.id]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-black text-primary-dark mb-1">🧩 에너지 형태 분류하기</h3>
          <p className="text-sm font-medium text-text-light leading-relaxed max-w-2xl">
            왼쪽의 **실생활 사물/현상 카드**를 클릭한 다음, 그것이 속한 오른쪽의 **에너지 저장통**을 클릭하여 안전하게 분류해 주세요!
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl text-xs font-black tracking-wider uppercase transition-colors shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> 초기화
        </button>
      </div>

      {allMatched ? (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-emerald-50 border-4 border-emerald-400 p-8 rounded-3xl text-center flex flex-col items-center gap-4 my-6"
        >
          <span className="text-6xl animate-bounce">🏆</span>
          <h4 className="text-3xl font-black text-emerald-800">에너지 분류 대성공!</h4>
          <p className="text-emerald-700 font-semibold max-w-md leading-relaxed">
            실생활 속의 6가지 핵심 에너지 형태(열, 빛, 화학, 전기, 역학적, 핵에너지)를 완벽하게 구별해 냈습니다! 다음 단계로 넘어가 볼까요?
          </p>
          <span className="text-xs bg-emerald-600 text-white font-extrabold px-4 py-1.5 rounded-full">
            목표 1 달성 완료! 🎯
          </span>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-4">
          {/* Left Cards */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest pl-2">1단계: 사물 선택</h4>
            {MATCH_ITEMS.map((item) => {
              const isMatched = matchedItems[item.id];
              const isSelected = selectedItem?.id === item.id;
              const isWrong = wrongSelection === item.id;

              return (
                <button
                  key={item.id}
                  disabled={isMatched}
                  onClick={() => handleItemSelect(item)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-300 flex items-center justify-between min-h-[44px] cursor-pointer ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-300 opacity-60 text-emerald-800'
                      : isSelected
                      ? 'bg-primary-light/30 border-primary shadow-lg translate-x-2 -translate-y-0.5 animate-float'
                      : isWrong
                      ? 'bg-red-50 border-red-400 animate-shake'
                      : 'bg-white border-gray-200 hover:border-primary-light hover:bg-gray-50/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl shrink-0">{item.emoji}</span>
                    <div>
                      <span className="font-headline font-black text-sm sm:text-base block">
                        {item.name.replace(/^[^\s]+\s+/, '')}
                      </span>
                      {isMatched ? (
                        <span className="text-[11px] font-bold text-emerald-600 block mt-0.5">
                          ✓ {ENERGY_TYPE_DETAILS[item.energyType].name} 분류 완료
                        </span>
                      ) : (
                        <span className="text-xs text-text-light font-medium block leading-tight mt-0.5 truncate max-w-[280px]">
                          {item.description}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="shrink-0 pl-2">
                    {isMatched ? (
                      <span className="bg-emerald-500 text-white rounded-full p-1 block">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </span>
                    ) : isSelected ? (
                      <span className="text-xs text-primary font-black animate-pulse">선택됨 ➔</span>
                    ) : (
                      <span className="text-xs text-gray-300 font-bold border border-gray-200 rounded-full px-2 py-0.5">분류대기</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Buckets */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest pl-2">2단계: 형태 저장통 매칭</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {(Object.keys(ENERGY_TYPE_DETAILS) as EnergyType[]).map((type) => {
                const details = ENERGY_TYPE_DETAILS[type];
                const itemsInBucket = MATCH_ITEMS.filter(
                  (item) => item.energyType === type && matchedItems[item.id]
                );

                return (
                  <button
                    key={type}
                    onClick={() => handleBucketSelect(type)}
                    className={`p-5 rounded-3xl border-2 text-left transition-all duration-300 group min-h-[44px] cursor-pointer ${details.bgClass} ${details.borderClass} ${
                      selectedItem
                        ? 'hover:scale-[1.03] hover:shadow-md ring-2 ring-transparent hover:ring-current'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl shrink-0 p-1.5 bg-white rounded-2xl shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
                        {details.emoji}
                      </span>
                      <div>
                        <span className={`font-headline font-black text-base block ${details.textClass}`}>
                          {details.name}
                        </span>
                        <span className="text-[10px] text-gray-500 font-bold">
                          저장 수량: {itemsInBucket.length}개
                        </span>
                      </div>
                    </div>
                    <p className="text-xs font-semibold text-text-light/95 leading-relaxed min-h-[48px]">
                      {details.desc}
                    </p>

                    {itemsInBucket.length > 0 && (
                      <div className="mt-3.5 pt-3.5 border-t border-dashed border-gray-200 flex flex-wrap gap-1.5">
                        {itemsInBucket.map((matchedItem) => (
                          <span
                            key={matchedItem.id}
                            className="bg-white border border-gray-200 text-[11px] font-black px-2.5 py-1 rounded-xl shadow-xs animate-pop"
                          >
                            {matchedItem.emoji} {matchedItem.name.split(' ')[0]}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Interactive Helper Box */}
      <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex gap-3 items-start mt-4">
        <Info className="text-amber-600 w-5 h-5 shrink-0 mt-0.5" />
        <div className="text-xs font-semibold text-amber-800 leading-relaxed">
          <strong>선생님의 힌트 💡:</strong> 실생활에 흩어져 있는 사물들은 눈에 보이거나 체감되는 에너지를 뿜어내고 있습니다. 
          예를 들어, <strong>리튬 배터리 🔋</strong>는 사용 전 물질 속 결합으로 에너지를 비축하므로 <strong>화학에너지</strong>통에 분류해야 맞습니다!
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Activity 2: 에너지 변환 실험실 (Energy Transformation Simulator)
   ========================================================================= */
function ActivityConversion({
  showToast,
  soundEnabled,
  reducedMotion
}: {
  showToast: any;
  soundEnabled: boolean;
  reducedMotion: boolean;
}) {
  const [selectedChainId, setSelectedChainId] = useState<string>('solar');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const chain = ENERGY_CHAINS.find((c) => c.id === selectedChainId) || ENERGY_CHAINS[0];

  const toggleSimulation = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      if (soundEnabled) {
        try {
          const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.frequency.setValueAtTime(330, audioCtx.currentTime);
          osc.frequency.setValueAtTime(440, audioCtx.currentTime + 0.1);
          gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
          gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.35);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.35);
        } catch (e) {}
      }
      showToast(`시뮬레이션이 활성화되었습니다. 에너지의 흐름을 관찰해 보세요!`, 'success');
    } else {
      showToast('시뮬레이션이 일시정지되었습니다.', 'success');
    }
  };

  useEffect(() => {
    setIsPlaying(false);
  }, [selectedChainId]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-2xl font-black text-blue mb-1">⚙️ 에너지 변환 실험실</h3>
        <p className="text-sm font-medium text-text-light leading-relaxed max-w-2xl">
          특정 장치나 자연에서 한 형태의 에너지가 어떻게 유용하게 다른 형태의 에너지로 변하는지 가상 가동 회로를 조작하며 탐구합니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-2">
        {/* Selector Menu */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest pl-2">변환 시뮬레이터 목록</h4>
          {ENERGY_CHAINS.map((item) => {
            const isSelected = item.id === selectedChainId;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedChainId(item.id)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 flex items-center gap-3 min-h-[44px] cursor-pointer ${
                  isSelected
                    ? 'bg-blue-50 border-blue shadow-md scale-[1.01]'
                    : 'bg-white border-gray-200 hover:border-blue-300 hover:bg-gray-50/50'
                }`}
              >
                <span className="text-3xl shrink-0 p-1 bg-white rounded-xl shadow-xs">{item.icon}</span>
                <div className="min-w-0">
                  <span className={`font-headline font-black text-sm block ${isSelected ? 'text-blue' : 'text-text'}`}>
                    {item.name.replace(/^[^\s]+\s+/, '')}
                  </span>
                  <span className="text-[10px] text-gray-500 font-bold block truncate">
                    {ENERGY_TYPE_DETAILS[item.sourceEnergy].name} ➔ {ENERGY_TYPE_DETAILS[item.outputEnergy].name}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Sandbox Visualizer */}
        <div className="lg:col-span-8 bg-gray-50/50 border-2 border-dashed border-gray-200 rounded-3xl p-6 flex flex-col gap-6 justify-between shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-xs bg-blue text-white font-extrabold px-3 py-1 rounded-full uppercase">
                {chain.intermediate}
              </span>
              <h4 className="text-lg font-black text-text mt-1">{chain.name}</h4>
            </div>
            
            <button
              onClick={toggleSimulation}
              className={`px-6 py-2.5 rounded-full text-sm font-black tracking-wider uppercase flex items-center gap-2 transition-all shadow-md active:scale-95 min-h-[44px] cursor-pointer ${
                isPlaying
                  ? 'bg-red hover:bg-red/90 text-white shadow-red/20'
                  : 'bg-blue hover:bg-blue/90 text-white shadow-blue/20'
              }`}
            >
              {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              {isPlaying ? '가동 정지' : '시뮬레이터 시작'}
            </button>
          </div>

          {/* Interactive SVG Animation Area */}
          <div className="bg-white rounded-2xl border border-gray-200 h-[240px] flex items-center justify-center relative overflow-hidden shadow-inner">
            <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10 bg-white/95 px-2.5 py-1 rounded-full border border-gray-200 shadow-xs">
              <span className={`w-2.5 h-2.5 rounded-full ${isPlaying ? 'bg-emerald-500 animate-ping' : 'bg-gray-300'}`} />
              <span className="text-[10px] font-extrabold text-gray-500">
                {isPlaying ? '시뮬레이터 동작중' : '대기 상태'}
              </span>
            </div>

            <svg viewBox="0 0 500 200" className="w-full h-full max-w-[460px]">
              <path
                d="M 120 100 L 380 100"
                fill="none"
                stroke={isPlaying ? '#fcb812' : '#e2e8f0'}
                strokeWidth="6"
                strokeLinecap="round"
                className={isPlaying && !reducedMotion ? 'power-flow-line' : ''}
              />
              
              <g transform="translate(40, 50)">
                <rect x="0" y="0" width="80" height="100" rx="16" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
                <circle cx="40" cy="50" r="30" fill={ENERGY_TYPE_DETAILS[chain.sourceEnergy].bgClass} />
                
                {chain.sourceEnergy === '빛' && (
                  <Sun className={`w-10 h-10 text-amber-500 mx-auto mt-7 ${isPlaying && !reducedMotion ? 'animate-ray-pulse' : ''}`} />
                )}
                {chain.sourceEnergy === '화학' && (
                  <Flame className={`w-10 h-10 text-red-500 mx-auto mt-7 ${isPlaying && !reducedMotion ? 'animate-flame-dance' : ''}`} />
                )}
                {chain.sourceEnergy === '역학적' && (
                  <Wind className={`w-10 h-10 text-emerald-500 mx-auto mt-7 ${isPlaying && !reducedMotion ? 'animate-float' : ''}`} />
                )}
                {chain.sourceEnergy === '전기' && (
                  <Zap className={`w-10 h-10 text-blue mx-auto mt-7 ${isPlaying && !reducedMotion ? 'animate-pulse' : ''}`} />
                )}
                <text x="40" y="94" textAnchor="middle" className="text-[11px] font-black fill-text">
                  {ENERGY_TYPE_DETAILS[chain.sourceEnergy].name}
                </text>
              </g>

              <g transform="translate(200, 50)">
                <rect x="0" y="0" width="100" height="100" rx="20" fill="#fff" stroke={isPlaying ? '#2980b9' : '#cbd5e1'} strokeWidth="3" />
                <g transform="translate(50, 50)" className={isPlaying && !reducedMotion ? 'animate-blade-spin' : ''} style={{ transformOrigin: '50px 50px' }}>
                  <circle cx="0" cy="0" r="16" fill="none" stroke="#64748b" strokeWidth="6" strokeDasharray="6, 3" />
                  <circle cx="0" cy="0" r="8" fill="#64748b" />
                </g>
                <text x="50" y="92" textAnchor="middle" className="text-[10px] font-extrabold fill-blue">
                  변환 장치
                </text>
              </g>

              <g transform="translate(380, 50)">
                <rect x="0" y="0" width="80" height="100" rx="16" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
                <circle cx="40" cy="50" r="30" fill={ENERGY_TYPE_DETAILS[chain.outputEnergy].bgClass} />
                
                {chain.outputEnergy === '전기' && (
                  <Zap className={`w-10 h-10 text-amber-400 mx-auto mt-7 ${isPlaying && !reducedMotion ? 'animate-pulse scale-110' : ''}`} />
                )}
                {chain.outputEnergy === '역학적' && (
                  <g className={`w-10 h-10 mx-auto mt-7 flex justify-center text-emerald-600 ${isPlaying && !reducedMotion ? 'animate-blade-spin' : ''}`} style={{ transformOrigin: '200px 100px' }}>
                    <circle cx="40" cy="50" r="18" fill="none" stroke="#27ae60" strokeWidth="4" strokeDasharray="10, 5" />
                    <circle cx="40" cy="50" r="6" fill="#27ae60" />
                  </g>
                )}
                <text x="40" y="94" textAnchor="middle" className="text-[11px] font-black fill-text">
                  {ENERGY_TYPE_DETAILS[chain.outputEnergy].name}
                </text>
              </g>

              {isPlaying && !reducedMotion && (
                <>
                  {chain.animationType === 'solar' && (
                    <g opacity="0.8">
                      <path d="M 85 70 L 195 90" fill="none" stroke="#f39c12" strokeWidth="2" strokeDasharray="4, 4" className="power-flow-line" />
                      <path d="M 85 110 L 195 100" fill="none" stroke="#f39c12" strokeWidth="2" strokeDasharray="4, 4" className="power-flow-line" />
                    </g>
                  )}
                  {chain.animationType === 'coal' && (
                    <g opacity="0.6">
                      <circle cx="95" cy="55" r="4" fill="#64748b" className="animate-smoke-rise" />
                      <circle cx="65" cy="45" r="5" fill="#64748b" className="animate-smoke-rise" style={{ animationDelay: '0.5s' }} />
                    </g>
                  )}
                  {chain.animationType === 'hydro' && (
                    <g>
                      <circle cx="215" cy="45" r="4" fill="#2980b9" className="animate-water-drop" />
                      <circle cx="230" cy="40" r="3.5" fill="#2980b9" className="animate-water-drop" style={{ animationDelay: '0.4s' }} />
                      <circle cx="245" cy="45" r="4" fill="#2980b9" className="animate-water-drop" style={{ animationDelay: '0.8s' }} />
                    </g>
                  )}
                </>
              )}
            </svg>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-gray-200">
            <h5 className="text-xs font-black text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> 에너지 흐름 메커니즘
            </h5>
            <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">
              {chain.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Activity 3: 신재생 에너지 조정소 (Renewable Energy Slider Lab)
   ========================================================================== */
function ActivityRenewable({ showToast, soundEnabled }: { showToast: any; soundEnabled: boolean }) {
  const [selectedLabId, setSelectedLabId] = useState<string>('solar');
  const [inputs, setInputs] = useState<Record<string, number>>({});

  const lab = RENEWABLE_OPTIONS.find((l) => l.id === selectedLabId) || RENEWABLE_OPTIONS[0];

  useEffect(() => {
    const defaultInputs: Record<string, number> = {};
    lab.inputs.forEach((input) => {
      defaultInputs[input.key] = input.defaultValue;
    });
    setInputs(defaultInputs);
  }, [selectedLabId]);

  const handleSliderChange = (key: string, value: number) => {
    setInputs((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const generatedPower = inputs && Object.keys(inputs).length > 0 ? lab.efficiencyFormula(inputs) : 0;

  const handleSliderRelease = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.frequency.setValueAtTime(440 + generatedPower / 2, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch (e) {}
  };

  const getEfficiencyRating = (power: number) => {
    const maxPower = lab.id === 'solar' ? 300 : lab.id === 'wind' ? 500 : 800;
    const ratio = power / maxPower;
    if (ratio > 0.8) return { label: '🔥 최고 효율!', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' };
    if (ratio > 0.4) return { label: '👍 안정적 작동 중', color: 'text-blue bg-blue/5 border-blue/20' };
    if (ratio > 0.05) return { label: '⚠️ 낮은 발전량', color: 'text-amber-600 bg-amber-50 border-amber-200' };
    return { label: '❌ 작동 정지 상태', color: 'text-red bg-red-50 border-red-200' };
  };

  const rating = getEfficiencyRating(generatedPower);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-2xl font-black text-teal mb-1">🔬 신재생 에너지 연구실</h3>
        <p className="text-sm font-medium text-text-light leading-relaxed max-w-2xl">
          변수(각도, 속도, 높이, 양)를 미세 조절하며, 신재생 에너지 장치들의 전력 발전 효율(Watt) 극대화 요인을 관찰합니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-2">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest pl-2">탐구 에너지원 선택</h4>
          {RENEWABLE_OPTIONS.map((item) => {
            const isSelected = item.id === selectedLabId;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedLabId(item.id)}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 flex items-center gap-3.5 min-h-[44px] cursor-pointer ${
                  isSelected
                    ? 'bg-teal-50 border-teal shadow-md scale-[1.01]'
                    : 'bg-white border-gray-200 hover:border-teal-300 hover:bg-gray-50/50'
                }`}
              >
                <span className="text-3xl shrink-0 p-1.5 bg-white rounded-2xl shadow-xs">{item.emoji}</span>
                <div>
                  <span className={`font-headline font-black text-base block ${isSelected ? 'text-teal' : 'text-text'}`}>
                    {item.name}
                  </span>
                  <span className="text-xs text-text-light font-medium block">
                    {item.id === 'solar' ? '태양광 셀 과학' : item.id === 'wind' ? '공기 운동 역학' : '유체 에너지 설계'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border-2 border-gray-100 p-6 rounded-3xl shadow-sm flex flex-col gap-5 justify-between">
            <div>
              <span className="text-xs bg-teal text-white font-extrabold px-3 py-1 rounded-full uppercase inline-block mb-2">
                조정 변수 조절
              </span>
              <h4 className="text-base font-black text-text mb-4">가상 제어 레버</h4>
              
              <div className="flex flex-col gap-5">
                {lab.inputs.map((input) => {
                  const currentValue = inputs[input.key] !== undefined ? inputs[input.key] : input.defaultValue;
                  return (
                    <div key={input.key} className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-center text-xs font-bold text-gray-500">
                        <label htmlFor={`slider-${input.key}`}>{input.label}</label>
                        <span className="text-teal font-extrabold text-sm">
                          {currentValue} {input.unit}
                        </span>
                      </div>
                      <input
                        type="range"
                        id={`slider-${input.key}`}
                        min={input.min}
                        max={input.max}
                        value={currentValue}
                        onChange={(e) => handleSliderChange(input.key, Number(e.target.value))}
                        onMouseUp={handleSliderRelease}
                        onTouchEnd={handleSliderRelease}
                        className="w-full accent-teal cursor-pointer h-2 bg-gray-100 rounded-lg appearance-none"
                      />
                      <div className="flex justify-between text-[10px] text-gray-400 font-bold">
                        <span>최소: {input.min}</span>
                        <span>최대: {input.max}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-text-light font-medium leading-relaxed">
              💡 <strong>조정 힌트:</strong> {lab.id === 'solar' 
                ? '빛이 가장 수직으로 쪼이는 약 35~40도 인근과 일사량 100%일 때 최대 전기가 나옵니다!' 
                : lab.id === 'wind' 
                ? '바람이 3m/s 미만이면 돌지 않고, 18m/s 이상 태풍 시엔 안전장치 작동으로 발전량이 급감해요!' 
                : '낙차(높이)와 흐르는 유량이 정비례하여 전기 에너지가 커집니다!'}
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-slate-800 p-6 rounded-3xl text-white flex flex-col justify-between shadow-lg">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest block">실시간 모니터</span>
                <h4 className="text-sm font-black text-teal-400">발전 전기 에너지 계측기</h4>
              </div>
              <BatteryCharging className="w-5 h-5 text-teal-400 animate-pulse" />
            </div>

            <div className="text-center my-6 flex flex-col items-center">
              <span className="text-[11px] text-slate-400 font-extrabold block mb-1">
                GENERATED POWER
              </span>
              <div className="text-6xl font-black text-teal-300 font-headline tracking-tighter drop-shadow-[0_0_12px_rgba(45,212,191,0.4)] animate-pop">
                {generatedPower} <span className="text-xl text-teal-400 font-black">W</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className={`p-3 rounded-2xl border text-xs font-black text-center ${rating.color}`}>
                {rating.label}
              </div>
              
              <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-700 flex gap-2.5 items-center">
                <span className="text-xl">🔬</span>
                <span className="text-[11px] font-semibold text-slate-300 leading-normal">
                  {lab.description}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Activity 4: 개념 정복 퀴즈 (Interactive Curriculum Quiz)
   ========================================================================== */
function ActivityQuiz({ showToast, soundEnabled }: { showToast: any; soundEnabled: boolean }) {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [wrongShake, setWrongShake] = useState<boolean>(false);

  const question: QuizQuestion = QUIZ_QUESTIONS[currentIdx];

  const playQuizSound = (isCorrect: boolean) => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (isCorrect) {
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1);
        osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2);
        osc.frequency.setValueAtTime(1046.5, audioCtx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.5);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(180, audioCtx.currentTime);
        osc.frequency.setValueAtTime(120, audioCtx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      }
    } catch (e) {}
  };

  const handleOptionSelect = (optIndex: number) => {
    if (isAnswered) return;
    setSelectedAns(optIndex);
  };

  const handleCheckAnswer = () => {
    if (selectedAns === null || isAnswered) return;

    setIsAnswered(true);
    const correct = selectedAns === question.answer;

    if (correct) {
      setScore((prev) => prev + 25);
      playQuizSound(true);
      showToast('참 잘했어요! 정답입니다! 🎉', 'success');
    } else {
      setWrongShake(true);
      playQuizSound(false);
      showToast('아쉽게도 틀렸습니다. 해설을 읽어보세요!', 'error');
      setTimeout(() => setWrongShake(false), 500);
    }
  };

  const handleNext = () => {
    setSelectedAns(null);
    setIsAnswered(false);
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedAns(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    showToast('퀴즈 모험을 처음부터 다시 시작합니다!', 'success');
  };

  const getScoreReport = (finalScore: number) => {
    if (finalScore === 100) {
      return {
        badge: '👑 완벽한 에너지 마스터',
        comment: '모든 형성평가 질문을 완벽히 맞췄습니다! 이제 옆자리 친구에게 에너지의 형태와 변환을 막힘없이 설명할 수 있는 수준이군요. 최고입니다!',
        color: 'text-amber-800 bg-amber-50 border-amber-200'
      };
    }
    if (finalScore >= 75) {
      return {
        badge: '👍 우수한 에너지 과학자',
        comment: '에너지 보존의 원리와 다양한 사례를 훌륭히 잘 파악하고 있네요! 아깝게 틀린 오답 해설만 다시 한 번 눈에 담아주세요.',
        color: 'text-blue bg-blue/5 border-blue/20'
      };
    }
    return {
      badge: '🏃 열정의 에너지 탐험가',
      comment: '에너지는 언제나 주변에 숨어 있습니다. 시뮬레이터를 다시 한번 조작해보고 기술교과 단원 내용을 복습해봐요! 화이팅!',
      color: 'text-red bg-red-50 border-red-200'
    };
  };

  const report = getScoreReport(score);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-2xl font-black text-accent mb-1">🏆 개념 정복 형성평가</h3>
        <p className="text-sm font-medium text-text-light leading-relaxed max-w-2xl">
          수업 시간에 배운 핵심 교과 개념들을 4지선다형 대화형 형성평가 퀴즈를 풀며 정복합니다.
        </p>
      </div>

      {quizFinished ? (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border-4 border-accent p-8 rounded-3xl text-center flex flex-col items-center gap-5 my-4"
        >
          <span className="text-6xl animate-float">🏅</span>
          <h4 className="text-3xl font-black text-accent-dark">형성평가 완료!</h4>
          
          <div className="my-2">
            <span className="text-xs text-gray-400 font-extrabold uppercase block tracking-wider">최종 평가 점수</span>
            <div className="text-7xl font-black text-accent font-headline tracking-tighter drop-shadow-sm">
              {score} <span className="text-2xl text-accent-dark">/ 100 점</span>
            </div>
          </div>

          <div className={`p-5 rounded-2xl border text-sm max-w-lg leading-relaxed ${report.color}`}>
            <span className="text-base font-black block mb-1">{report.badge}</span>
            <span className="font-semibold">{report.comment}</span>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-2.5 px-6 py-3.5 bg-accent hover:bg-accent-dark text-white rounded-full font-headline font-black text-base shadow-lg shadow-accent/20 transition-all active:scale-[0.98] cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> 처음부터 다시 풀기
          </button>
        </motion.div>
      ) : (
        <div className="flex flex-col gap-6 my-2">
          <div className="flex items-center gap-3">
            <span className="text-xs font-black text-gray-400 shrink-0">
              문제 {currentIdx + 1} / {QUIZ_QUESTIONS.length}
            </span>
            <div className="flex-grow h-2.5 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
              <div
                className="h-full bg-accent transition-all duration-300 rounded-full"
                style={{ width: `${((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-amber-50/50 border border-amber-200 p-6 rounded-3xl shadow-inner">
            <h4 className="text-lg font-black text-text leading-relaxed flex gap-2">
              <HelpCircle className="w-6 h-6 text-accent shrink-0 mt-0.5" />
              <span>Q. {question.question}</span>
            </h4>
          </div>

          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3.5 ${wrongShake ? 'animate-shake' : ''}`}>
            {question.options.map((opt, oIdx) => {
              const isSelected = selectedAns === oIdx;
              let btnStyle = 'bg-white border-gray-200 hover:border-accent-light hover:bg-gray-50/50';
              if (isSelected) {
                btnStyle = 'bg-accent/5 border-accent text-accent';
              }
              if (isAnswered) {
                if (oIdx === question.answer) {
                  btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-200';
                } else if (isSelected) {
                  btnStyle = 'bg-red-50 border-red text-red ring-2 ring-red-100';
                } else {
                  btnStyle = 'bg-gray-50 border-gray-200 opacity-50';
                }
              }

              return (
                <button
                  key={oIdx}
                  disabled={isAnswered}
                  onClick={() => handleOptionSelect(oIdx)}
                  className={`p-4 rounded-2xl border-2 text-left font-headline font-extrabold text-sm sm:text-base transition-all duration-200 flex items-center justify-between min-h-[44px] cursor-pointer ${btnStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-gray-100 text-gray-500 rounded-lg w-6 h-6 flex items-center justify-center shrink-0">
                      {oIdx + 1}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {isAnswered && oIdx === question.answer && (
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 ml-2" />
                  )}
                  {isAnswered && isSelected && oIdx !== question.answer && (
                    <XCircle className="w-5 h-5 text-red shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex justify-end gap-3 items-center pt-3 border-t border-gray-100">
            {!isAnswered ? (
              <button
                disabled={selectedAns === null}
                onClick={handleCheckAnswer}
                className="px-8 py-3 bg-accent hover:bg-accent-dark disabled:bg-gray-100 disabled:text-gray-300 text-white rounded-full font-headline font-black text-sm tracking-wider uppercase shadow-md active:scale-98 transition-all min-h-[44px] cursor-pointer"
              >
                정답 제출하기
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-full font-headline font-black text-sm tracking-wider uppercase shadow-md flex items-center gap-1.5 active:scale-98 transition-all min-h-[44px] cursor-pointer"
              >
                <span>{currentIdx === QUIZ_QUESTIONS.length - 1 ? '형성평가 완료' : '다음 문제'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-emerald-50/70 border border-emerald-200 p-5 rounded-2xl flex gap-3.5 items-start overflow-hidden mt-2"
              >
                <Award className="text-emerald-600 w-6 h-6 shrink-0 mt-0.5 animate-float" />
                <div>
                  <h5 className="text-xs font-black text-emerald-800 uppercase tracking-widest mb-1">
                    교과 설명 & 피드백
                  </h5>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-950 leading-relaxed">
                    {question.explanation}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
