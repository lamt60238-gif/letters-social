import { getAvatarColor, getInitials } from "../utils/avatar";

const FRIENDS = [
  { name: "Nguyễn Minh Anh", detail: "5 bạn chung", online: true },
  { name: "Trần Quốc Bảo", detail: "3 bạn chung", online: true },
  { name: "Lê Hoài Nam", detail: "8 bạn chung", online: true },
  { name: "Phạm Thu Hà", detail: "4 bạn chung", online: false }
];

const GROUPS = [
  { name: "Lớp Ứng dụng Web", detail: "48 thành viên • 12 bài mới", icon: "💻" },
  { name: "React & JavaScript", detail: "126 thành viên • 6 bài mới", icon: "⚛️" },
  { name: "Dự án nhóm 2026", detail: "32 thành viên • 3 bài mới", icon: "🚀" }
];

const EVENTS = [
  { title: "Buổi học React Component", date: "23/12", time: "18:30", place: "Phòng Lab 3" },
  { title: "Chia sẻ dự án nhóm", date: "28/12", time: "09:00", place: "Hội trường A" },
  { title: "Đánh giá cuối kỳ", date: "05/01", time: "13:30", place: "Phòng B201" }
];

function SocialPages({ activePage, contacts, onOpenChat, onViewProfile }) {
  if (activePage === "friends") {
    return (
      <section className="social-page">
        <div className="social-page-header">
          <div>
            <span className="social-eyebrow">Mạng xã hội</span>
            <h2>Bạn bè</h2>
          </div>
          <button type="button" className="tool-btn">＋ Thêm bạn</button>
        </div>
        <div className="friends-grid">
          {FRIENDS.map(friend => (
            <article className="friend-card" key={friend.name}>
              <div
                className="avatar avatar-lg"
                style={{ backgroundColor: getAvatarColor(friend.name) }}
              >
                {getInitials(friend.name)}
                {friend.online && <span className="friend-online-dot"></span>}
              </div>
              <h3>{friend.name}</h3>
              <p>{friend.detail}</p>
              <div className="friend-actions">
                <button
                  type="button"
                  className="publish-btn"
                  onClick={() => onViewProfile(friend.name)}
                >
                  Xem trang
                </button>
                <button
                  type="button"
                  className="tool-btn"
                  onClick={() => {
                    const contact = contacts.find(item => item.name === friend.name);
                    if (contact) onOpenChat(contact.id);
                  }}
                >
                  Nhắn tin
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (activePage === "groups") {
    return (
      <section className="social-page">
        <div className="social-page-header">
          <div>
            <span className="social-eyebrow">Cộng đồng</span>
            <h2>Nhóm của bạn</h2>
          </div>
          <button type="button" className="tool-btn">＋ Tạo nhóm</button>
        </div>
        <div className="group-list">
          {GROUPS.map(group => (
            <article className="group-card" key={group.name}>
              <div className="group-icon" aria-hidden="true">{group.icon}</div>
              <div>
                <h3>{group.name}</h3>
                <p>{group.detail}</p>
              </div>
              <button type="button" className="tool-btn">Mở nhóm</button>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="social-page">
      <div className="social-page-header">
        <div>
          <span className="social-eyebrow">Lịch học</span>
          <h2>Sự kiện sắp tới</h2>
        </div>
        <button type="button" className="tool-btn">＋ Tạo sự kiện</button>
      </div>
      <div className="event-list">
        {EVENTS.map(event => (
          <article className="event-card" key={event.title}>
            <time className="event-date">
              <strong>{event.date.split("/")[0]}</strong>
              <span>THÁNG {event.date.split("/")[1]}</span>
            </time>
            <div className="event-info">
              <h3>{event.title}</h3>
              <p>🕒 {event.time} • 📍 {event.place}</p>
            </div>
            <button type="button" className="tool-btn">Quan tâm</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SocialPages;
