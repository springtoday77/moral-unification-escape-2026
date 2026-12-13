import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Lightbulb,
  Lock,
  RotateCcw,
  Train,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ASSETS, ROOM1_QUIZ, ROOM2_QUIZ, ROOMS } from './data/rooms';
import { ImageWithFallback } from './components/ImageWithFallback';
import { RoomSceneVisual } from './components/RoomSceneVisual';
import { VideoQuizLock } from './components/VideoQuizLock';
import { Room3Radio } from './components/Room3Radio';
import { Room4Perspective } from './components/Room4Perspective';
import { Room5Meaning } from './components/Room5Meaning';
import { Room6SteppingStones } from './components/Room6SteppingStones';
import { Room7Platform } from './components/Room7Platform';
import { CertificateScreen } from './components/CertificateScreen';
import { TeacherGuideModal } from './components/TeacherGuideModal';
import { playTapSound, playUnlockSound, playVictorySound } from './utils/sound';

type AppPhase = 'LOBBY' | 'PLAYING' | 'CERTIFICATE';

interface SavedProgress {
  phase: AppPhase;
  studentName: string;
  currentRoomId: number;
  solvedRooms: number[];
  hintsRevealed: Record<number, number>;
  totalHintsUsed: number;
  elapsedSeconds: number;
  pledge: string;
  soundEnabled: boolean;
}

const STORAGE_KEY = 'peace_train_2026_v3';
const TOTAL_ROOMS = ROOMS.length;

const DEFAULT_STATE: SavedProgress = {
  phase: 'LOBBY',
  studentName: '',
  currentRoomId: 1,
  solvedRooms: [],
  hintsRevealed: {},
  totalHintsUsed: 0,
  elapsedSeconds: 0,
  pledge: '',
  soundEnabled: true,
};

function loadSavedProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function App() {
  const [state, setState] = useState<SavedProgress>(() => loadSavedProgress());
  const [showTeacherGuide, setShowTeacherGuide] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Persist progress in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Classroom timer while playing
  useEffect(() => {
    if (state.phase !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setState((prev) => ({
        ...prev,
        elapsedSeconds: prev.elapsedSeconds + 1,
      }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [state.phase]);

  const currentRoom = ROOMS.find((r) => r.id === state.currentRoomId) ?? ROOMS[0];
  const isCurrentSolved = state.solvedRooms.includes(currentRoom.id);
  const currentHintLevel = state.hintsRevealed[currentRoom.id] ?? 0;
  const hasSavedRun = state.solvedRooms.length > 0 || state.elapsedSeconds > 0;

  const handleStartGame = () => {
    playTapSound(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      phase: 'PLAYING',
    }));
  };

  const handleFreshStart = () => {
    playTapSound(state.soundEnabled);
    setState((prev) => ({
      ...DEFAULT_STATE,
      studentName: prev.studentName,
      soundEnabled: prev.soundEnabled,
      phase: 'PLAYING',
    }));
  };

  const handleRestartAll = () => {
    playTapSound(state.soundEnabled);
    setShowResetConfirm(false);
    setState((prev) => ({
      ...DEFAULT_STATE,
      soundEnabled: prev.soundEnabled,
    }));
  };

  const handleRoomSolve = (roomId: number, customPledge?: string) => {
    if (roomId === TOTAL_ROOMS) {
      playVictorySound(state.soundEnabled);
      setState((prev) => ({
        ...prev,
        solvedRooms: prev.solvedRooms.includes(TOTAL_ROOMS)
          ? prev.solvedRooms
          : [...prev.solvedRooms, TOTAL_ROOMS],
        pledge: customPledge ?? prev.pledge,
        phase: 'CERTIFICATE',
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    playUnlockSound(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      solvedRooms: prev.solvedRooms.includes(roomId)
        ? prev.solvedRooms
        : [...prev.solvedRooms, roomId],
    }));
  };

  const handleNextRoom = () => {
    playTapSound(state.soundEnabled);
    if (state.currentRoomId < TOTAL_ROOMS) {
      setState((prev) => ({
        ...prev,
        currentRoomId: prev.currentRoomId + 1,
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setState((prev) => ({
        ...prev,
        phase: 'CERTIFICATE',
      }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRevealHint = () => {
    if (currentHintLevel >= 2) return;
    playTapSound(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      hintsRevealed: {
        ...prev.hintsRevealed,
        [currentRoom.id]: currentHintLevel + 1,
      },
      totalHintsUsed: prev.totalHintsUsed + 1,
    }));
  };

  const handleSelectRoomTab = (roomId: number) => {
    const maxUnlocked = Math.min(TOTAL_ROOMS, state.solvedRooms.length + 1);
    if (roomId > maxUnlocked) return;
    playTapSound(state.soundEnabled);
    setState((prev) => ({
      ...prev,
      currentRoomId: roomId,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSound = () => {
    setState((prev) => {
      const next = !prev.soundEnabled;
      if (next) playTapSound(true);
      return { ...prev, soundEnabled: next };
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] text-slate-800">
      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-30 h-14 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
            <Train className="h-5 w-5 text-sky-600" />
            <span className="text-base font-bold tracking-tight text-slate-900">
              평화열차 2026
            </span>
          </div>

          {state.phase === 'LOBBY' ? (
            <button
              type="button"
              onClick={() => {
                playTapSound(state.soundEnabled);
                setShowTeacherGuide(true);
              }}
              className="flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4 text-sky-600" />
              <span>수업 안내</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 shrink-0">
              <div
                className="flex items-center gap-1.5 px-2.5 text-xs font-medium font-tabular text-slate-600"
                aria-label="경과 시간"
              >
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                <span>{formatTimer(state.elapsedSeconds)}</span>
              </div>

              <button
                type="button"
                onClick={toggleSound}
                aria-label={state.soundEnabled ? '효과음 끄기' : '효과음 켜기'}
                className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100"
              >
                {state.soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-sky-600" />
                ) : (
                  <VolumeX className="h-4 w-4 text-slate-400" />
                )}
              </button>

              {state.phase === 'PLAYING' && (
                <button
                  type="button"
                  onClick={() => {
                    playTapSound(state.soundEnabled);
                    setShowResetConfirm(true);
                  }}
                  aria-label="처음부터 다시하기"
                  className="flex h-11 items-center gap-1 rounded-xl px-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">처음으로</span>
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-5xl px-4 pt-5 pb-12 sm:px-6 sm:pt-8">
        {state.phase === 'LOBBY' && (
          <div className="space-y-8">
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm lg:col-span-7">
                <ImageWithFallback
                  src={ASSETS.heroPeaceStation}
                  alt="봄 햇살 아래 벚꽃이 날리는 평화역과 하늘색 평화열차"
                  fallbackGradient="from-sky-100 via-pink-50 to-emerald-50"
                  className="aspect-[16/10] w-full object-cover lg:h-full"
                />
              </div>

              <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7 lg:col-span-5">
                <div>
                  <div className="text-xs font-medium text-sky-700">
                    중학교 도덕 수업 · 영상 · 교과서 연계 통일 방탈출
                  </div>
                  <h1 className="text-balance-title mt-2 text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
                    전학생 리혜리와 함께 평화의 문을 열어요
                  </h1>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    통일부 영상 「어느 날 평화는 전학생처럼」과 도덕 교과서 「3. 통일의 의미와 가치」를 바탕으로, 일곱 개의 객차 미션을 풀며 평화와 공존의 의미를 찾아보세요.
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  <div>
                    <label
                      htmlFor="student-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      학번 · 이름 (선택 사항)
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      maxLength={24}
                      value={state.studentName}
                      onChange={(e) =>
                        setState((prev) => ({ ...prev, studentName: e.target.value }))
                      }
                      placeholder="예) 1학년 3반 김평화"
                      className="mt-1.5 h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>

                  {hasSavedRun ? (
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={handleFreshStart}
                        className="flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                      >
                        새로 시작
                      </button>
                      <button
                        type="button"
                        onClick={handleStartGame}
                        className="col-span-2 flex h-12 items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-sky-700"
                      >
                        <span>
                          이어서 풀기 ({state.solvedRooms.length}/{TOTAL_ROOMS})
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={handleStartGame}
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-sky-700"
                    >
                      <span>방탈출 시작하기</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* 7-Room Curriculum Preview Strip */}
            <section aria-label="객차별 미션 안내">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-800">열차 객차별 미션 안내</h2>
                <span className="text-xs text-slate-500">총 {TOTAL_ROOMS}단계 · 약 15분</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {ROOMS.map((room) => (
                  <div
                    key={room.id}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4"
                  >
                    <div className="text-xs font-medium text-sky-700">
                      {room.carriageLabel} · {room.puzzleTypeLabel}
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900">{room.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{room.topic}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {state.phase === 'PLAYING' && (
          <div className="space-y-5">
            {/* Compact 7-Carriage Progress Stepper */}
            <nav
              aria-label="객차 이동 메뉴"
              className="grid grid-cols-4 gap-1.5 sm:grid-cols-7 sm:gap-2"
            >
              {ROOMS.map((room) => {
                const isSolved = state.solvedRooms.includes(room.id);
                const maxUnlocked = Math.min(TOTAL_ROOMS, state.solvedRooms.length + 1);
                const isUnlocked = room.id <= maxUnlocked;
                const isActive = room.id === state.currentRoomId;

                return (
                  <button
                    key={room.id}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => handleSelectRoomTab(room.id)}
                    className={`flex min-h-[46px] items-center justify-center gap-1 rounded-xl border px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                        : isSolved
                        ? 'border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100/70'
                        : isUnlocked
                        ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        : 'border-slate-200/70 bg-slate-100/70 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {isSolved ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    ) : !isUnlocked ? (
                      <Lock className="h-3.5 w-3.5 shrink-0" />
                    ) : null}
                    <span>{room.carriageLabel}</span>
                  </button>
                );
              })}
            </nav>

            {/* Active Room Workspace */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentRoom.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start"
              >
                {/* Left Zone: Scene Art, Story, Hints, and Unlocked Lesson */}
                <div className="space-y-4 lg:col-span-5">
                  <article className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
                    {currentRoom.svgScene ? (
                      <RoomSceneVisual
                        scene={currentRoom.svgScene}
                        alt={currentRoom.imageAlt}
                      />
                    ) : (
                      <ImageWithFallback
                        src={currentRoom.image ?? ''}
                        alt={currentRoom.imageAlt}
                        fallbackGradient={currentRoom.fallbackGradient}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    )}
                    <div className="p-4 sm:p-5">
                      <div className="text-xs font-medium text-sky-700">
                        {currentRoom.carriageLabel} · {currentRoom.topic} ·{' '}
                        {currentRoom.puzzleTypeLabel}
                      </div>
                      <h1 className="text-balance-title mt-1.5 text-xl font-bold text-slate-900 sm:text-2xl">
                        {currentRoom.title}
                      </h1>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {currentRoom.story}
                      </p>
                    </div>
                  </article>

                  {/* 2-Step Non-Spoiling Hint Panel */}
                  <section className="rounded-2xl border border-slate-200/80 bg-white p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Lightbulb className="h-4 w-4 text-amber-500" />
                        <span className="text-xs font-semibold text-slate-800">
                          생각을 돕는 힌트
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={currentHintLevel >= 2}
                        onClick={handleRevealHint}
                        className="min-h-[38px] rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 disabled:cursor-default disabled:opacity-50"
                      >
                        {currentHintLevel === 0
                          ? '힌트 1 보기'
                          : currentHintLevel === 1
                          ? '힌트 2 보기'
                          : '힌트 모두 확인됨'}
                      </button>
                    </div>

                    {currentHintLevel > 0 && (
                      <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                        <p className="text-xs leading-relaxed text-slate-700">
                          <span className="font-semibold text-amber-800">힌트 1:</span>{' '}
                          {currentRoom.hints[0]}
                        </p>
                        {currentHintLevel >= 2 && (
                          <p className="text-xs leading-relaxed text-slate-700">
                            <span className="font-semibold text-amber-800">힌트 2:</span>{' '}
                            {currentRoom.hints[1]}
                          </p>
                        )}
                      </div>
                    )}
                  </section>

                  {/* Unlocked Lesson Summary + Next Carriage CTA (Desktop Left Column) */}
                  {isCurrentSolved && currentRoom.id < TOTAL_ROOMS && (
                    <section className="hidden rounded-2xl border border-teal-200 bg-teal-50/70 p-4 sm:p-5 lg:block">
                      <div className="text-xs font-semibold text-teal-800">
                        도덕 핵심 배움 · {currentRoom.carriageLabel} 통과
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                        {currentRoom.lessonTakeaway}
                      </p>
                      <button
                        type="button"
                        onClick={handleNextRoom}
                        className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-teal-700"
                      >
                        <span>{currentRoom.id + 1}호차로 이동하기</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </section>
                  )}
                </div>

                {/* Right Zone: Interactive Puzzle Area */}
                <div className="space-y-4 lg:col-span-7">
                  {currentRoom.id === 1 && (
                    <VideoQuizLock
                      key="room1-quiz"
                      roomNumber={1}
                      lockTitle="1호차 5자리 마음의 자물쇠"
                      questions={ROOM1_QUIZ}
                      targetCode="31524"
                      isSolved={isCurrentSolved}
                      soundEnabled={state.soundEnabled}
                      onSolve={() => handleRoomSolve(1)}
                    />
                  )}
                  {currentRoom.id === 2 && (
                    <VideoQuizLock
                      key="room2-quiz"
                      roomNumber={2}
                      lockTitle="2호차 5자리 비밀 자물쇠"
                      questions={ROOM2_QUIZ}
                      targetCode="32415"
                      isSolved={isCurrentSolved}
                      soundEnabled={state.soundEnabled}
                      onSolve={() => handleRoomSolve(2)}
                    />
                  )}
                  {currentRoom.id === 3 && (
                    <Room3Radio
                      isSolved={isCurrentSolved}
                      soundEnabled={state.soundEnabled}
                      onSolve={() => handleRoomSolve(3)}
                    />
                  )}
                  {currentRoom.id === 4 && (
                    <Room4Perspective
                      isSolved={isCurrentSolved}
                      soundEnabled={state.soundEnabled}
                      onSolve={() => handleRoomSolve(4)}
                    />
                  )}
                  {currentRoom.id === 5 && (
                    <Room5Meaning
                      isSolved={isCurrentSolved}
                      soundEnabled={state.soundEnabled}
                      onSolve={() => handleRoomSolve(5)}
                    />
                  )}
                  {currentRoom.id === 6 && (
                    <Room6SteppingStones
                      isSolved={isCurrentSolved}
                      soundEnabled={state.soundEnabled}
                      onSolve={() => handleRoomSolve(6)}
                    />
                  )}
                  {currentRoom.id === 7 && (
                    <Room7Platform
                      isSolved={isCurrentSolved}
                      soundEnabled={state.soundEnabled}
                      initialPledge={state.pledge}
                      onSolve={(pledgeText) => handleRoomSolve(7, pledgeText)}
                    />
                  )}

                  {/* Unlocked Lesson Summary + Next Carriage CTA (Mobile Thumb Zone) */}
                  {isCurrentSolved && currentRoom.id < TOTAL_ROOMS && (
                    <section className="rounded-2xl border border-teal-200 bg-teal-50/80 p-4 lg:hidden">
                      <div className="text-xs font-semibold text-teal-800">
                        도덕 핵심 배움 · {currentRoom.carriageLabel} 통과
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                        {currentRoom.lessonTakeaway}
                      </p>
                      <button
                        type="button"
                        onClick={handleNextRoom}
                        className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-teal-700"
                      >
                        <span>{currentRoom.id + 1}호차로 이동하기</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </section>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {state.phase === 'CERTIFICATE' && (
          <CertificateScreen
            studentName={state.studentName}
            elapsedSeconds={state.elapsedSeconds}
            hintsUsed={state.totalHintsUsed}
            pledge={state.pledge}
            onRestart={handleRestartAll}
          />
        )}
      </main>

      {/* Teacher Guide Modal */}
      <TeacherGuideModal open={showTeacherGuide} onClose={() => setShowTeacherGuide(false)} />

      {/* Custom Reset Confirmation Dialog */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-xl">
            <h2 id="reset-dialog-title" className="text-base font-bold text-slate-900">
              처음 화면으로 돌아갈까요?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              지금까지 푼 객차 기록과 시간이 초기화됩니다.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                계속 풀기
              </button>
              <button
                type="button"
                onClick={handleRestartAll}
                className="flex h-11 items-center justify-center rounded-xl bg-rose-600 text-sm font-semibold text-white hover:bg-rose-700"
              >
                초기화하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
