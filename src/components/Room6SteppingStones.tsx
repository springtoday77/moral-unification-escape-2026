import { useState } from 'react';
import { AlertCircle, CheckCircle2, Footprints, HeartHandshake } from 'lucide-react';
import { ROOM6_ATTITUDE_ITEMS, ROOM6_STONES } from '../data/rooms';
import { playErrorSound, playTapSound } from '../utils/sound';

interface Room6SteppingStonesProps {
  isSolved: boolean;
  soundEnabled: boolean;
  onSolve: () => void;
}

const CIRCLED_NUMS = ['①', '②', '③', '④', '⑤'];

export function Room6SteppingStones({
  isSolved,
  soundEnabled,
  onSolve,
}: Room6SteppingStonesProps) {
  const [selectedStones, setSelectedStones] = useState<number[]>(() =>
    isSolved ? ROOM6_STONES.filter((s) => s.isCorrect).map((s) => s.id) : []
  );
  const [attitudeAnswers, setAttitudeAnswers] = useState<Record<string, string>>(() => {
    if (!isSolved) return {};
    const init: Record<string, string> = {};
    ROOM6_ATTITUDE_ITEMS.forEach((item) => {
      init[item.id] = item.correctAnswer;
    });
    return init;
  });

  const [wrongAttitudeIds, setWrongAttitudeIds] = useState<string[]>([]);
  const [stoneError, setStoneError] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleToggleStone = (stoneId: number) => {
    if (isSolved) return;
    playTapSound(soundEnabled);
    setErrorMsg('');
    setStoneError(false);

    setSelectedStones((prev) =>
      prev.includes(stoneId) ? prev.filter((id) => id !== stoneId) : [...prev, stoneId]
    );
  };

  const handleSelectAttitude = (id: string, option: string) => {
    if (isSolved) return;
    playTapSound(soundEnabled);
    setErrorMsg('');
    setWrongAttitudeIds((prev) => prev.filter((item) => item !== id));
    setAttitudeAnswers((prev) => ({ ...prev, [id]: option }));
  };

  const handleVerify = () => {
    if (isSolved) return;

    const correctStoneIds = ROOM6_STONES.filter((s) => s.isCorrect).map((s) => s.id);
    const hasExactStones =
      selectedStones.length === correctStoneIds.length &&
      correctStoneIds.every((id) => selectedStones.includes(id));

    const attitudeComplete = Object.keys(attitudeAnswers).length === ROOM6_ATTITUDE_ITEMS.length;
    const wrongAtt = ROOM6_ATTITUDE_ITEMS.filter(
      (item) => attitudeAnswers[item.id] !== item.correctAnswer
    ).map((item) => item.id);

    if (!attitudeComplete || selectedStones.length === 0) {
      playErrorSound(soundEnabled);
      setErrorMsg('1단계 옳은 징검다리 돌 선택과 2단계 두 문항을 모두 완료해 주세요.');
      return;
    }

    if (!hasExactStones) {
      playErrorSound(soundEnabled);
      setStoneError(true);
      setErrorMsg(
        `징검다리 돌 중 틀린 내용을 밟았거나 빠뜨린 돌이 있어요. (옳은 돌은 총 ${correctStoneIds.length}개예요)`
      );
      return;
    }

    if (wrongAtt.length > 0) {
      playErrorSound(soundEnabled);
      setWrongAttitudeIds(wrongAtt);
      setErrorMsg('2단계 빨간색으로 표시된 문항의 답을 다시 살펴보세요.');
      return;
    }

    setStoneError(false);
    setWrongAttitudeIds([]);
    setErrorMsg('');
    onSolve();
  };

  return (
    <div className="space-y-4">
      {/* Step 1: Stepping Stones Crossing */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Footprints className="h-4 w-4 text-sky-600" />
            <h3 className="text-sm font-semibold text-slate-800">
              1단계 · 평화로 가는 징검다리 건너기
            </h3>
          </div>
          <span className="font-tabular text-xs font-medium text-slate-500">
            {selectedStones.length}개 선택됨
          </span>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
          다섯 개의 돌을 읽어보고 <strong>옳은 내용이 적힌 돌 3개</strong>를 모두 골라 평화의 섬으로 건너가 보세요.
        </p>

        {/* Visual River Path Status */}
        <div className="mt-3 flex items-center justify-between gap-1.5 rounded-xl border border-sky-100 bg-sky-50/70 px-3 py-2.5 text-xs">
          <span className="font-semibold text-slate-600">출발</span>
          <div className="flex flex-1 items-center justify-center gap-1.5">
            {ROOM6_STONES.map((stone) => {
              const picked = selectedStones.includes(stone.id);
              return (
                <span
                  key={stone.id}
                  className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                    isSolved && stone.isCorrect
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : picked
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-300 bg-white text-slate-400'
                  }`}
                >
                  {stone.id}
                </span>
              );
            })}
          </div>
          <span className="font-bold text-teal-700">평화</span>
        </div>

        <div className="mt-3 space-y-2">
          {ROOM6_STONES.map((stone, idx) => {
            const isSelected = selectedStones.includes(stone.id);
            return (
              <button
                key={stone.id}
                type="button"
                disabled={isSolved}
                onClick={() => handleToggleStone(stone.id)}
                className={`flex min-h-[54px] w-full flex-col gap-1.5 rounded-xl border p-3.5 text-left transition-all active:scale-[0.99] ${
                  isSolved && stone.isCorrect
                    ? 'border-teal-300 bg-teal-50/80 text-teal-950'
                    : isSolved && !stone.isCorrect
                    ? 'border-slate-200 bg-slate-50/60 text-slate-500'
                    : stoneError && isSelected
                    ? 'border-rose-300 bg-rose-50/80 ring-1 ring-rose-300'
                    : isSelected
                    ? 'border-sky-600 bg-sky-50 text-sky-950 ring-1 ring-sky-600'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-sky-200 hover:bg-sky-50/40'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={`shrink-0 text-base font-bold ${
                      isSolved && stone.isCorrect
                        ? 'text-teal-700'
                        : isSelected
                        ? 'text-sky-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {CIRCLED_NUMS[idx]}
                  </span>
                  <span className="text-sm font-medium leading-snug">{stone.text}</span>
                </div>
                {isSolved && (
                  <p className="pl-6 text-xs leading-relaxed text-slate-600">
                    {stone.isCorrect ? '✓ 옳은 돌: ' : '✕ 틀린 돌: '}
                    {stone.feedback}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 2: Peace Sensitivity & Future-oriented Attitude */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-4 w-4 text-sky-600" />
            <h3 className="text-sm font-semibold text-slate-800">
              2단계 · 통일을 위해 필요한 자세 고르기
            </h3>
          </div>
          <span className="font-tabular text-xs font-medium text-slate-500">
            {Object.keys(attitudeAnswers).length}/{ROOM6_ATTITUDE_ITEMS.length} 완료
          </span>
        </div>

        <div className="mt-3.5 space-y-3">
          {ROOM6_ATTITUDE_ITEMS.map((item, idx) => {
            const chosen = attitudeAnswers[item.id];
            const isWrong = wrongAttitudeIds.includes(item.id);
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
                    idx === 0 ? 'grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {item.options.map((opt) => {
                    const active = chosen === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isSolved}
                        onClick={() => handleSelectAttitude(item.id, opt)}
                        className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all active:scale-[0.98] ${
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
            <span>징검다리를 무사히 건넜습니다! 마지막 7호차로 이동할 수 있어요.</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleVerify}
            className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-sky-600 px-4 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-sky-700"
          >
            6호차 징검다리 건너기
          </button>
        )}
      </section>
    </div>
  );
}
