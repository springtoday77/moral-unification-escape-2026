import { useState } from 'react';
import { Check, Copy, Download, RotateCcw, Train } from 'lucide-react';
import { ASSETS, ROOMS } from '../data/rooms';
import { ImageWithFallback } from './ImageWithFallback';

interface CertificateScreenProps {
  studentName: string;
  elapsedSeconds: number;
  hintsUsed: number;
  pledge: string;
  onRestart: () => void;
}

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}분 ${String(secs).padStart(2, '0')}초`;
}

export function CertificateScreen({
  studentName,
  elapsedSeconds,
  hintsUsed,
  pledge,
  onRestart,
}: CertificateScreenProps) {
  const [copied, setCopied] = useState(false);

  const displayName = studentName.trim() || '평화 탐험가';
  const formattedTime = formatDuration(elapsedSeconds);
  const todayStr = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleCopySummary = async () => {
    const text = `[평화열차 2026 · 통일 방탈출 완료]\n이름: ${displayName}\n소요 시간: ${formattedTime}\n사용한 힌트: ${hintsUsed}회\n나의 통일 다짐: "${pledge}"`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadTicket = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Soft sky-pearl background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 1350);
    bgGrad.addColorStop(0, '#EFF6FF');
    bgGrad.addColorStop(0.5, '#F8FAFC');
    bgGrad.addColorStop(1, '#F0FDFA');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1080, 1350);

    // Ticket Card
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(72, 90, 936, 1170, 44);
    ctx.fill();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Top Accent Header Band
    ctx.fillStyle = '#0284C7';
    ctx.beginPath();
    ctx.roundRect(72, 90, 936, 170, [44, 44, 0, 0]);
    ctx.fill();

    ctx.fillStyle = '#E0F2FE';
    ctx.font = '600 28px "IBM Plex Sans KR", sans-serif';
    ctx.fillText('중학교 도덕 수업 · 통일 방탈출 완주 인증서', 130, 155);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 46px "IBM Plex Sans KR", sans-serif';
    ctx.fillText('평화열차 2026 명예 승차권', 130, 220);

    // Passenger Info
    ctx.fillStyle = '#64748B';
    ctx.font = '500 26px "IBM Plex Sans KR", sans-serif';
    ctx.fillText('탑승 학생', 130, 345);
    ctx.fillText('소요 시간', 540, 345);

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 42px "IBM Plex Sans KR", sans-serif';
    ctx.fillText(displayName, 130, 405);
    ctx.fillText(formattedTime, 540, 405);

    ctx.fillStyle = '#64748B';
    ctx.font = '500 26px "IBM Plex Sans KR", sans-serif';
    ctx.fillText('통과 객차', 130, 495);
    ctx.fillText('힌트 사용', 540, 495);

    ctx.fillStyle = '#0D9488';
    ctx.font = '700 38px "IBM Plex Sans KR", sans-serif';
    ctx.fillText(`${ROOMS.length} / ${ROOMS.length} 모든 객차 해제`, 130, 550);
    ctx.fillStyle = '#0F172A';
    ctx.fillText(`${hintsUsed}회`, 540, 550);

    // Divider
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 10]);
    ctx.beginPath();
    ctx.moveTo(120, 620);
    ctx.lineTo(960, 620);
    ctx.stroke();
    ctx.setLineDash([]);

    // Pledge Box
    ctx.fillStyle = '#FEFCE8';
    ctx.beginPath();
    ctx.roundRect(130, 675, 820, 290, 28);
    ctx.fill();
    ctx.strokeStyle = '#FDE68A';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#92400E';
    ctx.font = '700 26px "IBM Plex Sans KR", sans-serif';
    ctx.fillText('나의 평화 통일 한 줄 다짐', 175, 735);

    ctx.fillStyle = '#1E293B';
    ctx.font = '500 32px "IBM Plex Sans KR", sans-serif';
    // Wrap pledge text cleanly
    const words = pledge.split('');
    let line = '';
    let y = 805;
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i];
      if (ctx.measureText(testLine).width > 720) {
        ctx.fillText(line, 175, y);
        line = words[i];
        y += 50;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, 175, y);
    }

    // Route Footer
    ctx.fillStyle = '#0284C7';
    ctx.font = '700 30px "IBM Plex Sans KR", sans-serif';
    ctx.fillText('도라산역  ────────▶  평양  ────────▶  유라시아', 180, 1075);

    ctx.fillStyle = '#64748B';
    ctx.font = '500 24px "IBM Plex Sans KR", sans-serif';
    ctx.fillText(`발권일: ${todayStr}`, 130, 1185);
    ctx.fillText('중학교 도덕 · 평화 통일 교육', 610, 1185);

    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `평화열차_인증서_${displayName}.png`;
    link.href = url;
    link.click();
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-12">
      {/* Main Ticket Card */}
      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <ImageWithFallback
            src={ASSETS.room4UnificationTrain}
            alt="평화열차가 다리를 건너 달리는 모습"
            fallbackGradient="from-sky-100 via-blue-50 to-teal-50"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="text-xs font-medium text-sky-200">
              중학교 도덕 · 평화열차 2026 완주
            </div>
            <h1 className="text-balance-title mt-1 text-2xl font-bold sm:text-3xl">
              축하합니다, 모든 객차를 열었어요!
            </h1>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          {/* Passenger & Stats Row */}
          <div className="grid grid-cols-3 gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-center sm:p-4">
            <div>
              <div className="text-[11px] font-medium text-slate-500">탑승 학생</div>
              <div className="mt-1 truncate text-sm font-bold text-slate-900 sm:text-base">
                {displayName}
              </div>
            </div>
            <div className="border-x border-slate-200/80">
              <div className="text-[11px] font-medium text-slate-500">소요 시간</div>
              <div className="font-tabular mt-1 text-sm font-bold text-sky-700 sm:text-base">
                {formattedTime}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-slate-500">사용 힌트</div>
              <div className="font-tabular mt-1 text-sm font-bold text-slate-900 sm:text-base">
                {hintsUsed}회
              </div>
            </div>
          </div>

          {/* Personal Unification Pledge */}
          <div className="mt-5 rounded-2xl border border-amber-200/80 bg-[#FEFCE8] p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-amber-800">
              <span>나의 평화 통일 한 줄 다짐</span>
              <span>{todayStr}</span>
            </div>
            <p className="font-letter mt-2.5 text-base leading-relaxed text-slate-800">
              &ldquo;{pledge}&rdquo;
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleDownloadTicket}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 text-sm font-semibold text-white shadow-sm transition-all active:scale-[0.99] hover:bg-sky-700"
            >
              <Download className="h-4 w-4" />
              <span>인증서 이미지 저장</span>
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-teal-600" />
                  <span className="text-teal-700">복사 완료!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-600" />
                  <span>수업 제출용 결과 복사</span>
                </>
              )}
            </button>
          </div>
        </div>
      </article>

      {/* Curriculum Recap */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Train className="h-4 w-4 text-sky-600" />
          <h2 className="text-base font-bold text-slate-900">오늘 함께 배운 통일의 핵심 정리</h2>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {ROOMS.map((room) => (
            <div key={room.id} className="py-3.5 first:pt-0 last:pb-0">
              <div className="text-xs font-medium text-sky-700">
                {room.carriageLabel} · {room.topic}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{room.lessonTakeaway}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
        >
          <RotateCcw className="h-4 w-4" />
          <span>처음부터 다시 체험하기</span>
        </button>
      </section>
    </div>
  );
}
