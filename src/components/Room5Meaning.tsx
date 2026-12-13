import { useState } from 'react';
import { AlertCircle, CheckCircle2, Compass, TrainFront } from 'lucide-react';
import {
  ROOM5_CHECK_ITEMS,
  ROOM5_MATCH_ITEMS,
  ROOM5_MATCH_OPTIONS,
} from '../data/rooms';
import { playErrorSound, playTapSound } from '../utils/sound';

interface Room5MeaningProps {
  isSolved: boolean;
  soundEnabled: boolean;
  onSolve: () => void;
}

export function Room5Meaning({ isSolved, soundEnabled, onSolve }: Room5MeaningProps) {
  const [matches, setMatches] = useState<Record<string, string>>(() => {
    if (!isSolved) return {};
    const init: Record<string, string> = {};
    ROOM5_MATCH_ITEMS.forEach((item) => {
      init[item.id] = item.answer;
    });
    return init;
  });

  const [activeMatchId, setActiveMatchId] = useState<string>(ROOM5_MATCH_ITEMS[0].id);
  const [checkAnswers, setCheckAnswers] = useState<Record<string, string>>(() => {
    if (!isSolved) return {};
    const init: Record<string, string> = {};
    ROOM5_CHECK_ITEMS.forEach((item) => {
      init[item.id] = item.correctAnswer;
    });
    return init;
  });

  const [wrongMatchIds, setWrongMatchIds] = useState<string[]>([]);
  const [wrongCheckIds, setWrongCheckIds] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const activeItem =
    ROOM5_MATCH_ITEMS.find((item) => item.id === activeMatchId) ?? ROOM5_MATCH_ITEMS[0];
  const matchedCount = Object.keys(matches).length;

  const handlePickTerm = (term: string) => {
    if (isSolved) return;
    playTapSound(soundEnabled);
    setErrorMsg('');
    setWrongMatchIds((prev) => prev.filter((id) => id !== activeMatchId));

    const updated = { ...matches, [activeMatchId]: term };
    setMatches(updated);

    const nextEmpty = ROOM5_MATCH_ITEMS.find(
      (item) => !updated[item.id] && item.id !== activeMatchId
    );
    if (nextEmpty) {
      setActiveMatchId(nextEmpty.id);
    }
  };

  const handlePickCheck = (id: string, option: string) => {
    if (isSolved) return;
    playTapSound(soundEnabled);
    setErrorMsg('');
    setWrongCheckIds((prev) => prev.filter((item) => item !== id));
    setCheckAnswers((prev) => ({ ...prev, [id]: option }));
  };

  const handleVerify = () => {
    if (isSolved) return;
    const matchComplete = matchedCount === ROOM5_MATCH_ITEMS.length;
    const checkComplete = Object.keys(checkAnswers).length === ROOM5_CHECK_ITEMS.length;

    if (!matchComplete || !checkComplete) {
      playErrorSound(soundEnabled);
      setErrorMsg('1단계 네 개 개념 연결과 2단계 두 문제를 모두 완성해 주세요.');
      return;
    }

    const wrongM = ROOM5_MATCH_ITEMS.filter((item) => matches[item.id] !== item.answer).map(
      (item) => item.id
    );
    const wrongC = ROOM5_CHECK_ITEMS.filter(
      (item) => checkAnswers[item.id] !== item.correctAnswer
    ).map((item) => item.id);

    if (wrongM.length > 0 || wrongC.length > 0) {
      playErrorSound(soundEnabled);
      setWrongMatchIds(wrongM);
      setWrongCheckIds(wrongC);
      if (wrongM.length > 0) setActiveMatchId(wrongM[0]);
      setErrorMsg('빨간색으로 표시된 항목이 뜻과 맞지 않아요. 설명을 다시 읽어보세요.');
      return;
    }

    setWrongMatchIds([]);
    setWrongCheckIds([]);
    setErrorMsg('');
    onSolve();
  };

  return (
    <div className="space-y-4">
      {/* Step 1: Textbook Concept Matching */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TrainFront className="h-4 w-4 text-sky-600" />
            <h3 className="text-sm font-semibold text-slate-800">
              1단계 · 분단과 통일 핵심 개념 연결
            </h3>
          </div>
          <span className="font-tabular text-xs font-medium text-slate-500">
            {matchedCount}/{ROOM5_MATCH_ITEMS.length} 연결
          </span>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {ROOM5_MATCH_ITEMS.map((item, idx) => {
            const isSelected = item.id === activeMatchId;
            const chosen = matches[item.id];
            const isWrong = wrongMatchIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playTapSound(soundEnabled);
                  setActiveMatchId(item.id);
                }}
                className={`flex w-full flex-col gap-1.5 rounded-xl border p-3.5 text-left transition-colors ${
                  isWrong
                    ? 'border-rose-300 bg-rose-50/70'
                    : isSolved
                    ? 'border-teal-200 bg-teal-50/50'
                    : isSelected
                    ? 'border-sky-500 bg-sky-50/70 ring-2 ring-sky-200'
                    : 'border-slate-200 bg-slate-50/60 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium leading-snug text-slate-800">
                    <span className="mr-1.5 font-bold text-sky-700">카드 {idx + 1}.</span>
                    {item.clue}
                  </p>
                  <span
                    className={`shrink-0 text-xs font-bold ${
                      isSolved
                        ? 'text-teal-700'
                        : chosen
                        ? 'text-sky-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {chosen ? `→ ${chosen}` : '선택 필요'}
                  </span>
                </div>
                {isSolved && (
                  <p className="border-t border-teal-200/70 pt-2 text-xs text-teal-900">
                    {item.note}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {!isSolved && (
          <div className="mt-3.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
            <div className="text-xs font-semibold text-slate-700">
              선택한 설명(&lsquo;{activeItem.clue.slice(0, 18)}...&rsquo;)에 맞는 용어 고르기
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {ROOM5_MATCH_OPTIONS.map((opt) => {
                const active = matches[activeMatchId] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handlePickTerm(opt)}
                    className={`min-h-[46px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all active:scale-[0.98] sm:text-sm ${
                      active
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
      </section>

      {/* Step 2: Economic Value & DMZ Check */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-sky-600" />
            <h3 className="text-sm font-semibold text-slate-800">
              2단계 · 통일 편익과 DMZ 마을 확인
            </h3>
          </div>
          <span className="font-tabular text-xs font-medium text-slate-500">
            {Object.keys(checkAnswers).length}/{ROOM5_CHECK_ITEMS.length} 완료
          </span>
        </div>

        <div className="mt-3.5 space-y-3">
          {ROOM5_CHECK_ITEMS.map((item, idx) => {
            const chosen = checkAnswers[item.id];
            const isWrong = wrongCheckIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`rounded-xl border p-3.5 transition-colors ${
                  isWrong
                    ? 'border-rose-300 bg-rose-50/70'
                    : isSolved
                    ? 'border-teal-200 bg-teal-50/50'
                    : 'border-slate-200 bg-slate-50/60'
                }`}
              >
                <p className="text-sm font-semibold leading-snug text-slate-900">
                  <span className="mr-1.5 text-sky-700">{idx + 1}.</span>
                  {item.prompt}
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {item.options.map((opt) => {
                    const active = chosen === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isSolved}
                        onClick={() => handlePickCheck(item.id, opt)}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all active:scale-[0.98] ${
                          isSolved && opt === item.correctAnswer
                            ? 'border-teal-500 bg-teal-600 text-white'
                            : active
                            ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isSolved && (
                  <p className="mt-2 border-t border-teal-200/70 pt-2 text-xs leading-relaxed text-teal-900">
                    {item.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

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
            <span>5호차 철도가 이어졌습니다! 이제 6호차 징검다리로 건너가요.</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleVerify}
            className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-sky-600 px-4 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-sky-700"
          >
            5호차 통일 철도 연결하기
          </button>
        )}
      </section>
    </div>
  );
}
