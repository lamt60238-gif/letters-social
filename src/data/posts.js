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
    time: "08:30 • Hôm nay",
    tag: "React Cơ bản",
    content: "Hôm nay bắt đầu học React! Cảm giác tách giao diện thành từng Component nhỏ gọn gàng và dễ quản lý hơn hẳn.",
    likes: 12,
    liked: false,
    saved: false,
    shares: 2,
    comments: [
      { id: 101, author: "Trần Quốc Bảo", time: "08:42", text: "Chuẩn luôn, học tới State với Props còn thấy hay nữa!" },
      { id: 102, author: "Phạm Thu Hà", time: "08:55", text: "Cố lên Minh Anh ơi 👏" }
    ]
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    handle: "@quocbao.ui",
    time: "09:15 • Hôm nay",
    tag: "Component",
    content: "Mình vừa tạo Component đầu tiên cho dự án Letters Social Mini. Chia header, feed, card riêng biệt nhìn rất chuyên nghiệp.",
    likes: 9,
    liked: false,
    saved: true,
    shares: 1,
    comments: [
      { id: 201, author: "Lê Hoài Nam", time: "09:28", text: "Nhìn bố cục sạch sẽ quá bạn!" }
    ]
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    handle: "@hoainam.js",
    time: "10:00 • Hôm nay",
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
    time: "11:20 • Hôm nay",
    tag: "State & Render",
    content: "State thay đổi, giao diện tự động cập nhật ngay lập tức mà không cần thao tác DOM thủ công. React quá đỉnh!",
    likes: 18,
    liked: false,
    saved: false,
    shares: 4,
    comments: [
      { id: 401, author: "Võ Gia Huy", time: "11:35", text: "Nhớ là luôn cập nhật State bất biến nhé!" }
    ]
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    handle: "@giahuy.code",
    time: "13:45 • Hôm nay",
    tag: "Buổi 5",
    content: "Cùng xây dựng Letters Social Mini! Mọi người thử đăng bài mới, tìm kiếm, lưu bài viết và nhắn tin trao đổi bên dưới nhé.",
    likes: 15,
    liked: false,
    saved: false,
    shares: 5,
    comments: [
      { id: 501, author: "Nguyễn Minh Anh", time: "13:52", text: "Đã test mượt mà luôn 🔥" }
    ]
  }
];
