import { useState } from 'react';
import { AlertCircle, CheckCircle2, Radio } from 'lucide-react';
import { ROOM3_OPTIONS, ROOM3_PAIRS } from '../data/rooms';
import { playErrorSound, playTapSound } from '../utils/sound';

interface Room3RadioProps {
  isSolved: boolean;
  soundEnabled: boolean;
  onSolve: () => void;
}

export function Room3Radio({ isSolved, soundEnabled, onSolve }: Room3RadioProps) {
  const [matches, setMatches] = useState<Record<string, string>>(() => {
    if (!isSolved) return {};
    const init: Record<string, string> = {};
    ROOM3_PAIRS.forEach((p) => {
      init[p.id] = p.southAnswer;
    });
    return init;
  });

  const [activePairId, setActivePairId] = useState<string>(ROOM3_PAIRS[0].id);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const matchedCount = Object.keys(matches).length;
  const activePair = ROOM3_PAIRS.find((p) => p.id === activePairId) ?? ROOM3_PAIRS[0];

  const handleSelectOption = (option: string) => {
    if (isSolved) return;
    playTapSound(soundEnabled);
    setErrorMsg('');
    setWrongIds((prev) => prev.filter((id) => id !== activePairId));

    const updated = { ...matches, [activePairId]: option };
    setMatches(updated);

    // Automatically advance to the next unmatched word for smooth thumb flow
    const nextUnmatched = ROOM3_PAIRS.find((p) => !updated[p.id] && p.id !== activePairId);
    if (nextUnmatched) {
      setActivePairId(nextUnmatched.id);
    }
  };

  const handleVerify = () => {
    if (isSolved) return;
    if (matchedCount < ROOM3_PAIRS.length) {
      playErrorSound(soundEnabled);
      setErrorMsg('네 개의 북한 일상어에 알맞은 남한 표현을 모두 연결해 주세요.');
      return;
    }

    const wrong = ROOM3_PAIRS.filter((p) => matches[p.id] !== p.southAnswer).map((p) => p.id);
    if (wrong.length > 0) {
      playErrorSound(soundEnabled);
      setWrongIds(wrong);
      setActivePairId(wrong[0]);
      setErrorMsg('주파수가 어긋난 단어가 있어요. 빨간색으로 표시된 단어를 다시 연결해 보세요.');
      return;
    }

    setWrongIds([]);
    setErrorMsg('');
    onSolve();
  };

  return (
    <div className="space-y-4">
      {/* Radio Frequency Console */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-sky-600" />
            <h3 className="text-sm font-semibold text-slate-800">남북 우리말 주파수 연결</h3>
          </div>
          <span className="font-tabular text-xs font-medium text-slate-500">
            {isSolved ? '104.2 MHz · 수신 완료' : `${matchedCount}/${ROOM3_PAIRS.length} 연결`}
          </span>
        </div>

        {/* North Korean Word Cards */}
        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {ROOM3_PAIRS.map((pair) => {
            const isSelected = pair.id === activePairId;
            const currentAnswer = matches[pair.id];
            const isWrong = wrongIds.includes(pair.id);

            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => {
                  playTapSound(soundEnabled);
                  setActivePairId(pair.id);
                }}
                className={`flex min-h-[72px] flex-col justify-between rounded-xl border p-3.5 text-left transition-colors ${
                  isWrong
                    ? 'border-rose-300 bg-rose-50/70'
                    : isSolved
                    ? 'border-teal-200 bg-teal-50/50'
                    : isSelected
                    ? 'border-sky-500 bg-sky-50/70 ring-2 ring-sky-200'
                    : 'border-slate-200 bg-slate-50/70 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-slate-900">{pair.northWord}</span>
                  <span className="font-tabular text-xs font-medium text-slate-500">
                    {pair.frequency}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-500 truncate">{pair.northHint}</span>
                  <span
                    className={`shrink-0 font-semibold ${
                      isSolved
                        ? 'text-teal-700'
                        : currentAnswer
                        ? 'text-sky-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {currentAnswer ? `→ ${currentAnswer}` : '선택 필요'}
                  </span>
                </div>
                {isSolved && (
                  <p className="mt-2 border-t border-teal-200/70 pt-2 text-xs text-teal-800">
                    {pair.culturalNote}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Meaning Selection Pad (Thumb-friendly) */}
        {!isSolved && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-700">
                &lsquo;{activePair.northWord}&rsquo;에 해당하는 남한 말 고르기
              </span>
              <span className="font-tabular text-slate-500">{activePair.frequency}</span>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {ROOM3_OPTIONS.map((opt) => {
                const isPicked = matches[activePairId] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(opt)}
                    className={`min-h-[48px] rounded-xl border px-3 py-2 text-sm font-semibold transition-all active:scale-[0.98] ${
                      isPicked
                        ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-sky-200 hover:bg-sky-50'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="mt-3 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {isSolved ? (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-3 text-sm font-medium text-teal-800">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-600" />
            <span>맑은 평화 방송이 수신되었습니다! 4호차로 이동할 수 있어요.</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleVerify}
            className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-sky-600 px-4 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-sky-700"
          >
            라디오 방송 수신하기
          </button>
        )}
      </section>
    </div>
  );
}
