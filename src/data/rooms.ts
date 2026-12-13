import heroPeaceStation from '../assets/images/hero_peace_station_1796784247662.jpg';
import room1Postbox from '../assets/images/room1_postbox_letters_1796784248304.jpg';
import room2BalanceScale from '../assets/images/room2_balance_scale_1796784247894.jpg';
import room3RetroRadio from '../assets/images/room3_retro_radio_1796784248988.jpg';
import room4UnificationTrain from '../assets/images/room4_unification_train_1796784249829.jpg';

export const ASSETS = {
  heroPeaceStation,
  room1Postbox,
  room2BalanceScale,
  room3RetroRadio,
  room4UnificationTrain,
};

export interface QuizTableRow {
  choiceNum: number;
  cols: [string, string, string];
}

export interface VideoQuizQuestion {
  id: string;
  number: number;
  title: string;
  level: string;
  typeLabel: string;
  prompt: string;
  quoteBox?: string;
  statements?: string[];
  tableHeaders?: [string, string, string];
  tableRows?: QuizTableRow[];
  options?: string[];
  correctChoice: number; // 1 ~ 5
  timestamp?: string;
  explanation: string;
}

export interface RoomMeta {
  id: number;
  carriageLabel: string;
  title: string;
  topic: string;
  puzzleTypeLabel: string;
  story: string;
  image?: string;
  svgScene?: 'perspective' | 'eurasia' | 'stepping-stones';
  imageAlt: string;
  fallbackGradient: string;
  hints: [string, string];
  lessonTakeaway: string;
}

