// 최종 확인한 URL만 입력하세요. video/highlight는 MP4 또는 WebM 파일 경로입니다.
const portfolio = {
  name: "Cho Hyunwuk", profile: { photo: "profile-photo.png", education: "한세대학교 사회복지학과 학사", favoriteGenre: "서브컬처 수집형 모바일", tools: [{ name: "Unity", icon: "tool-unity.svg" }, { name: "ChatGPT", icon: "tool-chatgpt.svg" }, { name: "Claude Code", icon: "tool-claude.svg" }, { name: "Codex", symbol: ">_" }, { name: "GitHub", icon: "tool-github.svg" }, { name: "Blender", icon: "tool-blender.svg" }, { name: "OpenGameArt.org", symbol: "♪" }], extra: "국가장학금 2유형 수혜 (2017, 2019)" }, intro: "게임의 재미를\n구조와 수치로 풀어냅니다.", // 사용자가 쓴 소개 문장
  poster: "woochi/v1-village.jpg", video: "woochi/woochi-play-30s-game.mp4", videoPage: "", highlight: "",
  game: { url: "", allowed: false, verifiedWithoutLogin: false },
  // slides의 첫 항목은 표지, 이후는 목차별 대표 이미지, pdf는 최종 PDF 경로입니다.
  documents: [
    {
      title: "아라드 나침반", type: "신규·복귀 모험가 이벤트 역기획",
      summary: "성향 진단, 미션, 출석 보상과 증표 상점을 규칙 · 흐름 · UI · 수치로 정리했습니다.",
      section: "arad", pdf: "arad-compass.pdf", featuredSlides: [0],
      slides: [
        { title: "표지", cover: true, image: "arad-page-1.png" }
      ],
      // '웹에서 보기'에 펼쳐지는 전체 장표 (PDF 2 ~ 28쪽)
      viewerSlides: [["목차", 2], ["개요 ① 시스템 소개", 3], ["개요 ① 시스템 소개", 4], ["개요 ① 시스템 소개", 5], ["개요 ② 기획 의도", 6], ["개요 ③ 기대 효과", 7],
        ["규칙 ① 구성 요소", 8], ["규칙 ② 참여 자격과 적용 범위", 9], ["규칙 ③ 성향 진단과 재진단", 10], ["규칙 ④ 성향별 과제 · 솔로형", 11], ["규칙 ⑤ 성향별 과제 · 파티형", 12],
        ["진행 흐름 ① UI 흐름도", 13], ["진행 흐름 ② 성향 진단", 14], ["진행 흐름 ③ 공용 미션 수령", 15],
        ["UI 와이어프레임 ① 메인 화면 · 공용 미션 탭", 16], ["UI 와이어프레임 ② 성향 미션 탭", 17], ["UI 와이어프레임 ③ 상점 탭", 18], ["UI 와이어프레임 ④ 성향 진단 화면", 19], ["UI 와이어프레임 ⑤ 팝업 · 안내 UI", 20], ["UI 와이어프레임 ⑥ 보상 수령 전후의 UI 상태", 21],
        ["보상과 수치 ① 출석 보상과 던전 플레이", 22], ["보상과 수치 ② 길잡이의 증표 교환과 구매 한도", 23], ["보상과 수치 ③ 길잡이의 증표 수급과 소모", 24],
        ["경험과 재미 ① 정체성 · 학습 · 탐색", 25], ["경험과 재미 ② 성취 · 성장 · 선택", 26], ["개선 제안 ① 진행 안내", 27], ["개선 제안 ② 성향 진단", 28]
      ].map(([title, n]) => ({ title, image: "arad-v" + String(n).padStart(2, "0") + ".jpg" })),
      // 과제 필수 포함 사항 4가지 기준의 소목차
      parts: [
        { title: "기획 의도", pages: "3 ~ 7",
          chapters: ["개요 ① 시스템 소개", "개요 ② 기획 의도", "개요 ③ 기대 효과"],
          slides: [{ title: "개요 ② 기획 의도", image: "arad-s06.png" }, { title: "개요 ③ 기대 효과", image: "arad-s07.png" }] },
        { title: "핵심 구조와 규칙", pages: "8 ~ 24",
          chapters: ["규칙 ① ~ ⑤", "진행 흐름 ① ~ ③", "UI 와이어프레임 ① ~ ⑥", "보상과 수치 ① ~ ③"],
          slides: [{ title: "규칙 ① 구성 요소", image: "arad-s08.png" }, { title: "진행 흐름 ② 성향 진단", image: "arad-s14.png" },
                   { title: "UI 와이어프레임 ① 메인 화면 · 공용 미션 탭", image: "arad-s16.png" }, { title: "보상과 수치 ① 출석 보상과 던전 플레이", image: "arad-s22.png" }] },
        { title: "경험과 재미", pages: "25 ~ 26",
          chapters: ["경험과 재미 ① 정체성 · 학습 · 탐색", "경험과 재미 ② 성취 · 성장 · 선택"],
          slides: [{ title: "경험과 재미 ① 정체성 · 학습 · 탐색", image: "arad-s25.png" }, { title: "경험과 재미 ② 성취 · 성장 · 선택", image: "arad-s26.png" }] },
        { title: "개선 제안", pages: "27 ~ 28",
          chapters: ["개선 제안 ① 진행 안내", "개선 제안 ② 성향 진단"],
          slides: [{ title: "개선 제안 ① 진행 안내", image: "arad-s27.png" }, { title: "개선 제안 ② 성향 진단", image: "arad-s28.png" }] }
      ]
    },    {
      title: "몬길: STAR DIVE", logo: "mongil-logo.png", logoCrop: "mongil", type: "업적 시스템 역기획",
      summary: "업적의 상태와 누적 진행값을 설계했습니다.",
      pdf: "mongil-achievements.pdf", featuredSlides: [0, 2, 5],
      slides: [
        { title: "표지", cover: true, image: "mongil-page-1.png" },
        { title: "개요", image: "mongil-page-3.png", description: "기획 의도 및 기대 효과" },
        { title: "규칙 · 업적 보상 수령 흐름", image: "mongil-page-7.png", description: "입력 시 보상 수령 조건과 처리 순서를 흐름도로 정리" },
        { title: "데이터 테이블 · 테이블 관계", image: "mongil-page-9.png", description: "각 테이블의 연결 관계를 도식화" },
        { title: "데이터 테이블 · 테이블 정의", image: "mongil-page-10.png", description: "테이블 필드 및 필드별 저장값 정의" },
        { title: "UI · 업적 메인 화면", image: "mongil-page-14.png", description: "업적 UI의 구성 요소와 항목별 정보 정의" },
        { title: "UI · 연출", image: "mongil-page-21.png", description: "보상 팝업, 화면 전환, 달성 알림의 순서 및 시간 정리" }
      ]
    },
    {
      title: "림버스 컴퍼니", logo: "limbus-logo-clean.png", logoCrop: "limbus", type: "도감 시스템 창작",
      summary: "세계관 내 등장 적을 총 정리\n전작과의 연계 강화 및 관심 유도",
      pdf: "limbus-lcb-report.pdf", featuredSlides: [0, 3, 5],
      slides: [
        { title: "표지", cover: true, image: "limbus-page-1.png" },
        { title: "기획 의도", image: "limbus-page-3.png", description: "전투 중 관찰한 몬스터 정보를 도감으로 수집·열람하는 구조 제안" },
        { title: "레퍼런스", image: "limbus-page-4.png", description: "몬스터 정보의 수집과 열람 방식에 대한 사례 비교" },
        { title: "시스템 정책", image: "limbus-page-7.png", description: "관찰 단계별 정보 공개 조건과 도감 표시 기준 정의" },
        { title: "시스템 흐름도", image: "limbus-page-8.png", description: "도감 화면 진입과 열람 과정의 상태 분기 정리" },
        { title: "데이터 테이블", image: "limbus-page-12.png", description: "몬스터 도감에 필요한 데이터 테이블의 연결 관계 도식화" },
        { title: "UI 컴포넌트 설명", image: "limbus-page-20.png", description: "몬스터 상세 화면의 스테이터스·내성·스킬 요약 표시 기준 정의" }
      ]
    }
  ],
  // 플레이한 게임 카드를 누르면 열리는 기록 사진
  gameGalleries: {
    dnf: [
      { image: "game-dnf-proof-1.jpg", title: "2019.03.10 프레이-이시스 첫 처치" },
      { image: "game-dnf-proof-2.jpg", title: "2019.04.13 흑천의 주인 - 도 획득과 8재련" },
      { image: "game-dnf-proof-3.jpg", title: "2019.08.17 마지막 권능 장비 흑조 획득" }
    ],
    limbus: [
      { image: "game-limbus-proof-1.jpg", title: "이름과 거미의 거울" },
      { image: "game-limbus-proof-2.jpg", title: "영생의 거울" },
      { image: "game-limbus-proof-3.jpg", title: "꿈결의 거울" }
    ],
    pokemon: [
      { image: "game-pogo-proof-1.jpg", title: "트레이너 프로필과 시작 날짜" },
      { image: "game-pogo-proof-2.jpg", title: "레거시 43 배지" },
      { image: "game-pogo-proof-3.jpg", title: "타입별 메달" },
      { image: "game-pogo-proof-4.jpg", title: "일반 메달" }
    ],
    mortal: [
      { image: "game-mortal-proof-1.jpg", title: "상성 이인조 엔딩" },
      { image: "game-mortal-proof-2.jpg", title: "풍운사 기록 첫 번째 화면" },
      { image: "game-mortal-proof-3.jpg", title: "풍운사 기록 두 번째 화면" }
    ]
  },
  contact: { phone: "010-3364-3012", email: "gusdnr2012@gmail.com" }
};















