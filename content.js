// 최종 확인한 URL만 입력하세요. video/highlight는 MP4 또는 WebM 파일 경로입니다.
const portfolio = {
  name: "Cho Hyunwuk", profile: { photo: "", education: "", tools: [{ name: "Unity", icon: "tool-unity.svg" }, { name: "ChatGPT", icon: "tool-chatgpt.svg" }, { name: "Claude Code", icon: "tool-claude.svg" }, { name: "Codex", symbol: ">_" }], extra: "" }, intro: "게임의 규칙을 화면과 데이터로 설계하고, Unity 프로토타입에서 직접 플레이하며 확인합니다.",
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
      title: "림버스 컴퍼니", logo: "limbus-logo.webp", type: "도감 데이터 설계",
      summary: "관찰 단계와 인간·괴물 데이터를 구분했습니다.",
      pdf: "",
      slides: [
        { title: "표지", cover: true, image: "slide-example.png" },
        { title: "난이도 선택", image: "slide-example-1.png" },
        { title: "수련 시작", image: "slide-example-2.png" },
        { title: "축지 안내", image: "slide-example-3.png" },
        { title: "전투 화면", image: "slide-example-4.png" }
      ]
    }
  ],
  playedGames: [],
  contact: { phone: "010-3364-3012", email: "gusdnr2012@gmail.com" }
};















