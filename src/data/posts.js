export const POST_TAGS = [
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
    time: "08:15 • 22/12/2026",
    tag: "React Cơ bản",
    content: "Hôm nay mình vừa hoàn thành bài thực hành React Component. Cấu trúc nhỏ gọn và dễ tái sử dụng hơn rất nhiều!",
    likes: 14,
    liked: false,
    saved: false,
    shares: 3,
    comments: [
      { id: 101, author: "Trần Quốc Bảo", time: "08:20 • 22/12/2026", text: "Giao diện chia theo Component rõ ràng. Mình cũng sẽ thử cách này!" },
      { id: 102, author: "Phạm Thu Hà", time: "08:25 • 22/12/2026", text: "Bài thực hành này trực quan và dễ hiểu." }
    ]
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    handle: "@quocbao.ui",
    time: "19:40 • 21/12/2026",
    tag: "Thảo luận",
    content: "Mình vừa hoàn thiện bảng màu mới cho Letters Social Mini. Mọi người thấy bố cục và độ tương phản như thế nào?",
    likes: 11,
    liked: false,
    saved: true,
    shares: 2,
    comments: [
      { id: 201, author: "Lê Hoài Nam", time: "20:05 • 21/12/2026", text: "Bảng màu sạch, chữ dễ đọc. Rất ổn!" }
    ]
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    handle: "@hoainam.js",
    time: "15:10 • 21/12/2026",
    tag: "Props",
    content: "Props giúp truyền dữ liệu từ App xuống từng PostCard để render bảng tin gọn gàng bằng map().",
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
    time: "11:20 • 20/12/2026",
    tag: "State & Render",
    content: "Khi State thay đổi, giao diện tự động cập nhật ngay lập tức. Bấm Thích hay bình luận đều hoạt động mượt mà.",
    likes: 21,
    liked: false,
    saved: false,
    shares: 5,
    comments: [
      { id: 401, author: "Võ Gia Huy", time: "11:35 • 20/12/2026", text: "Nhớ luôn cập nhật State theo cách bất biến nhé!" }
    ]
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    handle: "@giahuy.code",
    time: "09:05 • 20/12/2026",
    tag: "Buổi 5",
    content: "Chào cả lớp! Mọi người thử đăng bài, bình luận kèm ảnh và lưu bài viết yêu thích trên bảng tin nhé.",
    likes: 18,
    liked: false,
    saved: false,
    shares: 6,
    comments: [
      { id: 501, author: "Nguyễn Minh Anh", time: "09:18 • 20/12/2026", text: "Mình sẽ thử chia sẻ bài thực hành của nhóm!" }
    ]
  }
];
