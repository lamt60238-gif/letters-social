import { useRef, useState } from "react";
import { POST_TAGS } from "../data/posts";

function CreatePost({ onCreatePost }) {
  const [content, setContent] = useState("");
  const [tag, setTag] = useState("Thảo luận");
  const [imageData, setImageData] = useState("");
  const fileInputRef = useRef(null);

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageData(reader.result);
      }
    };
    reader.readAsDataURL(file);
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
    if (!trimmed && !imageData) return;

    onCreatePost({
      content: trimmed || "Đã chia sẻ một hình ảnh mới.",
      tag,
      image: imageData
    });

    setContent("");
    setTag("Thảo luận");
    handleRemoveImage();
  }

  return (
    <section className="card create-post" aria-label="Tạo bài viết mới">
      <form onSubmit={handleSubmit}>
        <div className="create-post-top">
          <div className="avatar" style={{ backgroundColor: "#2563eb" }} aria-hidden="true">
            B
          </div>
          <textarea
            className="create-post-input"
            rows={2}
            placeholder="Bạn đang nghĩ gì thế? Chia sẻ kiến thức hoặc câu hỏi với lớp..."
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
            disabled={!content.trim() && !imageData}
          >
            Đăng bài
          </button>
        </div>
      </form>
    </section>
  );
}
export default CreatePost;
