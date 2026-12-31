import { useState } from "react";
import { THEMES } from "../data/themes";

function Header({
  currentUser,
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  onOpenOwnProfile,
  unreadNotifs,
  notifications,
  isNotifOpen,
  onToggleNotif,
  onMarkAllNotifRead,
  totalUnreadChat,
  onToggleChat,
  themeId,
  onChangeTheme,
  onLogout
}) {
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-inner">
        <button
          type="button"
          className="brand brand-btn"
          onClick={() => onTabChange("feed")}
          title="Về trang chủ bảng tin"
        >
          <div className="brand-logo" aria-hidden="true">LS</div>
          <div className="brand-text">
            <h1>Letters Social</h1>
            <p>Lớp Ứng dụng Web</p>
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

          <div className="theme-menu-wrapper">
            <button
              type="button"
              className={`nav-icon-btn ${isThemeOpen ? "is-active" : ""}`}
              onClick={() => setIsThemeOpen(prev => !prev)}
              aria-expanded={isThemeOpen}
              title="Đổi chủ đề giao diện"
            >
              <span aria-hidden="true">🎨</span>
            </button>

            {isThemeOpen && (
              <div className="theme-dropdown" role="menu" aria-label="Chọn chủ đề giao diện">
                <div className="notif-header">
                  <strong>Chủ đề giao diện</strong>
                </div>
                <div className="theme-list">
                  {THEMES.map(theme => (
                    <button
                      key={theme.id}
                      type="button"
                      role="menuitem"
                      className={`theme-option ${themeId === theme.id ? "is-active" : ""}`}
                      onClick={() => {
                        onChangeTheme(theme.id);
                        setIsThemeOpen(false);
                      }}
                    >
                      <span
                        className="theme-swatch"
                        style={{ background: theme.swatch }}
                        aria-hidden="true"
                      />
                      <span className="theme-name">{theme.name}</span>
                      {themeId === theme.id && <span aria-hidden="true">✓</span>}
                    </button>
                  ))}
                </div>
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

          <div className="account-menu-wrapper">
            <button
              type="button"
              className={`account-menu-trigger ${isAccountOpen ? "is-active" : ""}`}
              onClick={() => setIsAccountOpen(prev => !prev)}
              aria-expanded={isAccountOpen}
              aria-label="Mở menu tài khoản"
              title="Tài khoản"
            >
              <img src={currentUser.avatarUrl} alt="" />
              <span aria-hidden="true">⌄</span>
            </button>

            {isAccountOpen && (
              <div className="account-menu" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  className="account-menu-profile"
                  onClick={() => {
                    setIsAccountOpen(false);
                    onOpenOwnProfile();
                  }}
                >
                  <img src={currentUser.avatarUrl} alt="" />
                  <span>
                    <strong>{currentUser.displayName}</strong>
                    <small>Xem trang cá nhân</small>
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="account-menu-logout"
                  onClick={() => {
                    setIsAccountOpen(false);
                    onLogout();
                  }}
                >
                  <span aria-hidden="true">↪</span>
                  <strong>Đăng xuất</strong>
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
export default Header;
