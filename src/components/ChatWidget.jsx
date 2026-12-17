import { useEffect, useRef, useState } from "react";
import { getAvatarColor, getInitials } from "../utils/avatar";

function ChatWidget({
  isOpen,
  contacts,
  activeContactId,
  messagesByContact,
  unreadByContact,
  onSelectContact,
  onSendMessage,
  onClose
}) {
  const [text, setText] = useState("");
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef(null);

  const activeContact = contacts.find(c => c.id === activeContactId) || contacts[0];
  const currentMessages = messagesByContact[activeContact.id] || [];

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [currentMessages.length, isOpen, isMinimized, activeContact.id]);

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSendMessage(activeContact.id, trimmed);
    setText("");
  }

  return (
    <section
      className={`chat-widget ${isMinimized ? "is-minimized" : ""}`}
      aria-label="Hộp thoại trò chuyện"
    >
      <header className="chat-header">
        <div className="chat-header-user">
          <div className="avatar-wrap">
            <div
              className="avatar avatar-sm"
              style={{ backgroundColor: getAvatarColor(activeContact.name) }}
              aria-hidden="true"
            >
              {getInitials(activeContact.name)}
            </div>
            {activeContact.online && <span className="online-dot"></span>}
          </div>
          <div>
            <strong>{activeContact.name}</strong>
            <span>{activeContact.online ? "Đang hoạt động" : "Ngoại tuyến"}</span>
          </div>
        </div>
        <div className="chat-header-actions">
          <button
            type="button"
            className="chat-icon-btn"
            onClick={() => setIsMinimized(prev => !prev)}
            title={isMinimized ? "Mở rộng" : "Thu gọn"}
            aria-label={isMinimized ? "Mở rộng hộp chat" : "Thu gọn hộp chat"}
          >
            {isMinimized ? "▢" : "—"}
          </button>
          <button
            type="button"
            className="chat-icon-btn"
            onClick={onClose}
            title="Đóng"
            aria-label="Đóng hộp chat"
          >
            ✕
          </button>
        </div>
      </header>

      {!isMinimized && (
        <>
          <div className="chat-contact-pills" role="tablist" aria-label="Chọn người trò chuyện">
            {contacts.map(contact => {
              const unread = unreadByContact[contact.id] || 0;
              return (
                <button
                  key={contact.id}
                  type="button"
                  role="tab"
                  aria-selected={contact.id === activeContact.id}
                  className={`chat-pill ${contact.id === activeContact.id ? "is-active" : ""}`}
                  onClick={() => onSelectContact(contact.id)}
                  title={contact.name}
                >
                  <span>{contact.name.split(" ").pop()}</span>
                  {unread > 0 && <span className="chat-pill-dot">{unread}</span>}
                </button>
              );
            })}
          </div>

          <div className="chat-messages">
            {currentMessages.map(msg => (
              <div
                key={msg.id}
                className={`chat-msg ${msg.sender === "me" ? "is-me" : "is-them"}`}
              >
                <div className="chat-msg-bubble">{msg.text}</div>
                <span className="chat-msg-time">{msg.time}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="chat-input"
              placeholder={`Nhắn cho ${activeContact.name}...`}
              value={text}
              onChange={(e) => setText(e.target.value)}
              aria-label="Nhập tin nhắn"
            />
            <button
              type="submit"
              className="chat-send-btn"
              disabled={!text.trim()}
            >
              Gửi
            </button>
          </form>
        </>
      )}
    </section>
  );
}
export default ChatWidget;
