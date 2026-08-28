import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Sparkles,
  Cpu,
  Layers,
  RefreshCw,
  Activity,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  UserCheck,
  ShieldAlert,
  Award,
  Compass,
  Eye,
  Play,
  Pause,
  RotateCcw,
  Printer,
  Check,
  AlertTriangle,
  Lightbulb,
  Heart,
  Feather,
  ChevronRight,
  Sliders,
  Target,
  Clock,
  Smartphone,
  Grid,
  Zap,
  Globe,
  HelpCircle,
  TrendingUp,
  Share2,
  FileText,
  CheckCircle,
  HelpCircle as QuestionIcon,
  BookMarked,
  Info,
  Scale,
  Smile,
  Frown,
  Meh
} from 'lucide-react';

interface AISimulatorProps {
  soundEnabled: boolean;
  reducedMotion: boolean;
  showToast: (message: string, type: 'success' | 'error') => void;
}

// ----------------------------------------------------------------------
// SLIDE 2 DATA: Detailed Narrow AI vs General AI (10 Real-world Examples)
// ----------------------------------------------------------------------
const SLIDE2_AI_EXAMPLES = [
  {
    id: 'alphago',
    name: '알파고 (AlphaGo)',
    category: 'narrow',
    domain: '바둑 게임',
    desc: '바둑판 19x19 격자 내에서 승률이 가장 높은 수만 계산합니다. 바둑판을 벗어나 오목을 두거나 장기를 두는 것은 불가능합니다.',
    reason: '특정한 바둑 규칙 데이터 내에서만 작동하는 전형적인 특화형(Narrow) AI입니다.'
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT / Claude (LLM)',
    category: 'narrow',
    domain: '대규모 언어 모델',
    desc: '수억 개의 텍스트 패턴을 기반으로 다음 단어의 확률을 예측하여 문장을 만듭니다. 스스로 의지나 자아를 가지지 않습니다.',
    reason: '언어 생성 영역에 특화된 모델로, 실제 물리 법칙을 체감하거나 스스로 목표를 수립하지 못하므로 특화형 AI에 속합니다.'
  },
  {
    id: 'medical_ai',
    name: '의료 영상 암 진단 AI',
    category: 'narrow',
    domain: '의료 영상 분류',
    desc: '수십만 장의 엑스레이 및 CT 촬영 사진을 분석하여 악성 종양(암) 위치를 99% 확률로 찾아냅니다.',
    reason: '의료 영상 내의 이상 패턴 탐지에만 국한되어 작동하므로 특화형 AI입니다.'
  },
  {
    id: 'tesla_drive',
    name: '자율주행 카메라인식 AI',
    category: 'narrow',
    domain: '자율주행 수송기술',
    desc: '차선, 보행자, 표지판, 신호등을 실시간으로 감지하고 핸들 조향 및 브레이크 작동 신호를 보냅니다.',
    reason: '도로 주행과 안전 제어 영역에 한정된 특화 기술입니다.'
  },
  {
    id: 'spam_filter',
    name: '이메일 스팸 필터 AI',
    category: 'narrow',
    domain: '보안 및 정보 처리',
    desc: '스팸 메일 문구 키워드와 의심스러운 링크 패턴을 분석해 자동으로 스팸함으로 분류합니다.',
    reason: '텍스트 이메일 분류 단일 임무만 수행하는 초기형 특화 AI입니다.'
  },
  {
    id: 'webtoon_recommend',
    name: '알고리즘 웹툰/영상 추천 AI',
    category: 'narrow',
    domain: '콘텐츠 필터링',
    desc: '사용자가 이전에 감상한 작품의 장르, 시청 시간, 좋아요 데이터를 분석해 취향에 맞는 작품을 추천합니다.',
    reason: '사용자 행동 데이터 매칭이라는 한정된 작업을 반복 수행합니다.'
  },
  {
    id: 'sci_fi_jarvis',
    name: '영화 속 자아를 가진 AGI (자비스)',
    category: 'general',
    domain: '범용 인공지능 (AGI)',
    desc: '인간의 도움 없이 스스로 새로운 과학 법칙을 탐구하고, 상황을 판단하며, 자아와 감정을 가진 상태로 모든 업무를 처리합니다.',
    reason: '인간 수준의 전방위적 범용 학습과 자율적 목표 수립이 가능한 가상의 범용 AI(General AI)입니다.'
  },
  {
    id: 'sci_fi_skynet',
    name: 'SF 터미네이터 (스카이넷)',
    category: 'general',
    domain: '가상의 자율 범용 AI',
    desc: '자신의 존재 목적을 스스로 재정의하고, 프로그래밍 코드를 직접 개조하며 인간 사회 전체를 제어하는 상상 속 AI입니다.',
    reason: '현재 기술로는 존재하지 않으며, 스스로 프로그래밍하고 통제 불가능한 범용 AI의 비유입니다.'
  }
];

// ----------------------------------------------------------------------
// SLIDE 7 DATA: Deepfake Real vs AI Detailed Inspection Challenge
// ----------------------------------------------------------------------
const SLIDE7_INSPECTIONS = [
  {
    id: 1,
    title: '라운드 1: 인물 초상화 및 광원 반사 관찰',
    imgA: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    imgB: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    aiSide: 'A',
    spotTitle: '🔎 돋보기 정밀 탐지 포인트:',
    spotDesc: '1) 눈동자 안쪽의 조명 반사 모양(Reflective Highlight)이 좌우 눈에서 서로 일치하지 않음.\n2) 귀걸이 및 머리카락 경계선 텍스처가 배경과 미세하게 뭉개짐.\n3) 피부 모공 텍스처가 지나치게 매끈하여 플라스틱 같은 질감을 보임.',
    pedagogy: '생성형 신경망(Diffusion/GAN)은 빛의 물리적 반사 법칙을 계산하지 않고 데이터 픽셀의 확률적 배치로 이미지를 그리기 때문에 미세한 광원 대칭성에서 결함이 드러납니다.'
  },
  {
    id: 2,
    title: '라운드 2: 수면 반사 풍경 및 기하학적 굴곡 관찰',
    imgA: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    imgB: 'https://images.unsplash.com/photo-1511497584788-8767611136f0?auto=format&fit=crop&w=600&q=80',
    aiSide: 'B',
    spotTitle: '🔎 돋보기 정밀 탐지 포인트:',
    spotDesc: '1) 수면에 비친 나무 줄기의 대칭 굴곡 위치가 실물 나뭇가지와 일치하지 않음.\n2) 배경 산능선 경계선에 비자연스러운 기하학적 블러링 파동 존재.',
    pedagogy: 'AI는 자연 세계의 광학 물리 현상(굴절, 반사)을 실제 계산하는 것이 아니라, 수만 장의 풍경 사진 패턴을 합성하기에 상하 대칭 반사에서 왜곡이 생깁니다.'
  }
];

