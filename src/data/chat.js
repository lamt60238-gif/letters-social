export const CONTACTS = [
  { id: 1, name: "Nguyễn Minh Anh", role: "Frontend Learner", online: true, status: "Đang trang trí cây thông 🎄" },
  { id: 2, name: "Trần Quốc Bảo", role: "UI Designer", online: true, status: "Đang chọn bảng màu Noel 🎨" },
  { id: 3, name: "Lê Hoài Nam", role: "JS Enthusiast", online: true, status: "Đang code Props & State ❄️" },
  { id: 4, name: "Phạm Thu Hà", role: "Web Developer", online: false, status: "Hoạt động 16/12/2026" },
  { id: 5, name: "Võ Gia Huy", role: "Class Monitor", online: true, status: "Chuẩn bị quà Secret Santa 🎁" }
];

export const INITIAL_MESSAGES = {
  1: [
    { id: 1, sender: "them", text: "Chào bạn! Sắp Giáng sinh rồi, bạn trang trí xong bài Buổi 5 chưa? 🎄", time: "08:10 • 17/12/2026" },
    { id: 2, sender: "me", text: "Mình vừa lên hẳn giao diện chủ đề Giáng sinh có tuyết rơi luôn nè ❄️!", time: "08:12 • 17/12/2026" }
  ],
  2: [
    { id: 1, sender: "them", text: "Tông màu đỏ - xanh thông của bản Noel nhìn ấm áp ghê 🎅👍", time: "20:15 • 16/12/2026" }
  ],
  3: [
    { id: 1, sender: "them", text: "Chúc bạn mùa Giáng sinh học React thật vui nha ❄️", time: "15:25 • 16/12/2026" }
  ],
  4: [
    { id: 1, sender: "them", text: "Nhớ dùng spread operator khi cập nhật state mảng nha.", time: "11:40 • 15/12/2026" }
  ],
  5: [
    { id: 1, sender: "them", text: "Giáng sinh an lành nhé! Có câu hỏi gì cứ nhắn mình ở đây 🎁", time: "09:20 • 15/12/2026" }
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
  { id: 1, text: "Phạm Thu Hà đã thả tim bài viết Giáng sinh của bạn ❤️", time: "08:25 • 17/12/2026", read: false },
  { id: 2, text: "Võ Gia Huy đã gửi lời chúc Noel trong bảng tin lớp học 🎄", time: "08:18 • 17/12/2026", read: false },
  { id: 3, text: "Trần Quốc Bảo đã gửi cho bạn một tin nhắn mới.", time: "20:15 • 16/12/2026", read: true }
];

const AUTO_REPLIES = [
  "Merry Christmas! Chúc bạn có một mùa Giáng sinh thật ấm áp và nhiều niềm vui 🎄✨",
  "Ý tưởng Noel cho bảng tin hay quá! Bạn thử đăng một lời chúc lên feed xem sao 🎁",
  "Tuyết rơi nhìn chill thật sự ❄️ Vừa code React vừa đón Giáng sinh quá tuyệt!",
  "Cảm ơn bạn nhé! Giáng sinh an lành và code không bug nha 🎅👍"
];

/**
 * Picks a contextual simulated reply for chat demo purposes.
 */
export function buildAutoReply(userText) {
  const lower = userText.toLowerCase();
  if (lower.includes("chào") || lower.includes("hello") || lower.includes("hi")) {
    return "Chào bạn! Giáng sinh an lành và học tốt môn Ứng dụng Web nhé 🎄👋";
  }
  if (lower.includes("noel") || lower.includes("giáng sinh") || lower.includes("christmas")) {
    return "Merry Christmas 2026! Chúc bạn một mùa lễ hội tràn ngập niềm vui 🎅🎁❄️";
  }
  const index = userText.length % AUTO_REPLIES.length;
  return AUTO_REPLIES[index];
}
