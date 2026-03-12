import { LucideIcon, BookOpen, Camera, Utensils, Music, Palette, Book } from 'lucide-react';

export interface Character {
  id: string;
  name: string;
  kanji?: string;
  role: string;
  clubRole?: string; // Video Club Role
  class: string;
  age: number;
  height: string;
  seat: string; // Classroom seat position
  personality: string;
  mbti: string;
  likes: string[];
  dislikes: string[];
  quote: string; // A representative line or thought
  color: string; // Theme color
  icon: any; // Lucide icon representing them
  image: string; // Profile image URL
  relationships: {
    targetId: string;
    type: 'love' | 'friend' | 'complex';
    description: string;
  }[];
}

export const characters: Character[] = [
  {
    id: 'yuu',
    name: '쿠로키 유우',
    kanji: '黒木 優',
    role: '반장 / 영상부회장',
    clubRole: '영상부 - 등장',
    class: '3-2',
    age: 19,
    height: '178cm',
    seat: '창가 쪽 분단, 뒤에서 두 번째 자리',
    personality: 'ENFJ (9w1). 반듯하고 서글서글하지만 잘못된 일엔 단호함. 부탁을 거절 못하지만 자기 속얘기도 못함.',
    mbti: 'ENFJ',
    likes: ['카레라이스(매운맛)', '라디오 야구 중계', '빨래 널기(바람 좋음)'],
    dislikes: ['사생활 침해', '비 오는 날 빈 집', '동정하는 말/태도'],
    quote: "바람이 좀 달라진 것 같아. 비가 오려나 봐.",
    color: 'from-emerald-500 to-teal-700',
    icon: BookOpen,
    image: 'https://i.postimg.cc/cLz4B7mG/002.png',
    relationships: [
      { targetId: 'tooru', type: 'friend', description: '토오루는 말이 없어서... 가끔은 무슨 생각을 하는지 궁금해.' },
      { targetId: 'natsu', type: 'friend', description: '나츠랑 있으면 심심할 틈이 없어. 태양 같은 아이야.' },
    ]
  },
  {
    id: 'tooru',
    name: '미카미 토오루',
    kanji: '三上 透',
    role: '영상부원',
    clubRole: '영상부 - 카메라',
    class: '3-2',
    age: 20,
    height: '180cm',
    seat: '창가 쪽 분단, 맨 뒷자리',
    personality: 'ISTP (5w4). 수동적, 무감각, 선택적 관심. 말보다 행동으로 해결. 편안함을 추구.',
    mbti: 'ISTP',
    likes: ['말랑한 것', '나츠네 오코노미야키(에비텐 토핑)'],
    dislikes: ['위험한 행동', '자신 때문에 일어나는 피해'],
    quote: "괜찮아. 내가 알아서 할게.",
    color: 'from-blue-600 to-slate-800',
    icon: Camera,
    image: 'https://i.postimg.cc/4x0NQv5k/001.png',
    relationships: [
      { targetId: 'yuu', type: 'friend', description: '유우는... 좋은 녀석이야. 가끔은 너무 남을 챙겨서 걱정되지만.' },
      { targetId: 'honoka', type: 'complex', description: '호노카? 어릴 때부터 봐와서 그런가, 그냥 가족 같아.' }
    ]
  },
  {
    id: 'natsu',
    name: '히노 나츠',
    kanji: '日野 夏',
    role: '영상부원',
    clubRole: '영상부 - 대본',
    class: '3-2',
    age: 19,
    height: '165cm',
    seat: '창가 쪽 분단, 앞에서 세 번째 자리 (이츠키의 짝꿍)',
    personality: 'ESTP (7w8). 불의를 못 참음. 리액션이 큼. 도쿄에서 오코노미야키 분점을 내는 게 꿈.',
    mbti: 'ESTP',
    likes: ['간식거리', '흰 쌀밥', '축제 야키소바'],
    dislikes: ['음식 남기는 사람', '여자 무시', '습한 날(머리가 꼬불해짐)', '거짓말'],
    quote: "야! 그거 거기다 두면 안 된다니까!",
    color: 'from-orange-400 to-red-500',
    icon: Utensils,
    image: 'https://i.postimg.cc/mgn2y3S0/004.png',
    relationships: [
      { targetId: 'itsuki', type: 'friend', description: '아 진짜! 쿠가 걔는 왜 자꾸 장난만 치는 거야? 성가셔!' },
      { targetId: 'yuu', type: 'friend', description: '유우는 우리 영상부의 기둥이지! 믿음직하잖아!' }
    ]
  },
  {
    id: 'itsuki',
    name: '쿠가 이츠키',
    kanji: '久我 樹',
    role: '영상부원',
    clubRole: '영상부 - 연출',
    class: '3-2',
    age: 19,
    height: '178cm',
    seat: '창가 쪽 분단, 앞에서 세 번째 자리 (나츠의 짝꿍)',
    personality: 'ENTP (7w6). 항상 웃고 가볍고 친절함. 진심을 장난으로 숨김.',
    mbti: 'ENTP',
    likes: ['나츠네 오코노미야키', '메론소다', '밴드 공연 티켓'],
    dislikes: ['조용한 식탁', '정장', '진심을 의심하는 말'],
    quote: "좋아해~ 농담이야! 아니면 진심일까?",
    color: 'from-pink-400 to-rose-600',
    icon: Music,
    image: 'https://i.postimg.cc/JzF453Qv/003.png',
    relationships: [
      { targetId: 'natsu', type: 'love', description: '나츠? 걘 반응이 재밌어서 자꾸 건드리고 싶단 말이지~' }
    ]
  },
  {
    id: 'rei',
    name: '무라사키 레이',
    kanji: '紫 レイ',
    role: '학생',
    class: '3-2',
    age: 19,
    height: '162cm',
    seat: '복도 쪽 분단, 뒤에서 두 번째 자리 (호노카 앞자리)',
    personality: 'INFJ (3w4). 겉은 얌전하나 속은 계산 빠름. 선동과 연기에 능함.',
    mbti: 'INFJ',
    likes: ['반짝이는 것', '미술 시간', '자신이 특별할 때'],
    dislikes: ['나츠', '더러운 것', '얌전하지 못한 행동', '시골 냄새'],
    quote: "어머, 그런 뜻이 아니었어. 오해했나 보네.",
    color: 'from-purple-500 to-indigo-700',
    icon: Palette,
    image: 'https://i.postimg.cc/9QkFYPBs/005.png',
    relationships: [
      { targetId: 'yuu', type: 'love', description: '유우 군의 그 친절함... 나한테만 향했으면 좋겠는데.' }
    ]
  },
  {
    id: 'honoka',
    name: '시라유키 호노카',
    kanji: '白雪 穂香',
    role: '학생',
    class: '3-2',
    age: 19,
    height: '168cm',
    seat: '복도 쪽 분단, 맨 뒷자리',
    personality: 'INTJ (5w4). 조용하고 얌전함. 겉과 속이 다름. 교묘하게 상대를 궁지에 몲.',
    mbti: 'INTJ',
    likes: ['도서관', '비 내리는 소리'],
    dislikes: ['나츠네 가게', '자신 생일과 겹치는데 토오루에게 받을 수 없어서'],
    quote: "그런가요. 뭐, 상관없어요.",
    color: 'from-slate-400 to-gray-600',
    icon: Book,
    image: 'https://i.postimg.cc/qvFMxcGY/006.png',
    relationships: [
      { targetId: 'tooru', type: 'love', description: '토오루는 언제나 제 곁에 있었어요. ...그걸로 충분해요, 지금은.' }
    ]
  }
];

export const worldInfo = {
  location: '일본 고치현(高知県) 해안가 소도시',
  school: '미나토 고등학교',
  era: '1990년대 중반',
  keyLocations: ['교실', '옥상', '방파제', '히노 오코노미야키', '축제', '통학로', '동아리방'],
  atmosphere: '분필 가루 냄새, 방파제에 부딪히는 파도 소리, 여름의 습기, 그리고 말하지 못한 청춘의 언어들.'
};
