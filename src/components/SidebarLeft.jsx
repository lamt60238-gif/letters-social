import { useEffect, useState } from "react";
import { POST_TAGS } from "../data/posts";
import { formatLiveClock } from "../utils/dateTime";

function SidebarLeft({
  currentUser,
  activeTab,
  onTabChange,
  onOpenOwnProfile,
  selectedTag,
  onSelectTag,
  postsCount,
  savedCount,
  totalLikes
}) {
  const [clockText, setClockText] = useState(() => formatLiveClock());

  useEffect(() => {
    const timer = setInterval(() => {
      setClockText(formatLiveClock());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <aside className="sidebar-left" aria-label="Menu cá nhân và bộ lọc">
      <div className="card profile-card">
        <div
          className="profile-cover"
          style={{ background: currentUser.coverTheme }}
          aria-hidden="true"
        ></div>
        <div className="profile-info">
          <button
            type="button"
            className="profile-card-trigger"
            onClick={onOpenOwnProfile}
            title="Mở trang cá nhân"
          >
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.displayName}
              className="avatar avatar-lg profile-avatar avatar-img"
            />
            <h3>{currentUser.displayName}</h3>
          </button>
          <p className="profile-handle">{currentUser.handle} • {currentUser.school}</p>
          <p className="live-clock" aria-label="Ngày giờ hiện tại">
            🕒 {clockText}
          </p>
        </div>
        <div className="profile-metrics">
          <div>
            <strong>{postsCount}</strong>
            <span>Bài viết</span>
          </div>
          <div>
            <strong>{totalLikes}</strong>
            <span>Lượt thích</span>
          </div>
          <div>
            <strong>{savedCount}</strong>
            <span>Đã lưu</span>
          </div>
        </div>
      </div>

      <div className="card menu-card">
        <h4 className="card-title">Khám phá</h4>
        <button
          type="button"
          className={`menu-item ${activeTab === "feed" ? "is-active" : ""}`}
          onClick={() => onTabChange("feed")}
        >
          <span>📰 Bảng tin chung</span>
          <span className="menu-count">{postsCount}</span>
        </button>
        <button
          type="button"
          className={`menu-item ${activeTab === "profile" ? "is-active" : ""}`}
          onClick={onOpenOwnProfile}
        >
          <span className="menu-profile-item">
            <img src={currentUser.avatarUrl} alt="" className="menu-avatar-img" />
            <span>Trang cá nhân</span>
          </span>
        </button>
        <button
          type="button"
          className={`menu-item ${activeTab === "popular" ? "is-active" : ""}`}
          onClick={() => onTabChange("popular")}
        >
          <span>🔥 Bài viết nổi bật</span>
        </button>
        <button
          type="button"
          className={`menu-item ${activeTab === "saved" ? "is-active" : ""}`}
          onClick={() => onTabChange("saved")}
        >
          <span>🔖 Đã lưu</span>
          <span className="menu-count">{savedCount}</span>
        </button>
        <button
          type="button"
          className={`menu-item ${activeTab === "friends" ? "is-active" : ""}`}
          onClick={() => onTabChange("friends")}
        >
          <span>👥 Bạn bè</span>
        </button>
        <button
          type="button"
          className={`menu-item ${activeTab === "groups" ? "is-active" : ""}`}
          onClick={() => onTabChange("groups")}
        >
          <span>👨‍👩‍👧‍👦 Nhóm</span>
        </button>
        <button
          type="button"
          className={`menu-item ${activeTab === "events" ? "is-active" : ""}`}
          onClick={() => onTabChange("events")}
        >
          <span>📅 Sự kiện</span>
        </button>
        <button
          type="button"
          className={`menu-item ${activeTab === "api" ? "is-active" : ""}`}
          onClick={() => onTabChange("api")}
        >
          <span>🌐 Tiện ích API</span>
        </button>
        <button
          type="button"
          className={`menu-item ${activeTab === "map" ? "is-active" : ""}`}
          onClick={() => onTabChange("map")}
        >
          <span>🗺️ Bản đồ địa điểm</span>
        </button>
      </div>

      <div className="card menu-card">
        <h4 className="card-title">Chủ đề</h4>
        <div className="tag-cloud">
          <button
            type="button"
            className={`tag-filter-btn ${selectedTag === "Tất cả" ? "is-active" : ""}`}
            onClick={() => onSelectTag("Tất cả")}
          >
            Tất cả
          </button>
          {POST_TAGS.map(tag => (
            <button
              key={tag}
              type="button"
              className={`tag-filter-btn ${selectedTag === tag ? "is-active" : ""}`}
              onClick={() => onSelectTag(tag)}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
export default SidebarLeft;
