export const POST_TAGS = [
  "Giáng sinh",
  "Noel 2026",
  "React Cơ bản",
  "Component",
  "Props",
  "State & Render",
  "Buổi 5",
  "Thảo luận"
];

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    handle: "@minhanh.dev",
    time: "08:15 • 17/12/2026",
    tag: "Giáng sinh",
    content: "Không khí Noel 2026 tới gần rồi 🎄! Vừa nhâm nhi cacao nóng vừa học React Component cảm giác ấm áp hẳn.",
    likes: 14,
    liked: false,
    saved: false,
    shares: 3,
    comments: [
      { id: 101, author: "Trần Quốc Bảo", time: "08:20 • 17/12/2026", text: "Giáng sinh an lành nhé Minh Anh! Nhớ code xong sớm đi chơi Noel nha 🎅" },
      { id: 102, author: "Phạm Thu Hà", time: "08:25 • 17/12/2026", text: "Tuyết rơi trên giao diện nhìn xịn quá ❄️" }
    ]
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    handle: "@quocbao.ui",
    time: "19:40 • 16/12/2026",
    tag: "Noel 2026",
    content: "Mình vừa phối màu Giáng sinh (đỏ thông, xanh lá thông và tuyết trắng) cho Letters Social Mini. Mọi người thấy giao diện mùa lễ hội này thế nào?",
    likes: 11,
    liked: false,
    saved: true,
    shares: 2,
    comments: [
      { id: 201, author: "Lê Hoài Nam", time: "20:05 • 16/12/2026", text: "Nhìn lung linh chuẩn không khí Giáng sinh luôn bạn 🎄✨" }
    ]
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    handle: "@hoainam.js",
    time: "15:10 • 16/12/2026",
    tag: "Props",
    content: "Props giống như hộp quà Noel vậy 🎁 — truyền dữ liệu từ App xuống từng PostCard để render bảng tin gọn gàng bằng map().",
    likes: 9,
    liked: false,
    saved: false,
    shares: 3,
    comments: []
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    handle: "@thuha.web",
    time: "11:20 • 15/12/2026",
    tag: "State & Render",
    content: "State thay đổi, giao diện tự động cập nhật ngay lập tức như phép màu đêm Giáng sinh ✨! Bấm Thích hay bình luận đều mượt mà.",
    likes: 21,
    liked: false,
    saved: false,
    shares: 5,
    comments: [
      { id: 401, author: "Võ Gia Huy", time: "11:35 • 15/12/2026", text: "Nhớ là luôn cập nhật State bất biến nhé 🎄!" }
    ]
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    handle: "@giahuy.code",
    time: "09:05 • 15/12/2026",
    tag: "Buổi 5",
    content: "Chúc cả lớp Ứng dụng Web một mùa Giáng sinh vui vẻ 🎅🎄! Mọi người thử đăng lời chúc, bình luận kèm ảnh và bật/tắt tuyết rơi ở thanh trên cùng nhé.",
    likes: 18,
    liked: false,
    saved: false,
    shares: 6,
    comments: [
      { id: 501, author: "Nguyễn Minh Anh", time: "09:18 • 15/12/2026", text: "Merry Christmas cả lớp mình 🎁🔥" }
    ]
  }
];
