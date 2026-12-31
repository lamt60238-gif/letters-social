import { getAvatarColor, getInitials } from "../utils/avatar";
import ApiWidgets from "./ApiWidgets";

function SidebarRight({ posts, contacts, unreadByContact, onSelectContact, onSelectTag }) {
  const tagCounts = posts.reduce((acc, post) => {
    if (post.tag) {
      acc[post.tag] = (acc[post.tag] || 0) + 1;
    }
    return acc;
  }, {});

  const trending = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <aside className="sidebar-right" aria-label="Xu hướng và bạn bè">
      <ApiWidgets mode="compact" />
      <div className="card">
        <h4 className="card-title">Xu hướng lớp học</h4>
        <ul className="trending-list">
          {trending.map(([tag, count]) => (
            <li key={tag}>
              <button
                type="button"
                className="trending-item"
                onClick={() => onSelectTag(tag)}
              >
                <span className="trending-name">#{tag}</span>
                <span className="trending-count">{count} bài viết</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <div className="contacts-header">
          <h4 className="card-title">Trò chuyện ({contacts.filter(c => c.online).length} online)</h4>
        </div>
        <ul className="contacts-list">
          {contacts.map(contact => {
            const unread = unreadByContact[contact.id] || 0;
            return (
              <li key={contact.id}>
                <button
                  type="button"
                  className="contact-item"
                  onClick={() => onSelectContact(contact.id)}
                >
                  <div className="avatar-wrap">
                    <div
                      className="avatar avatar-sm"
                      style={{ backgroundColor: getAvatarColor(contact.name) }}
                      aria-hidden="true"
                    >
                      {getInitials(contact.name)}
                    </div>
                    {contact.online && <span className="online-dot" aria-label="Đang trực tuyến"></span>}
                  </div>
                  <div className="contact-info">
                    <span className="contact-name">{contact.name}</span>
                    <span className="contact-status">{contact.status}</span>
                  </div>
                  {unread > 0 && <span className="contact-unread">{unread}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
export default SidebarRight;
