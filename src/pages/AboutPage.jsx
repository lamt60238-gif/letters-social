import { Link } from "react-router-dom";

function AboutPage() {
  return (
    <section className="card route-about">
      <h2>Về Letters Social</h2>
      <p>
        Letters Social là ứng dụng mạng xã hội mini cho lớp học, nơi mọi người có thể
        chia sẻ bài viết, hình ảnh, địa điểm và kết nối với bạn bè.
      </p>
      <p>
        Ứng dụng sử dụng React Router để điều hướng giữa các trang mà không tải lại
        toàn bộ trang web.
      </p>
      <Link className="route-back-link" to="/">Khám phá bảng tin</Link>
    </section>
  );
}

export default AboutPage;
