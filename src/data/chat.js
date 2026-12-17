export const CONTACTS = [
  { id: 1, name: "Nguyễn Minh Anh", role: "Frontend Learner", online: true, status: "Đang học React Hooks" },
  { id: 2, name: "Trần Quốc Bảo", role: "UI Designer", online: true, status: "Đang chỉnh CSS Grid" },
  { id: 3, name: "Lê Hoài Nam", role: "JS Enthusiast", online: true, status: "Đang code Props & State" },
  { id: 4, name: "Phạm Thu Hà", role: "Web Developer", online: false, status: "Hoạt động 10 phút trước" },
  { id: 5, name: "Võ Gia Huy", role: "Class Monitor", online: true, status: "Sẵn sàng hỗ trợ Buổi 5" }
];

export const INITIAL_MESSAGES = {
  1: [
    { id: 1, sender: "them", text: "Chào bạn! Bạn làm xong bài thực hành Buổi 5 chưa?", time: "08:40" },
    { id: 2, sender: "me", text: "Mình đang nâng cấp thêm tìm kiếm, đăng bài và trò chuyện nè!", time: "08:41" }
  ],
  2: [
    { id: 1, sender: "them", text: "Giao diện bảng tin mới nhìn gọn gàng ghê 👍", time: "09:20" }
  ],
  3: [
    { id: 1, sender: "them", text: "Khi nào rảnh trao đổi thêm về key trong map() nhé!", time: "10:05" }
  ],
  4: [
    { id: 1, sender: "them", text: "Nhớ dùng spread operator khi cập nhật state mảng nha.", time: "11:25" }
  ],
  5: [
    { id: 1, sender: "them", text: "Nếu cần góp ý bài tập Buổi 5 cứ nhắn mình ở đây nhé!", time: "13:50" }
  ]
};

export const INITIAL_UNREAD = {
  1: 0,
  2: 1,
  3: 0,
  4: 0,
  5: 1
};

export const INITIAL_NOTIFICATIONS = [
  { id: 1, text: "Phạm Thu Hà đã thích bài viết về React Cơ bản.", time: "5 phút trước", read: false },
  { id: 2, text: "Võ Gia Huy đã bình luận trong bảng tin lớp học.", time: "12 phút trước", read: false },
  { id: 3, text: "Trần Quốc Bảo đã gửi cho bạn một tin nhắn mới.", time: "25 phút trước", read: true }
];

const AUTO_REPLIES = [
  "Nghe hợp lý quá! Bạn thử đăng lên bảng tin cho cả lớp cùng xem đi.",
  "Chuẩn luôn, phần React State này làm quen tay là thấy rất nhanh.",
  "Okela nhé! Mình vừa xem bài viết mới trên feed rồi, rất xịn 👍",
  "Cảm ơn bạn đã chia sẻ, có gì mình trao đổi thêm ở buổi sau nhé!"
];

/**
 * Picks a contextual simulated reply for chat demo purposes.
 */
export function buildAutoReply(userText) {
  const lower = userText.toLowerCase();
  if (lower.includes("chào") || lower.includes("hello") || lower.includes("hi")) {
    return "Chào bạn! Chúc bạn học tốt môn Ứng dụng Web nhé 👋";
  }
  if (lower.includes("react") || lower.includes("state") || lower.includes("props")) {
    return "React dùng Component + State bất biến rất mượt, bạn cứ test console để quan sát vòng đời nha!";
  }
  const index = userText.length % AUTO_REPLIES.length;
  return AUTO_REPLIES[index];
}
