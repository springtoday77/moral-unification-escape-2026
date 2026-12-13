import { useState } from 'react';
import { BookOpen, Eye, EyeOff, X } from 'lucide-react';

interface TeacherGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function TeacherGuideModal({ open, onClose }: TeacherGuideModalProps) {
  const [showAnswers, setShowAnswers] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-guide-title"
    >
      <div className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-3xl sm:p-6">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" />

        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-sky-600" />
            <h2 id="teacher-guide-title" className="text-base font-bold text-slate-900">
              도덕 수업 활용 안내
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="창 닫기"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm text-slate-700">
          <p className="leading-relaxed text-slate-600">
            통일부 영상 <strong>「어느 날 평화는 전학생처럼」</strong>과 중학교 도덕 교과서{' '}
            <strong>「3. 통일의 의미와 가치」</strong> 단원 내용을 연계해 스마트폰으로 즐겁게 복습할 수 있는 7단계 방탈출입니다.
          </p>

          <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="text-xs font-semibold text-slate-500">객차별 활동 안내 (총 7단계)</div>
            <ul className="space-y-2 text-xs leading-relaxed text-slate-700">
              <li>
                <span className="font-semibold text-slate-900">1호차 · 전학생이 건넨 편지:</span>{' '}
                영상 기본 내용 확인 및 다양성 존중 태도 (5자리 자물쇠)
              </li>
              <li>
                <span className="font-semibold text-slate-900">2호차 · 영상 속 숨은 단서:</span>{' '}
                음식·숫자·대화 등 세부 장면 집중 확인 (5자리 자물쇠)
              </li>
              <li>
                <span className="font-semibold text-slate-900">3호차 · 방송실의 우리말 다리:</span>{' '}
                북한 일상어와 남한 말 연결하기
              </li>
              <li>
                <span className="font-semibold text-slate-900">4호차 · 북한 사회를 바라보는 눈:</span>{' '}
                교과서 01단원(북한 주민의 삶, 객관적·보편적·균형 있는 관점)
              </li>
              <li>
                <span className="font-semibold text-slate-900">5호차 · 분단의 아픔과 통일의 가치:</span>{' '}
                교과서 02단원(분단의 고통, 유라시아 철도, 통일 편익, DMZ 마을)
              </li>
              <li>
                <span className="font-semibold text-slate-900">6호차 · 평화로 가는 징검다리:</span>{' '}
                교과서 03단원 및 단원 마무리(징검다리 옳은 돌, 평화 감수성, 미래 지향적 통일관)
              </li>
              <li>
                <span className="font-semibold text-slate-900">7호차 · 공존의 헌장과 평화열차:</span>{' '}
                공존의 헌장 순서 잇기 및 나의 실천 다짐 작성
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">교사용 정답 및 교과서 핵심</span>
              <button
                type="button"
                onClick={() => setShowAnswers((prev) => !prev)}
                className="flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
              >
                {showAnswers ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    <span>숨기기</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    <span>정답 보기</span>
                  </>
                )}
              </button>
            </div>

            {showAnswers && (
              <div className="mt-3 space-y-3 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600">
                <div>
                  <div className="font-semibold text-slate-900">1호차 비밀번호: 31524</div>
                  <p className="mt-0.5">
                    ① 3번(이혜리–리혜리) · ② 1번(평양) · ③ 5번(ㄱ, ㄴ, ㄷ) · ④ 2번(존중하며 대화) · ⑤ 4번(일상 속 이해와 존중)
                  </p>
                </div>
                <div>
                  <div className="font-semibold text-slate-900">2호차 비밀번호: 32415</div>
                  <p className="mt-0.5">
                    ① 3번(속도전떡, 2:02) · ② 2번(248km, 2:42) · ③ 4번(보고 싶은 사람 매일 만남, 6:36~6:48) · ④ 1번(이혜리 DMZ / 재윤 평양 K-POP / 리혜리 북한 가족, 7:12~7:42) · ⑤ 5번(ㄱ-ㄷ-ㄴ, 9:32~9:48)
                  </p>
                </div>
                <div>
                  <div className="font-semibold text-slate-900">3호차 우리말 연결</div>
                  <p className="mt-0.5">
                    얼음보숭이(아이스크림) · 가락지빵(도넛) · 손전화(휴대폰) · 단물(주스·음료수)
                  </p>
                </div>
                <div>
                  <div className="font-semibold text-slate-900">4호차 북한 사회를 바라보는 눈</div>
                  <p className="mt-0.5">
                    O/X: O – X – O – O · 관점 연결: 장마당 / 경계의 대상(연평 해전) / 협력의 대상(평창 올림픽)
                  </p>
                </div>
                <div>
                  <div className="font-semibold text-slate-900">5호차 분단의 아픔과 통일의 가치</div>
                  <p className="mt-0.5">
                    개념 연결: 이산가족 – 민족의 이질성 – 유라시아 횡단 철도 – 분단 비용 · 확인: 통일 편익 / 자유의 마을 · 평화의 마을
                  </p>
                </div>
                <div>
                  <div className="font-semibold text-slate-900">6호차 평화로 가는 징검다리</div>
                  <p className="mt-0.5">
                    옳은 돌: ②, ④, ⑤ · 태도: 평화 감수성 / 보편적 가치를 실현하며 새로운 공동체로 나아가는 미래 지향적 통일
                  </p>
                </div>
                <div>
                  <div className="font-semibold text-slate-900">7호차 공존의 헌장</div>
                  <p className="mt-0.5">ㄱ(이해 노력) → ㄷ(다름 인정) → ㄴ(경청과 용기)</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-sky-600 text-sm font-semibold text-white hover:bg-sky-700"
        >
          확인
        </button>
      </div>
    </div>
  );
}
