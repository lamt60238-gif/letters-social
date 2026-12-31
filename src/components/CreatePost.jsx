import { useRef, useState } from "react";
import { POST_TAGS } from "../data/posts";
import { readImageFile } from "../utils/media";

function CreatePost({
  currentUser,
  onCreatePost,
  selectedLocation = null,
  onClearSelectedLocation,
  onOpenMap
}) {
  const [content, setContent] = useState("");
  const [tag, setTag] = useState("Thảo luận");
  const [imageData, setImageData] = useState("");
  const fileInputRef = useRef(null);

  function handleImageChange(e) {
    readImageFile(e.target.files?.[0], setImageData);
  }

  function handleRemoveImage() {
    setImageData("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed && !imageData && !selectedLocation) return;

    onCreatePost({
      content: trimmed || (imageData ? "Đã chia sẻ một hình ảnh mới." : "Đã chia sẻ một vị trí."),
      tag,
      image: imageData,
      location: selectedLocation
    });

    setContent("");
    setTag("Thảo luận");
    handleRemoveImage();
  }

  return (
    <section className="card create-post" aria-label="Tạo bài viết mới">
      <form onSubmit={handleSubmit}>
        <div className="create-post-top">
          <img
            src={currentUser?.avatarUrl || "./avatar-default.svg"}
            alt={currentUser?.displayName || "Bạn"}
            className="avatar avatar-img"
          />
          <textarea
            className="create-post-input"
            rows={2}
            placeholder="Bạn đang nghĩ gì? Chia sẻ với mọi người..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            aria-label="Nội dung bài viết mới"
          />
        </div>

        {imageData && (
          <div className="image-preview-wrap">
            <img src={imageData} alt="Xem trước ảnh đính kèm" className="image-preview" />
            <button
              type="button"
              className="remove-image-btn"
              onClick={handleRemoveImage}
              aria-label="Gỡ ảnh đính kèm"
            >
              ✕ Gỡ ảnh
            </button>
          </div>
        )}

        {selectedLocation && (
          <div className="post-location-selection">
            <span>
              📍 {selectedLocation.name || "Vị trí đã chọn"} ({selectedLocation.lng}, {selectedLocation.lat})
            </span>
            <button type="button" onClick={onClearSelectedLocation}>
              Gỡ vị trí
            </button>
          </div>
        )}

        <div className="create-post-footer">
          <div className="create-post-tools">
            <label className="tool-btn">
              <span aria-hidden="true">🖼️</span>
              <span>Thêm ảnh</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />
            </label>

            {onOpenMap && (
              <button
                type="button"
                className="tool-btn"
                onClick={onOpenMap}
                aria-expanded={Boolean(selectedLocation)}
              >
                <span aria-hidden="true">📍</span>
                <span>{selectedLocation ? "Đổi vị trí" : "Thêm bản đồ"}</span>
              </button>
            )}

            <label className="tag-select-label">
              <span aria-hidden="true">🏷️</span>
              <select
                className="tag-select"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                aria-label="Chọn chủ đề bài viết"
              >
                {POST_TAGS.map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>

          <button
            type="submit"
            className="publish-btn"
            disabled={!content.trim() && !imageData && !selectedLocation}
          >
            Đăng bài
          </button>
        </div>
      </form>
    </section>
  );
}
export default CreatePost;