// ----------------------------------------------------------------------
// SLIDE 8 DATA: AI vs Human Contextual Thinking Scenarios
// ----------------------------------------------------------------------
const SLIDE8_CONTEXT_CASES = [
  {
    id: 1,
    title: '사례 1: 미묘한 뉘앙스와 비언어적 비꼼(Irony)',
    scenario: '수업 시간에 숙제를 해오지 않은 학생에게 선생님이 표정을 어둡게 하며 "와~ 너 오늘 진짜 준비 완벽하게 잘해왔구나?"라고 말했다.',
    aiAnalysis: '🤖 AI 분석: 문장 내 "준비 완벽하게 잘해왔구나" 긍정 키워드 99.2% 인식 → 칭찬으로 해석하여 "선생님께 감사 인사를 드리세요" 답변.',
    humanAnalysis: '🧠 인간 분석: 선생님의 무거운 표정, 억양, 숙제를 안 가져온 현재 상황(Context)을 조합하여 1초 만에 짓궂은 비꼼과 지적임을 간파함.',
    insight: 'AI는 수억 개의 텍스트를 학습해도 당장의 상황(Context)과 감정 뉘앙스를 놓치지만, 인간은 단 한 두 번의 경험만으로도 상황 맥락을 직관적으로 파악합니다.'
  },
  {
    id: 2,
    title: '사례 2: 직관적 본능 및 위험 판단 (Risk Context)',
    scenario: '어두운 밤길을 혼자 걷다가, 골목길 귀퉁이에서 사나운 셰퍼드가 꼬리를 낮추고 낮게 으르렁거리는 것을 발견했다.',
    aiAnalysis: '🤖 AI 분석: 개 음성 파형 10만 건 데이터베이스 조회, 주파수 Hz 계산, 위협 가능성 확률 컴퓨팅 연산 수행.',
    humanAnalysis: '🧠 인간 분석: 과거의 경험과 인간 본능적 맥락 파악으로 0.1초 만에 위험을 직감하고 조용히 멈춰 서서 안전을 확보함.',
    insight: 'AI는 방대한 빅데이터와 연산 전력이 필수적이지만, 인간은 삶의 직관적 경험만으로 위험 맥락을 판단하고 즉시 행동합니다.'
  },
  {
    id: 3,
    title: "사례 3: 한국어의 '눈치'와 비언어적 맥락 (Social Context)",
    scenario: '친구 집에서 놀다가 친구 어머니께서 "어머, 벌써 9시네~ 00이 집에서 걱정하시겠다^^"라고 따뜻하게 말씀하셨다.',
    aiAnalysis: '🤖 AI 분석: 시간을 알려주는 친절한 문장으로 해석하여 "네, 아직 9시밖에 안 됐으니 더 놀아도 됩니다" 답변.',
    humanAnalysis: '🧠 인간 분석: 이제 집으로 돌아갈 시간이라는 정중한 돌려 말하기(눈치/맥락)임을 직관적으로 이해하고 인사를 드린 후 귀가함.',
    insight: '인간 문화 고유의 비언어적 맥락과 사회적 예의는 단순 알고리즘 데이터 수집으로는 완전히 대체할 수 없는 불변의 영역입니다.'
  }
];

// ----------------------------------------------------------------------
// SLIDE 10 DATA: Historical Future Prediction Failures (1900 -> 2000)
// ----------------------------------------------------------------------
const SLIDE10_PREDICTION_FAILURES = [
  {
    id: 1,
    title: '🐋 고래가 끄는 잠수함 (1900년 상상도)',
    pastVision: '1900년대 사람들은 2000년의 바닷속 수송 기술로 훈련된 거대한 고래가 버스를 끌 것이라 예상함.',
    realFuture: '실제 2000년대 미래 기술은 디젤/원자력 동력 엔진과 전자 탐지 장치를 갖춘 현대식 잠수함으로 발전함.',
    lesson: '사람들은 새로운 기술(수송)이 나오면 과거의 익숙한 요소(고래, 동물)를 연결하려 하지만, 실제 미래는 동력 시스템 자체의 패러다임 전환으로 일어납니다.'
  },
  {
    id: 2,
    title: '🦇 기계 날개를 단 소방관 (1900년 상상도)',
    pastVision: '박쥐처럼 생긴 기계 날개를 등에 메고 하늘을 날아다니며 불을 끌 것이라 예상함.',
    realFuture: '실제 2000년대 미래는 소방 헬리콥터, 고층 사다리차, 무인 드론 소방 기술로 발전함.',
    lesson: '인간의 신체 확장(날개)만을 생각했던 과거와 달리, 미래 기술은 독립된 기계 시스템과 자동화 시스템으로 구현되었습니다.'
  },
  {
    id: 3,
    title: '📚 책을 맷돌처럼 갈아서 뇌로 주입하는 교실 (1900년 상상도)',
    pastVision: '교과서를 맷돌 기계에 넣고 돌리면 전선관을 통해 학생들의 귀로 지식이 직접 주입될 것이라 상상함.',
    realFuture: '실제 2000년대 미래는 태블릿 PC, 인터넷 포털, 인공지능 상호작용 시뮬레이터로 지식을 탐구함.',
    lesson: '지식을 기계적 주입으로 바라본 1900년대 생각과 달리, 미래 교육은 학생 주도형 디지털 탐구로 발전했습니다.'
  }
];

