import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getAvatarColor, getInitials } from "../utils/avatar";
import { readImageFile } from "../utils/media";

// Hiển thị một bài viết và nhận các hàm xử lý từ component cha.
function PostCard({
  post,
  currentUser,
  onLike,
  onAddComment,
  onToggleSave,
  onShare,
  onDeletePost,
  onViewProfile,
  showDetailLink = true
}) {
  console.log("Render PostCard:", post.id);

  // State lưu nội dung và ảnh đính kèm của bình luận đang nhập.
  const [commentText, setCommentText] = useState("");
  const [commentImage, setCommentImage] = useState("");

  // Ref dùng để focus ô nhập bình luận và đặt lại ô chọn file.
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);

  // Chọn tên, tên tài khoản và trang cá nhân tương ứng của bài viết.
  const displayAuthor = post.isOwn && currentUser ? currentUser.displayName : post.author;
  const displayHandle = post.isOwn && currentUser ? currentUser.handle : post.handle;
  const profileTarget = post.isOwn ? "me" : post.author;

  // Đọc ảnh bình luận và chuyển sang định dạng Data URL để xem trước.
  function handleCommentImageChange(e) {
    readImageFile(e.target.files?.[0], setCommentImage);
  }

  // Xóa ảnh bình luận đang xem trước và đặt lại giá trị ô input file.
  function handleRemoveCommentImage() {
    setCommentImage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  // Gửi bình luận: kiểm tra dữ liệu, gọi hàm cha, rồi xóa form.
  function handleSubmitComment(e) {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed && !commentImage) return;
    onAddComment(post.id, { text: trimmed, image: commentImage });
    setCommentText("");
    handleRemoveCommentImage();
  }

  return (
    <article className="post-card">
      {/* Thẻ chứa toàn bộ nội dung của một bài viết. */}
      {/* Phần đầu bài viết: avatar, tên tác giả, thời gian, chủ đề và nút thao tác. */}
      <div className="post-header">
        <div className="post-author">
          {/* Nhấn avatar để mở trang cá nhân của tác giả. */}
          <button
            type="button"
            className="avatar-btn"
            onClick={() => onViewProfile?.(profileTarget)}
            title={`Xem trang cá nhân của ${displayAuthor}`}
          >
            {post.isOwn && currentUser?.avatarUrl ? (
              <img
                src={currentUser.avatarUrl}
                alt={displayAuthor}
                className="avatar avatar-img"
              />
            ) : (
              <div
                className="avatar"
                style={{ backgroundColor: post.isOwn ? "#1d4ed8" : getAvatarColor(displayAuthor) }}
                aria-hidden="true"
              >
                {getInitials(displayAuthor)}
              </div>
            )}
          </button>
          <div>
            <div className="author-row">
              {/* Tên tác giả có thể nhấn để xem trang cá nhân. */}
              <button
                type="button"
                className="author-name-btn"
                onClick={() => onViewProfile?.(profileTarget)}
              >
                {displayAuthor}
              </button>
              {displayHandle && <span className="author-handle">{displayHandle}</span>}
            </div>
            <div className="post-meta">
              {/* Hiển thị thời gian đăng và mức quyền riêng tư. */}
              <span>{post.time}</span>
              <span aria-hidden="true">•</span>
              <span>Công khai 🌐</span>
            </div>
          </div>
        </div>

        <div className="post-header-right">
          {/* Hiển thị chủ đề nếu bài viết có tag. */}
          {post.tag && <span className="post-tag">#{post.tag}</span>}
          {/* Lưu hoặc bỏ lưu bài viết. */}
          <button
            type="button"
            className={`save-icon-btn ${post.saved ? "is-saved" : ""}`}
            onClick={() => onToggleSave(post.id)}
            title={post.saved ? "Bỏ lưu bài viết" : "Lưu bài viết"}
            aria-pressed={post.saved}
          >
            {post.saved ? "🔖" : "📑"}
          </button>
          {/* Chỉ cho phép xóa bài viết của chính người dùng. */}
          {(post.isOwn || post.author === "Bạn") && (
            <button
              type="button"
              className="delete-post-btn"
              onClick={() => onDeletePost(post.id)}
              title="Xóa bài viết"
              aria-label="Xóa bài viết"
            >
              🗑️
            </button>
          )}
        </div>
      </div>

      {/* Nội dung văn bản của bài viết. */}
      <p className="post-content">{post.content}</p>

      {post.location && (
        <a
          className="post-location-link"
          href={`https://www.google.com/maps?q=${post.location.lat},${post.location.lng}`}
          target="_blank"
          rel="noreferrer"
        >
          📍 {post.location.name || "Vị trí đính kèm"} · {post.location.lat}, {post.location.lng}
        </a>
      )}

      {/* Hiển thị ảnh đính kèm nếu bài viết có ảnh. */}
      {post.image && (
        <div className="post-image-wrap">
          <img src={post.image} alt={`Ảnh đính kèm từ ${post.author}`} className="post-image" />
        </div>
      )}

      {/* Thống kê lượt thích, bình luận và chia sẻ. */}
      <div className="post-stats">
        <span className="likes-summary">
          <span className="like-badge" aria-hidden="true">👍</span>
          {post.likes} lượt thích
        </span>
        <span className="comments-summary">
          {post.comments.length} bình luận • {post.shares || 0} chia sẻ
        </span>
      </div>

      {/* Nhóm nút thao tác chính của bài viết. */}
      <div className="post-actions">
        {showDetailLink && (
          <Link className="action-btn post-detail-action" to={`/post/${post.id}`}>
            <span aria-hidden="true">↗</span>
            <span>Chi tiết</span>
          </Link>
        )}

        {/* Thích hoặc bỏ thích bài viết. */}
        <button
          type="button"
          className={`action-btn ${post.liked ? "is-liked" : ""}`}
          onClick={() => onLike(post.id)}
          aria-pressed={post.liked}
        >
          <span aria-hidden="true">{post.liked ? "❤️" : "👍"}</span>
          <span>{post.liked ? "Đã thích" : "Thích"}</span>
        </button>

        {/* Focus ô nhập bình luận để người dùng viết ngay. */}
        <button
          type="button"
          className="action-btn"
          onClick={() => inputRef.current?.focus()}
        >
          <span aria-hidden="true">💬</span>
          <span>Bình luận</span>
        </button>

        {/* Tăng số lượt chia sẻ và hiển thị thông báo từ component cha. */}
        <button
          type="button"
          className="action-btn"
          onClick={() => onShare(post.id)}
        >
          <span aria-hidden="true">↗️</span>
          <span>Chia sẻ</span>
        </button>
      </div>

      {/* Khu vực hiển thị và gửi bình luận. */}
      <div className="comments-section">
        {/* Danh sách các bình luận nếu bài viết có ít nhất một bình luận. */}
        {post.comments.length > 0 && (
          <ul className="comment-list">
            {post.comments.map(comment => {
              const commentAuthor = comment.isOwn && currentUser ? currentUser.displayName : comment.author;
              return (
                <li key={comment.id} className="comment-item">
                  {/* Avatar của người bình luận. */}
                  {comment.isOwn && currentUser?.avatarUrl ? (
                    <img
                      src={currentUser.avatarUrl}
                      alt={commentAuthor}
                      className="avatar avatar-sm avatar-img"
                    />
                  ) : (
                    <div
                      className="avatar avatar-sm"
                      style={{ backgroundColor: comment.isOwn ? "#1d4ed8" : getAvatarColor(commentAuthor) }}
                      aria-hidden="true"
                    >
                      {getInitials(commentAuthor)}
                    </div>
                  )}
                  <div className="comment-body">
                    <div className="comment-bubble">
                      {/* Tên, nội dung và ảnh đính kèm của bình luận. */}
                      <span className="comment-author">{commentAuthor}</span>
                      {comment.text && <p className="comment-text">{comment.text}</p>}
                      {comment.image && (
                        <img
                          src={comment.image}
                          alt={`Ảnh bình luận từ ${commentAuthor}`}
                          className="comment-image"
                        />
                      )}
                    </div>
                    {/* Thời gian người dùng gửi bình luận. */}
                    <span className="comment-time">{comment.time}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Xem trước ảnh bình luận trước khi gửi. */}
        {commentImage && (
          <div className="comment-image-preview-wrap">
            <img src={commentImage} alt="Xem trước ảnh bình luận" className="comment-image-preview" />
            {/* Gỡ ảnh đã chọn khỏi bản xem trước. */}
            <button
              type="button"
              className="comment-remove-img"
              onClick={handleRemoveCommentImage}
              aria-label="Gỡ ảnh bình luận"
            >
              ✕
            </button>
          </div>
        )}

        {/* Form nhập và gửi bình luận. */}
        <form className="comment-form" onSubmit={handleSubmitComment}>
          {/* Avatar của người đang đăng nhập. */}
          <img
            src={currentUser?.avatarUrl || "./avatar-default.svg"}
            alt={currentUser?.displayName || "Bạn"}
            className="avatar avatar-sm avatar-img"
          />
          {/* Ô nhập nội dung bình luận. */}
          <input
            ref={inputRef}
            type="text"
            className="comment-input"
            placeholder="Viết bình luận..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            aria-label={`Viết bình luận cho bài viết của ${post.author}`}
          />
          {/* Nút đính kèm ảnh; input file được ẩn bằng thuộc tính hidden. */}
          <label className="comment-attach-btn" title="Đính kèm ảnh vào bình luận">
            <span aria-hidden="true">📷</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleCommentImageChange}
              hidden
            />
          </label>
          {/* Chỉ cho phép gửi khi có nội dung hoặc ảnh. */}
          <button
            type="submit"
            className="comment-submit"
            disabled={!commentText.trim() && !commentImage}
          >
            Gửi
          </button>
        </form>
      </div>
    </article>
  );
}
export default PostCard;