export const ROOMS: RoomMeta[] = [
  {
    id: 1,
    carriageLabel: '1호차',
    title: '전학생이 건넨 편지',
    topic: '영상 내용과 평화의 의미',
    puzzleTypeLabel: '5자리 숫자 자물쇠',
    story:
      '통일부 영상 「어느 날 평화는 전학생처럼」을 잘 보았나요? 다섯 개의 기본 문제를 풀면 각 문제의 정답 번호(①~⑤)가 모여 1호차 5자리 비밀번호가 완성됩니다.',
    image: room1Postbox,
    imageAlt: '소나무 울타리 옆 민트색 우체통과 묶여 있는 편지들',
    fallbackGradient: 'from-sky-100 via-teal-50 to-amber-50',
    hints: [
      '영상 첫 장면에서 두 학생의 성씨가 무엇인지 떠올려 보세요. 냉면을 먹으러 가고 싶어 한 도시와, 미래 모습 중 어색한 보기도 찾아보세요.',
      '1~3번은 두 친구의 성함, 북한의 수도, 긍정적인 미래 세 가지(ㄱ·ㄴ·ㄷ)가 핵심입니다. 4~5번은 서로를 존중하고 대화하는 태도를 고르면 돼요.',
    ],
    lessonTakeaway:
      '평화는 거창한 사건이 아니라, 전학생을 반갑게 맞이하고 서로 다른 생각을 존중하며 대화하는 일상에서 시작됩니다.',
  },
  {
    id: 2,
    carriageLabel: '2호차',
    title: '영상 속 숨은 단서',
    topic: '장면 집중 탐험 퀴즈',
    puzzleTypeLabel: '5자리 숫자 자물쇠',
    story:
      '이번에는 영상을 얼마나 집중해서 보았는지 확인하는 2호차입니다. 음식, 숫자, 세 친구의 발표 장면을 떠올려 다섯 문제를 풀고 비밀 자물쇠를 열어보세요.',
    image: room2BalanceScale,
    imageAlt: '새싹과 기차 레일이 놓인 황동 저울 일러스트',
    fallbackGradient: 'from-emerald-50 via-sky-50 to-amber-50',
    hints: [
      '영상 2분대 초반에 리혜리가 꺼낸 옥수수 가루 떡 이름과, 재윤이가 다큐멘터리에서 보았다는 200km대 휴전선 철조망 길이를 떠올려 보세요.',
      '리혜리는 그리운 사람과 매일 만나는 평화를 말했고, 4번은 이혜리(생태공원)-재윤(공연장)-리혜리(가족) 순으로 이어집니다. 5번은 이해 노력 후 다름을 인정하는 흐름이에요.',
    ],
    lessonTakeaway:
      '그리운 사람을 매일 만날 수 있는 일상, DMZ 생태공원과 문화 교류는 남북의 친구들이 함께 그려가는 평화로운 통일의 모습입니다.',
  },
  {
    id: 3,
    carriageLabel: '3호차',
    title: '방송실의 우리말 다리',
    topic: '남북 일상어 주파수 연결',
    puzzleTypeLabel: '우리말 주파수 연결',
    story:
      '리혜리가 떡을 나누어 주던 장면처럼, 남과 북은 쓰는 낱말이 조금씩 다릅니다. 북한의 정겨운 일상어를 남한 말과 연결해 3호차 라디오 주파수를 맞춰보세요.',
    image: room3RetroRadio,
    imageAlt: '따뜻한 주파수 창이 빛나는 민트색 레트로 라디오',
    fallbackGradient: 'from-teal-50 via-cyan-50 to-orange-50',
    hints: [
      '낱말을 반으로 나누어 뜻을 상상해 보세요. "얼음+보숭이", "가락지(반지)+빵", "손+전화", "단+물"이 무엇을 뜻할까요?',
      '반지 모양처럼 가운데가 뚫린 빵이 무엇인지, 손에 들고 통화하는 기기가 무엇인지 연결해 보세요. 차가운 간식과 마시는 음료도 구분해 보세요.',
    ],
    lessonTakeaway:
      '말과 표현은 조금 달라졌지만, 서로의 낱말에 담긴 뜻을 이해하려는 따뜻한 마음이 남북 친구들을 하나로 이어줍니다.',
  },
  {
    id: 4,
    carriageLabel: '4호차',
    title: '북한 사회를 바라보는 눈',
    topic: '북한 주민의 삶과 올바른 관점',
    puzzleTypeLabel: 'O/X 팩트 체크 · 관점 연결',
    story:
      '이제 도덕 교과서 「3. 통일의 의미와 가치」 탐험 객차입니다! 4호차에서는 북한 주민들의 실제 생활 모습을 객관적·균형적 관점으로 살펴보고 잠긴 문을 열어보세요.',
    svgScene: 'perspective',
    imageAlt: '북한 사회를 균형 있게 바라보는 양면 렌즈 일러스트',
    fallbackGradient: 'from-sky-50 via-indigo-50 to-amber-50',
    hints: [
      '교과서 166~168쪽 내용이에요. 1990년대 중반 경제난 이후 북한 주민들은 국가 배급에만 의존하지 않고 시장에서 생계를 꾸려 나가기 시작했습니다.',
      '정권의 선전과 실제 삶은 다를 수 있어요. 또 연평 해전처럼 안보를 위협할 때는 경계하되, 평창 올림픽처럼 함께할 때는 협력하는 두 시선을 모두 가져야 합니다.',
    ],
    lessonTakeaway:
      '북한을 올바르게 이해하려면 객관적 사실과 인권 같은 보편적 가치를 바탕으로, 경계의 대상이자 협력의 대상이라는 균형 있는 관점을 지녀야 합니다.',
  },
  {
    id: 5,
    carriageLabel: '5호차',
    title: '분단의 아픔과 통일의 가치',
    topic: '분단의 고통 · 통일 편익 · 유라시아 철도',
    puzzleTypeLabel: '개념 연결 · 핵심 빈칸',
    story:
      '5호차 창밖으로 남북을 잇는 철도와 비무장 지대(DMZ) 표지판이 보입니다. 분단이 남긴 고통을 이해하고, 통일이 가져올 도덕적·경제적 가치를 연결해 보세요.',
    svgScene: 'eurasia',
    imageAlt: '서울과 평양을 지나 유럽까지 이어지는 유라시아 횡단 철도 노선도',
    fallbackGradient: 'from-amber-50 via-sky-50 to-emerald-50',
    hints: [
      '교과서 170~173쪽과 178쪽을 떠올려 보세요. 남북이 갈라져 서로 생사도 모르는 가족, 교류 단절로 달라지는 말과 생활 모습(이질성), 대륙으로 뻗는 철도를 살펴보세요.',
      '분단이 이어지는 동안 계속 부담하는 소모적 지출과, 통일 후 영원히 누리는 이익을 구분해 보세요. DMZ 남북 마을 이름에는 각각 자유와 평화가 들어갑니다.',
    ],
    lessonTakeaway:
      '통일은 전쟁의 불안과 이산가족의 고통을 끝내고, 한반도 모든 사람의 존엄성을 지키며 대륙과 해양을 잇는 공동체의 행복을 여는 과정입니다.',
  },
  {
    id: 6,
    carriageLabel: '6호차',
    title: '평화로 가는 징검다리',
    topic: '바람직한 통일의 방향 · 단원 마무리',
    puzzleTypeLabel: '징검다리 건너기 · 태도 고르기',
    story:
      '평화의 섬으로 건너가기 전 마지막 도덕 탐구 객차예요! 다섯 개의 징검다리 돌 중 바른 내용이 적힌 돌만 밟아 강을 건너고, 통일에 필요한 마음가짐을 골라보세요.',
    svgScene: 'stepping-stones',
    imageAlt: '강 위 다섯 개의 돌 중 옳은 돌을 골라 평화의 섬으로 건너는 징검다리',
    fallbackGradient: 'from-teal-50 via-emerald-50 to-sky-50',
    hints: [
      '징검다리 다섯 개 중 옳은 돌은 세 개예요! 한반도 통일에 주변국 지지가 필요 없다는 말과, 지금도 모든 의식주를 국가에만 의존한다는 말이 맞는지 따져보세요.',
      '학력·자격 미인정으로 인한 어려움, 비슷한 분야부터 시작하는 점진적 교류, 철도 개통 시 중심지 역할을 떠올려 보세요. 태도 문항은 폭력을 알아채는 민감한 태도와 미래를 향한 시선이 핵심이에요.',
    ],
    lessonTakeaway:
      '바람직한 통일은 과거로 되돌아가는 것이 아니라, 평화 감수성과 미래 지향적 통일관을 바탕으로 점진적 교류와 법·제도, 국제 협력을 쌓아가는 과정입니다.',
  },
  {
    id: 7,
    carriageLabel: '7호차',
    title: '공존의 헌장과 평화열차',
    topic: '공존의 약속과 나의 다짐',
    puzzleTypeLabel: '헌장 순서 잇기 · 다짐 적기',
    story:
      '드디어 마지막 관문 7호차입니다! 영상 마지막에 세 친구가 함께 낭독했던 「공존의 헌장」 세 가지 약속을 순서대로 이어보고, 나의 일상 속 평화 다짐을 적어 평화열차를 출발시켜 주세요.',
    image: room4UnificationTrain,
    imageAlt: '강 위 돌다리를 건너 푸른 땅을 잇는 하늘색 평화열차',
    fallbackGradient: 'from-sky-100 via-blue-50 to-emerald-50',
    hints: [
      '세 친구의 발표 흐름을 떠올려 보세요. 상대를 향해 용기 내어 말하고 경청하려면, 먼저 마음을 열고 상대방을 이해하려는 노력부터 시작해야 해요.',
      '① 상대를 이해하려 노력하고 → ② 다르다는 것이 틀린 뜻은 아님을 인정한 뒤 → ③ 마지막으로 경청하고 용기 있게 말하는 순서로 놓아보세요.',
    ],
    lessonTakeaway:
      '서로 다름을 틀림으로 보지 않고 경청과 존중을 실천할 때, 한반도의 평화는 우리 교실 안에서부터 이미 시작됩니다.',
  },
];