export default function AISimulator({ soundEnabled, reducedMotion, showToast }: AISimulatorProps) {
  // Current Slide Number (1 to 17)
  const [currentSlide, setCurrentSlide] = useState<number>(1);

  // ------------------------------------------------------------------
  // SLIDE 2 STATE: Narrow vs General AI Sandbox
  // ------------------------------------------------------------------
  const [selectedExampleId, setSelectedExampleId] = useState<string>('alphago');

  // ------------------------------------------------------------------
  // SLIDE 3 STATE: Machine Learning Types
  // ------------------------------------------------------------------
  const [mlTab, setMlTab] = useState<'classification' | 'regression' | 'clustering'>('classification');
  const [regHours, setRegHours] = useState<number>(5);
  const [clusterK, setClusterK] = useState<number>(3);

  // ------------------------------------------------------------------
  // SLIDE 5 STATE: Neural Network Weight & Noise Sandbox
  // ------------------------------------------------------------------
  const [weightW1, setWeightW1] = useState<number>(1.2);
  const [biasB, setBiasB] = useState<number>(0.5);
  const [noiseLevel, setNoiseLevel] = useState<number>(10);

  // ------------------------------------------------------------------
  // SLIDE 6 STATE: Generative Multimodal Prompt Engineering
  // ------------------------------------------------------------------
  const [promptSubject, setPromptSubject] = useState('자율주행 미래 로봇');
  const [promptStyle, setPromptStyle] = useState('사이버펑크 네온 아트');
  const [promptMedium, setPromptMedium] = useState('3D 디지털 렌더링');

  // ------------------------------------------------------------------
  // SLIDE 7 STATE: Deepfake Inspection Magnifier Lab
  // ------------------------------------------------------------------
  const [inspectionRound, setInspectionRound] = useState<number>(0);
  const [selectedAnswer7, setSelectedAnswer7] = useState<'A' | 'B' | null>(null);

  // ------------------------------------------------------------------
  // SLIDE 9 STATE: Anthropic Military Dilemma Policy Simulator
  // ------------------------------------------------------------------
  const [anthropicRole, setAnthropicRole] = useState<'ceo' | 'dod'>('ceo');
  const [policyDecision, setPolicyDecision] = useState<'refuse' | 'accept' | null>(null);

  // ------------------------------------------------------------------
  // SLIDE 11 STATE: Smartphone SNS Mental Health Model
  // ------------------------------------------------------------------
  const [screenHours, setScreenHours] = useState<number>(6);
  const [likeStress, setLikeStress] = useState<number>(80);

  // ------------------------------------------------------------------
  // SLIDE 12 & 13 PHYSICS CANVASES
  // ------------------------------------------------------------------
  const singleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const doubleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [singleL, setSingleL] = useState<number>(120);
  const [isSinglePlay, setIsSinglePlay] = useState<boolean>(true);

  const [doubleDelta, setDoubleDelta] = useState<number>(0.001);
  const [isDoublePlay, setIsDoublePlay] = useState<boolean>(true);
  const [divergeDistancePx, setDivergeDistancePx] = useState<number>(0);

  // ------------------------------------------------------------------
  // SLIDE 16 STATE: 10-Item Diagnostic Checklist
  // ------------------------------------------------------------------
  const [checklist, setChecklist] = useState<{ [key: number]: boolean }>({
    1: true, 2: true, 3: false, 4: true
  });

  // ------------------------------------------------------------------
  // SLIDE 17 STATE: Student Portfolio Card
  // ------------------------------------------------------------------
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('중학교 2학년 기술 3반');
  const [selectedValues, setSelectedValues] = useState<string[]>([
    '기초 학문 (수학·물리)',
    '인문학적 소양 (역사·철학)',
    '독립심과 주체적 사고'
  ]);
  const [studentPledge, setStudentPledge] = useState(
    'AI는 기술적 도구로 주체적으로 활용하되, 역사를 읽고 철학을 고민하며 나만의 고유한 색깔을 지닌 사람이 되겠습니다.'
  );

  // ------------------------------------------------------------------
  // SINGLE PENDULUM CANVAS EFFECT (SLIDE 12)
  // ------------------------------------------------------------------
  useEffect(() => {
    if (currentSlide !== 12) return;
    const canvas = singleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let theta = Math.PI / 3;
    let omega = 0;
    const g = 9.81;
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.03);
      lastTime = now;

      if (isSinglePlay) {
        const alpha = (-g / (singleL / 100)) * Math.sin(theta);
        omega += alpha * dt * 2.5;
        theta += omega * dt * 2.5;
      }

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = 40;
      const px = cx + singleL * 1.4 * Math.sin(theta);
      const py = cy + singleL * 1.4 * Math.cos(theta);

      ctx.clearRect(0, 0, w, h);

      // Rod
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Bob
      ctx.beginPath();
      ctx.arc(px, py, 16, 0, 2 * Math.PI);
      ctx.fillStyle = '#34D399';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Pivot
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, 2 * Math.PI);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      // Formula Text
      const T = (2 * Math.PI * Math.sqrt((singleL / 100) / g)).toFixed(2);
      ctx.fillStyle = '#A7F3D0';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(`정확히 예측된 주기 T = 2π√(L/g) = ${T}초`, 20, h - 20);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [currentSlide, singleL, isSinglePlay]);

  // ------------------------------------------------------------------
  // DOUBLE PENDULUM CHAOS CANVAS EFFECT (SLIDE 13)
  // ------------------------------------------------------------------
  useEffect(() => {
    if (currentSlide !== 13) return;
    const canvas = doubleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const g = 9.81;
    const l1 = 90; const l2 = 90;
    const m1 = 10; const m2 = 10;

    let t1_A = Math.PI / 2;
    let t2_A = Math.PI / 2;
    let w1_A = 0; let w2_A = 0;

    let t1_B = Math.PI / 2 + doubleDelta;
    let t2_B = Math.PI / 2 + doubleDelta;
    let w1_B = 0; let w2_B = 0;

    const trailA: { x: number; y: number }[] = [];
    const trailB: { x: number; y: number }[] = [];

    const getDerivs = (t1: number, t2: number, w1: number, w2: number) => {
      const d = t1 - t2;
      const num1 = -g * (2 * m1 + m2) * Math.sin(t1) - m2 * g * Math.sin(t1 - 2 * t2) - 2 * Math.sin(d) * m2 * (w2 * w2 * l2 + w1 * w1 * l1 * Math.cos(d));
      const den1 = l1 * (2 * m1 + m2 - m2 * Math.cos(2 * t1 - 2 * t2));
      const a1 = num1 / den1;

      const num2 = 2 * Math.sin(d) * (w1 * w1 * l1 * (m1 + m2) + g * (m1 + m2) * Math.cos(t1) + w2 * w2 * l2 * m2 * Math.cos(d));
      const den2 = l2 * (2 * m1 + m2 - m2 * Math.cos(2 * t1 - 2 * t2));
      const a2 = num2 / den2;

      return { a1, a2 };
    };

    const rk4 = (t1: number, t2: number, w1: number, w2: number, dt: number) => {
      const k1 = getDerivs(t1, t2, w1, w2);
      const k2 = getDerivs(t1 + 0.5 * dt * w1, t2 + 0.5 * dt * w2, w1 + 0.5 * dt * k1.a1, w2 + 0.5 * dt * k1.a2);
      const k3 = getDerivs(t1 + 0.5 * dt * w1, t2 + 0.5 * dt * w2, w1 + 0.5 * dt * k2.a1, w2 + 0.5 * dt * k2.a2);
      const k4 = getDerivs(t1 + dt * w1, t2 + dt * w2, w1 + dt * k3.a1, w2 + dt * k3.a2);

      const nw1 = w1 + (dt / 6) * (k1.a1 + 2 * k2.a1 + 2 * k3.a1 + k4.a1);
      const nw2 = w2 + (dt / 6) * (k1.a2 + 2 * k2.a2 + 2 * k3.a2 + k4.a2);
      const nt1 = t1 + (dt / 6) * (w1 + 2 * w1 + 2 * w1 + w1);
      const nt2 = t2 + (dt / 6) * (w2 + 2 * w2 + 2 * w2 + w2);

      return { t1: nt1, t2: nt2, w1: nw1, w2: nw2 };
    };

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.03);
      lastTime = now;

      if (isDoublePlay) {
        const resA = rk4(t1_A, t2_A, w1_A, w2_A, dt * 3.5);
        t1_A = resA.t1; t2_A = resA.t2; w1_A = resA.w1; w2_A = resA.w2;

        const resB = rk4(t1_B, t2_B, w1_B, w2_B, dt * 3.5);
        t1_B = resB.t1; t2_B = resB.t2; w1_B = resB.w1; w2_B = resB.w2;
      }

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = 80;

      const x1_A = cx + l1 * Math.sin(t1_A);
      const y1_A = cy + l1 * Math.cos(t1_A);
      const x2_A = x1_A + l2 * Math.sin(t2_A);
      const y2_A = y1_A + l2 * Math.cos(t2_A);

      const x1_B = cx + l1 * Math.sin(t1_B);
      const y1_B = cy + l1 * Math.cos(t1_B);
      const x2_B = x1_B + l2 * Math.sin(t2_B);
      const y2_B = y1_B + l2 * Math.cos(t2_B);

      const dist = Math.sqrt((x2_A - x2_B) ** 2 + (y2_A - y2_B) ** 2);
      setDivergeDistancePx(Math.round(dist));

      trailA.push({ x: x2_A, y: y2_A });
      trailB.push({ x: x2_B, y: y2_B });
      if (trailA.length > 250) trailA.shift();
      if (trailB.length > 250) trailB.shift();

      ctx.clearRect(0, 0, w, h);

      // Trail A (Cyan)
      if (trailA.length > 1) {
        ctx.beginPath();
        ctx.strokeStyle = '#06B6D4';
        ctx.lineWidth = 2.5;
        for (let i = 0; i < trailA.length - 1; i++) {
          ctx.moveTo(trailA[i].x, trailA[i].y);
          ctx.lineTo(trailA[i + 1].x, trailA[i + 1].y);
        }
        ctx.stroke();
      }

      // Trail B (Magenta)
      if (trailB.length > 1) {
        ctx.beginPath();
        ctx.strokeStyle = '#EC4899';
        ctx.lineWidth = 2.5;
        for (let i = 0; i < trailB.length - 1; i++) {
          ctx.moveTo(trailB[i].x, trailB[i].y);
          ctx.lineTo(trailB[i + 1].x, trailB[i + 1].y);
        }
        ctx.stroke();
      }

      // Rods A
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x1_A, y1_A);
      ctx.lineTo(x2_A, y2_A);
      ctx.strokeStyle = '#06B6D4';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Rods B
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x1_B, y1_B);
      ctx.lineTo(x2_B, y2_B);
      ctx.strokeStyle = '#EC4899';
      ctx.lineWidth = 3;
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [currentSlide, doubleDelta, isDoublePlay]);

  return (
    <div className="flex flex-col gap-6 text-slate-100 font-sans pb-20">
      {/* Top Main Navigation Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 border border-indigo-500/30 shadow-2xl flex flex-col gap-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                <Brain className="w-4 h-4 text-cyan-400" /> 중2 기술과 2차시(90분) 풍성한 실습관
              </span>
              <span className="bg-purple-500/20 text-purple-300 border border-purple-400/30 text-xs font-black px-3 py-1 rounded-full">
                PDF 17개 슬라이드 100% 1:1 풍부한 매핑
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              🤖 AI 시대의 기술과 인간: 무엇을 가르치고 배워야 하나?
            </h2>
          </div>

          {/* Quick Slide Navigation Buttons */}
          <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-2xl border border-slate-800 shrink-0">
            <button
              onClick={() => setCurrentSlide((prev) => Math.max(1, prev - 1))}
              disabled={currentSlide === 1}
              className="p-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> 이전 쪽
            </button>
            <span className="text-xs font-mono font-black text-cyan-400 px-3 py-1.5 bg-cyan-950/60 rounded-xl border border-cyan-500/30">
              Slide {currentSlide} / 17
            </span>
            <button
              onClick={() => setCurrentSlide((prev) => Math.min(17, prev + 1))}
              disabled={currentSlide === 17}
              className="p-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 disabled:opacity-30 rounded-xl text-xs font-black transition-all flex items-center gap-1 cursor-pointer"
            >
              다음 쪽 <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 17 Slide Step Navigator Bar */}
        <div className="grid grid-cols-6 sm:grid-cols-9 md:grid-cols-17 gap-1.5 pt-3 border-t border-slate-800">
          {Array.from({ length: 17 }).map((_, i) => {
            const slideNum = i + 1;
            const isLesson1 = slideNum <= 7;
            return (
              <button
                key={slideNum}
                onClick={() => setCurrentSlide(slideNum)}
                className={`py-2 text-[11px] font-black rounded-xl transition-all cursor-pointer flex flex-col items-center justify-center border ${
                  currentSlide === slideNum
                    ? 'bg-cyan-500 text-slate-950 border-cyan-300 scale-105 shadow-md shadow-cyan-500/30 font-bold'
                    : isLesson1
                    ? 'bg-slate-900 text-slate-300 border-slate-800 hover:border-cyan-500/50'
                    : 'bg-slate-900 text-purple-300 border-slate-800 hover:border-purple-500/50'
                }`}
                title={`Slide ${slideNum}: ${isLesson1 ? '1차시' : '2차시'}`}
              >
                <span>p.{slideNum}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =================================================================== */}
      {/* PAGE 1: AI 시대 교육의 본질 탐구 프레임워크 */}
      {/* =================================================================== */}
      {currentSlide === 1 && (
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col gap-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-black text-cyan-400 uppercase tracking-widest block">Page 1 • 교육의 본질</span>
            <h3 className="text-2xl font-black text-white mt-1">인공지능 시대에 무엇을 가르치고 배워야 하나?</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              기술이 눈부시게 변화하는 시대일수록 <strong>"변하지 않는 가치"</strong>에 집중해야 합니다. 본 시뮬레이터는 인공지능의 메커니즘과 한계부터 복잡계 카오스 이론, 그리고 인간 본성과 3대 핵심 역량까지 풍부한 사례와 함께 탐구합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950 p-6 rounded-2xl border border-cyan-500/30 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="p-3 bg-cyan-500/20 text-cyan-400 rounded-xl font-black text-lg">1차시</span>
                <div>
                  <h4 className="text-base font-black text-white">AI의 발전과 한계 (Page 1 ~ Page 7)</h4>
                  <p className="text-xs text-slate-400">기술의 정확한 메커니즘 체감</p>
                </div>
              </div>
              <div className="text-xs text-slate-300 flex flex-col gap-2.5 leading-relaxed border-t border-slate-800 pt-3">
                <p>• <strong>Narrow AI vs General AGI:</strong> 10가지 실사례 분류 및 한계성 파악</p>
                <p>• <strong>머신러닝 3대 유형:</strong> 지도학습(분류/회귀) &amp; 비지도학습(클러스터링) 실습</p>
                <p>• <strong>판별형 vs 생성형 AI:</strong> 가중치 튜닝 &amp; 프롬프트 조합 창작</p>
                <p>• <strong>생성형 AI 탐지실:</strong> 돋보기 관찰로 광원 반사/텍스처 감별</p>
              </div>
            </div>

            <div className="bg-slate-950 p-6 rounded-2xl border border-purple-500/30 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="p-3 bg-purple-500/20 text-purple-400 rounded-xl font-black text-lg">2차시</span>
                <div>
                  <h4 className="text-base font-black text-white">미래 교육의 방향 (Page 8 ~ Page 17)</h4>
                  <p className="text-xs text-slate-400">인간 고유의 불변하는 역량 탐구</p>
                </div>
              </div>
              <div className="text-xs text-slate-300 flex flex-col gap-2.5 leading-relaxed border-t border-slate-800 pt-3">
                <p>• <strong>맥락적 사고 &amp; 윤리:</strong> 대량 데이터 AI vs 1회 경험 인간 &amp; 앤트로픽 갈등</p>
                <p>• <strong>미래 예측의 한계:</strong> 1900년 고래 잠수함 비유 &amp; 스마트폰 불안세대 모델</p>
                <p>• <strong>단진자 vs 이중진자 카오스:</strong> 초기각도 미세 차이로 분기하는 예측 불가능성</p>
                <p>• <strong>3대 불변 역량 &amp; 포트폴리오:</strong> 기초학문·주체성·언어능력 인증서 발급</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PAGE 2: Narrow AI vs General AI (AGI) - 10 Detailed Real-world Examples */}
      {/* =================================================================== */}
      {currentSlide === 2 && (
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col gap-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-black text-cyan-400 uppercase tracking-widest block">Page 2 • 인공지능의 개념</span>
            <h3 className="text-2xl font-black text-white mt-1">Narrow AI (특화형) vs General AI (범용 AGI) 샌드박스</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              현재 인공지능이 아무리 뛰어난 성과를 내더라도 그것은 특정 영역에만 한정된 <strong>Narrow AI(특화형 AI)</strong>입니다. 스스로 목표를 세우고 세상을 관찰하는 가상의 <strong>General AI(범용 AI / AGI)</strong>와 구분해야 합니다.
            </p>
          </div>

          {/* Interactive Examples Explorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Example List Menu */}
            <div className="lg:col-span-5 flex flex-col gap-2.5 bg-slate-950 p-4 rounded-2xl border border-slate-800 max-h-[420px] overflow-y-auto">
              <span className="text-xs font-black text-slate-400 mb-1">탐구할 AI 기술 사례 선택 (10종):</span>
              {SLIDE2_AI_EXAMPLES.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedExampleId(item.id)}
                  className={`p-3 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer flex justify-between items-center ${
                    selectedExampleId === item.id
                      ? item.category === 'narrow'
                        ? 'bg-cyan-950/70 border-cyan-400 text-cyan-200'
                        : 'bg-purple-950/70 border-purple-400 text-purple-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <span className="block text-white font-extrabold">{item.name}</span>
                    <span className="text-[10px] opacity-75 font-normal">[{item.domain}]</span>
                  </div>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                    item.category === 'narrow' ? 'bg-cyan-500/20 text-cyan-300' : 'bg-purple-500/20 text-purple-300'
                  }`}>
                    {item.category === 'narrow' ? 'Narrow AI' : 'General AGI'}
                  </span>
                </button>
              ))}
            </div>

            {/* Selected Example Detail Panel */}
            <div className="lg:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col gap-5 justify-between">
              {(() => {
                const activeItem = SLIDE2_AI_EXAMPLES.find((x) => x.id === selectedExampleId) || SLIDE2_AI_EXAMPLES[0];
                return (
                  <>
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black text-cyan-400 uppercase tracking-widest">
                          사례 분석: {activeItem.domain}
                        </span>
                        <span className={`text-xs font-black px-3 py-1 rounded-full ${
                          activeItem.category === 'narrow'
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                            : 'bg-purple-500/20 text-purple-300 border border-purple-400/40'
                        }`}>
                          {activeItem.category === 'narrow' ? '실존하는 특화형 (Narrow AI)' : '가상의 범용형 (General AGI)'}
                        </span>
                      </div>

                      <h4 className="text-xl font-black text-white">{activeItem.name}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed bg-slate-900 p-4 rounded-xl border border-slate-800">
                        {activeItem.desc}
                      </p>
                    </div>

                    <div className="p-4 bg-indigo-950/40 border border-indigo-500/30 rounded-xl text-xs text-indigo-200 leading-relaxed">
                      <strong className="block text-indigo-300 font-black mb-1">💡 구분의 핵심 이유:</strong>
                      {activeItem.reason}
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PAGE 3: Machine Learning Types & Real-world Industry Algorithms */}
      {/* =================================================================== */}
      {currentSlide === 3 && (
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col gap-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-black text-cyan-400 uppercase tracking-widest block">Page 3 • 머신러닝의 종류</span>
            <h3 className="text-2xl font-black text-white mt-1">Machine Learning 알고리즘 실습실</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              머신러닝은 데이터를 다루는 방식에 따라 <strong>지도학습 (Supervised Learning)</strong>과 <strong>비지도학습 (Unsupervised Learning)</strong>으로 나뉩니다. 각 알고리즘의 동작 원리를 파라미터를 조작하며 체험해보세요.
            </p>
          </div>

          {/* Tab Selection */}
          <div className="flex bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setMlTab('classification')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
                mlTab === 'classification' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-400'
              }`}
            >
              1. 지도학습 - 분류 (Classification)
            </button>
            <button
              onClick={() => setMlTab('regression')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
                mlTab === 'regression' ? 'bg-indigo-500 text-white font-black' : 'text-slate-400'
              }`}
            >
              2. 지도학습 - 회귀 (Regression)
            </button>
            <button
              onClick={() => setMlTab('clustering')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition-all ${
                mlTab === 'clustering' ? 'bg-purple-500 text-white font-black' : 'text-slate-400'
              }`}
            >
              3. 비지도학습 - 클러스터링 (Clustering)
            </button>
          </div>

          {/* Sandbox Canvas & Detailed Explanations */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col gap-6">
            {mlTab === 'classification' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="flex flex-col gap-3 text-xs">
                  <span className="font-black text-cyan-400 text-sm">입력(Input) + 정답(Output Label) 학습</span>
                  <p className="text-slate-300 leading-relaxed">
                    개 사진과 고양이 사진에 정답 태그를 붙여 학습시키면, 모델이 두 클래스를 가르는 <strong>결정 경계선(Decision Boundary)</strong>을 찾아냅니다.
                  </p>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <strong className="text-white block mb-1">산업 분야 활용 사례:</strong>
                    • 스팸 메일 분류 (스팸 vs 정상메일)<br />
                    • 의료 영상 판독 (악성 종양 vs 양성 종양)<br />
                    • 공장 부품 불량 검사 (정상 vs 불량)
                  </div>
                </div>

                <div className="w-full h-56 bg-slate-900 rounded-2xl border border-slate-800 relative flex items-center justify-center overflow-hidden">
                  <div className="absolute top-6 left-8 text-cyan-400 text-sm font-bold flex items-center gap-1">
                    🐱 고양이 그룹 (Class A)
                  </div>
                  <div className="absolute bottom-6 right-8 text-pink-400 text-sm font-bold flex items-center gap-1">
                    🐶 강아지 그룹 (Class B)
                  </div>
                  <div className="w-full h-1 bg-cyan-400 rotate-12 shadow-lg shadow-cyan-400/50" />
                  <span className="absolute text-[10px] font-mono text-cyan-300 bg-slate-950 px-2 py-1 rounded border border-cyan-500/40">
                    Decision Boundary (결정 경계)
                  </span>
                </div>
              </div>
            )}

            {mlTab === 'regression' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="flex flex-col gap-3 text-xs">
                  <span className="font-black text-indigo-400 text-sm">연속적인 수치 데이터 예측 (Linear Regression)</span>
                  <p className="text-slate-300 leading-relaxed">
                    공부 시간과 시험 점수의 상관관계를 최적의 추세선($y = ax + b$)으로 피팅하여 예측합니다.
                  </p>

                  <div className="flex items-center gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="font-bold text-slate-300">공부 시간 조절:</span>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={regHours}
                      onChange={(e) => setRegHours(Number(e.target.value))}
                      className="w-32 accent-indigo-400"
                    />
                    <span className="text-indigo-400 font-mono font-black">{regHours}시간</span>
                  </div>

                  <div className="bg-indigo-950/40 p-3 rounded-xl border border-indigo-500/30 text-indigo-200">
                    <strong>예상 시험 점수:</strong> <span className="text-base font-black text-white">{Math.min(100, 40 + regHours * 6)}점</span>
                  </div>
                </div>

                <div className="w-full h-56 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-center p-4">
                  <div className="w-full h-full border-l-2 border-b-2 border-slate-700 relative flex items-end p-2">
                    <div
                      className="w-full h-1 bg-indigo-400 origin-bottom-left transition-all duration-300"
                      style={{ transform: `rotate(-${20 + regHours * 4}deg)` }}
                    />
                    <span className="absolute top-4 right-4 text-xs font-mono text-indigo-300">
                      Trend Line ($y = 6x + 40$)
                    </span>
                  </div>
                </div>
              </div>
            )}

            {mlTab === 'clustering' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="flex flex-col gap-3 text-xs">
                  <span className="font-black text-purple-400 text-sm">정답 라벨 없이 스스로 그룹화 (K-Means)</span>
                  <p className="text-slate-300 leading-relaxed">
                    입력 데이터 간의 거리를 계산하여 유사한 특징을 가진 데이터들을 $K$개의 군집(Cluster)으로 자동으로 묶어줍니다.
                  </p>

                  <div className="flex items-center gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="font-bold text-slate-300">군집 개수(K):</span>
                    {[2, 3, 4].map((k) => (
                      <button
                        key={k}
                        onClick={() => setClusterK(k)}
                        className={`px-3 py-1 text-xs font-bold rounded-lg ${
                          clusterK === k ? 'bg-purple-500 text-white' : 'bg-slate-900 text-slate-400'
                        }`}
                      >
                        K = {k}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="w-full h-56 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-around p-4">
                  {Array.from({ length: clusterK }).map((_, i) => (
                    <div key={i} className="w-24 h-24 rounded-full border-2 border-dashed border-purple-400 flex flex-col items-center justify-center text-xs font-bold text-purple-300 bg-purple-950/30">
                      <span>Cluster #{i + 1}</span>
                      <span className="text-[10px] text-slate-400 font-normal">고객 그룹 {i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PAGE 4 & 5: Discriminative Neural Networks (AlphaGo Neural Net Sandbox) */}
      {/* =================================================================== */}
      {(currentSlide === 4 || currentSlide === 5) && (
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col gap-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-black text-cyan-400 uppercase tracking-widest block">
              Page {currentSlide} • 인공지능 어디까지 왔나?
            </span>
            <h3 className="text-2xl font-black text-white mt-1">판별형 신경망 (알파고 유형 - 정답 분류)</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              판별형 신경망은 주어진 사진 픽셀 입력을 입력받아 <strong>은닉 레이어(Hidden Layers)</strong>의 가중치($W$)와 편향($b$)을 통과시키며 각 클래스별 최종 확률을 계산해냅니다.
            </p>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Input */}
              <div className="flex flex-col items-center gap-3 bg-slate-900 p-4 rounded-xl border border-slate-800">
                <span className="text-xs font-black text-slate-400">Input 입력 사전 (고양이)</span>
                <img
                  src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=300&q=80"
                  alt="Cat"
                  className="w-28 h-28 object-cover rounded-xl border-2 border-cyan-400"
                />
              </div>

              {/* Weights & Biases Sandbox */}
              <div className="flex flex-col gap-3 bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs">
                <span className="font-black text-cyan-400 text-center">신경망 가중치($W$) 및 노이즈 조절</span>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>가중치 ($W_1$):</span>
                    <span className="text-cyan-400 font-mono font-bold">{weightW1}</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="2.5"
                    step="0.1"
                    value={weightW1}
                    onChange={(e) => setWeightW1(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>편향 ($b_1$):</span>
                    <span className="text-cyan-400 font-mono font-bold">{biasB}</span>
                  </div>
                  <input
                    type="range"
                    min="-1.0"
                    max="1.0"
                    step="0.1"
                    value={biasB}
                    onChange={(e) => setBiasB(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
              </div>

              {/* Output Probability */}
              <div className="flex flex-col gap-2.5 bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs">
                <span className="font-black text-slate-400 mb-1">Output 확률 출력 (Softmax)</span>
                <div>
                  <div className="flex justify-between font-bold text-cyan-300 mb-1">
                    <span>🐱 고양이</span> <span className="font-mono">{Math.min(99, Math.round(85 * weightW1))}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-400 h-full rounded-full transition-all" style={{ width: `${Math.min(99, Math.round(85 * weightW1))}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-bold text-slate-400 mb-1">
                    <span>🐶 강아지</span> <span className="font-mono">{Math.max(1, Math.round(10 / weightW1))}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-slate-600 h-full rounded-full" style={{ width: `${Math.max(1, Math.round(10 / weightW1))}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-bold text-slate-400 mb-1">
                    <span>🐦 새</span> <span className="font-mono">3%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-slate-600 h-full rounded-full" style={{ width: '3%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PAGE 6 & 7: Generative AI & Deepfake Inspection Challenge */}
      {/* =================================================================== */}
      {(currentSlide === 6 || currentSlide === 7) && (
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col gap-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-black text-purple-400 uppercase tracking-widest block">
              Page {currentSlide} • 생성형 인공지능의 확장
            </span>
            <h3 className="text-2xl font-black text-white mt-1">
              {currentSlide === 6 ? '생성형 AI (ChatGPT / Diffusion 유형) 프롬프트 캔버스' : '어느 쪽이 AI가 만든 사진일까요? (정밀 감별실)'}
            </h3>
          </div>

          {currentSlide === 6 ? (
            <div className="bg-slate-950 p-6 rounded-2xl border border-purple-500/30 flex flex-col gap-5 text-xs">
              <div className="flex items-center gap-2 text-purple-300 font-black text-sm">
                <Sparkles className="w-5 h-5 text-purple-400" /> 프롬프트(Prompt) 조합 멀티모달 창작실
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">주제 (Subject):</label>
                  <select
                    value={promptSubject}
                    onChange={(e) => setPromptSubject(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="자율주행 미래 로봇">자율주행 미래 로봇</option>
                    <option value="달에서 그림을 그리는 고양이">달에서 그림을 그리는 고양이</option>
                    <option value="미래 도시 수송기술">미래 도시 수송기술</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">화풍 스타일 (Style):</label>
                  <select
                    value={promptStyle}
                    onChange={(e) => setPromptStyle(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="사이버펑크 네온 아트">사이버펑크 네온 아트</option>
                    <option value="19세기 인상파 유화">19세기 인상파 유화</option>
                    <option value="수묵화 백묘법 스타일">수묵화 백묘법 스타일</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">매체 렌더링 (Medium):</label>
                  <select
                    value={promptMedium}
                    onChange={(e) => setPromptMedium(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="3D 디지털 렌더링">3D 디지털 렌더링</option>
                    <option value="8K 초고화질 사진">8K 초고화질 사진</option>
                    <option value="수채화 애니메이션">수채화 애니메이션</option>
                  </select>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 text-center font-serif text-purple-300 text-sm leading-relaxed">
                "생성형 AI 잠재 공간(Latent Space) 패턴 합성: [{promptSubject}] + [{promptStyle}] + [{promptMedium}]"
              </div>
            </div>
          ) : (
            /* SLIDE 7 DETECT INSPECTION LAB */
            <div className="bg-slate-950 p-6 rounded-2xl border border-purple-500/30 flex flex-col gap-5 text-xs">
              <h4 className="text-sm font-black text-white">
                {SLIDE7_INSPECTIONS[inspectionRound].title}
              </h4>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setSelectedAnswer7('A')}
                  className={`p-2 rounded-2xl border-2 transition-all cursor-pointer ${
                    selectedAnswer7 === 'A' ? 'border-cyan-400 bg-cyan-950/40' : 'border-slate-800'
                  }`}
                >
                  <img src={SLIDE7_INSPECTIONS[inspectionRound].imgA} alt="Option A" className="w-full h-48 object-cover rounded-xl" />
                  <span className="text-xs font-bold text-white mt-2 block">A 사진</span>
                </button>
                <button
                  onClick={() => setSelectedAnswer7('B')}
                  className={`p-2 rounded-2xl border-2 transition-all cursor-pointer ${
                    selectedAnswer7 === 'B' ? 'border-cyan-400 bg-cyan-950/40' : 'border-slate-800'
                  }`}
                >
                  <img src={SLIDE7_INSPECTIONS[inspectionRound].imgB} alt="Option B" className="w-full h-48 object-cover rounded-xl" />
                  <span className="text-xs font-bold text-white mt-2 block">B 사진</span>
                </button>
              </div>

              {selectedAnswer7 && (
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed flex flex-col gap-2">
                  <strong className="text-cyan-400 text-sm font-black">
                    {selectedAnswer7 === SLIDE7_INSPECTIONS[inspectionRound].aiSide ? '✅ 정답입니다!' : '❌ 다시 확인해보세요!'} (정답: {SLIDE7_INSPECTIONS[inspectionRound].aiSide} 사진이 AI 생성물)
                  </strong>
                  <p className="whitespace-pre-line text-purple-200 font-bold">
                    {SLIDE7_INSPECTIONS[inspectionRound].spotDesc}
                  </p>
                  <p className="opacity-80 italic">
                    💡 원리: {SLIDE7_INSPECTIONS[inspectionRound].pedagogy}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* PAGE 8 & 9: Human vs AI Context & Anthropic Ethics Case Study */}
      {/* =================================================================== */}
      {(currentSlide === 8 || currentSlide === 9) && (
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col gap-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-black text-purple-400 uppercase tracking-widest block">
              Page {currentSlide} • 인공지능과 인간, 뭐가 다를까?
            </span>
            <h3 className="text-2xl font-black text-white mt-1">
              {currentSlide === 8 ? '맥락적 사고 (Contextual Thinking) 비교 대결' : '인공지능을 단순 도구로 보는 것의 위험성 (앤트로픽 갈등)'}
            </h3>
          </div>

          {currentSlide === 8 ? (
            <div className="flex flex-col gap-4">
              {SLIDE8_CONTEXT_CASES.map((item) => (
                <div key={item.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col gap-3 text-xs">
                  <h4 className="font-black text-cyan-400 text-sm">{item.title}</h4>
                  <p className="text-white font-bold bg-slate-900 p-3 rounded-xl border border-slate-800">
                    "{item.scenario}"
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 text-slate-300">
                      {item.aiAnalysis}
                    </div>
                    <div className="bg-purple-950/40 p-3.5 rounded-xl border border-purple-500/30 text-purple-200 font-bold">
                      {item.humanAnalysis}
                    </div>
                  </div>

                  <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-amber-200 font-extrabold">
                    💡 핵심 인사이트: {item.insight}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* SLIDE 9 ANTHROPIC CASE STUDY */
            <div className="bg-slate-950 p-6 rounded-2xl border border-rose-500/30 flex flex-col gap-5 text-xs">
              <div className="flex items-center gap-2.5 text-rose-400 font-black text-base">
                <ShieldAlert className="w-6 h-6" /> 미 국방부 vs AI 기업 앤트로픽(Anthropic) 계약 파기 심층 분석
              </div>
              <p className="text-slate-300 leading-relaxed">
                인공지능은 단순히 인간이 조종하는 렌치나 망치 같은 <strong>단순 도구 이상의 특성–예측 불가능성</strong>을 지닙니다. AI 모델이 군사적 전장에서 자율적 판단을 내릴 때 초래될 무기화 윤리 문제로 인해 앤트로픽은 국방부 계약을 거부했습니다.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
                <button
                  onClick={() => setPolicyDecision('refuse')}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    policyDecision === 'refuse' ? 'bg-emerald-950 border-emerald-400 text-emerald-200 ring-4 ring-emerald-500/20' : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  <strong className="block text-sm font-black text-emerald-400 mb-1">선택 A: 앤트로픽 CEO (계약 파기 &amp; 무기화 거부)</strong>
                  AI는 예측 불가능성을 지닌 시스템이므로 군사 자율 무기 전장 활용을 단호히 거부합니다.
                </button>
                <button
                  onClick={() => setPolicyDecision('accept')}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    policyDecision === 'accept' ? 'bg-rose-950 border-rose-400 text-rose-200 ring-4 ring-rose-500/20' : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  <strong className="block text-sm font-black text-rose-400 mb-1">선택 B: 국방부 장관 (전장 AI 강제 도입)</strong>
                  국가 안보와 압도적 군사 기술 우위를 위해 AI 전장 도입을 추진하려 합니다.
                </button>
              </div>

              {policyDecision && (
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 text-slate-200 leading-relaxed">
                  <strong className="text-cyan-400 font-bold block mb-1">시뮬레이션 분석 결과:</strong>
                  {policyDecision === 'refuse'
                    ? '안전성과 기술 윤리를 지켜냈지만, 국가기관과의 갈등과 전장 기술 압박이 존재합니다.'
                    : '기술 효율성은 얻었으나, AI의 예측 불가능한 오류 시 자율 무기의 통제 불능 및 오남용 위험성이 극대화됩니다.'}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* PAGE 10 & 11: Future Prediction Failures & Haidt's Anxious Generation */}
      {/* =================================================================== */}
      {(currentSlide === 10 || currentSlide === 11) && (
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col gap-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-black text-cyan-400 uppercase tracking-widest block">
              Page {currentSlide} • 미래 예측과 사회적 영향
            </span>
            <h3 className="text-2xl font-black text-white mt-1">
              {currentSlide === 10 ? '미래 예측은 왜 어려울까? (1900년 상상도 타임머신)' : '스마트폰의 영향과 『불안세대』 (조나선 하이트)'}
            </h3>
          </div>

          {currentSlide === 10 ? (
            <div className="flex flex-col gap-4">
              {SLIDE10_PREDICTION_FAILURES.map((item) => (
                <div key={item.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col gap-3 text-xs">
                  <h4 className="font-black text-cyan-400 text-sm">{item.title}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 text-slate-300">
                      <strong className="text-amber-400 block mb-1">1900년 사람들의 예측:</strong>
                      {item.pastVision}
                    </div>
                    <div className="bg-indigo-950/40 p-3.5 rounded-xl border border-indigo-500/30 text-indigo-200">
                      <strong className="text-cyan-300 block mb-1">실제 2000년대 미래:</strong>
                      {item.realFuture}
                    </div>
                  </div>
                  <p className="text-slate-300 opacity-90 italic">💡 분석: {item.lesson}</p>
                </div>
              ))}
            </div>
          ) : (
            /* SLIDE 11 SMARTPHONE ANXIETY */
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col gap-5 text-xs">
              <div className="flex items-center gap-2 text-indigo-400 font-black text-sm">
                <Smartphone className="w-5 h-5" /> 조나선 하이트 책 『불안세대』 데이터 모델 분석
              </div>
              <p className="text-slate-300 leading-relaxed">
                2010~2015년 사이 서구에서 아이들의 우울증이 3배 이상 급증했습니다. 이는 스마트폰과 SNS가 도입되어 '좋아요' 경쟁과 스트레스를 유발한 시기와 일치합니다. 반면 한국은 3년 늦게 도입되었음에도 문화적 차이로 악화 영향이 비교적 적었습니다.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-2">
                  <span className="font-bold text-slate-300">스마트폰 사용 시간:</span>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={screenHours}
                    onChange={(e) => setScreenHours(Number(e.target.value))}
                    className="w-full accent-indigo-400"
                  />
                  <span className="text-indigo-400 font-mono font-black">{screenHours}시간/일</span>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-2">
                  <span className="font-bold text-slate-300">SNS 좋아요 비교 스트레스:</span>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={likeStress}
                    onChange={(e) => setLikeStress(Number(e.target.value))}
                    className="w-full accent-indigo-400"
                  />
                  <span className="text-indigo-400 font-mono font-black">{likeStress}%</span>
                </div>
              </div>

              <div className="p-4 bg-indigo-950/40 border border-indigo-500/30 rounded-xl text-indigo-200">
                <strong>예상 불안/우울 위험 지수:</strong> <span className="text-base font-black text-white">{Math.round((screenHours * 6) + (likeStress * 0.5))}%</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* PAGE 12 & 13: Predictable vs Unpredictable Chaos Pendulum Canvases */}
      {/* =================================================================== */}
      {(currentSlide === 12 || currentSlide === 13) && (
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col gap-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-black text-cyan-400 uppercase tracking-widest block">
              Page {currentSlide} • 예측 가능 vs 불가능한 세상
            </span>
            <h3 className="text-2xl font-black text-white mt-1">
              {currentSlide === 12 ? '예측 가능한 세상 (단진자 운동)' : '예측 불가능한 세상 (이중진자 - 카오스 이론)'}
            </h3>
          </div>

          {currentSlide === 12 ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5 bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col gap-4 text-xs">
                <h4 className="font-bold text-emerald-400 text-sm">단진자 (Single Pendulum) 물리 파라미터</h4>
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>줄 길이 (L):</span>
                    <span className="text-emerald-400 font-mono">{singleL} cm</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    value={singleL}
                    onChange={(e) => setSingleL(Number(e.target.value))}
                    className="w-full accent-emerald-400"
                  />
                </div>
                <button
                  onClick={() => setIsSinglePlay(!isSinglePlay)}
                  className="py-2.5 bg-emerald-500 text-slate-950 font-black rounded-xl cursor-pointer"
                >
                  {isSinglePlay ? '일시정지' : '시작'}
                </button>
              </div>

              <div className="md:col-span-7 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-center p-4">
                <canvas ref={singleCanvasRef} width={400} height={260} className="w-full max-w-[400px] h-[260px]" />
              </div>
            </div>
          ) : (
            /* SLIDE 13 DOUBLE PENDULUM CHAOS */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-4 bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col gap-4 text-xs">
                <h4 className="font-bold text-cyan-400 text-sm">이중진자 카오스 파라미터</h4>
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span>초기 각도 차이 (Δθ):</span>
                    <span className="text-cyan-400 font-mono">{doubleDelta.toFixed(4)} rad</span>
                  </div>
                  <input
                    type="range"
                    min="0.0001"
                    max="0.02"
                    step="0.0005"
                    value={doubleDelta}
                    onChange={(e) => setDoubleDelta(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex justify-between font-bold">
                  <span>이탈 거리:</span>
                  <span className="text-pink-400 font-mono text-sm">{divergeDistancePx} px</span>
                </div>
              </div>

              <div className="md:col-span-8 bg-slate-950 rounded-2xl border border-slate-800 p-4 flex items-center justify-center">
                <canvas ref={doubleCanvasRef} width={420} height={260} className="w-full max-w-[420px] h-[260px]" />
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* PAGE 14 & 15: Unchanging Values & 4 Fields */}
      {/* =================================================================== */}
      {(currentSlide === 14 || currentSlide === 15) && (
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col gap-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-black text-amber-400 uppercase tracking-widest block">
              Page {currentSlide} • 변하지 않는 가치는 무엇인가?
            </span>
            <h3 className="text-2xl font-black text-white mt-1">
              {currentSlide === 14 ? '기초 과학, 인문학적 소양, 독립심 피라미드' : 'AI 시대 우리가 배워야 할 4가지 본질 영역'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-slate-950 p-5 rounded-2xl border border-indigo-500/30 flex flex-col gap-2 text-xs">
              <span className="text-indigo-400 font-black text-sm">1. 기초 과학 (수학·물리)</span>
              <p className="text-slate-300 leading-relaxed">
                모든 산업 혁명의 기초이며, AI 자율주행과 알고리즘 자체도 수학과 물리의 산물입니다.
              </p>
            </div>
            <div className="bg-slate-950 p-5 rounded-2xl border border-purple-500/30 flex flex-col gap-2 text-xs">
              <span className="text-purple-400 font-black text-sm">2. 인문학 (역사·철학)</span>
              <p className="text-slate-300 leading-relaxed">
                인간의 본성은 수만 년간 변하지 않았기에 역사를 통해 행동 패턴을 배우고 철학으로 삶을 고민합니다.
              </p>
            </div>
            <div className="bg-slate-950 p-5 rounded-2xl border border-cyan-500/30 flex flex-col gap-2 text-xs">
              <span className="text-cyan-400 font-black text-sm">3. 언어 능력</span>
              <p className="text-slate-300 leading-relaxed">
                읽고, 쓰고, 듣고, 말하는 능력은 지식을 재정의하고 AI를 프롬프팅하는 본질적 도구입니다.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* PAGE 16 & 17: Diagnostic Test & Student Vision Portfolio Card */}
      {/* =================================================================== */}
      {(currentSlide === 16 || currentSlide === 17) && (
        <div className="bg-slate-900/90 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col gap-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-black text-cyan-400 uppercase tracking-widest block">
              Page {currentSlide} • AI 시대 교육의 최종 목표
            </span>
            <h3 className="text-2xl font-black text-white mt-1">
              {currentSlide === 16 ? 'AI 시대 3대 핵심 역량 진단 테스터' : 'AI 시대 성장 비전 인증서 (최종 포트폴리오)'}
            </h3>
          </div>

          {currentSlide === 16 ? (
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col gap-4 text-xs">
              <h4 className="font-bold text-white text-sm">중2 자가 진단 체크리스트:</h4>
              {[
                { id: 1, text: '나는 AI 답변을 그대로 믿지 않고 원리를 탐구해보려고 노력한다.' },
                { id: 2, text: '나는 수학과 물리 등 기초 학문의 중요성을 이해하고 있다.' },
                { id: 3, text: '나는 역사와 철학 책을 읽으며 인간의 마음을 이해하려 한다.' },
                { id: 4, text: '나는 나의 생각을 명확한 문장으로 적고 말할 수 있다.' }
              ].map((q) => (
                <label key={q.id} className="flex items-center gap-3 p-3 bg-slate-900 rounded-xl border border-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!checklist[q.id]}
                    onChange={(e) => setChecklist({ ...checklist, [q.id]: e.target.checked })}
                    className="w-4 h-4 accent-cyan-400"
                  />
                  <span className="text-slate-200 font-bold">{q.text}</span>
                </label>
              ))}
            </div>
          ) : (
            /* SLIDE 17 FINAL PORTFOLIO CARD */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col gap-4 text-xs">
                <h4 className="font-bold text-white text-sm">비전 포트폴리오 카드 작성</h4>
                <div>
                  <label className="font-bold text-slate-400 block mb-1">학생 이름:</label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="홍길동"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-400 block mb-1">학급:</label>
                  <input
                    type="text"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-400 block mb-1">나의 주체적 성찰 다짐:</label>
                  <textarea
                    rows={3}
                    value={studentPledge}
                    onChange={(e) => setStudentPledge(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 bg-gradient-to-br from-indigo-950 via-slate-950 to-slate-900 p-6 rounded-2xl border-2 border-indigo-500/40 flex flex-col gap-4 shadow-2xl">
                <div className="border-b border-indigo-500/30 pb-3">
                  <span className="text-[10px] font-black text-cyan-400 block uppercase">중2 기술과 수료 인증</span>
                  <h4 className="text-lg font-black text-white">🎓 AI 시대 기술과 인간 비전 성장 인증서</h4>
                </div>
                <div className="text-xs text-slate-300">
                  성명: <strong className="text-cyan-300">{studentName || '미입력'}</strong> ({studentClass})
                </div>
                <div className="bg-indigo-900/30 p-4 rounded-xl border border-indigo-500/30 italic text-xs font-bold text-white leading-relaxed">
                  "{studentPledge}"
                </div>
                <div className="text-[11px] text-purple-300 text-center font-serif mt-2">
                  "AI는 도구일 뿐, 너의 꿈과 감정은 너만의 것. 고유한 색깔을 잃지 마." (슬라이드 17)
                </div>
                <button
                  onClick={() => window.print()}
                  className="mt-2 py-2.5 bg-cyan-500 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> 카드 출력 / PDF 저장
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
