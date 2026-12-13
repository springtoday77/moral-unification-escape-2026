import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw, Route, Ticket } from 'lucide-react';
import { CHARTER_STEPS_CORRECT, PLEDGE_PRESETS, type CharterStep } from '../data/rooms';
import { playErrorSound, playTapSound, playUnlockSound } from '../utils/sound';

interface Room7PlatformProps {
  isSolved: boolean;
  soundEnabled: boolean;
  initialPledge: string;
  onSolve: (pledge: string) => void;
}

export function Room7Platform({
  isSolved,
  soundEnabled,
  initialPledge,
  onSolve,
}: Room7PlatformProps) {
  // Shuffled display order: ㄴ, ㄱ, ㄷ
  const shuffledSteps = useMemo<CharterStep[]>(() => {
    return [
      CHARTER_STEPS_CORRECT[2], // ㄴ
      CHARTER_STEPS_CORRECT[0], // ㄱ
      CHARTER_STEPS_CORRECT[1], // ㄷ
    ];
  }, []);

  const [selectedOrder, setSelectedOrder] = useState<CharterStep[]>(
    isSolved ? CHARTER_STEPS_CORRECT : []
  );
  const [charterConnected, setCharterConnected] = useState<boolean>(isSolved);
  const [trackError, setTrackError] = useState<string>('');
  const [pledge, setPledge] = useState<string>(initialPledge);
  const [pledgeError, setPledgeError] = useState<string>('');

  const handleToggleStep = (step: CharterStep) => {
    if (charterConnected || isSolved) return;
    playTapSound(soundEnabled);
    setTrackError('');

    const exists = selectedOrder.some((s) => s.id === step.id);
    if (exists) {
      setSelectedOrder((prev) => prev.filter((s) => s.id !== step.id));
    } else if (selectedOrder.length < 3) {
      setSelectedOrder((prev) => [...prev, step]);
    }
  };

  const handleResetTrack = () => {
    if (charterConnected || isSolved) return;
    playTapSound(soundEnabled);
    setTrackError('');
    setSelectedOrder([]);
  };

  const handleVerifyTrack = () => {
    if (selectedOrder.length < 3) {
      playErrorSound(soundEnabled);
      setTrackError('공존의 헌장 세 가지 약속을 모두 순서대로 선택해 주세요.');
      return;
    }

    const isRightOrder = selectedOrder.every((step, idx) => step.order === idx + 1);
    if (!isRightOrder) {
      playErrorSound(soundEnabled);
      setTrackError(
        '순서가 조금 달라요. 영상 속 세 친구가 마지막에 낭독했던 공존의 헌장 순서를 떠올려 보세요.'
      );
      return;
    }

    playUnlockSound(soundEnabled);
    setTrackError('');
    setCharterConnected(true);
  };

  const handleFinish = () => {
    if (isSolved) {
      onSolve(pledge.trim());
      return;
    }
    const trimmed = pledge.trim();
    if (trimmed.length < 5) {
      playErrorSound(soundEnabled);
      setPledgeError('나의 평화 다짐을 5글자 이상 적어주세요. (아래 문장을 눌러 채울 수도 있어요)');
      return;
    }
    setPledgeError('');
    onSolve(trimmed);
  };

  return (
    <div className="space-y-5">
      {/* Step 1: Charter Sequence */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Route className="h-4 w-4 text-sky-600" />
            <h3 className="text-sm font-semibold text-slate-800">
              1단계 · 「공존의 헌장」 순서 잇기
            </h3>
          </div>
          <span className="font-tabular text-xs font-medium text-slate-500">
            {selectedOrder.length}/3 연결
          </span>
        </div>

        {/* Ordered Slots */}
        <div className="mt-3 space-y-2">
          {[0, 1, 2].map((slotIdx) => {
            const placed = selectedOrder[slotIdx];
            return (
              <div
                key={slotIdx}
                className={`flex min-h-[52px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                  charterConnected
                    ? 'border-teal-200 bg-teal-50/50'
                    : placed
                    ? 'border-sky-300 bg-sky-50/60'
                    : 'border-dashed border-slate-300 bg-slate-50/60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold font-tabular ${
                      charterConnected
                        ? 'bg-teal-600 text-white'
                        : placed
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {slotIdx + 1}
                  </span>
                  {placed ? (
                    <div className="text-sm font-semibold text-slate-900 leading-snug">
                      {placed.code}. {placed.title}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">
                      {slotIdx + 1}번째 약속을 아래에서 선택하세요
                    </span>
                  )}
                </div>

                {placed && !charterConnected && (
                  <button
                    type="button"
                    onClick={() => handleToggleStep(placed)}
                    className="shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-white"
                  >
                    빼기
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Step Cards Pool */}
        {!charterConnected && (
          <>
            <div className="mt-4 space-y-2">
              {shuffledSteps.map((step) => {
                const chosenIdx = selectedOrder.findIndex((s) => s.id === step.id);
                const isChosen = chosenIdx !== -1;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleToggleStep(step)}
                    className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all active:scale-[0.98] ${
                      isChosen
                        ? 'border-sky-300 bg-sky-50/40 opacity-60'
                        : 'border-slate-200 bg-white hover:border-sky-200 hover:bg-sky-50/60'
                    }`}
                  >
                    <span className="text-sm font-semibold text-slate-800 leading-snug">
                      {step.code}. {step.title}
                    </span>
                    {isChosen && (
                      <span className="font-tabular shrink-0 text-xs font-semibold text-sky-700">
                        {chosenIdx + 1}번째
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {trackError && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{trackError}</span>
              </div>
            )}

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={handleResetTrack}
                className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>초기화</span>
              </button>
              <button
                type="button"
                onClick={handleVerifyTrack}
                className="flex h-12 flex-1 items-center justify-center rounded-xl bg-sky-600 px-4 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-sky-700"
              >
                공존의 헌장 완성하기
              </button>
            </div>
          </>
        )}

        {charterConnected && (
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-3 text-sm font-medium text-teal-800">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-600" />
            <span>공존의 헌장이 완성되었습니다! 이제 승차권을 발권해 주세요.</span>
          </div>
        )}
      </section>

      {/* Step 2: Personal Pledge Ticket */}
      {charterConnected && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <Ticket className="h-4 w-4 text-sky-600" />
            <h3 className="text-sm font-semibold text-slate-800">2단계 · 나의 평화 한 줄 다짐</h3>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            일상에서 서로를 이해하고 존중하기 위해 내가 실천할 수 있는 다짐 한 줄을 적어 평화열차 승차권을 발권하세요.
          </p>

          <label htmlFor="pledge-input" className="sr-only">
            나의 평화 한 줄 다짐
          </label>
          <textarea
            id="pledge-input"
            rows={3}
            value={pledge}
            onChange={(e) => {
              setPledge(e.target.value);
              setPledgeError('');
            }}
            placeholder="예) 서로 다르다는 것이 틀린 것이 아님을 기억하며 친구의 이야기를 잘 듣겠습니다."
            className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
          />

          <div className="mt-2.5">
            <div className="mb-1.5 text-[11px] font-medium text-slate-500">
              문장 예시 눌러서 채우기
            </div>
            <div className="flex flex-col gap-1.5">
              {PLEDGE_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playTapSound(soundEnabled);
                    setPledge(preset);
                    setPledgeError('');
                  }}
                  className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs text-slate-700 transition-colors hover:border-sky-200 hover:bg-sky-50"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {pledgeError && (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{pledgeError}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleFinish}
            className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-teal-700"
          >
            평화열차 출발하기 · 탈출 완료
          </button>
        </section>
      )}
    </div>
  );
}