export const ROOM1_QUIZ: VideoQuizQuestion[] = [
  {
    id: 'r1q1',
    number: 1,
    title: '전학생의 정체',
    level: '하',
    typeLabel: '영상 내용 확인',
    prompt: '영상에 등장하는 남한 학생과 북한에서 온 전학생의 이름을 바르게 연결한 것은?',
    options: [
      '이수진 – 리수진',
      '이혜진 – 리혜진',
      '이혜리 – 리혜리',
      '이지민 – 리지민',
      '이서연 – 리서연',
    ],
    correctChoice: 3,
    explanation: '남한 학생 이혜리와 북한에서 온 전학생 리혜리의 만남으로 이야기가 시작됩니다.',
  },
  {
    id: 'r1q2',
    number: 2,
    title: '통일 이후의 여행',
    level: '하',
    typeLabel: '빈칸 채우기',
    prompt: '영상 속 학생들이 상상한 통일 이후의 일상생활을 참고하여 빈칸에 들어갈 말을 고르시오.',
    quoteBox: '통일이 이루어진다면 북한의 ( 　　 )에 가서 냉면을 먹을 수도 있을 것이다.',
    options: ['평양', '개성', '신의주', '함흥', '나선'],
    correctChoice: 1,
    explanation: '통일이 되면 평양에 놀러 가 평양냉면을 먹어보고 싶다는 이야기를 나눕니다.',
  },
  {
    id: 'r1q3',
    number: 3,
    title: '통일 한국의 미래',
    level: '중',
    typeLabel: '영상 내용 확인',
    prompt: '영상 속 학생들이 상상한 통일 이후의 모습과 관련 있는 것을 모두 고른 것은?',
    statements: [
      'ㄱ. 평양에 냉면을 먹으러 가기',
      'ㄴ. K-POP 공연을 통한 문화 교류',
      'ㄷ. 헤어진 가족과 함께 살아가기',
      'ㄹ. 남북한 주민의 왕래를 제한하기',
    ],
    options: ['ㄱ, ㄴ', 'ㄱ, ㄷ', 'ㄴ, ㄹ', 'ㄷ, ㄹ', 'ㄱ, ㄴ, ㄷ'],
    correctChoice: 5,
    explanation: 'ㄱ, ㄴ, ㄷ 모두 학생들이 기대한 통일 이후의 긍정적이고 자유로운 일상 모습입니다.',
  },
  {
    id: 'r1q4',
    number: 4,
    title: '서로 다른 생각',
    level: '중',
    typeLabel: '가치 판단',
    prompt:
      '영상 속 학생들처럼 통일에 대해 서로 다른 생각을 가진 친구들이 있을 때, 우리가 지녀야 할 태도로 가장 적절한 것은?',
    options: [
      '자신의 생각만 옳다고 주장한다.',
      '서로의 생각을 존중하며 대화한다.',
      '의견이 다른 친구와의 대화를 피한다.',
      '모든 친구가 같은 생각을 갖도록 강요한다.',
      '통일에 대한 의견 차이가 생기지 않도록 관심을 끊는다.',
    ],
    correctChoice: 2,
    explanation: '통일에 대한 의견이 다를 때도 서로의 생각을 존중하며 대화하는 태도가 필요합니다.',
  },
  {
    id: 'r1q5',
    number: 5,
    title: '평화는 어디에서 시작될까?',
    level: '중',
    typeLabel: '영상 주제 이해',
    prompt: '영상의 제목인 「어느 날 평화는 전학생처럼」에 담긴 의미로 가장 적절한 것은?',
    options: [
      '평화는 저절로 이루어진다.',
      '평화는 정치 지도자만 만들 수 있다.',
      '평화를 이루려면 모든 차이를 없애야 한다.',
      '평화는 일상에서 서로를 이해하고 존중하는 것에서 시작된다.',
      '평화를 이루기 위해서는 다른 문화를 자신의 문화에 맞추어야 한다.',
    ],
    correctChoice: 4,
    explanation:
      '일상 속에서 낯선 친구를 이해하고 존중하는 작은 실천이 한반도 평화의 출발점이 됩니다.',
  },
];

