import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="card empty-feed">
      <h2>Không tìm thấy trang</h2>
      <p>Địa chỉ bạn truy cập không tồn tại.</p>
      <Link className="route-back-link" to="/">Về bảng tin</Link>
    </section>
  );
}

export default NotFoundPage;
