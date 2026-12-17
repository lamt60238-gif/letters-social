export const POST_TAGS = [
  "React Cơ bản",
  "Component",
  "Props",
  "State & Render",
  "Buổi 5",
  "Thảo luận",
  "Hỏi đáp"
];

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    handle: "@minhanh.dev",
    time: "08:15 • 17/12/2026",
    tag: "React Cơ bản",
    content: "Hôm nay bắt đầu học React! Cảm giác tách giao diện thành từng Component nhỏ gọn gàng và dễ quản lý hơn hẳn.",
    likes: 12,
    liked: false,
    saved: false,
    shares: 2,
    comments: [
      { id: 101, author: "Trần Quốc Bảo", time: "08:20 • 17/12/2026", text: "Chuẩn luôn, học tới State với Props còn thấy hay nữa!" },
      { id: 102, author: "Phạm Thu Hà", time: "08:25 • 17/12/2026", text: "Cố lên Minh Anh ơi 👏" }
    ]
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    handle: "@quocbao.ui",
    time: "19:40 • 16/12/2026",
    tag: "Component",
    content: "Mình vừa tạo Component đầu tiên cho dự án Letters Social Mini. Chia header, feed, card riêng biệt nhìn rất chuyên nghiệp.",
    likes: 9,
    liked: false,
    saved: true,
    shares: 1,
    comments: [
      { id: 201, author: "Lê Hoài Nam", time: "20:05 • 16/12/2026", text: "Nhìn bố cục sạch sẽ quá bạn!" }
    ]
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    handle: "@hoainam.js",
    time: "15:10 • 16/12/2026",
    tag: "Props",
    content: "Props giúp tái sử dụng giao diện cực kỳ hiệu quả. Chỉ cần một PostCard mà render được cả danh sách bài viết bằng map().",
    likes: 7,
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
    content: "State thay đổi, giao diện tự động cập nhật ngay lập tức mà không cần thao tác DOM thủ công. React quá đỉnh!",
    likes: 18,
    liked: false,
    saved: false,
    shares: 4,
    comments: [
      { id: 401, author: "Võ Gia Huy", time: "11:35 • 15/12/2026", text: "Nhớ là luôn cập nhật State bất biến nhé!" }
    ]
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    handle: "@giahuy.code",
    time: "09:05 • 15/12/2026",
    tag: "Buổi 5",
    content: "Cùng xây dựng Letters Social Mini! Mọi người thử đăng bài mới, tìm kiếm, lưu bài viết và bình luận kèm ảnh bên dưới nhé.",
    likes: 15,
    liked: false,
    saved: false,
    shares: 5,
    comments: [
      { id: 501, author: "Nguyễn Minh Anh", time: "09:18 • 15/12/2026", text: "Đã test mượt mà luôn 🔥" }
    ]
  }
];
