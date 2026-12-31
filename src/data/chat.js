export const CONTACTS = [
  { id: 1, name: "Nguyễn Minh Anh", role: "Frontend Learner", online: true, status: "Đang học React" },
  { id: 2, name: "Trần Quốc Bảo", role: "UI Designer", online: true, status: "Đang chọn bảng màu 🎨" },
  { id: 3, name: "Lê Hoài Nam", role: "JS Enthusiast", online: true, status: "Đang code Props & State" },
  { id: 4, name: "Phạm Thu Hà", role: "Web Developer", online: false, status: "Hoạt động 16/12/2026" },
  { id: 5, name: "Võ Gia Huy", role: "Class Monitor", online: true, status: "Đang chuẩn bị buổi học" }
];

export const INITIAL_MESSAGES = {
  1: [
    { id: 1, sender: "them", text: "Chào bạn! Bạn đã hoàn thành bài thực hành Buổi 5 chưa?", time: "08:10 • 22/12/2026" },
    { id: 2, sender: "me", text: "Mình vừa hoàn thiện giao diện bảng tin rồi!", time: "08:12 • 22/12/2026" }
  ],
  2: [
    { id: 1, sender: "them", text: "Mình thấy bảng màu xanh dương của giao diện nhìn rất chuyên nghiệp!", time: "20:15 • 21/12/2026" }
  ],
  3: [
    { id: 1, sender: "them", text: "Hôm nay chúng ta cùng ôn lại Props và State nhé!", time: "15:25 • 21/12/2026" }
  ],
  4: [
    { id: 1, sender: "them", text: "Nhớ dùng spread operator khi cập nhật state mảng nha.", time: "11:40 • 15/12/2026" }
  ],
  5: [
    { id: 1, sender: "them", text: "Có câu hỏi gì về bài học thì cứ nhắn mình ở đây nhé.", time: "09:20 • 20/12/2026" }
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
  { id: 1, text: "Phạm Thu Hà đã thả tim bài viết của bạn.", time: "08:25 • 22/12/2026", read: false },
  { id: 2, text: "Võ Gia Huy đã đăng một bài mới trong bảng tin lớp học.", time: "08:18 • 22/12/2026", read: false },
  { id: 3, text: "Trần Quốc Bảo đã gửi cho bạn một tin nhắn mới.", time: "20:15 • 21/12/2026", read: true }
];

const AUTO_REPLIES = [
  "Cảm ơn bạn đã nhắn tin! Mình sẽ xem và phản hồi sớm.",
  "Ý tưởng đó hay đó. Chúng ta có thể trao đổi thêm trong nhóm.",
  "Mình cũng đang làm phần đó. Mình chia sẻ cho bạn sau nhé!",
  "Chắc chắn rồi! Hẹn bạn trong buổi học tiếp theo."
];

/**
 * Picks a contextual simulated reply for chat demo purposes.
 */
export function buildAutoReply(userText) {
  const lower = userText.toLowerCase();
  if (lower.includes("chào") || lower.includes("hello") || lower.includes("hi")) {
    return "Chào bạn! Học tốt môn Ứng dụng Web nhé!";
  }
  const index = userText.length % AUTO_REPLIES.length;
  return AUTO_REPLIES[index];
}