export const ROOM2_QUIZ: VideoQuizQuestion[] = [
  {
    id: 'r2q1',
    number: 1,
    title: '리혜리의 북한 음식',
    level: '영상 집중',
    typeLabel: '장면 확인',
    prompt: '리혜리가 친구들에게 나누어 준 북한 음식은 무엇인가?',
    options: ['인조고기밥', '두부밥', '속도전떡', '감자떡', '개성주악'],
    correctChoice: 3,
    timestamp: '2:02',
    explanation: '리혜리가 친구들에게 옥수수 가루로 만든 속도전떡을 나누어 주었습니다.',
  },
  {
    id: 'r2q2',
    number: 2,
    title: '철조망의 길이',
    level: '영상 집중',
    typeLabel: '숫자 단서',
    prompt: '영상 속 재윤이는 다큐멘터리에서 보았던 남북한을 가로지르는 철조망의 길이가 몇 km라고 말했는가?',
    options: ['148km', '248km', '348km', '448km', '548km'],
    correctChoice: 2,
    timestamp: '2:42',
    explanation: '재윤이는 한반도를 가로지르는 휴전선 철조망의 길이를 248km라고 말했습니다.',
  },
  {
    id: 'r2q3',
    number: 3,
    title: '리혜리가 말한 평화',
    level: '영상 집중',
    typeLabel: '대화 확인',
    prompt:
      '모둠 활동에서 학생들은 자신이 생각하는 평화의 의미를 이야기하였다. 북한에서 온 리혜리가 이야기한 평화의 모습은 무엇인가?',
    options: [
      '경제적으로 풍요롭게 살아가는 것',
      '세계 여러 나라를 자유롭게 여행하는 것',
      '길에서 모르는 사람을 만나도 불안하지 않은 것',
      '보고 싶은 사람을 매일 만날 수 있는 것',
      '세계 여러 나라의 사람들이 한반도를 방문하는 것',
    ],
    correctChoice: 4,
    timestamp: '6:36~6:48',
    explanation: '리혜리는 그리운 사람, 보고 싶은 사람을 매일 만날 수 있는 것을 평화라고 이야기했습니다.',
  },
  {
    id: 'r2q4',
    number: 4,
    title: '세 친구의 통일 상상',
    level: '영상 집중',
    typeLabel: '내용 연결',
    prompt: '영상 속 세 친구(이혜리, 재윤, 리혜리)가 상상한 통일 이후의 모습을 바르게 연결한 것은?',
    tableHeaders: ['이혜리', '재윤', '리혜리'],
    tableRows: [
      { choiceNum: 1, cols: ['DMZ 자연생태공원', '평양 K-POP 공연장', '북한 가족과 함께 살기'] },
      { choiceNum: 2, cols: ['DMZ 자연생태공원', '북한 가족과 함께 살기', '평양 K-POP 공연장'] },
      { choiceNum: 3, cols: ['평양 K-POP 공연장', '북한 가족과 함께 살기', 'DMZ 자연생태공원'] },
      { choiceNum: 4, cols: ['북한 가족과 함께 살기', 'DMZ 자연생태공원', '평양 K-POP 공연장'] },
      { choiceNum: 5, cols: ['평양 K-POP 공연장', 'DMZ 자연생태공원', '북한 가족과 함께 살기'] },
    ],
    correctChoice: 1,
    timestamp: '7:12~7:42',
    explanation:
      '이혜리는 DMZ 자연생태공원, 재윤이는 평양 K-POP 공연장, 리혜리는 북한 가족과 함께 사는 모습을 그렸습니다.',
  },
  {
    id: 'r2q5',
    number: 5,
    title: '공존의 헌장 순서',
    level: '영상 집중',
    typeLabel: '발표 내용',
    prompt: '세 친구는 모둠 발표의 마지막에 ‘공존의 헌장’을 낭독하였다. 세 가지 약속의 순서로 옳은 것은?',
    statements: [
      'ㄱ. 서로를 이해하기 위해 노력하기',
      'ㄴ. 서로의 이야기를 경청하고 용기 내어 말하기',
      'ㄷ. 서로 다르다는 것이 틀렸다는 뜻은 아님을 인정하기',
    ],
    options: ['ㄴ – ㄱ – ㄷ', 'ㄴ – ㄷ – ㄱ', 'ㄷ – ㄱ – ㄴ', 'ㄷ – ㄴ – ㄱ', 'ㄱ – ㄷ – ㄴ'],
    correctChoice: 5,
    timestamp: '9:32~9:48',
    explanation: '공존의 헌장은 ㄱ(이해 노력) → ㄷ(다름 인정) → ㄴ(경청과 용기) 순서로 낭독했습니다.',
  },
];

