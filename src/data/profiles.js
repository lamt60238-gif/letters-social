export const DEFAULT_CURRENT_USER = {
  id: "me",
  displayName: "Bạn (Sinh viên)",
  handle: "@ban.dev",
  avatarUrl: "./avatar-default.svg",
  bio: "Đam mê lập trình web với React & Vite và xây dựng cộng đồng học tập.",
  school: "Lớp Ứng dụng Web • Khóa 2026",
  location: "TP. Hồ Chí Minh",
  joined: "15/12/2026",
  coverTheme: "linear-gradient(135deg, #b91c1c 0%, #dc2626 52%, #facc15 100%)",
  skills: ["React", "JavaScript", "UI/UX", "Vite"]
};

export const COVER_THEMES = [
  { label: "Xanh dương chuyên nghiệp", value: "linear-gradient(135deg, #1e40af 0%, #2563eb 55%, #60a5fa 100%)" },
  { label: "Ánh đèn vàng", value: "linear-gradient(135deg, #b45309 0%, #f59e0b 55%, #dc2626 100%)" }
];

export const CLASSMATE_PROFILES = {
  "Nguyễn Minh Anh": {
    handle: "@minhanh.dev",
    bio: "Yêu thích React Component và chia sẻ kiến thức Frontend.",
    school: "Lớp Ứng dụng Web • Khóa 2026",
    location: "TP. Hồ Chí Minh",
    joined: "10/12/2026",
    coverTheme: "linear-gradient(135deg, #b91c1c 0%, #f87171 100%)",
    skills: ["React", "JSX", "Hooks"]
  },
  "Trần Quốc Bảo": {
    handle: "@quocbao.ui",
    bio: "Thiết kế giao diện hiện đại, ưu tiên bố cục rõ ràng và responsive.",
    school: "Lớp Ứng dụng Web • Khóa 2026",
    location: "Đà Nẵng",
    joined: "11/12/2026",
    coverTheme: "linear-gradient(135deg, #15803d 0%, #4ade80 100%)",
    skills: ["UI Design", "CSS Grid", "Figma"]
  },
  "Lê Hoài Nam": {
    handle: "@hoainam.js",
    bio: "Tìm hiểu sâu về JavaScript ES6+, Props và viết code sạch.",
    school: "Lớp Ứng dụng Web • Khóa 2026",
    location: "Hà Nội",
    joined: "11/12/2026",
    coverTheme: "linear-gradient(135deg, #0369a1 0%, #38bdf8 100%)",
    skills: ["JavaScript", "Props", "Array.map"]
  },
  "Phạm Thu Hà": {
    handle: "@thuha.web",
    bio: "Thực hành State bất biến và vòng đời Component trong React.",
    school: "Lớp Ứng dụng Web • Khóa 2026",
    location: "Cần Thơ",
    joined: "12/12/2026",
    coverTheme: "linear-gradient(135deg, #be123c 0%, #fb7185 100%)",
    skills: ["React State", "useEffect", "Frontend"]
  },
  "Võ Gia Huy": {
    handle: "@giahuy.code",
    bio: "Lớp trưởng môn Ứng dụng Web — luôn sẵn sàng hỗ trợ bạn bè.",
    school: "Lớp Ứng dụng Web • Khóa 2026",
    location: "TP. Hồ Chí Minh",
    joined: "09/12/2026",
    coverTheme: "linear-gradient(135deg, #166534 0%, #dc2626 100%)",
    skills: ["React", "Git/GitHub", "Teamwork"]
  }
};
