function Header({
  currentUser,
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  onOpenOwnProfile,
  snowEnabled,
  onToggleSnow,
  unreadNotifs,
  notifications,
  isNotifOpen,
  onToggleNotif,
  onMarkAllNotifRead,
  totalUnreadChat,
  onToggleChat
}) {
  return (
    <header className="header">
      <div className="holiday-ribbon" aria-hidden="true"></div>
      <div className="header-inner">
        <button
          type="button"
          className="brand brand-btn"
          onClick={() => onTabChange("feed")}
          title="Về trang chủ bảng tin"
        >
          <div className="brand-logo" aria-hidden="true">🎄</div>
          <div className="brand-text">
            <h1>Letters Social</h1>
            <p>Giáng sinh 2026 • Lớp Ứng dụng Web</p>
          </div>
        </button>

        <div className="search-box" role="search">
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input
            type="search"
            className="search-input"
            placeholder="Tìm bài viết, tác giả, chủ đề..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Tìm kiếm bài viết"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange("")}
              aria-label="Xóa tìm kiếm"
            >
              ✕
            </button>
          )}
        </div>

        <nav className="header-actions" aria-label="Điều hướng chính">
          <button
            type="button"
            className={`nav-icon-btn ${activeTab === "feed" ? "is-active" : ""}`}
            onClick={() => onTabChange("feed")}
            title="Bảng tin"
          >
            <span aria-hidden="true">🏠</span>
            <span className="nav-label">Bảng tin</span>
          </button>

          <button
            type="button"
            className={`nav-icon-btn ${activeTab === "saved" ? "is-active" : ""}`}
            onClick={() => onTabChange("saved")}
            title="Bài viết đã lưu"
          >
            <span aria-hidden="true">🔖</span>
            <span className="nav-label">Đã lưu</span>
          </button>

          <button
            type="button"
            className={`nav-icon-btn ${snowEnabled ? "is-active" : ""}`}
            onClick={onToggleSnow}
            aria-pressed={snowEnabled}
            title={snowEnabled ? "Tắt hiệu ứng tuyết rơi" : "Bật hiệu ứng tuyết rơi"}
          >
            <span aria-hidden="true">❄️</span>
          </button>

          <div className="notif-wrapper">
            <button
              type="button"
              className={`nav-icon-btn ${isNotifOpen ? "is-active" : ""}`}
              onClick={onToggleNotif}
              aria-expanded={isNotifOpen}
              title="Thông báo"
            >
              <span aria-hidden="true">🔔</span>
              {unreadNotifs > 0 && <span className="badge-count">{unreadNotifs}</span>}
            </button>

            {isNotifOpen && (
              <div className="notif-dropdown" role="region" aria-label="Danh sách thông báo">
                <div className="notif-header">
                  <strong>Thông báo</strong>
                  {unreadNotifs > 0 && (
                    <button
                      type="button"
                      className="link-btn"
                      onClick={onMarkAllNotifRead}
                    >
                      Đánh dấu đã đọc
                    </button>
                  )}
                </div>
                <ul className="notif-list">
                  {notifications.map(item => (
                    <li
                      key={item.id}
                      className={`notif-item ${item.read ? "" : "is-unread"}`}
                    >
                      <p>{item.text}</p>
                      <span>{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button
            type="button"
            className="nav-icon-btn"
            onClick={onToggleChat}
            title="Tin nhắn"
          >
            <span aria-hidden="true">💬</span>
            {totalUnreadChat > 0 && (
              <span className="badge-count">{totalUnreadChat}</span>
            )}
          </button>

          <button
            type="button"
            className={`nav-icon-btn nav-profile-btn ${activeTab === "profile" ? "is-active" : ""}`}
            onClick={onOpenOwnProfile}
            title="Trang cá nhân"
          >
            <img
              src={currentUser.avatarUrl}
              alt=""
              className="nav-avatar-img"
            />
            <span className="nav-profile-text">Trang cá nhân</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
export default Header;