export interface WordPair {
  id: string;
  northWord: string;
  northHint: string;
  southAnswer: string;
  frequency: string;
  culturalNote: string;
}

export const ROOM3_PAIRS: WordPair[] = [
  {
    id: 'w1',
    northWord: '얼음보숭이',
    northHint: '여름에 먹는 차갑고 달콤한 간식',
    southAnswer: '아이스크림',
    frequency: '88.5 MHz',
    culturalNote: '외래어 대신 우리말 어감을 살려 만든 표현이에요.',
  },
  {
    id: 'w2',
    northWord: '가락지빵',
    northHint: '동그란 반지처럼 가운데가 뚫린 빵',
    southAnswer: '도넛',
    frequency: '93.1 MHz',
    culturalNote: '반지를 뜻하는 순우리말 "가락지"에서 따온 이름이에요.',
  },
  {
    id: 'w3',
    northWord: '손전화',
    northHint: '손에 들고 다니며 연락하는 기기',
    southAnswer: '휴대폰',
    frequency: '98.4 MHz',
    culturalNote: '손으로 들고 통화한다는 뜻이 직관적으로 담겨 있어요.',
  },
  {
    id: 'w4',
    northWord: '단물',
    northHint: '과일 등으로 만든 달콤한 마실 것',
    southAnswer: '주스 · 음료수',
    frequency: '104.2 MHz',
    culturalNote: '설탕물이나 과일 음료를 아울러 부르는 다정한 말이에요.',
  },
];

