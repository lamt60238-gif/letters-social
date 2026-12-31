import { useState } from "react";

function AuthScreen({ onLogin, onRegister, onClearError, authError }) {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    displayName: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");

  function updateField(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    if (error) setError("");
    if (authError && onClearError) onClearError();
  }

  function handleSubmit(event) {
    event.preventDefault();
    const email = form.email.trim().toLowerCase();
    const password = form.password;

    if (!email || !password || (mode === "register" && !form.displayName.trim())) {
      setError("Vui lòng nhập đầy đủ thông tin.");
      return;
    }

    if (!email.includes("@")) {
      setError("Email không hợp lệ.");
      return;
    }

    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự.");
      return;
    }

    if (mode === "login") {
      onLogin({ email, password });
      return;
    }

    onRegister({
      displayName: form.displayName.trim(),
      email,
      password
    });
  }

  return (
    <>
      <div className="aurora-bg" aria-hidden="true" />
      <main className="auth-screen">
      <section className="auth-card" aria-label={mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}>
        <div className="auth-brand">
          <span className="auth-brand-icon" aria-hidden="true">LS</span>
          <div>
            <strong>Letters Social</strong>
            <span>Không gian kết nối lớp học</span>
          </div>
        </div>

        <div className="auth-tabs" role="tablist" aria-label="Chọn thao tác tài khoản">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            className={mode === "login" ? "is-active" : ""}
            onClick={() => {
              setMode("login");
              setError("");
              onClearError?.();
            }}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "register"}
            className={mode === "register" ? "is-active" : ""}
            onClick={() => {
              setMode("register");
              setError("");
              onClearError?.();
            }}
          >
            Tạo tài khoản
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <label>
              Tên hiển thị
              <input
                type="text"
                value={form.displayName}
                onChange={(event) => updateField("displayName", event.target.value)}
                placeholder="Ví dụ: Nguyễn An"
                autoComplete="name"
              />
            </label>
          )}
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="ban@example.com"
              autoComplete="email"
            />
          </label>
          <label>
            Mật khẩu
            <div className="auth-password-field">
              <input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(event) => updateField("password", event.target.value)}
                placeholder="Tối thiểu 6 ký tự"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              >
                {showPassword ? "Ẩn" : "Hiện"}
              </button>
            </div>
          </label>

          {error && <p className="auth-error" role="alert">{error}</p>}
          {!error && authError && <p className="auth-error" role="alert">{authError}</p>}

          <button type="submit" className="auth-submit">
            {mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
          </button>
        </form>

        {mode === "login" && (
          <div className="auth-demo-box">
            <span>Dùng thử: <strong>demo@letters.dev</strong> / <strong>123456</strong></span>
            <button
              type="button"
              className="link-btn"
              onClick={() => onLogin({ email: "demo@letters.dev", password: "123456" })}
            >
              Vào nhanh →
            </button>
          </div>
        )}

        <p className="auth-note">
          Đây là phiên bản cục bộ. Tài khoản được lưu trên trình duyệt của bạn.
        </p>
      </section>
    </main>
    </>
  );
}

export default AuthScreen;
