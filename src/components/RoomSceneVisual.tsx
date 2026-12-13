interface RoomSceneVisualProps {
  scene: 'perspective' | 'eurasia' | 'stepping-stones';
  alt: string;
}

export function RoomSceneVisual({ scene, alt }: RoomSceneVisualProps) {
  if (scene === 'perspective') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-sky-50 via-indigo-50/70 to-amber-50 p-4"
      >
        <svg viewBox="0 0 400 300" className="h-full w-full">
          <defs>
            <linearGradient id="skyBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#FEF3C7" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="400" height="300" rx="18" fill="url(#skyBg)" />
          {/* Soft horizon */}
          <path d="M0 225 Q120 205 200 220 T400 210 L400 300 L0 300 Z" fill="#D1FAE5" opacity="0.7" />
          {/* Balance Beam */}
          <polygon points="190,235 210,235 204,132 196,132" fill="#94A3B8" />
          <rect x="152" y="232" width="96" height="12" rx="6" fill="#64748B" />
          <line x1="88" y1="132" x2="312" y2="132" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <circle cx="200" cy="132" r="9" fill="#0284C7" />
          {/* Left Card: 경계의 대상 */}
          <rect x="34" y="64" width="118" height="60" rx="14" fill="#FFFFFF" stroke="#FCA5A5" strokeWidth="2.5" />
          <circle cx="58" cy="94" r="14" fill="#FEE2E2" />
          <path d="M58 85 L65 89 V96 C65 100 61 103 58 104 C55 103 51 100 51 96 V89 Z" fill="#E11D48" />
          <text x="80" y="90" fontSize="13" fontWeight="700" fill="#1E293B">경계의 대상</text>
          <text x="80" y="108" fontSize="10" fill="#64748B">안보와 대비</text>
          {/* Right Card: 협력의 대상 */}
          <rect x="248" y="64" width="118" height="60" rx="14" fill="#FFFFFF" stroke="#5EEAD4" strokeWidth="2.5" />
          <circle cx="272" cy="94" r="14" fill="#CCFBF1" />
          <circle cx="268" cy="92" r="4" fill="#0D9488" />
          <circle cx="277" cy="92" r="4" fill="#0284C7" />
          <path d="M264 101 Q272 106 281 101" stroke="#0D9488" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <text x="294" y="90" fontSize="13" fontWeight="700" fill="#1E293B">협력의 대상</text>
          <text x="294" y="108" fontSize="10" fill="#64748B">공존과 평화</text>
          {/* Center Fact Lens Badge */}
          <rect x="115" y="168" width="170" height="44" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <text x="200" y="188" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">
            객관적 사실 · 보편적 가치
          </text>
          <text x="200" y="203" textAnchor="middle" fontSize="10" fill="#475569">
            균형 잡힌 눈으로 바라보기
          </text>
        </svg>
      </div>
    );
  }

  if (scene === 'eurasia') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-amber-50 via-sky-50 to-emerald-50 p-4"
      >
        <svg viewBox="0 0 400 300" className="h-full w-full">
          <rect x="0" y="0" width="400" height="300" rx="18" fill="#F0F9FF" />
          {/* Stylized Eurasia Continent Silhouette */}
          <path
            d="M36 96 Q90 48 180 62 Q270 55 340 94 Q366 130 342 184 Q306 232 288 262 L245 256 Q220 205 170 204 Q112 200 62 175 Q24 148 36 96 Z"
            fill="#ECFDF5"
            stroke="#A7F3D0"
            strokeWidth="2"
          />
          {/* Railway Tracks */}
          <path
            d="M306 244 Q298 208 292 184 Q282 142 222 122 Q142 104 68 124"
            fill="none"
            stroke="#0284C7"
            strokeWidth="4"
            strokeDasharray="8 6"
            strokeLinecap="round"
          />
          <path
            d="M292 184 Q248 166 196 154 Q142 140 100 132"
            fill="none"
            stroke="#0D9488"
            strokeWidth="3"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          {/* Station Dots & Labels */}
          {[
            { x: 306, y: 244, label: '서울·부산', color: '#0284C7', dx: -10, dy: 18 },
            { x: 294, y: 204, label: '평양', color: '#0D9488', dx: 18, dy: 4 },
            { x: 240, y: 128, label: '중국·몽골 철도', color: '#0369A1', dx: 0, dy: -14 },
            { x: 146, y: 112, label: '시베리아 횡단', color: '#0369A1', dx: 0, dy: -14 },
            { x: 68, y: 124, label: '유럽', color: '#D97706', dx: 0, dy: 20 },
          ].map((st) => (
            <g key={st.label}>
              <circle cx={st.x} cy={st.y} r="7" fill="#FFFFFF" stroke={st.color} strokeWidth="3" />
              <text
                x={st.x + st.dx}
                y={st.y + st.dy}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#1E293B"
              >
                {st.label}
              </text>
            </g>
          ))}
          {/* Bottom Banner */}
          <rect x="28" y="24" width="210" height="36" rx="12" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
          <text x="133" y="47" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">
            대륙과 해양을 잇는 평화 철도
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-teal-50 via-sky-50 to-emerald-50 p-4"
    >
      <svg viewBox="0 0 400 300" className="h-full w-full">
        <rect x="0" y="0" width="400" height="300" rx="18" fill="#ECFEFF" />
        {/* River */}
        <path d="M0 105 Q140 85 260 115 T400 95 L400 225 Q260 245 140 215 T0 230 Z" fill="#BAE6FD" opacity="0.7" />
        {/* Left & Right Banks */}
        <path d="M0 218 Q100 205 155 240 L155 300 L0 300 Z" fill="#BBF7D0" />
        <path d="M265 185 Q335 168 400 185 L400 300 L265 300 Z" fill="#A7F3D0" />
        {/* Peace Flag Island */}
        <rect x="302" y="192" width="76" height="40" rx="14" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.5" />
        <text x="340" y="217" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F766E">
          평화
        </text>
        {/* 5 Stepping Stones */}
        {[
          { x: 96, y: 174, n: '1' },
          { x: 152, y: 146, n: '2' },
          { x: 196, y: 192, n: '3' },
          { x: 242, y: 154, n: '4' },
          { x: 288, y: 122, n: '5' },
        ].map((stone) => (
          <g key={stone.n}>
            <ellipse cx={stone.x} cy={stone.y} rx="24" ry="16" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
            <text x={stone.x} y={stone.y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0369A1">
              {stone.n}
            </text>
          </g>
        ))}
        {/* Header */}
        <rect x="24" y="22" width="218" height="36" rx="12" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="1.5" />
        <text x="133" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F766E">
          옳은 돌을 골라 강을 건너요!
        </text>
      </svg>
    </div>
  );
}