export const ROOM3_OPTIONS = ['도넛', '주스 · 음료수', '아이스크림', '휴대폰'];

// ========================================================
// 4호차 · 북한 사회를 바라보는 눈 (교과서 166~169쪽, 180쪽)
// ========================================================
export interface OxFactItem {
  id: string;
  statement: string;
  answer: 'O' | 'X';
  explanation: string;
}

export const ROOM4_OX_ITEMS: OxFactItem[] = [
  {
    id: 'r4ox1',
    statement: '북한 주민은 어릴 때부터 ‘조선 소년단’과 같은 조직에 가입해 조직 생활을 해야 한다.',
    answer: 'O',
    explanation: '맞아요. 북한은 집단주의 원칙에 따라 어린 시절부터 조직 생활에 참여하지만, 최근에는 개인주의도 함께 나타나고 있습니다.',
  },
  {
    id: 'r4ox2',
    statement: '북한 주민들은 지금도 모든 의식주를 국가의 배급에만 의존하여 해결하고 있다.',
    answer: 'X',
    explanation: '틀려요. 1990년대 중반 경제 위기 이후 북한 주민들은 장마당과 같은 시장에서 물품을 사고팔며 스스로 생계를 꾸려 나가기도 합니다.',
  },
  {
    id: 'r4ox3',
    statement: '북한 정권이 내세우는 모습과 북한 주민이 실제로 겪고 있는 상황은 일치하지 않을 수 있다.',
    answer: 'O',
    explanation: '맞아요. 헌법에는 언론의 자유가 적혀 있지만 실제 언론은 당의 정책을 선전하는 역할을 하므로 객관적 사실에 근거해 파악해야 합니다.',
  },
  {
    id: 'r4ox4',
    statement: '북한을 올바르게 이해하려면 ‘경계의 대상’과 ‘협력의 대상’이라는 두 성격을 균형 있게 보아야 한다.',
    answer: 'O',
    explanation: '맞아요. 안보 위협에 대비해 경계하면서도, 함께 살아가야 할 협력의 상대로 바라보는 균형 있는 관점이 필요합니다.',
  },
];

