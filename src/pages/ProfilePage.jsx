import { useState } from "react";
import { CLASSMATE_PROFILES, COVER_THEMES } from "../data/profiles";
import { getAvatarColor, getInitials } from "../utils/avatar";
import { readImageFile } from "../utils/media";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

function ProfilePage({
  currentUser,
  viewedProfileKey,
  posts,
  contacts,
  selectedLocation,
  onClearSelectedLocation,
  onOpenMap,
  onUpdateProfile,
  onCreatePost,
  onLike,
  onAddComment,
  onToggleSave,
  onShare,
  onDeletePost,
  onViewProfile,
  onOpenChat,
  onBackToFeed
}) {
  const isOwnProfile = viewedProfileKey === "me";
  const classmateMeta = !isOwnProfile ? CLASSMATE_PROFILES[viewedProfileKey] : null;
  const contactMatch = !isOwnProfile
    ? contacts.find(c => c.name === viewedProfileKey)
    : null;

  const profileData = isOwnProfile
    ? currentUser
    : {
        displayName: viewedProfileKey,
        handle: classmateMeta?.handle || "@member.dev",
        bio: classmateMeta?.bio || "Thành viên lớp Ứng dụng Web.",
        school: classmateMeta?.school || "Lớp Ứng dụng Web",
        location: classmateMeta?.location || "Việt Nam",
        joined: classmateMeta?.joined || "15/12/2026",
        coverTheme: classmateMeta?.coverTheme || COVER_THEMES[0].value,
        skills: classmateMeta?.skills || ["React", "Web"]
      };

  const [profileTab, setProfileTab] = useState("posts");
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(() => ({
    displayName: currentUser.displayName,
    handle: currentUser.handle,
    avatarUrl: currentUser.avatarUrl,
    bio: currentUser.bio,
    school: currentUser.school,
    location: currentUser.location,
    coverTheme: currentUser.coverTheme
  }));

  const userPosts = posts.filter(post =>
    isOwnProfile ? post.isOwn : post.author === viewedProfileKey
  );
  const savedPosts = posts.filter(post => post.saved);
  const displayedPosts = profileTab === "saved" && isOwnProfile ? savedPosts : userPosts;

  const totalLikesReceived = userPosts.reduce((sum, p) => sum + p.likes, 0);
  const totalCommentsReceived = userPosts.reduce((sum, p) => sum + p.comments.length, 0);

  function handleOpenEdit() {
    setEditForm({
      displayName: currentUser.displayName,
      handle: currentUser.handle,
      avatarUrl: currentUser.avatarUrl,
      bio: currentUser.bio,
      school: currentUser.school,
      location: currentUser.location,
      coverTheme: currentUser.coverTheme
    });
    setIsEditing(true);
  }

  function handleSaveEdit(e) {
    e.preventDefault();
    const cleanedName = editForm.displayName.trim() || currentUser.displayName;
    const cleanedHandle = editForm.handle.trim() || currentUser.handle;
    onUpdateProfile({
      ...currentUser,
      ...editForm,
      displayName: cleanedName,
      handle: cleanedHandle.startsWith("@") ? cleanedHandle : `@${cleanedHandle}`
    });
    setIsEditing(false);
  }

  return (
    <section className="profile-page" aria-label="Trang cá nhân">
      <div className="profile-top-bar">
        <button type="button" className="back-feed-btn" onClick={onBackToFeed}>
          ← Quay lại bảng tin
        </button>
        {!isOwnProfile && (
          <button
            type="button"
            className="link-btn"
            onClick={() => {
              setProfileTab("posts");
              onViewProfile("me");
            }}
          >
            Về trang cá nhân của tôi
          </button>
        )}
      </div>

      <div className="card profile-hero">
        <div
          className="profile-hero-cover"
          style={{ background: profileData.coverTheme }}
        ></div>

        <div className="profile-hero-body">
          <div className="profile-hero-head">
            {isOwnProfile ? (
              <img
                src={currentUser.avatarUrl}
                alt={profileData.displayName}
                className="avatar avatar-xl profile-hero-avatar avatar-img"
              />
            ) : (
              <div
                className="avatar avatar-xl profile-hero-avatar"
                style={{ backgroundColor: getAvatarColor(profileData.displayName) }}
                aria-hidden="true"
              >
                {getInitials(profileData.displayName)}
              </div>
            )}

            <div className="profile-hero-actions">
              {isOwnProfile ? (
                <button
                  type="button"
                  className="edit-profile-btn"
                  onClick={() => (isEditing ? setIsEditing(false) : handleOpenEdit())}
                >
                  {isEditing ? "Đóng chỉnh sửa" : "✏️ Chỉnh sửa trang cá nhân"}
                </button>
              ) : (
                contactMatch && (
                  <button
                    type="button"
                    className="publish-btn"
                    onClick={() => onOpenChat(contactMatch.id)}
                  >
                    💬 Nhắn tin
                  </button>
                )
              )}
            </div>
          </div>

          <div className="profile-hero-identity">
            <h2>{profileData.displayName}</h2>
            <span className="profile-hero-handle">{profileData.handle}</span>
            <p className="profile-hero-bio">{profileData.bio}</p>
          </div>

          <div className="profile-hero-meta">
            <span>🎓 {profileData.school}</span>
            <span>📍 {profileData.location}</span>
            <span>📅 Tham gia {profileData.joined}</span>
          </div>

          <div className="profile-hero-stats">
            <div className="stat-pill">
              <strong>{userPosts.length}</strong> Bài viết
            </div>
            <div className="stat-pill">
              <strong>{totalLikesReceived}</strong> Lượt thích nhận được
            </div>
            <div className="stat-pill">
              <strong>{totalCommentsReceived}</strong> Bình luận
            </div>
            {isOwnProfile && (
              <div className="stat-pill">
                <strong>{savedPosts.length}</strong> Bài đã lưu
              </div>
            )}
          </div>
        </div>

        {isOwnProfile && isEditing && (
          <form className="edit-profile-form" onSubmit={handleSaveEdit}>
            <h4>Cập nhật thông tin cá nhân</h4>
            <div className="edit-grid">
              <label>
                Tên hiển thị
                <input
                  type="text"
                  value={editForm.displayName}
                  onChange={(e) => setEditForm(prev => ({ ...prev, displayName: e.target.value }))}
                  required
                />
              </label>
              <label>
                Tên người dùng (@handle)
                <input
                  type="text"
                  value={editForm.handle}
                  onChange={(e) => setEditForm(prev => ({ ...prev, handle: e.target.value }))}
                  required
                />
              </label>
              <label>
                Lớp / Trường
                <input
                  type="text"
                  value={editForm.school}
                  onChange={(e) => setEditForm(prev => ({ ...prev, school: e.target.value }))}
                />
              </label>
              <label>
                Địa điểm
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(e) => setEditForm(prev => ({ ...prev, location: e.target.value }))}
                />
              </label>
            </div>

            <label className="edit-bio-field">
              Tiểu sử (Bio)
              <textarea
                rows={2}
                value={editForm.bio}
                onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
              />
            </label>

            <div className="cover-theme-picker">
              <span>Ảnh đại diện tròn:</span>
              <label className="tool-btn">
                <span>🖼️ Chọn ảnh mới</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    readImageFile(e.target.files?.[0], (url) =>
                      setEditForm(prev => ({ ...prev, avatarUrl: url }))
                    )
                  }
                  hidden
                />
              </label>
            </div>

            <div className="cover-theme-picker">
              <span>Màu ảnh bìa:</span>
              <div className="cover-theme-options">
                {COVER_THEMES.map(theme => (
                  <button
                    key={theme.label}
                    type="button"
                    className={`cover-swatch ${editForm.coverTheme === theme.value ? "is-selected" : ""}`}
                    style={{ background: theme.value }}
                    onClick={() => setEditForm(prev => ({ ...prev, coverTheme: theme.value }))}
                    title={theme.label}
                    aria-label={`Chọn màu bìa ${theme.label}`}
                  />
                ))}
              </div>
            </div>

            <div className="edit-form-actions">
              <button type="button" className="reset-filter-btn" onClick={() => setIsEditing(false)}>
                Hủy
              </button>
              <button type="submit" className="publish-btn">
                Lưu thay đổi
              </button>
            </div>
          </form>
        )}

        <div className="profile-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={profileTab === "posts"}
            className={`profile-tab-btn ${profileTab === "posts" ? "is-active" : ""}`}
            onClick={() => setProfileTab("posts")}
          >
            📝 Bài viết ({userPosts.length})
          </button>
          {isOwnProfile && (
            <button
              type="button"
              role="tab"
              aria-selected={profileTab === "saved"}
              className={`profile-tab-btn ${profileTab === "saved" ? "is-active" : ""}`}
              onClick={() => setProfileTab("saved")}
            >
              🔖 Đã lưu ({savedPosts.length})
            </button>
          )}
          <button
            type="button"
            role="tab"
            aria-selected={profileTab === "about"}
            className={`profile-tab-btn ${profileTab === "about" ? "is-active" : ""}`}
            onClick={() => setProfileTab("about")}
          >
            ℹ️ Giới thiệu
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={profileTab === "friends"}
            className={`profile-tab-btn ${profileTab === "friends" ? "is-active" : ""}`}
            onClick={() => setProfileTab("friends")}
          >
            👥 Bạn bè ({contacts.length})
          </button>
        </div>
      </div>

      {profileTab === "posts" && (
        <div className="profile-tab-content">
          {isOwnProfile && (
            <CreatePost
              currentUser={currentUser}
              onCreatePost={onCreatePost}
              selectedLocation={selectedLocation}
              onClearSelectedLocation={onClearSelectedLocation}
              onOpenMap={onOpenMap}
            />
          )}
          {displayedPosts.length === 0 ? (
            <div className="card empty-feed">
              <p>
                {isOwnProfile
                  ? "Bạn chưa có bài viết nào. Hãy chia sẻ bài viết đầu tiên ngay phía trên!"
                  : `${profileData.displayName} chưa có bài viết nào.`}
              </p>
            </div>
          ) : (
            displayedPosts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                currentUser={currentUser}
                onLike={onLike}
                onAddComment={onAddComment}
                onToggleSave={onToggleSave}
                onShare={onShare}
                onDeletePost={onDeletePost}
                onViewProfile={onViewProfile}
              />
            ))
          )}
        </div>
      )}

      {profileTab === "saved" && isOwnProfile && (
        <div className="profile-tab-content">
          {savedPosts.length === 0 ? (
            <div className="card empty-feed">
              <p>Bạn chưa lưu bài viết nào. Nhấn biểu tượng 📑 ở góc bài viết để lưu lại.</p>
            </div>
          ) : (
            savedPosts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                currentUser={currentUser}
                onLike={onLike}
                onAddComment={onAddComment}
                onToggleSave={onToggleSave}
                onShare={onShare}
                onDeletePost={onDeletePost}
                onViewProfile={onViewProfile}
              />
            ))
          )}
        </div>
      )}

      {profileTab === "about" && (
        <div className="card profile-about-card">
          <h3>Thông tin giới thiệu</h3>
          <ul className="about-details">
            <li><strong>Họ tên:</strong> {profileData.displayName}</li>
            <li><strong>Tài khoản:</strong> {profileData.handle}</li>
            <li><strong>Học tập:</strong> {profileData.school}</li>
            <li><strong>Nơi sống:</strong> {profileData.location}</li>
            <li><strong>Ngày tham gia:</strong> {profileData.joined}</li>
            <li><strong>Giới thiệu:</strong> {profileData.bio}</li>
          </ul>
          <div className="about-skills">
            <strong>Kỹ năng & Quan tâm:</strong>
            <div className="tag-cloud">
              {profileData.skills.map(skill => (
                <span key={skill} className="post-tag">#{skill}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {profileTab === "friends" && (
        <div className="card">
          <h3 className="card-title">Thành viên lớp học ({contacts.length})</h3>
          <div className="friends-grid">
            {contacts.map(friend => (
              <div key={friend.id} className="friend-card">
                <div className="friend-card-top">
                  <div className="avatar-wrap">
                    <div
                      className="avatar"
                      style={{ backgroundColor: getAvatarColor(friend.name) }}
                      aria-hidden="true"
                    >
                      {getInitials(friend.name)}
                    </div>
                    {friend.online && <span className="online-dot"></span>}
                  </div>
                  <div>
                    <strong>{friend.name}</strong>
                    <span className="friend-role">{friend.role}</span>
                  </div>
                </div>
                <div className="friend-card-actions">
                  <button
                    type="button"
                    className="tag-filter-btn"
                    onClick={() => {
                      setProfileTab("posts");
                      onViewProfile(friend.name);
                    }}
                  >
                    Xem trang
                  </button>
                  <button
                    type="button"
                    className="toggle-feed-btn"
                    onClick={() => onOpenChat(friend.id)}
                  >
                    Nhắn tin
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
export default ProfilePage;
