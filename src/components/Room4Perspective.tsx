import { useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, Scale } from 'lucide-react';
import { ROOM4_CONCEPT_ITEMS, ROOM4_OX_ITEMS } from '../data/rooms';
import { playErrorSound, playTapSound } from '../utils/sound';

interface Room4PerspectiveProps {
  isSolved: boolean;
  soundEnabled: boolean;
  onSolve: () => void;
}

export function Room4Perspective({
  isSolved,
  soundEnabled,
  onSolve,
}: Room4PerspectiveProps) {
  const [oxAnswers, setOxAnswers] = useState<Record<string, 'O' | 'X'>>(() => {
    if (!isSolved) return {};
    const init: Record<string, 'O' | 'X'> = {};
    ROOM4_OX_ITEMS.forEach((item) => {
      init[item.id] = item.answer;
    });
    return init;
  });

  const [conceptAnswers, setConceptAnswers] = useState<Record<string, string>>(() => {
    if (!isSolved) return {};
    const init: Record<string, string> = {};
    ROOM4_CONCEPT_ITEMS.forEach((item) => {
      init[item.id] = item.correctAnswer;
    });
    return init;
  });

  const [wrongOxIds, setWrongOxIds] = useState<string[]>([]);
  const [wrongConceptIds, setWrongConceptIds] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleSelectOx = (id: string, choice: 'O' | 'X') => {
    if (isSolved) return;
    playTapSound(soundEnabled);
    setErrorMsg('');
    setWrongOxIds((prev) => prev.filter((item) => item !== id));
    setOxAnswers((prev) => ({ ...prev, [id]: choice }));
  };

  const handleSelectConcept = (id: string, choice: string) => {
    if (isSolved) return;
    playTapSound(soundEnabled);
    setErrorMsg('');
    setWrongConceptIds((prev) => prev.filter((item) => item !== id));
    setConceptAnswers((prev) => ({ ...prev, [id]: choice }));
  };

  const handleVerify = () => {
    if (isSolved) return;
    const oxDone = Object.keys(oxAnswers).length === ROOM4_OX_ITEMS.length;
    const conceptDone = Object.keys(conceptAnswers).length === ROOM4_CONCEPT_ITEMS.length;

    if (!oxDone || !conceptDone) {
      playErrorSound(soundEnabled);
      setErrorMsg('1단계 O/X 네 문제와 2단계 관점 세 문제를 모두 선택해 주세요.');
      return;
    }

    const wrongOx = ROOM4_OX_ITEMS.filter((item) => oxAnswers[item.id] !== item.answer).map(
      (item) => item.id
    );
    const wrongConcepts = ROOM4_CONCEPT_ITEMS.filter(
      (item) => conceptAnswers[item.id] !== item.correctAnswer
    ).map((item) => item.id);

    if (wrongOx.length > 0 || wrongConcepts.length > 0) {
      playErrorSound(soundEnabled);
      setWrongOxIds(wrongOx);
      setWrongConceptIds(wrongConcepts);
      setErrorMsg('빨간색으로 표시된 항목의 선택을 다시 확인해 보세요.');
      return;
    }

    setWrongOxIds([]);
    setWrongConceptIds([]);
    setErrorMsg('');
    onSolve();
  };

  return (
    <div className="space-y-4">
      {/* Step 1: O/X Fact Check */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-sky-600" />
            <h3 className="text-sm font-semibold text-slate-800">
              1단계 · 북한 주민의 삶 O/X 팩트 체크
            </h3>
          </div>
          <span className="font-tabular text-xs font-medium text-slate-500">
            {Object.keys(oxAnswers).length}/{ROOM4_OX_ITEMS.length} 완료
          </span>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {ROOM4_OX_ITEMS.map((item, idx) => {
            const chosen = oxAnswers[item.id];
            const isWrong = wrongOxIds.includes(item.id);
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
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-medium leading-snug text-slate-800">
                    <span className="mr-1.5 font-bold text-sky-700">Q{idx + 1}.</span>
                    {item.statement}
                  </p>
                  <div className="grid grid-cols-2 gap-2 shrink-0 sm:w-32">
                    {(['O', 'X'] as const).map((mark) => {
                      const active = chosen === mark;
                      return (
                        <button
                          key={mark}
                          type="button"
                          disabled={isSolved}
                          onClick={() => handleSelectOx(item.id, mark)}
                          className={`flex min-h-[44px] items-center justify-center rounded-xl border text-base font-bold transition-all active:scale-[0.97] ${
                            isSolved && mark === item.answer
                              ? 'border-teal-500 bg-teal-600 text-white'
                              : active
                              ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50'
                          }`}
                        >
                          {mark}
                        </button>
                      );
                    })}
                  </div>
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
      </section>

      {/* Step 2: Perspective & Case Selection */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-sky-600" />
            <h3 className="text-sm font-semibold text-slate-800">
              2단계 · 올바른 관점과 사례 연결하기
            </h3>
          </div>
          <span className="font-tabular text-xs font-medium text-slate-500">
            {Object.keys(conceptAnswers).length}/{ROOM4_CONCEPT_ITEMS.length} 완료
          </span>
        </div>

        <div className="mt-3.5 space-y-3">
          {ROOM4_CONCEPT_ITEMS.map((item, idx) => {
            const chosen = conceptAnswers[item.id];
            const isWrong = wrongConceptIds.includes(item.id);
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
                <div
                  className={`mt-2.5 grid gap-2 ${
                    item.options.length === 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'
                  }`}
                >
                  {item.options.map((opt) => {
                    const active = chosen === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isSolved}
                        onClick={() => handleSelectConcept(item.id, opt)}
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
            <span>4호차 잠금이 열렸습니다! 균형 잡힌 시선으로 5호차로 이동해요.</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleVerify}
            className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-sky-600 px-4 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-sky-700"
          >
            4호차 관점 점검 완료하기
          </button>
        )}
      </section>
    </div>
  );
}