export interface MiniQuizItem {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const ROOM4_CONCEPT_ITEMS: MiniQuizItem[] = [
  {
    id: 'r4c1',
    prompt: '1990년대 중반 경제난을 겪으며 자발적으로 생겨난 북한의 종합 시장 이름은?',
    options: ['배급소', '장마당', '공업단지', '정거장'],
    correctAnswer: '장마당',
    explanation: '장마당은 경제 위기 속에서 주민들이 물품을 사고팔며 생계를 유지하기 위해 형성된 종합 시장입니다.',
  },
  {
    id: 'r4c2',
    prompt: '2002년 북한 경비정의 기습 공격(제2차 연평 해전)은 북한이 어떤 대상임을 보여줄까요?',
    options: ['경계의 대상', '협력의 대상'],
    correctAnswer: '경계의 대상',
    explanation: '안보를 위협하는 군사적 도발 앞에서는 북한을 경계의 대상으로 인식하고 철저히 대비해야 합니다.',
  },
  {
    id: 'r4c3',
    prompt: '2018년 평창 동계 올림픽 개막식 남북 선수단 동시 입장은 어떤 대상임을 보여줄까요?',
    options: ['경계의 대상', '협력의 대상'],
    correctAnswer: '협력의 대상',
    explanation: '스포츠·문화 교류처럼 남북이 평화를 향해 함께 손잡고 나아갈 때는 협력의 대상으로 바라봅니다.',
  },
];

// ========================================================
// 5호차 · 분단의 아픔과 통일의 가치 (교과서 170~173쪽, 178쪽, 180쪽)
// ========================================================
export interface ConceptMatchItem {
  id: string;
  clue: string;
  answer: string;
  note: string;
}

export const ROOM5_MATCH_ITEMS: ConceptMatchItem[] = [
  {
    id: 'r5m1',
    clue: '남북 분단 등의 사정으로 이리저리 흩어져 서로 생사도 모른 채 소식을 모르는 가족',
    answer: '이산가족',
    note: '당사자들이 점차 고령화되고 있어 하루빨리 해결해야 할 아픔이에요.',
  },
  {
    id: 'r5m2',
    clue: '교류가 줄어들면서 남북한의 언어와 생활 양식 등이 갈수록 서로 달라지는 현상',
    answer: '민족의 이질성',
    note: '이질성이 굳어지면 통일 이후 사회를 하나로 통합하기 어려워질 수 있어요.',
  },
  {
    id: 'r5m3',
    clue: '육로로 중국과 러시아를 거쳐 유럽까지 연결되어 한반도를 대륙·해양의 중심지로 만드는 철도',
    answer: '유라시아 횡단 철도',
    note: '시베리아·만주·중국·몽골 횡단 철도와 한국 철도가 이어질 수 있어요.',
  },
  {
    id: 'r5m4',
    clue: '남북이 갈라져 있기 때문에 국방비나 무역 비용 등으로 계속 부담해야 하는 소모적 비용',
    answer: '분단 비용',
    note: '직접 비용뿐 아니라 전쟁의 위협과 긴장감 같은 간접 비용도 포함돼요.',
  },
];

export const ROOM5_MATCH_OPTIONS = [
  '민족의 이질성',
  '분단 비용',
  '유라시아 횡단 철도',
  '이산가족',
];

export const ROOM5_CHECK_ITEMS: MiniQuizItem[] = [
  {
    id: 'r5q1',
    prompt: '통일이 되었을 때 얻을 수 있는 경제적·비경제적 이익과 혜택의 총체로, 영원히 누릴 수 있는 것은?',
    options: ['분단 비용', '통일 비용', '통일 편익'],
    correctAnswer: '통일 편익',
    explanation: '통일 비용은 통합 과정에서 일정 기간 들지만, 통일 편익은 통일 이후 계속해서 누릴 수 있는 혜택입니다.',
  },
  {
    id: 'r5q2',
    prompt: '군사 분계선 남북 각 2km 구역(DMZ) 내에 남아 있는 남한 대성동과 북한 기정동 마을의 이름은?',
    options: [
      '희망의 마을 · 통일의 마을',
      '자유의 마을 · 평화의 마을',
      '만남의 마을 · 우정의 마을',
    ],
    correctAnswer: '자유의 마을 · 평화의 마을',
    explanation: '정전 협정에 따라 남한 대성동은 "자유의 마을", 북한 기정동은 "평화의 마을"이 형성되어 있어요.',
  },
];

// ========================================================
// 6호차 · 평화로 가는 징검다리 (교과서 174~181쪽)
// ========================================================
export interface SteppingStoneItem {
  id: number;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export const ROOM6_STONES: SteppingStoneItem[] = [
  {
    id: 1,
    text: '한반도의 통일을 이루는 데 주변 국가의 동의와 지지는 도움이 되지 않는다.',
    isCorrect: false,
    feedback: '한반도는 여러 나라의 이해관계가 얽혀 있어 국제적 협력과 주변국의 지지가 큰 도움이 됩니다.',
  },
  {
    id: 2,
    text: '북한 이탈 주민은 북한에서 취득한 학력이나 자격을 남한에서 인정받지 못하기도 한다.',
    isCorrect: true,
    feedback: '맞아요! 이 때문에 남한에서 안정된 직장을 구하기 어려워 경제적 고통을 겪을 수 있습니다.',
  },
  {
    id: 3,
    text: '북한 주민들은 지금도 모든 의식주를 국가에 의존하고 있다.',
    isCorrect: false,
    feedback: '1990년대 중반 경제난 이후 장마당 같은 시장에서 스스로 생계를 꾸리는 모습도 나타납니다.',
  },
  {
    id: 4,
    text: '상대적으로 남북한의 입장이 비슷한 분야에서 교류를 시작하면 점차 다른 분야로 교류를 확장할 수 있다.',
    isCorrect: true,
    feedback: '맞아요! 이산가족 상봉, 예술, 스포츠 등 교류가 쉬운 분야부터 점진적으로 넓혀 가는 것이 좋습니다.',
  },
  {
    id: 5,
    text: '유라시아 철도가 개통되면 한반도는 대륙과 해양을 연결하는 중심지가 될 수 있다.',
    isCorrect: true,
    feedback: '맞아요! 육로를 통해 중국·러시아·유럽까지 뻗어 나가며 경제적·문화적 번영을 이룰 수 있습니다.',
  },
];

export const ROOM6_ATTITUDE_ITEMS: MiniQuizItem[] = [
  {
    id: 'r6a1',
    prompt: '폭력적인 상황을 민감하게 알아채고 문제 상황을 평화적인 방식으로 해결하려는 태도를 무엇이라 할까요?',
    options: ['평화 감수성', '집단주의', '경제적 관점', '분단 비용'],
    correctAnswer: '평화 감수성',
    explanation: '평화 감수성을 바탕으로 서로 배려하고 존중할 때 통일 과정의 크고 작은 갈등을 평화롭게 풀 수 있어요.',
  },
  {
    id: 'r6a2',
    prompt: '교과서에서 강조하는 "바람직한 통일의 방향"으로 가장 알맞은 것은?',
    options: [
      '분단되기 이전의 상태로 그대로 되돌리는 통일',
      '도덕적 가치보다 지리적·공간적 합침만을 추구하는 통일',
      '보편적 가치를 실현하며 새로운 공동체로 나아가는 미래 지향적 통일',
      '주변 국가와의 대화 없이 일방적으로만 추진하는 통일',
    ],
    correctAnswer: '보편적 가치를 실현하며 새로운 공동체로 나아가는 미래 지향적 통일',
    explanation: '통일은 단순히 과거로 돌아가는 것이 아니라 인권·자유·평화를 구현하는 미래 지향적 과정이어야 합니다.',
  },
];

// ========================================================
// 7호차 · 공존의 헌장과 평화열차
// ========================================================
export interface CharterStep {
  id: string;
  order: number;
  code: string;
  title: string;
}

export const CHARTER_STEPS_CORRECT: CharterStep[] = [
  {
    id: 'c1',
    order: 1,
    code: 'ㄱ',
    title: '서로를 이해하기 위해 노력하기',
  },
  {
    id: 'c2',
    order: 2,
    code: 'ㄷ',
    title: '서로 다르다는 것이 틀렸다는 뜻은 아님을 인정하기',
  },
  {
    id: 'c3',
    order: 3,
    code: 'ㄴ',
    title: '서로의 이야기를 경청하고 용기 내어 말하기',
  },
];

export const PLEDGE_PRESETS = [
  '서로 다르다는 것이 틀린 것이 아님을 기억하며 친구의 이야기를 잘 듣겠습니다.',
  '일상에서 작은 존중과 배려를 실천하며 평화로운 통일의 날을 응원하겠습니다.',
  '평화열차를 타고 평양을 지나 유라시아까지 여행하는 날을 꿈꿉니다.',
];
