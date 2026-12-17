import { useRef, useState } from "react";
import { getAvatarColor, getInitials } from "../utils/avatar";

function PostCard({
  post,
  onLike,
  onAddComment,
  onToggleSave,
  onShare,
  onDeletePost
}) {
  console.log("Render PostCard:", post.id);
  const [commentText, setCommentText] = useState("");
  const inputRef = useRef(null);

  function handleSubmitComment(e) {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentText("");
  }

  return (
    <article className="post-card">
      <div className="post-header">
        <div className="post-author">
          <div
            className="avatar"
            style={{ backgroundColor: getAvatarColor(post.author) }}
            aria-hidden="true"
          >
            {getInitials(post.author)}
          </div>
          <div>
            <div className="author-row">
              <strong>{post.author}</strong>
              {post.handle && <span className="author-handle">{post.handle}</span>}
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
          {post.author === "Bạn" && (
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
          <span aria-hidden="true">{post.liked ? "💙" : "👍"}</span>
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
            {post.comments.map(comment => (
              <li key={comment.id} className="comment-item">
                <div
                  className="avatar avatar-sm"
                  style={{ backgroundColor: getAvatarColor(comment.author) }}
                  aria-hidden="true"
                >
                  {getInitials(comment.author)}
                </div>
                <div className="comment-body">
                  <div className="comment-bubble">
                    <span className="comment-author">{comment.author}</span>
                    <p className="comment-text">{comment.text}</p>
                  </div>
                  <span className="comment-time">{comment.time}</span>
                </div>
              </li>
            ))}
          </ul>
        )}

        <form className="comment-form" onSubmit={handleSubmitComment}>
          <div
            className="avatar avatar-sm"
            style={{ backgroundColor: "#2563eb" }}
            aria-hidden="true"
          >
            B
          </div>
          <input
            ref={inputRef}
            type="text"
            className="comment-input"
            placeholder="Viết bình luận..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            aria-label={`Viết bình luận cho bài viết của ${post.author}`}
          />
          <button
            type="submit"
            className="comment-submit"
            disabled={!commentText.trim()}
          >
            Gửi
          </button>
        </form>
      </div>
    </article>
  );
}
export default PostCard;
