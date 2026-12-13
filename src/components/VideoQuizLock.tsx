import { useState } from 'react';
import { AlertCircle, CheckCircle2, KeyRound } from 'lucide-react';
import type { VideoQuizQuestion } from '../data/rooms';
import { playErrorSound, playTapSound } from '../utils/sound';

interface VideoQuizLockProps {
  roomNumber: number;
  lockTitle: string;
  questions: VideoQuizQuestion[];
  targetCode: string;
  isSolved: boolean;
  soundEnabled: boolean;
  onSolve: () => void;
}

const CIRCLED_NUMS = ['①', '②', '③', '④', '⑤'];

export function VideoQuizLock({
  roomNumber,
  lockTitle,
  questions,
  targetCode,
  isSolved,
  soundEnabled,
  onSolve,
}: VideoQuizLockProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>(() => {
    if (!isSolved) return {};
    const solvedMap: Record<string, number> = {};
    questions.forEach((q) => {
      solvedMap[q.id] = q.correctChoice;
    });
    return solvedMap;
  });
  const [wrongNumbers, setWrongNumbers] = useState<number[]>([]);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const activeQ = questions[activeIdx];
  const answeredCount = Object.keys(answers).length;

  const handleSelectChoice = (choiceNum: number) => {
    if (isSolved) return;
    playTapSound(soundEnabled);
    setErrorMsg('');
    setWrongNumbers((prev) => prev.filter((n) => n !== activeQ.number));

    const updated = { ...answers, [activeQ.id]: choiceNum };
    setAnswers(updated);

    // Move smoothly to the next unanswered question if available
    const nextUnansweredIdx = questions.findIndex(
      (q, i) => i > activeIdx && !updated[q.id]
    );
    if (nextUnansweredIdx !== -1) {
      setTimeout(() => setActiveIdx(nextUnansweredIdx), 180);
    }
  };

  const handleCheckPassword = () => {
    if (isSolved) return;
    if (answeredCount < questions.length) {
      playErrorSound(soundEnabled);
      const firstEmptyIdx = questions.findIndex((q) => !answers[q.id]);
      if (firstEmptyIdx !== -1) setActiveIdx(firstEmptyIdx);
      setErrorMsg('다섯 문제의 정답 번호를 모두 선택해 주세요.');
      return;
    }

    const wrong = questions
      .filter((q) => answers[q.id] !== q.correctChoice)
      .map((q) => q.number);

    if (wrong.length > 0) {
      playErrorSound(soundEnabled);
      setWrongNumbers(wrong);
      const firstWrongIdx = questions.findIndex((q) => q.number === wrong[0]);
      if (firstWrongIdx !== -1) setActiveIdx(firstWrongIdx);
      setErrorMsg(
        `${wrong.join(', ')}번 문제의 번호가 자물쇠와 맞지 않아요. 빨간 표시된 문제를 다시 확인해 보세요.`
      );
      return;
    }

    setWrongNumbers([]);
    setErrorMsg('');
    onSolve();
  };

  return (
    <div className="space-y-4">
      {/* Question Stepper Tabs */}
      <section aria-label="문제 선택" className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-2.5 flex items-center justify-between text-xs text-slate-500">
          <span className="font-semibold text-slate-700">
            문제 선택 ({answeredCount}/{questions.length} 완료)
          </span>
          <span>정답 번호가 자물쇠 숫자가 됩니다</span>
        </div>

        <div className="grid grid-cols-5 gap-1.5 rounded-xl bg-slate-100 p-1">
          {questions.map((q, idx) => {
            const isActive = idx === activeIdx;
            const chosen = answers[q.id];
            const isWrong = wrongNumbers.includes(q.number);

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  playTapSound(soundEnabled);
                  setActiveIdx(idx);
                }}
                className={`min-h-[44px] rounded-lg px-1.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isWrong
                    ? 'bg-rose-100 text-rose-800 ring-1 ring-rose-300'
                    : isActive
                    ? 'bg-white text-sky-700 shadow-sm'
                    : chosen
                    ? 'bg-sky-50/70 text-sky-800'
                    : 'text-slate-600 hover:bg-white/60'
                }`}
              >
                {q.number}번 {chosen ? `(${chosen})` : ''}
              </button>
            );
          })}
        </div>

        {/* Active Question Card */}
        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-semibold text-sky-700">
              문제 {activeQ.number} · {activeQ.title}
            </span>
            <span>
              {activeQ.level} · {activeQ.typeLabel}
              {activeQ.timestamp ? ` · 영상 ${activeQ.timestamp}` : ''}
            </span>
          </div>

          <h3 className="mt-2 text-base font-bold leading-snug text-slate-900">
            {activeQ.prompt}
          </h3>

          {/* Fill-in-the-blank Quote Box */}
          {activeQ.quoteBox && (
            <div className="mt-3 rounded-xl border border-amber-200/80 bg-[#FEFCE8] px-4 py-3 text-sm font-medium leading-relaxed text-slate-800">
              {activeQ.quoteBox}
            </div>
          )}

          {/* ㄱ, ㄴ, ㄷ Statements Box */}
          {activeQ.statements && (
            <div className="mt-3 space-y-1.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-sm leading-relaxed text-slate-800">
              {activeQ.statements.map((stmt, idx) => (
                <div key={idx}>{stmt}</div>
              ))}
            </div>
          )}

          {/* Table-style Choices (e.g. Room 2 Q4) */}
          {activeQ.tableHeaders && activeQ.tableRows ? (
            <div className="mt-3.5 space-y-2">
              <div className="hidden grid-cols-12 gap-2 px-3 text-[11px] font-semibold text-slate-500 sm:grid">
                <div className="col-span-2">번호</div>
                <div className="col-span-3">{activeQ.tableHeaders[0]}</div>
                <div className="col-span-3">{activeQ.tableHeaders[1]}</div>
                <div className="col-span-4">{activeQ.tableHeaders[2]}</div>
              </div>
              {activeQ.tableRows.map((row) => {
                const isSelected = answers[activeQ.id] === row.choiceNum;
                return (
                  <button
                    key={row.choiceNum}
                    type="button"
                    disabled={isSolved}
                    onClick={() => handleSelectChoice(row.choiceNum)}
                    className={`w-full rounded-xl border p-3 text-left transition-all active:scale-[0.99] ${
                      isSolved && row.choiceNum === activeQ.correctChoice
                        ? 'border-teal-300 bg-teal-50/70 text-teal-900'
                        : isSelected
                        ? 'border-sky-600 bg-sky-50 text-sky-950 ring-1 ring-sky-600'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-sky-200 hover:bg-sky-50/40'
                    }`}
                  >
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-12 sm:items-center sm:gap-2">
                      <div className="flex items-center gap-2 sm:col-span-2">
                        <span className="text-sm font-bold text-sky-700">
                          {CIRCLED_NUMS[row.choiceNum - 1]}
                        </span>
                      </div>
                      <div className="text-xs sm:col-span-3">
                        <span className="font-semibold text-slate-500 sm:hidden">
                          {activeQ.tableHeaders![0]}:{' '}
                        </span>
                        <span className="font-medium text-slate-800">{row.cols[0]}</span>
                      </div>
                      <div className="text-xs sm:col-span-3">
                        <span className="font-semibold text-slate-500 sm:hidden">
                          {activeQ.tableHeaders![1]}:{' '}
                        </span>
                        <span className="font-medium text-slate-800">{row.cols[1]}</span>
                      </div>
                      <div className="text-xs sm:col-span-4">
                        <span className="font-semibold text-slate-500 sm:hidden">
                          {activeQ.tableHeaders![2]}:{' '}
                        </span>
                        <span className="font-medium text-slate-800">{row.cols[2]}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            /* Standard 1~5 Choices */
            <div className="mt-3.5 space-y-2">
              {activeQ.options?.map((option, idx) => {
                const choiceNum = idx + 1;
                const isSelected = answers[activeQ.id] === choiceNum;
                return (
                  <button
                    key={choiceNum}
                    type="button"
                    disabled={isSolved}
                    onClick={() => handleSelectChoice(choiceNum)}
                    className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all active:scale-[0.99] ${
                      isSolved && choiceNum === activeQ.correctChoice
                        ? 'border-teal-300 bg-teal-50/80 font-semibold text-teal-900'
                        : isSelected
                        ? 'border-sky-600 bg-sky-50 font-semibold text-sky-950 ring-1 ring-sky-600'
                        : 'border-slate-200 bg-white font-medium text-slate-800 hover:border-sky-200 hover:bg-sky-50/50'
                    }`}
                  >
                    <span
                      className={`shrink-0 text-base font-bold ${
                        isSelected ? 'text-sky-700' : 'text-slate-400'
                      }`}
                    >
                      {CIRCLED_NUMS[idx]}
                    </span>
                    <span className="leading-snug">{option}</span>
                  </button>
                );
              })}
            </div>
          )}

          {isSolved && (
            <p className="mt-3 rounded-xl bg-teal-50/80 px-3.5 py-2.5 text-xs leading-relaxed text-teal-900">
              해설: {activeQ.explanation}
            </p>
          )}
        </div>
      </section>

      {/* 5-Digit Combined Padlock */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-sky-600" />
            <h3 className="text-sm font-semibold text-slate-800">{lockTitle}</h3>
          </div>
          <span className="text-xs text-slate-500">
            {isSolved ? '잠금 해제됨' : '1~5번 정답 자동 입력'}
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-5 gap-2">
          {questions.map((q, idx) => {
            const val = answers[q.id];
            const isWrong = wrongNumbers.includes(q.number);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  playTapSound(soundEnabled);
                  setActiveIdx(idx);
                }}
                className={`flex h-14 flex-col items-center justify-center rounded-xl border transition-colors ${
                  isSolved
                    ? 'border-teal-300 bg-teal-50 text-teal-700'
                    : isWrong
                    ? 'border-rose-300 bg-rose-50 text-rose-700'
                    : val
                    ? 'border-sky-300 bg-sky-50/70 text-slate-900'
                    : 'border-slate-200 bg-slate-50 text-slate-400'
                }`}
              >
                <span className="text-[10px] font-medium text-slate-500">{q.number}번</span>
                <span className="font-tabular text-xl font-bold">{val ?? '•'}</span>
              </button>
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
            <span>
              {roomNumber}호차 자물쇠가 열렸습니다! (비밀번호: {targetCode})
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleCheckPassword}
            className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-sky-600 px-4 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-sky-700"
          >
            {roomNumber}호차 자물쇠 열기
          </button>
        )}
      </section>
    </div>
  );
}
