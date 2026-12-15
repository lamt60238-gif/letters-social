function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-logo" aria-hidden="true">L</div>
          <div>
            <h1>Letters Social Mini</h1>
            <p>Bảng tin lớp Ứng dụng Web</p>
          </div>
        </div>
        <div className="header-badge">
          <span className="status-dot" aria-hidden="true"></span>
          <span>Đang hoạt động</span>
        </div>
      </div>
    </header>
  );
}
export default Header;
