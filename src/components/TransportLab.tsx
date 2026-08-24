import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle,
  XCircle,
  HelpCircle,
  Award,
  RefreshCw,
  Info,
  Clock,
  ArrowRight,
  BookOpen,
  Anchor,
  Compass,
  Zap,
  Globe,
  Settings,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';
import { TRANSPORT_CARDS, TRANSPORT_SAFETY_SCENARIOS, TRANSPORT_QUIZ_QUESTIONS } from '../constants';
import { TransportCardItem, TransportSafetyScenario, TransportQuizQuestion, TransportType } from '../types';

interface TransportLabProps {
  soundEnabled: boolean;
  reducedMotion: boolean;
  showToast: (message: string, type: 'success' | 'error') => void;
}

const CAT_LABELS: Record<TransportType, string> = {
  land: '🛣️ 육상 수송',
  sea: '🌊 해상 수송',
  air: '✈️ 항공 수송',
  space: '🚀 우주 수송'
};

const CAT_COLORS: Record<TransportType, string> = {
  land: '#e67e22',
  sea: '#2980b9',
  air: '#16a085',
  space: '#8e44ad'
};

export default function TransportLab({ soundEnabled, reducedMotion, showToast }: TransportLabProps) {
  const [activeTab, setActiveTab] = useState<'learn' | 'classify' | 'safety' | 'quiz'>('learn');

  return (
    <div className="flex flex-col gap-6">
      {/* Sub Navigation */}
      <nav className="flex flex-wrap gap-2 p-1.5 bg-white rounded-2xl shadow-sm border border-border">
        {[
          { id: 'learn', label: '📚 1. 수송기술 이론관', color: 'text-emerald-700 border-emerald-600 bg-emerald-50/5' },
          { id: 'classify', label: '🧩 2. 수송수단 분류 게임', color: 'text-amber-600 border-amber-600 bg-amber-50/5' },
          { id: 'safety', label: '🛡️ 3. 수송 안전 시뮬레이터', color: 'text-blue border-blue bg-blue/5' },
          { id: 'quiz', label: '📝 4. 대단원 종합 퀴즈', color: 'text-purple border-purple bg-purple/5' }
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
              } ${tab.id === 'learn' ? 'text-emerald-600 border-emerald-600' : tab.id === 'classify' ? 'text-amber-600 border-amber-600' : tab.id === 'safety' ? 'text-blue border-blue' : 'text-purple border-purple'}`}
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
            {activeTab === 'learn' && <ActivityLearn reducedMotion={reducedMotion} setActiveTab={setActiveTab} />}
            {activeTab === 'classify' && <ActivityClassify showToast={showToast} soundEnabled={soundEnabled} />}
            {activeTab === 'safety' && <ActivitySafety showToast={showToast} soundEnabled={soundEnabled} />}
            {activeTab === 'quiz' && <ActivityQuiz showToast={showToast} soundEnabled={soundEnabled} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// ==========================================================================
function ActivityLearn({ reducedMotion, setActiveTab }: { reducedMotion: boolean; setActiveTab: (tab: 'learn' | 'classify' | 'safety' | 'quiz') => void }) {
  const [selectedMedia, setSelectedMedia] = useState<TransportType>('land');

  const timelineData = [
    { era: '고대 ~ 중세', title: '🐎 마차와 범선', desc: '가축의 노동력(말)이나 자연 에너지(바람)를 그대로 이용해 수송하였습니다. 실크로드를 거쳐 최초의 활발한 대륙 간 무역이 열렸습니다.', emoji: '🐎' },
    { era: '1804년', title: '🚂 증기 기관차 발명', desc: '리처드 트레비식이 석탄 열에너지를 동력으로 변환하는 증기기관차를 발명하며 산업 혁명의 기폭제가 되고, 대량 육상 철도 수송이 시작되었습니다.', emoji: '🚂' },
    { era: '1886년', title: '🚗 내연기관 가솔린 자동차', desc: '칼 벤츠가 세계 최초의 가솔린 삼륜 자동차를 발명하여 개인적이고 유연한 단거리 육상 도로 수송이 널리 대중화되었습니다.', emoji: '🚗' },
    { era: '1903년', title: '✈️ 라이트 형제의 동력 비행', desc: '12초 동안 36m를 공중 조종 비행하는 비행기를 통해 하늘 매체를 정복하고 글로벌 초고속 이동의 기틀을 닦았습니다.', emoji: '✈️' },
    { era: '1964년', title: '🚄 초고속 철도(신칸센) 시대', desc: '시속 200km 이상의 획기적인 속도로 대도시 간 통근 시대를 연 고속철도가 개통되었습니다. (한국 KTX는 2004년 개통)', emoji: '🚄' },
    { era: '1969년', title: '🌕 아폴로 11호 달 착륙 [복원]', desc: '닐 암스트롱 및 버즈 올드린이 아폴로 11호를 타고 인류 최초로 달에 상륙하였습니다. 이는 우주 수송 기술 역사상 가장 역사적인 성취 중 하나입니다.', emoji: '🚀' },
    { era: '2010년대 ~ 현재', title: '🔋 친환경 스마트 모빌리티 [복원]', desc: '전기차와 수소차가 상용화되고, 자율주행 기술 및 무인 드론 배달 기술이 급속도로 발전하여 UAM(도심항공교통) 시대의 문을 열었습니다.', emoji: '⚡' },
    { era: '미래', title: '🌌 초고속 하이퍼루프와 우주 관광 [복원]', desc: '음속에 가까운 시속 1,000km 이상의 속도를 내는 하이퍼루프, 수소 여객선, 그리고 민간 우주 관광 사업이 활발히 추진되고 있습니다.', emoji: '🛸' }
  ];

  const systemData = {
    input: {
      title: '📥 투입 (Input)',
      emoji: '👤',
      desc: '수송을 시작하기 위해 필요한 인적·물리적 요소들을 투입하는 단계입니다.',
      items: ['운송 대상 (사람, 화물)', '수송 수단 (자동차, 배, 비행기)', '동력원 (석유, 전기, 배터리)', '수송 인력 (운전사, 조종사)']
    },
    process: {
      title: '⚙️ 과정 (Process)',
      emoji: '🧭',
      desc: '투입된 요소들을 활용하여 수송 주체를 안전하게 실제로 이동시키는 단계입니다.',
      items: ['경로 계획 및 예약', '상차 (화물 싣기 및 승객 탑승)', '주행 (도로, 선로, 항로를 따라 운행)', '하차 (목적지 도달 후 내리기)']
    },
    output: {
      title: '📤 산출 (Output)',
      emoji: '🏁',
      desc: '이동이 성공적으로 끝나 목적지에 완벽히 도달한 결과물입니다.',
      items: ['사람의 안전한 도착', '화물의 신속·신선한 조달', '시간과 공간적 제약의 극복', '부가가치 및 경제적 교류 창출']
    },
    feedback: {
      title: '🔄 되먹임 (Feedback)',
      emoji: '📈',
      desc: '과정이나 산출 결과를 분석하여 문제가 있을 경우 각 단계를 수정·보완하는 조치입니다.',
      items: ['교통 정체 발생 시 경로 우회', '사고율 분석을 통한 안전벨트 보강', '운송 지연 요인 피드백', '수송 차량 기계 정비 및 결함 개선']
    }
  };

  const safetyData = {
    causes: [
      { type: '인적 요인 👤', desc: '운전 부주의, 과속, 음주운전, 신호 위반, 졸음운전 등 수송 주체의 실수 및 주의 의무 위반' },
      { type: '차량 요인 ⚙️', desc: '수송 장비의 노후화, 브레이크 마모, 엔진 결함, 타이어 마손 등 수송수단의 기계적 오작동' },
      { type: '환경 요인 🌧️', desc: '비, 폭설, 빙판길, 짙은 안개, 돌풍 등 기상 악화 및 도로·선로 균열 등 외부 공간 인프라의 상태 불량' }
    ],
    rules: {
      land: {
        title: '🛣️ 육상 수송 안전 수칙',
        color: '#e67e22',
        items: [
          '승차 전 또는 탑승 즉시 전 좌석 안전벨트를 반드시 단단히 착용합니다.',
          '스쿨존(어린이 보호구역) 제한속도 30km/h를 포함하여 규정 주행 속도를 철저히 지킵니다.',
          '음주 후 혹은 주의력을 저하시키는 약물을 복용한 상태에서는 절대 차량을 운전하지 않습니다.',
          '도로의 교통 신호등과 노면에 설치된 각종 교통안전 표지판의 지시를 준수합니다.',
          '횡단보도 접근 시 반드시 일시 정지하여 보행자를 우선적으로 배려하고 정지선을 지킵니다.',
          '운전 중 스마트폰 사용, DMB 시청 등 주의를 분산시키는 일체의 조작 행위를 금지합니다.'
        ]
      },
      sea: {
        title: '🌊 해상 수송 안전 수칙',
        color: '#2980b9',
        items: [
          '배에 탑승하면 비상 대피소와 구명조끼의 보관 위치를 파악하고, 필요 시 구명조끼를 즉시 착용합니다.',
          '출항 전 반드시 현지 해상 풍속, 파고 등의 기상 예보와 위험 경보 발령 여부를 사전에 점검합니다.',
          '선박의 승선 제한 정원을 초과하지 않으며 화물을 지나치게 많이 싣고 과적 운항하지 않습니다.',
          '배가 움직이는 중에는 갑판 난간 밖으로 몸을 무리하게 내밀거나 위험 구역에 출입하지 않습니다.',
          '비상 경보가 울릴 시 탑승 요원과 승무원의 안내 방송에 주의를 기울이며 비상 대피로를 따라 이동합니다.',
          '선박 내부 계단이나 이동 통로에서는 뛰어다니지 않으며 미끄러짐 방지 규율을 잘 따릅니다.'
        ]
      },
      air: {
        title: '✈️ 항공 수송 안전 수칙',
        color: '#16a085',
        items: [
          '이착륙 시 및 비행 중 좌석벨트 지시등이 켜질 때에는 좌석벨트를 완전히 결속시킵니다.',
          '이륙 전 스마트폰 및 모든 통신용 전자기기를 비행기 모드로 전환하거나 전원을 완전히 끕니다.',
          '자신의 좌석에서 가장 가까운 비상구의 위치를 눈여겨 확인하고 승무원의 데모 설명을 잘 경청합니다.',
          '화재 위험이 있는 배터리, 폭발성 가스 등 비행기 반입 금지 물품 규정을 철저히 준수합니다.',
          '기내 난기류나 흔들림 발생 시 기장의 경고 지시와 캐빈 승무원의 안전 가이드라인을 따릅니다.',
          '비상 감압 시 천장에서 내려오는 산소마스크의 착용법과 탈출 미끄럼틀 사용 요령을 숙지합니다.'
        ]
      },
      space: {
        title: '🚀 우주 수송 안전 수칙',
        color: '#8e44ad',
        items: [
          '선외 우주인 활동 시 극단적인 고온·저온 및 진공 기압으로부터 몸을 보호하기 위해 전용 우주복을 착용합니다.',
          '치명적인 태양 우주선과 우주 방사선 피폭량을 상시 측정하고 방어 쉴드 설비를 유지보수합니다.',
          '산소 공급, 질소 농도, 이산화탄소 제거가 정상적으로 유지되도록 생명유지장치를 2중 3중으로 검사합니다.',
          '지구 탈출 및 대기권 재진입 시 부하되는 고가속도(G-force) 하중을 이겨내기 위해 우주 훈련을 이수합니다.',
          '발사 직후 비상 탈출 로켓 시스템(LES) 작동법과 지구 귀환 캡슐 낙하산 펼침 메커니즘을 훈련합니다.',
          '초속 수 킬로미터로 이동하며 우주선을 파괴할 수 있는 우주 쓰레기 충돌 감지 및 궤도 우회 제어를 준수합니다.'
        ]
      }
    }
  };

  return (
    <div className="flex flex-col gap-10 text-left">
      
      {/* Section 1: 학습 목표 및 개념 정의 */}
      <section className="bg-emerald-50/40 border-2 border-emerald-100 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="text-3xl">🎯</span>
          <h3 className="text-xl sm:text-2xl font-black text-emerald-800 font-headline">수송기술의 이해와 안전 학습관</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white border border-emerald-200/50 p-6 rounded-2xl shadow-2xs flex flex-col justify-between">
            <div>
              <h4 className="text-base font-black text-emerald-800 mb-3">🚀 이 단원의 학습 목표</h4>
              <ul className="flex flex-col gap-3">
                {[
                  '수송의 의미를 파악하고, 수송수단을 이동 매체에 따라 정확히 분류할 수 있습니다.',
                  '육상·해상·항공·우주 수송수단의 종류와 특징을 비교하여 설명할 수 있습니다.',
                  '수송기술의 핵심 역사적 발달 과정을 순서대로 이해하고 설명할 수 있습니다.',
                  '이동 수단별 안전 수칙을 준수하고, 안전사고 예방의 필요성을 설명합니다.'
                ].map((obj, i) => {
                  return (
                    <li key={i} className="flex gap-2.5 items-start text-xs sm:text-sm font-semibold text-emerald-950 leading-relaxed">
                      <span className="text-emerald-600 font-bold shrink-0 mt-0.5">✓</span>
                      <span>{obj}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          
          <div className="lg:col-span-5 bg-white border-2 border-emerald-500/20 p-6 rounded-2xl shadow-2xs flex flex-col justify-between">
            <div>
              <h4 className="text-base font-black text-emerald-700 mb-2">💡 수송(Transportation)의 정의</h4>
              <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">
                <strong>수송</strong>이란 사람(승객)이나 물건(화물)을 한 장소에서 다른 장소로 <strong>안전하고 효율적으로 이동시키는 일체의 기술적 활동</strong>을 뜻합니다.
                공간적 제약을 해결해 주며 전 세계 무역망과 1일 생활권을 이끌어낸 현대 사회의 필수 동력원입니다.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] font-black text-gray-500">
              ※ 수송기술은 지능형 교통 시스템(ITS)과 결합하며 스마트 모빌리티로 진화 중입니다.
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 수송기술 3대 요소 */}
      <section className="flex flex-col gap-4">
        <div className="border-l-4 border-emerald-500 pl-3">
          <h3 className="text-lg sm:text-xl font-black text-text font-headline">🧱 수송기술을 지탱하는 3대 요소</h3>
          <p className="text-xs sm:text-sm font-medium text-text-light">
            수송이 온전히 기능하기 위해 유기적으로 맞물려 일해야 하는 핵심적인 세 부분입니다.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: '🚗 1. 수송 수단 (Vehicle)', desc: '사람이나 화물을 싣고 지리적 공간을 실제 이동하는 구체적인 차량 및 장비입니다.', detail: '예) 승용차, 버스, KTX 고속열차, 컨테이너 화물선, 여객 비행기, 우주 왕복선' },
            { title: '🛣️ 2. 수송 통로 (Pathway)', desc: '수송 수단이 안전하고 물리적으로 통행할 수 있는 규격화된 전용 경로입니다.', detail: '예) 일반 도로, 철도 레일 선로, 해양 무역 항로, 항공로(하늘길), 인공위성 우주 궤도' },
            { title: '🚉 3. 지원 시설 (Support Facility)', desc: '수송 수단의 여객 승하차, 화물 적재, 연료 보급, 정비 및 교통 관제를 제공하는 인프라입니다.', detail: '예) 주차 빌딩, 철도 터미널 역사, 종합 공항 터미널, 항구 부두, 우주센터 발사기지' }
          ].map((element, idx) => {
            return (
              <div key={idx} className="bg-white border-2 border-gray-150 p-5 rounded-2xl shadow-2xs flex flex-col justify-between hover:border-emerald-300 transition-colors duration-200">
                <div>
                  <h5 className="font-headline font-black text-sm sm:text-base text-emerald-800 mb-2">{element.title}</h5>
                  <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">{element.desc}</p>
                </div>
                <span className="text-[11px] font-black text-emerald-700 bg-emerald-50 border border-emerald-150 px-3 py-2 rounded-xl mt-4 block">
                  {element.detail}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: 수송기술 시스템 */}
      <section className="flex flex-col gap-4">
        <div className="border-l-4 border-emerald-500 pl-3">
          <h3 className="text-lg sm:text-xl font-black text-text font-headline">🔄 수송기술 시스템 (Transportation System)</h3>
          <p className="text-xs sm:text-sm font-medium text-text-light">
            수송기술은 시스템 공학에 기반하여 **[투입 ➔ 과정 ➔ 산출]**의 단계를 거치고, 분석을 통한 **[되먹임]**이 가미되는 순환 구조를 갖습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {(['input', 'process', 'output', 'feedback'] as const).map((step) => {
            const data = systemData[step];
            const isFeedback = step === 'feedback';
            return (
              <div key={step} className={`border-2 p-5 rounded-2xl flex flex-col justify-between shadow-2xs transition-all ${
                isFeedback
                  ? 'bg-amber-50/20 border-amber-200 hover:border-amber-400'
                  : 'bg-emerald-50/20 border-emerald-200 hover:border-emerald-400'
              }`}>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{data.emoji}</span>
                    <h4 className={`text-sm sm:text-base font-black font-headline ${isFeedback ? 'text-amber-800' : 'text-emerald-800'}`}>
                      {data.title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed mb-4">
                    {data.desc}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  {data.items.map((item, i) => {
                    return (
                      <div key={i} className="bg-white border border-gray-150 px-3 py-2 rounded-xl text-xs font-black text-text-light flex items-center gap-1.5 shadow-3xs">
                        <span className={`w-1.5 h-1.5 rounded-full ${isFeedback ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                        <span>{item}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: 이동 매체별 시뮬레이션 */}
      <section className="flex flex-col gap-4">
        <div className="border-l-4 border-emerald-500 pl-3">
          <h3 className="text-lg sm:text-xl font-black text-text font-headline">🚗 매체별 수송수단의 분류 &amp; 시뮬레이터</h3>
          <p className="text-xs sm:text-sm font-medium text-text-light">
            수송수단이 운행되는 위치와 특징을 모션 애니메이션으로 탐색해 보세요. (아래 탭을 눌러 전환할 수 있습니다)
          </p>
        </div>

        <div className="bg-white rounded-3xl border-2 border-gray-150 p-6 flex flex-col gap-6 shadow-2xs">
          {/* Media Switcher */}
          <div className="flex flex-wrap gap-2 p-1 bg-gray-100 rounded-2xl border border-gray-200">
            {(['land', 'sea', 'air', 'space'] as const).map((media) => {
              return (
                <button
                  key={media}
                  onClick={() => setSelectedMedia(media)}
                  className={`flex-1 min-w-[100px] py-3 rounded-xl text-xs sm:text-sm font-black cursor-pointer transition-all ${
                    selectedMedia === media
                      ? 'text-white shadow-md scale-[1.01]'
                      : 'text-text-light hover:text-text hover:bg-white/40'
                  }`}
                  style={{ backgroundColor: selectedMedia === media ? CAT_COLORS[media] : 'transparent' }}
                >
                  {media === 'land' ? '🛣️ 육상 수송' : media === 'sea' ? '🌊 해상 수송' : media === 'air' ? '✈️ 항공 수송' : '🚀 우주 수송'}
                </button>
              );
            })}
          </div>

          {/* SVG Visualizer + Specs Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left SVG Animation Screen */}
            <div className="lg:col-span-6 bg-white rounded-2xl border-2 border-gray-150 p-3 shadow-3xs flex items-center justify-center">
              <div className="bg-gray-50/50 border border-gray-150 rounded-xl w-full h-[220px] sm:h-[240px] overflow-hidden flex items-center justify-center relative shadow-inner">
                
                {/* Land SVG */}
                {selectedMedia === 'land' && (
                  <svg viewBox="0 0 600 240" className="w-full h-full">
                    <rect width="600" height="240" fill="#87CEEB" />
                    <g opacity="0.9" className={reducedMotion ? '' : 'animate-cloud-drift'}>
                      <ellipse cx="100" cy="45" rx="40" ry="18" fill="white" />
                      <ellipse cx="130" cy="38" rx="30" ry="15" fill="white" />
                      <ellipse cx="72" cy="40" rx="24" ry="13" fill="white" />
                    </g>
                    <rect x="0" y="170" width="600" height="70" fill="#4CAF50" />
                    <rect x="0" y="155" width="600" height="32" fill="#607D8B" />
                    <line x1="0" y1="171" x2="600" y2="171" stroke="#FFD600" strokeWidth="3" strokeDasharray="30 15" />
                    
                    {/* Animated Car */}
                    <g className={reducedMotion ? '' : 'animate-car-move'}>
                      <rect x="0" y="143" width="52" height="26" rx="6" fill="#e74c3c" />
                      <rect x="6" y="138" width="36" height="16" rx="4" fill="#ef9a9a" />
                      <circle cx="12" cy="170" r="7" fill="#333" />
                      <circle cx="12" cy="170" r="4" fill="#ccc" />
                      <circle cx="40" cy="170" r="7" fill="#333" />
                      <circle cx="40" cy="170" r="4" fill="#ccc" />
                    </g>

                    {/* Rail KTX */}
                    <rect x="0" y="120" width="600" height="8" fill="#8D6E63" />
                    <line x1="0" y1="123" x2="600" y2="123" stroke="#795548" strokeWidth="3" strokeDasharray="20 10" />
                    {/* 침목 */}
                    {[20, 100, 180, 260, 340, 420, 500, 580].map((cx) => {
                      return <rect key={cx} x={cx - 4} y="118" width="8" height="12" fill="#6D4C41" />;
                    })}
                    <g className={reducedMotion ? '' : 'animate-train-move'}>
                      <rect x="0" y="105" width="90" height="22" rx="5" fill="#1565C0" />
                      <polygon points="0,105 0,127 -22,116" fill="#0D47A1" />
                      <rect x="5" y="108" width="18" height="10" rx="2" fill="#90CAF9" />
                      <rect x="28" y="108" width="18" height="10" rx="2" fill="#90CAF9" />
                      <rect x="93" y="107" width="70" height="20" rx="3" fill="#1976D2" />
                    </g>
                  </svg>
                )}

                {/* Sea SVG */}
                {selectedMedia === 'sea' && (
                  <svg viewBox="0 0 600 240" className="w-full h-full">
                    <rect width="600" height="240" fill="#1565C0" />
                    <rect x="0" y="150" width="600" height="90" fill="#1976D2" />
                    <path d="M0 153 Q40 145 80 153 Q120 161 160 153 Q200 145 240 153 Q280 161 320 153" stroke="rgba(255,255,255,0.4)" strokeWidth="2" fill="none" className={reducedMotion ? '' : 'animate-wave-move'} />
                    <g className={reducedMotion ? '' : 'animate-ship-float'}>
                      <polygon points="120,148 480,148 500,168 100,168" fill="#546E7A" />
                      <rect x="110" y="142" width="380" height="10" rx="3" fill="#455A64" />
                      <rect x="200" y="108" width="80" height="38" rx="4" fill="#ECEFF1" />
                      <rect x="145" y="120" width="46" height="28" rx="2" fill="#e74c3c" />
                      <rect x="300" y="120" width="46" height="28" rx="2" fill="#2980b9" />
                    </g>
                  </svg>
                )}

                {/* Air SVG */}
                {selectedMedia === 'air' && (
                  <svg viewBox="0 0 600 240" className="w-full h-full">
                    <rect width="600" height="240" fill="#0277BD" />
                    <g opacity="0.9" className={reducedMotion ? '' : 'animate-cloud-drift'}>
                      <ellipse cx="60" cy="70" rx="48" ry="22" fill="white" />
                      <ellipse cx="100" cy="60" rx="36" ry="18" fill="white" />
                    </g>
                    <g className={reducedMotion ? '' : 'animate-plane-move'}>
                      <ellipse cx="60" cy="130" rx="60" ry="14" fill="white" />
                      <polygon points="20,130 80,130 60,168 28,168" fill="#ECEFF1" />
                      <polygon points="20,130 80,130 60,92 28,92" fill="#ECEFF1" />
                      <rect x="30" y="125" width="10" height="8" rx="2" fill="#B3E5FC" />
                    </g>
                    <rect x="0" y="210" width="600" height="30" fill="#4CAF50" />
                  </svg>
                )}

                {/* Space SVG */}
                {selectedMedia === 'space' && (
                  <svg viewBox="0 0 600 240" className="w-full h-full">
                    <rect width="600" height="240" fill="#000010" />
                    <circle cx="520" cy="190" r="70" fill="#0277BD" opacity="0.7" />
                    <g transform="translate(380,60)">
                      <rect x="-8" y="-5" width="16" height="10" rx="2" fill="#B0BEC5" />
                      <rect x="-30" y="-3" width="22" height="6" rx="2" fill="#90CAF9" />
                      <rect x="8" y="-3" width="22" height="6" rx="2" fill="#90CAF9" />
                    </g>
                    <g className={reducedMotion ? '' : 'animate-rocket-up'} style={{ transformOrigin: '200px 100px' }}>
                      <rect x="178" y="60" width="44" height="100" rx="8" fill="white" />
                      <polygon points="178,60 200,20 222,60" fill="#EF9A9A" />
                      <circle cx="200" cy="80" r="12" fill="#B3E5FC" stroke="#90CAF9" strokeWidth="2" />
                      <g className={reducedMotion ? '' : 'animate-flame-pulse'} style={{ transformOrigin: '200px 165px' }}>
                        <ellipse cx="200" cy="172" rx="10" ry="18" fill="#FF6D00" opacity="0.9" />
                        <ellipse cx="200" cy="170" rx="5" ry="10" fill="#FFF176" opacity="0.7" />
                      </g>
                    </g>
                  </svg>
                )}

              </div>
            </div>

            {/* Right Specs Info */}
            <div className="lg:col-span-6 flex flex-col justify-center gap-4">
              {selectedMedia === 'land' && (
                <>
                  <div className="border-l-4 border-amber-500 pl-4 py-1">
                    <h5 className="text-base font-black text-amber-700 mb-1">🚗 도로 수송수단</h5>
                    <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">
                      승용차, 버스, 화물 트럭, 이륜차 등이 일반 도로를 운행합니다. 원하는 곳(집 앞)까지 바로 짐과 사람을 나르는 <strong>문전 배달성(접근성)</strong>이 전 매체 중 가장 뛰어납니다.
                    </p>
                  </div>
                  <div className="border-l-4 border-amber-800 pl-4 py-1">
                    <h5 className="text-base font-black text-amber-900 mb-1">🚄 철도 수송수단</h5>
                    <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">
                      KTX, 지하철, 광역 열차 등이 지정된 레일 궤도 위를 달립니다. 교통 정체가 발생하지 않아 약속한 시간에 목적지에 도달하는 <strong>정시성</strong>과 <strong>대량 여객 수송</strong>에 최적화되어 있습니다.
                    </p>
                  </div>
                </>
              )}

              {selectedMedia === 'sea' && (
                <>
                  <div className="border-l-4 border-blue pl-4 py-1">
                    <h5 className="text-base font-black text-blue-dark mb-1">🚢 컨테이너 화물선 &amp; 유조선</h5>
                    <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">
                      수만 톤 급의 원자재, 석유, 무역용 컨테이너 박스를 바닷길을 통해 수송합니다. 이동 속도는 가장 느리지만, 한 번에 무지막지한 무게를 매우 저렴하게 실어 나르므로 <strong>국제 무역 화물의 90% 이상</strong>을 분담합니다.
                    </p>
                  </div>
                  <div className="border-l-4 border-sky-600 pl-4 py-1">
                    <h5 className="text-base font-black text-sky-800 mb-1">🛳️ 여객선 &amp; 해상 크루즈</h5>
                    <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">
                      바다를 건너 승객을 안전하게 수송하는 대형 선박입니다. 크루즈는 단순 운송을 넘어 선내 숙박, 레저, 여가 시설을 결합한 종합 해상 모빌리티의 정수입니다.
                    </p>
                  </div>
                </>
              )}

              {selectedMedia === 'air' && (
                <>
                  <div className="border-l-4 border-teal pl-4 py-1">
                    <h5 className="text-base font-black text-teal-dark mb-1">✈️ 제트 여객기 &amp; 초고속 화물기</h5>
                    <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">
                      약 900km/h 이상의 독보적인 고속으로 하늘을 날아 국가 간 물리적 경계를 허뭅니다. 대단히 <strong>신속한 이동</strong>이 가능해 긴급 구호물자나 반도체 등 고가 부품을 주로 나르지만, 운송 비용이 비쌉니다.
                    </p>
                  </div>
                  <div className="border-l-4 border-emerald-600 pl-4 py-1">
                    <h5 className="text-base font-black text-emerald-800 mb-1">🚁 수직이착륙 헬기 &amp; 배송용 무인 드론</h5>
                    <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">
                      활주로가 없는 산악이나 빌딩 숲에서도 수직으로 이착륙이 가능합니다. 헬리콥터는 인명 구조 및 긴급 환자 이송에, 드론은 소형 특수 배송 및 무인 수송 시스템으로 발전하고 있습니다.
                    </p>
                  </div>
                </>
              )}

              {selectedMedia === 'space' && (
                <>
                  <div className="border-l-4 border-purple pl-4 py-1">
                    <h5 className="text-base font-black text-purple-dark mb-1">🚀 로켓 &amp; 우주발사체</h5>
                    <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">
                      강력한 로켓 추진 제트 분사력을 바탕으로 지구의 대기권과 강력한 중력장을 이겨내며 날아갑니다. 인공위성을 궤도에 정밀 투하하거나 우주 정거장으로 인력·물자를 공급하는 유일무이한 극고도 수송 수단입니다.
                    </p>
                  </div>
                  <div className="border-l-4 border-indigo-600 pl-4 py-1">
                    <h5 className="text-base font-black text-indigo-800 mb-1">📡 기상·통신 인공위성 &amp; ISS</h5>
                    <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">
                      지구 고궤도 주행 상태를 유지하면서 초고속 데이터 이동, 선박 및 차량용 위성 내비게이션(GPS) 통제, 정밀 기상 상태 정보 분석 등을 서포트하여 지상 수송 인프라의 눈과 귀가 되어 줍니다.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: 매체별 장단점 비교표 */}
      <section className="flex flex-col gap-4">
        <div className="border-l-4 border-emerald-500 pl-3">
          <h3 className="text-lg sm:text-xl font-black text-text font-headline">📊 수송 매체별 장단점 한눈에 비교</h3>
          <p className="text-xs sm:text-sm font-medium text-text-light">
            속도, 경제성, 수송 적재 용량, 인프라의 접근성 측면에서 4대 수송 기술의 특장점을 비교 정리했습니다.
          </p>
        </div>

        <div className="overflow-hidden border-2 border-gray-200 rounded-3xl shadow-3xs bg-white">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-emerald-600 text-white font-headline text-center">
                <th className="p-3.5 border-b border-gray-200">구분</th>
                <th className="p-3.5 border-b border-gray-200">🛣️ 육상 수송</th>
                <th className="p-3.5 border-b border-gray-200">🌊 해상 수송</th>
                <th className="p-3.5 border-b border-gray-200">✈️ 항공 수송</th>
                <th className="p-3.5 border-b border-gray-200">🚀 우주 수송</th>
              </tr>
            </thead>
            <tbody className="font-semibold text-text/90 text-center">
              <tr className="hover:bg-gray-50/50">
                <td className="p-3.5 border-b border-gray-200 font-bold bg-gray-50/30">속도</td>
                <td className="p-3.5 border-b border-gray-200">보통 (★★★)</td>
                <td className="p-3.5 border-b border-gray-200">느림 (★★)</td>
                <td className="p-3.5 border-b border-gray-200 text-teal-600 font-extrabold">빠름 (★★★★★)</td>
                <td className="p-3.5 border-b border-gray-200 text-purple-600 font-extrabold">초고속 (★★★★★)</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3.5 border-b border-gray-200 font-bold bg-gray-50/30">수송 비용</td>
                <td className="p-3.5 border-b border-gray-200">저렴 (★★)</td>
                <td className="p-3.5 border-b border-gray-200 text-blue font-extrabold">최저 (★)</td>
                <td className="p-3.5 border-b border-gray-200">비쌈 (★★★★)</td>
                <td className="p-3.5 border-b border-gray-200 text-red font-extrabold">극도로 비쌈 (★★★★★)</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3.5 border-b border-gray-200 font-bold bg-gray-50/30">단위 수송량</td>
                <td className="p-3.5 border-b border-gray-200">중간</td>
                <td className="p-3.5 border-b border-gray-200 text-blue font-extrabold">최대 (컨테이너선)</td>
                <td className="p-3.5 border-b border-gray-200">소량 제한</td>
                <td className="p-3.5 border-b border-gray-200">극소량</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3.5 border-b border-gray-200 font-bold bg-gray-50/30">문전 접근성</td>
                <td className="p-3.5 border-b border-gray-200 text-emerald-600 font-extrabold">최고 (집 앞까지)</td>
                <td className="p-3.5 border-b border-gray-200">항구로 제한</td>
                <td className="p-3.5 border-b border-gray-200">공항으로 제한</td>
                <td className="p-3.5 border-b border-gray-200">발사 기지로 한정</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3.5 border-b border-gray-200 font-bold bg-gray-50/30">기상 영향</td>
                <td className="p-3.5 border-b border-gray-200">비/눈길에 영향</td>
                <td className="p-3.5 border-b border-gray-200 text-red-500 font-extrabold">태풍/파도에 큰 영향</td>
                <td className="p-3.5 border-b border-gray-200">폭풍/난기류에 영향</td>
                <td className="p-3.5 border-b border-gray-200">발사 시 풍속 영향</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 6: 수송기술 발달사 타임라인 */}
      <section className="flex flex-col gap-4">
        <div className="border-l-4 border-emerald-500 pl-3">
          <h3 className="text-lg sm:text-xl font-black text-text font-headline">📈 수송기술 발달 과정 역사 타임라인</h3>
          <p className="text-xs sm:text-sm font-medium text-text-light">
            동력원의 진화와 극복 과정에 따른 인류 수송 기술의 눈부신 역사적 이정표입니다.
          </p>
        </div>

        <div className="relative border-l-4 border-emerald-500/20 pl-8 ml-3 flex flex-col gap-8 py-3">
          {timelineData.map((item, idx) => {
            return (
              <div key={idx} className="relative flex flex-col gap-2 transition-all hover:translate-x-1 duration-200">
                {/* Dot Icon */}
                <div className="absolute -left-[46px] top-1 w-8 h-8 rounded-full bg-white border-4 border-emerald-500 flex items-center justify-center text-sm shadow-xs shrink-0">
                  {item.emoji}
                </div>
                
                <div>
                  <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200/50 px-2.5 py-0.5 rounded-full uppercase tracking-wider inline-block">
                    {item.era}
                  </span>
                  <h4 className="text-base sm:text-lg font-black text-text mt-1">{item.title}</h4>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed max-w-3xl">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 7: 수송 안전 수칙 */}
      <section className="flex flex-col gap-6">
        <div className="border-l-4 border-emerald-500 pl-3">
          <h3 className="text-lg sm:text-xl font-black text-text font-headline">🛡️ 수송수단의 안전과 사고 예방</h3>
          <p className="text-xs sm:text-sm font-medium text-text-light">
            수송 기술은 인간의 생명 및 안전과 밀접하게 결부되어 있습니다. 예방 조치를 취하는 것이 최선입니다.
          </p>
        </div>

        {/* 사고의 3대 핵심 요인 */}
        <div className="bg-red-50 border-2 border-red-200 p-6 rounded-3xl">
          <h4 className="text-base sm:text-lg font-black text-red-900 mb-3 flex items-center gap-2">
            ⚠️ 수송사고 발생의 3대 핵심 원인
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {safetyData.causes.map((cause, i) => {
              return (
                <div key={i} className="bg-white border border-red-150 p-4 rounded-xl shadow-3xs">
                  <span className="text-xs font-black text-red-700 block mb-1.5 uppercase tracking-wider">
                    {cause.type}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-red-950 leading-relaxed">
                    {cause.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 매체별 6대 안전 수칙 그리드 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Object.entries(safetyData.rules).map(([key, rule]) => {
            return (
              <div
                key={key}
                style={{ borderTopColor: rule.color }}
                className="bg-white border-2 border-gray-150 border-t-[6px] p-5 rounded-2xl shadow-3xs flex flex-col justify-between"
              >
                <div>
                  <h4 style={{ color: rule.color }} className="text-base sm:text-lg font-black font-headline mb-3.5">
                    {rule.title}
                  </h4>
                  <ul className="flex flex-col gap-2.5">
                    {rule.items.map((item, idx) => {
                      return (
                        <li key={idx} className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed flex gap-2 items-start">
                          <span style={{ color: rule.color }} className="font-extrabold shrink-0 mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* 안전 지도 팁 */}
        <div className="bg-amber-50 border-2 border-amber-200 p-5 rounded-2xl flex gap-4 items-start shadow-3xs">
          <span className="text-2xl mt-0.5">🗺️</span>
          <div className="text-xs sm:text-sm font-semibold text-amber-900 leading-relaxed">
            <strong>기술 상식 활용하기 💡:</strong> 국토교통부에서 운영하는 **생활안전지도(safemap.go.kr)** 웹서비스를 참고하면, 
            우리 통학로나 도로 주변의 빈번한 교통사고 구간, 스쿨존 반경 정보를 시각적으로 확인해 안전하게 회피 경로를 선택할 수 있습니다.
          </div>
        </div>
      </section>

      {/* Section 8: 실습 텔레포트 연결 허브 */}
      <section className="bg-gray-50 border-2 border-dashed border-gray-250 p-6 sm:p-8 rounded-3xl text-center flex flex-col items-center gap-6">
        <div>
          <h4 className="text-lg sm:text-xl font-black text-text font-headline">🎮 체험 실습실에서 학습 마무리하기</h4>
          <p className="text-xs sm:text-sm font-semibold text-text-light mt-1">
            수송기술 핵심 이론을 학습하셨습니다! 이제 실제 시뮬레이션 활동과 종합 퀴즈로 개념을 내 것으로 만들어 보세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
          {/* Card 1: Classify */}
          <button
            onClick={() => {
              setActiveTab('classify');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-white border-2 border-amber-300 hover:border-amber-500 rounded-2xl p-5 text-center flex flex-col items-center gap-3 shadow-xs hover:shadow-md transition-all duration-300 active:scale-95 cursor-pointer group"
          >
            <span className="text-4xl group-hover:scale-110 transition-transform duration-300">🧩</span>
            <div>
              <span className="bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-black px-2.5 py-0.5 rounded-full block w-max mx-auto mb-1">
                체험 활동 1
              </span>
              <h5 className="text-base font-black text-text">수송수단 분류 게임</h5>
              <p className="text-xs text-text-light font-semibold mt-1 leading-relaxed">
                20가지 수송 카드를 드래그하여 육/해/공/우주 영역에 매칭해 봅니다.
              </p>
            </div>
          </button>

          {/* Card 2: Safety */}
          <button
            onClick={() => {
              setActiveTab('safety');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-white border-2 border-blue-300 hover:border-blue-500 rounded-2xl p-5 text-center flex flex-col items-center gap-3 shadow-xs hover:shadow-md transition-all duration-300 active:scale-95 cursor-pointer group"
          >
            <span className="text-4xl group-hover:scale-110 transition-transform duration-300">🛡️</span>
            <div>
              <span className="bg-blue/5 border border-blue/20 text-blue-dark text-[10px] font-black px-2.5 py-0.5 rounded-full block w-max mx-auto mb-1">
                체험 활동 2
              </span>
              <h5 className="text-base font-black text-text">수송 안전 시뮬레이터</h5>
              <p className="text-xs text-text-light font-semibold mt-1 leading-relaxed">
                돌발 상황의 판단 문제를 해결하며 OX 안전 규율을 완벽히 다집니다.
              </p>
            </div>
          </button>

          {/* Card 3: Quiz */}
          <button
            onClick={() => {
              setActiveTab('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-white border-2 border-purple-300 hover:border-purple-500 rounded-2xl p-5 text-center flex flex-col items-center gap-3 shadow-xs hover:shadow-md transition-all duration-300 active:scale-95 cursor-pointer group"
          >
            <span className="text-4xl group-hover:scale-110 transition-transform duration-300">📝</span>
            <div>
              <span className="bg-purple-light/10 border border-purple/10 text-purple-600 text-[10px] font-black px-2.5 py-0.5 rounded-full block w-max mx-auto mb-1">
                대단원 평가
              </span>
              <h5 className="text-base font-black text-text">단원 마무리 퀴즈</h5>
              <p className="text-xs text-text-light font-semibold mt-1 leading-relaxed">
                개념, 시스템, 발달사, 안전을 아우르는 20문항 종합 형성평가에 대적합니다.
              </p>
            </div>
          </button>
        </div>
      </section>

    </div>
  );
}

function ActivityClassify({ showToast, soundEnabled }: { showToast: any; soundEnabled: boolean }) {
  const [shuffledCards, setShuffledCards] = useState<TransportCardItem[]>([]);
  const [cardPositions, setCardPositions] = useState<Record<string, 'pool' | TransportType>>({});
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [wrongCardId, setWrongCardId] = useState<string | null>(null);

  useEffect(() => {
    resetGame();
  }, []);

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

  const resetGame = () => {
    const shuffled = [...TRANSPORT_CARDS].sort(() => Math.random() - 0.5);
    setShuffledCards(shuffled);
    
    const initialPositions: Record<string, 'pool' | TransportType> = {};
    TRANSPORT_CARDS.forEach(c => {
      initialPositions[c.id] = 'pool';
    });
    setCardPositions(initialPositions);
    setSelectedCardId(null);
    setWrongCardId(null);
  };

  const handleMatch = (cardId: string, targetZone: TransportType) => {
    const card = TRANSPORT_CARDS.find(c => c.id === cardId);
    if (!card) return;

    if (card.type === targetZone) {
      setCardPositions(prev => ({ ...prev, [cardId]: targetZone }));
      playSound(true);
      showToast(`정답! ${card.emoji} ${card.name}은(는) ${CAT_LABELS[targetZone]} 수단입니다.`, 'success');
      setSelectedCardId(null);
    } else {
      playSound(false);
      setWrongCardId(cardId);
      showToast(`앗! ${card.emoji} ${card.name}은(는) 여기가 아닙니다. 다시 생각해 보세요!`, 'error');
      setTimeout(() => setWrongCardId(null), 600);
    }
  };

  const handleDragEnd = (event: any, info: any, card: TransportCardItem) => {
    const x = info.point.x;
    const y = info.point.y;
    
    const zones: TransportType[] = ['land', 'sea', 'air', 'space'];
    let detectedZone: TransportType | null = null;

    for (const zone of zones) {
      const el = document.getElementById(`zone-${zone}`);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
          detectedZone = zone;
          break;
        }
      }
    }

    if (detectedZone) {
      handleMatch(card.id, detectedZone);
    }
  };

  const handleCardClick = (cardId: string) => {
    if (cardPositions[cardId] !== 'pool') return;
    setSelectedCardId(selectedCardId === cardId ? null : cardId);
  };

  const handleZoneClick = (zone: TransportType) => {
    if (!selectedCardId) {
      showToast('분류할 수송수단 카드를 먼저 선택해 주세요!', 'error');
      return;
    }
    handleMatch(selectedCardId, zone);
  };

  const poolCards = shuffledCards.filter(c => cardPositions[c.id] === 'pool');
  const landCards = shuffledCards.filter(c => cardPositions[c.id] === 'land');
  const seaCards = shuffledCards.filter(c => cardPositions[c.id] === 'sea');
  const airCards = shuffledCards.filter(c => cardPositions[c.id] === 'air');
  const spaceCards = shuffledCards.filter(c => cardPositions[c.id] === 'space');

  const totalCorrect = Object.values(cardPositions).filter(p => p !== 'pool').length;
  const gameFinished = totalCorrect === TRANSPORT_CARDS.length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-black text-amber-600 mb-1">🧩 수송수단 분류 게임</h3>
          <p className="text-sm font-medium text-text-light leading-relaxed max-w-2xl">
            카드를 드래그하여 알맞은 영역에 올려놓으세요. (또는 카드를 <strong>클릭</strong>한 후 알맞은 <strong>영역을 선택</strong>해도 분류됩니다!)
          </p>
        </div>
        
        <div className="flex items-center gap-3 shrink-0">
          <span className="bg-amber-100 border border-amber-300 text-amber-800 text-sm font-black px-4 py-2 rounded-2xl">
            분류 완료: {totalCorrect} / {TRANSPORT_CARDS.length}
          </span>
          <button
            onClick={resetGame}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl text-xs font-black tracking-wider uppercase transition-colors shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> 초기화
          </button>
        </div>
      </div>

      {gameFinished ? (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-emerald-50 border-4 border-emerald-400 p-8 rounded-3xl text-center flex flex-col items-center gap-4 my-6"
        >
          <span className="text-6xl animate-bounce">🏆</span>
          <h4 className="text-3xl font-black text-emerald-800 font-headline">완벽 분류 대성공!</h4>
          <p className="text-emerald-700 font-semibold max-w-md leading-relaxed">
            육상, 해상, 항공, 우주 수송수단 20종을 단 하나의 오차도 없이 완벽한 자리에 배치하셨습니다! 수송매체별 특징을 꿰뚫고 있군요!
          </p>
          <button
            onClick={resetGame}
            className="mt-2 px-6 py-3 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 active:scale-95 transition-all shadow-md cursor-pointer"
          >
            한번 더 하기 🔄
          </button>
        </motion.div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Card Pool section */}
          <div className="bg-gray-50/50 border-2 border-dashed border-gray-200 p-5 rounded-3xl shadow-inner">
            <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest pl-1 mb-3">
              분류할 대기 카드 ({poolCards.length})
            </h4>
            <div className="flex flex-wrap gap-2.5 min-h-[90px] items-center justify-start">
              {poolCards.map((card) => {
                const isSelected = selectedCardId === card.id;
                const isWrong = wrongCardId === card.id;
                return (
                  <motion.div
                    key={card.id}
                    layoutId={`card-${card.id}`}
                    drag
                    dragElastic={0.4}
                    dragSnapToOrigin={true}
                    onDragEnd={(e, info) => handleDragEnd(e, info, card)}
                    onClick={() => handleCardClick(card.id)}
                    whileDrag={{ scale: 1.1, zIndex: 100, boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}
                    className={`px-4 py-2.5 rounded-2xl bg-white border-2 shadow-sm cursor-grab select-none flex items-center gap-2 text-sm font-black active:cursor-grabbing transition-all ${
                      isSelected
                        ? 'border-amber-500 ring-2 ring-amber-200 scale-105 bg-amber-50/20'
                        : isWrong
                        ? 'border-red-500 bg-red-50 animate-shake'
                        : 'border-gray-200 hover:border-amber-300'
                    }`}
                  >
                    <span className="text-xl">{card.emoji}</span>
                    <span>{card.name}</span>
                  </motion.div>
                );
              })}
              {poolCards.length === 0 && (
                <span className="text-xs font-bold text-gray-400 p-4">모든 카드를 드롭존으로 이동시켰습니다!</span>
              )}
            </div>
          </div>

          {/* Drop zones grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {(['land', 'sea', 'air', 'space'] as TransportType[]).map((zone) => {
              const zoneColor = CAT_COLORS[zone];
              const zoneCards = shuffledCards.filter(c => cardPositions[c.id] === zone);
              const maxCards = zone === 'land' ? 8 : zone === 'sea' ? 5 : zone === 'air' ? 4 : 3;

              return (
                <div
                  key={zone}
                  id={`zone-${zone}`}
                  onClick={() => handleZoneClick(zone)}
                  style={{ borderColor: zoneColor }}
                  className="bg-white rounded-3xl border-2 min-h-[170px] flex flex-col overflow-hidden shadow-sm transition-all hover:shadow-md cursor-pointer"
                >
                  <div
                    style={{ backgroundColor: zoneColor }}
                    className="px-4 py-3 text-white font-black text-sm flex justify-between items-center"
                  >
                    <span className="font-headline">{CAT_LABELS[zone]}</span>
                    <span className="bg-white/25 px-2.5 py-0.5 rounded-full text-xs">
                      {zoneCards.length} / {maxCards}
                    </span>
                  </div>
                  
                  <div className="p-4 flex flex-wrap gap-2 flex-grow items-start content-start">
                    {zoneCards.map((card) => (
                      <motion.div
                        key={card.id}
                        layoutId={`card-${card.id}`}
                        className="px-3.5 py-1.5 rounded-xl border border-gray-100 bg-gray-50 text-xs font-black shadow-xs flex items-center gap-1.5 animate-pop"
                      >
                        <span>{card.emoji}</span>
                        <span>{card.name}</span>
                      </motion.div>
                    ))}
                    {zoneCards.length === 0 && (
                      <div className="w-full text-center py-8 text-xs font-bold text-gray-300 pointer-events-none">
                        이곳에 카드를 드래그하거나 선택하여 채우세요.
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   Activity 2: 수송 안전 시뮬레이터 (Safety OX Game)
   ========================================================================== */
function ActivitySafety({ showToast, soundEnabled }: { showToast: any; soundEnabled: boolean }) {
  const [selectedCat, setSelectedCat] = useState<TransportType | 'all'>('all');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [selectedAns, setSelectedAns] = useState<'O' | 'X' | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [shake, setShake] = useState<boolean>(false);

  const [scenarios, setScenarios] = useState<TransportSafetyScenario[]>([]);

  useEffect(() => {
    resetGame();
  }, [selectedCat]);

  const resetGame = () => {
    let list = [...TRANSPORT_SAFETY_SCENARIOS];
    if (selectedCat !== 'all') {
      list = list.filter(s => s.cat === selectedCat);
    }
    list.sort(() => Math.random() - 0.5);
    setScenarios(list);
    setCurrentIdx(0);
    setScore(0);
    setSelectedAns(null);
    setIsAnswered(false);
    setQuizFinished(false);
  };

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
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.35);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, audioCtx.currentTime); // A3
        osc.frequency.setValueAtTime(147, audioCtx.currentTime + 0.12); // D3
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
      }
    } catch (e) {}
  };

  const handleAnswer = (choice: 'O' | 'X') => {
    if (isAnswered) return;
    setSelectedAns(choice);
    setIsAnswered(true);

    const question = scenarios[currentIdx];
    const correct = question.answer === choice;

    if (correct) {
      setScore(prev => prev + 1);
      playSound(true);
      showToast('참 잘했어요! 안전 수칙을 완벽히 알고 있군요! 🎉', 'success');
    } else {
      setShake(true);
      playSound(false);
      showToast('앗 틀렸습니다! 안전 해설을 꼼꼼하게 읽어보세요.', 'error');
      setTimeout(() => setShake(false), 500);
    }
  };

  const handleNext = () => {
    setSelectedAns(null);
    setIsAnswered(false);
    if (currentIdx < scenarios.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const progressPercent = scenarios.length > 0 ? ((currentIdx + 1) / scenarios.length) * 100 : 0;
  const currentQ = scenarios[currentIdx];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-black text-blue mb-1">🛡️ 수송 안전 시뮬레이터</h3>
          <p className="text-sm font-medium text-text-light leading-relaxed max-w-2xl">
            가상 수송 상황에서 발생할 수 있는 여러 돌발 사태와 행동 방식이 **안전 수칙**에 적합한지 판단해 보세요!
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-1.5 bg-gray-50 border border-gray-200 p-1 rounded-2xl">
          {[
            { id: 'all', label: '📋 전체' },
            { id: 'land', label: '🛣️ 육상' },
            { id: 'sea', label: '🌊 해상' },
            { id: 'air', label: '✈️ 항공' },
            { id: 'space', label: '🚀 우주' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition-all ${
                selectedCat === cat.id
                  ? 'bg-blue text-white shadow-xs'
                  : 'text-text-light hover:text-text hover:bg-gray-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Safety warning card */}
      <div className="bg-red-50 border-2 border-red-200 p-5 rounded-3xl flex gap-4 items-start shadow-xs">
        <ShieldAlert className="w-8 h-8 text-red shrink-0" />
        <div>
          <h4 className="text-base font-black text-red-900 mb-1">⚠️ 수송 사고의 3대 핵심 요인</h4>
          <p className="text-xs sm:text-sm font-semibold text-red-950 leading-relaxed">
            1. **인적 요인** (운전자 부주의, 과속, 신호 위반) &middot; 
            2. **차량 요인** (부품 노후, 브레이크 결함, 정비 불량) &middot; 
            3. **환경 요인** (빙판길, 안개, 악천후 폭풍우)
          </p>
        </div>
      </div>

      {quizFinished ? (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border-4 border-blue p-8 rounded-3xl text-center flex flex-col items-center gap-5 my-4 shadow-sm"
        >
          <span className="text-6xl animate-float">🛡️</span>
          <h4 className="text-3xl font-black text-blue font-headline">수송 안전 점검 완료</h4>
          
          <div className="my-2">
            <span className="text-xs text-gray-400 font-extrabold uppercase block tracking-wider">안전 인식 점수</span>
            <div className="text-7xl font-black text-blue font-headline tracking-tighter">
              {Math.round((score / scenarios.length) * 100)} <span className="text-2xl text-blue/70">/ 100 점</span>
            </div>
            <span className="text-sm font-bold text-gray-500 block mt-1">
              (총 {scenarios.length}문제 중 {score}개 해결 완료)
            </span>
          </div>

          <button
            onClick={resetGame}
            className="flex items-center gap-2.5 px-6 py-3.5 bg-blue hover:bg-blue-dark text-white rounded-full font-headline font-black text-base shadow-lg shadow-blue/20 transition-all active:scale-[0.98] cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> 다시 점검하기
          </button>
        </motion.div>
      ) : (
        scenarios.length > 0 && currentQ && (
          <div className="flex flex-col gap-6">
            {/* Progress indicators */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-black text-gray-400 shrink-0">
                진행: {currentIdx + 1} / {scenarios.length}
              </span>
              <div className="flex-grow h-2.5 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                <div
                  className="h-full bg-blue transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                정답: {score}
              </span>
            </div>

            {/* Scenario Display */}
            <div 
              style={{ borderLeftColor: CAT_COLORS[currentQ.cat] }}
              className={`bg-white border-2 border-gray-150 border-l-[8px] p-6 rounded-3xl shadow-sm flex flex-col gap-4 ${
                shake ? 'animate-shake' : ''
              }`}
            >
              <div>
                <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-1">
                  {CAT_LABELS[currentQ.cat]} 안전 상황
                </span>
                <h4 className="text-base sm:text-lg font-black text-text leading-relaxed">
                  📋 상황: {currentQ.situation}
                </h4>
              </div>
              
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 sm:p-5">
                <p className="text-sm sm:text-base font-semibold text-text-light leading-relaxed">
                  ❓ 질문: <strong className="text-text" dangerouslySetInnerHTML={{ __html: currentQ.question }} />
                </p>
              </div>
            </div>

            {/* OX Action Row */}
            <div className="grid grid-cols-2 gap-4">
              {(['O', 'X'] as const).map((choice) => {
                const isSelected = selectedAns === choice;
                let btnStyle = 'bg-white border-gray-200 hover:border-blue-300 hover:bg-gray-50/50';
                
                if (isSelected) {
                  btnStyle = choice === 'O' 
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-700 ring-2 ring-emerald-100'
                    : 'bg-red-50 border-red-500 text-red ring-2 ring-red-100';
                }
                
                if (isAnswered) {
                  if (currentQ.answer === choice) {
                    btnStyle = 'bg-emerald-500 border-emerald-600 text-white shadow-md shadow-emerald-200/50';
                  } else if (isSelected) {
                    btnStyle = 'bg-red-500 border-red-600 text-white shadow-md shadow-red-200/50';
                  } else {
                    btnStyle = 'bg-gray-100 border-gray-200 text-gray-400 opacity-40';
                  }
                }

                return (
                  <button
                    key={choice}
                    disabled={isAnswered}
                    onClick={() => handleAnswer(choice)}
                    className={`p-6 rounded-3xl border-2 text-center font-headline font-black text-4xl sm:text-5xl transition-all active:scale-95 duration-200 flex flex-col items-center justify-center gap-1.5 min-h-[120px] cursor-pointer ${btnStyle}`}
                  >
                    <span>{choice === 'O' ? '⭕' : '❌'}</span>
                    <span className="text-xs font-bold opacity-80 uppercase tracking-widest">
                      {choice === 'O' ? '맞음' : '틀림'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Feedback & Navigation */}
            <AnimatePresence>
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="bg-gray-50 border border-gray-200 p-5 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-2 overflow-hidden"
                >
                  <div className="flex gap-3 items-start">
                    <span className="text-2xl mt-0.5">💡</span>
                    <div>
                      <h5 className="text-xs font-black text-gray-500 uppercase tracking-wider mb-1">
                        안전 수칙 해설 (정답: {currentQ.answer})
                      </h5>
                      <p className="text-xs sm:text-sm font-semibold text-text-light leading-relaxed">
                        {currentQ.explain}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-6 py-3 bg-blue hover:bg-blue-dark text-white rounded-2xl font-bold shadow-md active:scale-95 transition-all shrink-0 cursor-pointer min-h-[44px]"
                  >
                    <span>{currentIdx === scenarios.length - 1 ? '점검 완료' : '다음 문제'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      )}
    </div>
  );
}

/* ==========================================================================
   Activity 4: 수송기술 마무리 퀴즈 (20 Multiple Choice Questions)
   ========================================================================== */
function ActivityQuiz({ showToast, soundEnabled }: { showToast: any; soundEnabled: boolean }) {
  const [questions, setQuestions] = useState<TransportQuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [wrongShake, setWrongShake] = useState<boolean>(false);

  const [catCorrectCounts, setCatCorrectCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    const shuffled = [...TRANSPORT_QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrentIdx(0);
    setSelectedAns(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setCatCorrectCounts({ land: 0, sea: 0, air: 0, space: 0, gen: 0 });
  };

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
    const question = questions[currentIdx];
    const correct = selectedAns === question.ans;

    if (correct) {
      setScore(prev => prev + 5);
      setCatCorrectCounts(prev => ({
        ...prev,
        [question.cat]: prev[question.cat] + 1
      }));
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
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const getScoreReport = (finalScore: number) => {
    if (finalScore === 100) {
      return {
        badge: '👑 완전무결 수송 대장군',
        comment: '20문제 전체 형성평가 100점입니다! 수송 수단의 분류부터 발달 과정, 선박/항공/우주 대피 수칙까지 완벽하게 숙지하고 계시네요. 훌륭합니다!',
        color: 'text-amber-800 bg-amber-50 border-amber-200'
      };
    }
    if (finalScore >= 80) {
      return {
        badge: '🥈 엘리트 수송 장교',
        comment: '대부분의 문제에서 아주 안전하고 지적인 선택을 하셨습니다! 일상생활이나 여행 중에 수송 안전 수칙을 선도적으로 모범을 보여주세요!',
        color: 'text-blue bg-blue/5 border-blue/20'
      };
    }
    return {
      badge: '🧭 초보 수송 탐험가',
      comment: '수송 기술과 안전은 생명과 직결되는 매우 중요한 교과 과정입니다. 시뮬레이터를 다시 한번 조작해보며 오답 노트를 복습해보세요!',
      color: 'text-red bg-red-50 border-red-200'
    };
  };

  const progressPercent = questions.length > 0 ? ((currentIdx + 1) / questions.length) * 100 : 0;
  const currentQ = questions[currentIdx];
  const report = getScoreReport(score);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-2xl font-black text-purple mb-1">📝 수송 기술 종합 마무리 퀴즈</h3>
        <p className="text-sm font-medium text-text-light leading-relaxed max-w-2xl">
          수송의 개념, 수단 분류, 발달사, 안전 수칙을 망라하는 **4지선다형 20문항** 퀴즈를 풀며 교과 이해도를 완성합니다.
        </p>
      </div>

      {quizFinished ? (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border-4 border-purple p-8 rounded-3xl text-center flex flex-col items-center gap-5 my-4"
        >
          <span className="text-6xl animate-float">🏅</span>
          <h4 className="text-3xl font-black text-purple font-headline">수송 퀴즈 모험 완료!</h4>
          
          <div className="my-2">
            <span className="text-xs text-gray-400 font-extrabold block tracking-wider uppercase mb-1">최종 평가 점수</span>
            <div className="text-7xl font-black text-purple font-headline tracking-tighter">
              {score} <span className="text-2xl text-purple/70">/ 100 점</span>
            </div>
          </div>

          <div className={`p-5 rounded-2xl border text-sm max-w-lg leading-relaxed ${report.color}`}>
            <span className="text-base font-black block mb-1">{report.badge}</span>
            <span className="font-semibold">{report.comment}</span>
          </div>

          {/* Category score breakdown bars */}
          <div className="w-full max-w-md text-left mt-2 flex flex-col gap-2 bg-gray-50 border border-gray-150 p-4.5 rounded-2xl">
            <h5 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">분야별 성취 점검</h5>
            {[
              { id: 'land', label: '🛣️ 육상 (4문항)', total: 4 },
              { id: 'sea', label: '🌊 해상 (4문항)', total: 4 },
              { id: 'air', label: '✈️ 항공 (4문항)', total: 4 },
              { id: 'space', label: '🚀 우주 (4문항)', total: 4 },
              { id: 'gen', label: '📋 일반 (4문항)', total: 4 }
            ].map(cat => {
              const corr = catCorrectCounts[cat.id] || 0;
              const pct = (corr / cat.total) * 100;
              const barColor = cat.id === 'land' ? '#e67e22' : cat.id === 'sea' ? '#2980b9' : cat.id === 'air' ? '#16a085' : cat.id === 'space' ? '#8e44ad' : '#3498db';
              return (
                <div key={cat.id} className="flex flex-col gap-1">
                  <div className="flex justify-between text-[11px] font-bold text-gray-500">
                    <span>{cat.label}</span>
                    <span>{corr} / {cat.total} 맞음</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div style={{ width: `${pct}%`, backgroundColor: barColor }} className="h-full rounded-full" />
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={resetGame}
            className="flex items-center gap-2.5 px-6 py-3.5 bg-purple hover:bg-purple-dark text-white rounded-full font-headline font-black text-base shadow-lg shadow-purple/20 transition-all active:scale-[0.98] cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> 다시 도전하기
          </button>
        </motion.div>
      ) : (
        questions.length > 0 && currentQ && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="text-xs font-black text-gray-400 shrink-0">
                문제 {currentIdx + 1} / {questions.length}
              </span>
              <div className="flex-grow h-2.5 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                <div
                  className="h-full bg-purple transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-black text-purple bg-purple-light/10 border border-purple/10 px-2.5 py-0.5 rounded-full shrink-0">
                획득 점수: {score}점
              </span>
            </div>

            <div 
              style={{ borderLeftColor: currentQ.cat === 'gen' ? '#3498db' : CAT_COLORS[currentQ.cat as TransportType] }}
              className={`bg-white border-2 border-gray-150 border-l-[8px] p-6 rounded-3xl shadow-sm flex flex-col gap-4 ${
                wrongShake ? 'animate-shake' : ''
              }`}
            >
              <div>
                <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-1">
                  문제 {currentIdx + 1} &middot; <span className="text-purple-600 font-extrabold">{currentQ.cat === 'gen' ? '📋 수송 일반' : CAT_LABELS[currentQ.cat as TransportType]}</span>
                </span>
                <h4 className="text-base sm:text-lg font-black text-text leading-relaxed">
                  Q. {currentQ.q}
                </h4>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {currentQ.opts.map((opt, oIdx) => {
                const isSelected = selectedAns === oIdx;
                let btnStyle = 'bg-white border-gray-200 hover:border-purple-300 hover:bg-gray-50/50';
                
                if (isSelected) {
                  btnStyle = 'bg-purple-light/10 border-purple text-purple';
                }
                
                if (isAnswered) {
                  if (oIdx === currentQ.ans) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-200';
                  } else if (isSelected) {
                    btnStyle = 'bg-red-50 border-red text-red ring-2 ring-red-100';
                  } else {
                    btnStyle = 'bg-gray-50 border-gray-200 opacity-40';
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
                      <span className="text-xs bg-gray-150 text-gray-500 rounded-lg w-6 h-6 flex items-center justify-center shrink-0 font-headline font-bold">
                        {oIdx + 1}
                      </span>
                      <span>{opt}</span>
                    </div>
                    {isAnswered && oIdx === currentQ.ans && (
                      <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 ml-2" />
                    )}
                    {isAnswered && isSelected && oIdx !== currentQ.ans && (
                      <XCircle className="w-5 h-5 text-red shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end gap-3 items-center pt-3 border-t border-gray-150">
              {!isAnswered ? (
                <button
                  disabled={selectedAns === null}
                  onClick={handleCheckAnswer}
                  className="px-8 py-3 bg-purple hover:bg-purple-dark disabled:bg-gray-100 disabled:text-gray-300 text-white rounded-full font-headline font-black text-sm tracking-wider uppercase shadow-md active:scale-98 transition-all min-h-[44px] cursor-pointer"
                >
                  정답 확인하기
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-full font-headline font-black text-sm tracking-wider uppercase shadow-md flex items-center gap-1.5 active:scale-98 transition-all min-h-[44px] cursor-pointer"
                >
                  <span>{currentIdx === questions.length - 1 ? '형성평가 완료' : '다음 문제'}</span>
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
                  <BookOpen className="text-emerald-600 w-6 h-6 shrink-0 mt-0.5 animate-float" />
                  <div>
                    <h5 className="text-xs font-black text-emerald-800 uppercase tracking-widest mb-1">
                      교과 설명 & 피드백
                    </h5>
                    <p className="text-xs sm:text-sm font-semibold text-emerald-950 leading-relaxed">
                      {currentQ.exp}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      )}
    </div>
  );
}
