import { useRef, useState } from "react";
import { getAvatarColor, getInitials } from "../utils/avatar";
import { readImageFile } from "../utils/media";

function PostCard({
  post,
  currentUser,
  onLike,
  onAddComment,
  onToggleSave,
  onShare,
  onDeletePost,
  onViewProfile
}) {
  console.log("Render PostCard:", post.id);
  const [commentText, setCommentText] = useState("");
  const [commentImage, setCommentImage] = useState("");
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);

  const displayAuthor = post.isOwn && currentUser ? currentUser.displayName : post.author;
  const displayHandle = post.isOwn && currentUser ? currentUser.handle : post.handle;
  const profileTarget = post.isOwn ? "me" : post.author;

  function handleCommentImageChange(e) {
    readImageFile(e.target.files?.[0], setCommentImage);
  }

  function handleRemoveCommentImage() {
    setCommentImage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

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
      <div className="post-header">
        <div className="post-author">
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
              <span>{post.time}</span>
              <span aria-hidden="true">•</span>
              <span>Công khai 🌐</span>
            </div>
          </div>
        </div>

        <div className="post-header-right">
          {post.tag && <span className="post-tag">#{post.tag}</span>}
          <button
            type="button"
            className={`save-icon-btn ${post.saved ? "is-saved" : ""}`}
            onClick={() => onToggleSave(post.id)}
            title={post.saved ? "Bỏ lưu bài viết" : "Lưu bài viết"}
            aria-pressed={post.saved}
          >
            {post.saved ? "🔖" : "📑"}
          </button>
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

      <p className="post-content">{post.content}</p>

      {post.image && (
        <div className="post-image-wrap">
          <img src={post.image} alt={`Ảnh đính kèm từ ${post.author}`} className="post-image" />
        </div>
      )}

      <div className="post-stats">
        <span className="likes-summary">
          <span className="like-badge" aria-hidden="true">👍</span>
          {post.likes} lượt thích
        </span>
        <span className="comments-summary">
          {post.comments.length} bình luận • {post.shares || 0} chia sẻ
        </span>
      </div>

      <div className="post-actions">
        <button
          type="button"
          className={`action-btn ${post.liked ? "is-liked" : ""}`}
          onClick={() => onLike(post.id)}
          aria-pressed={post.liked}
        >
          <span aria-hidden="true">{post.liked ? "❤️" : "👍"}</span>
          <span>{post.liked ? "Đã thích" : "Thích"}</span>
        </button>

        <button
          type="button"
          className="action-btn"
          onClick={() => inputRef.current?.focus()}
        >
          <span aria-hidden="true">💬</span>
          <span>Bình luận</span>
        </button>

        <button
          type="button"
          className="action-btn"
          onClick={() => onShare(post.id)}
        >
          <span aria-hidden="true">↗️</span>
          <span>Chia sẻ</span>
        </button>
      </div>

      <div className="comments-section">
        {post.comments.length > 0 && (
          <ul className="comment-list">
            {post.comments.map(comment => {
              const commentAuthor = comment.isOwn && currentUser ? currentUser.displayName : comment.author;
              return (
                <li key={comment.id} className="comment-item">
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
                    <span className="comment-time">{comment.time}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {commentImage && (
          <div className="comment-image-preview-wrap">
            <img src={commentImage} alt="Xem trước ảnh bình luận" className="comment-image-preview" />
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

        <form className="comment-form" onSubmit={handleSubmitComment}>
          <img
            src={currentUser?.avatarUrl || "./avatar-default.svg"}
            alt={currentUser?.displayName || "Bạn"}
            className="avatar avatar-sm avatar-img"
          />
          <input
            ref={inputRef}
            type="text"
            className="comment-input"
            placeholder="Viết bình luận..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            aria-label={`Viết bình luận cho bài viết của ${post.author}`}
          />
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
