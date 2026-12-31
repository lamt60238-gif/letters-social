import { useEffect, useState } from "react";
import {
  VIETNAM_CITIES,
  fetchExchangeRates,
  fetchRandomQuote,
  fetchTechNews,
  fetchWeather
} from "../services/api";

function WeatherCard({ compact = false }) {
  const [cityId, setCityId] = useState(VIETNAM_CITIES[0].id);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const city = VIETNAM_CITIES.find(item => item.id === cityId) || VIETNAM_CITIES[0];

    fetchWeather(city, controller.signal)
      .then(data => setWeather(data))
      .catch(err => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [cityId]);

  function handleCityChange(nextCityId) {
    setLoading(true);
    setError("");
    setCityId(nextCityId);
  }

  return (
    <div className={`card api-card ${compact ? "api-card-compact" : ""}`}>
      <div className="api-card-header">
        <h4 className="card-title">Thời tiết trực tiếp</h4>
        <select
          className="api-select"
          value={cityId}
          onChange={(e) => handleCityChange(e.target.value)}
          aria-label="Chọn thành phố"
        >
          {VIETNAM_CITIES.map(city => (
            <option key={city.id} value={city.id}>{city.name}</option>
          ))}
        </select>
      </div>

      {loading && <p className="api-status">Đang tải thời tiết...</p>}
      {error && <p className="api-error">{error}</p>}
      {!loading && !error && weather && (
        <div className="weather-body">
          <div className="weather-main">
            <span className="weather-icon" aria-hidden="true">{weather.icon}</span>
            <div>
              <strong className="weather-temp">{weather.temp}°C</strong>
              <span className="weather-desc">{weather.label}</span>
            </div>
          </div>
          <div className="weather-meta">
            <span>💧 {weather.humidity}%</span>
            <span>💨 {weather.windSpeed} km/h</span>
          </div>
        </div>
      )}
    </div>
  );
}

function QuoteCard({ onShareQuote }) {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchRandomQuote(controller.signal)
      .then(data => setQuote(data))
      .catch(err => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  function handleRefreshQuote() {
    setLoading(true);
    setError("");
    setReloadKey(k => k + 1);
  }

  return (
    <div className="card api-card">
      <div className="api-card-header">
        <h4 className="card-title">Trích dẫn cảm hứng</h4>
        <button
          type="button"
          className="api-refresh-btn"
          onClick={handleRefreshQuote}
          title="Lấy câu khác"
        >
          ↻ Đổi câu
        </button>
      </div>

      {loading && <p className="api-status">Đang tải trích dẫn...</p>}
      {error && <p className="api-error">{error}</p>}
      {!loading && !error && quote && (
        <div className="quote-body">
          <blockquote className="quote-text">“{quote.text}”</blockquote>
          <p className="quote-author">— {quote.author}</p>
          {onShareQuote && (
            <button
              type="button"
              className="tool-btn api-share-btn"
              onClick={() =>
                onShareQuote(`“${quote.text}” — ${quote.author}`)
              }
            >
              ↗️ Chia sẻ lên bảng tin
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function ExchangeRateCard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetchExchangeRates(controller.signal)
      .then(res => setData(res))
      .catch(err => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="card api-card">
      <div className="api-card-header">
        <h4 className="card-title">Tỷ giá sang VNĐ</h4>
        <span className="api-badge">Open ER-API</span>
      </div>

      {loading && <p className="api-status">Đang tải tỷ giá...</p>}
      {error && <p className="api-error">{error}</p>}
      {!loading && !error && data && (
        <ul className="rate-list">
          {data.rates.map(rate => (
            <li key={rate.code} className="rate-item">
              <div>
                <strong>{rate.code}</strong>
                <span>{rate.label}</span>
              </div>
              <span className="rate-value">
                {rate.vnd.toLocaleString("vi-VN")} ₫
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function TechNewsCard() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchTechNews(5, controller.signal)
      .then(items => setStories(items))
      .catch(err => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  function handleRefreshNews() {
    setLoading(true);
    setError("");
    setReloadKey(k => k + 1);
  }

  return (
    <div className="card api-card api-card-wide">
      <div className="api-card-header">
        <h4 className="card-title">Tin công nghệ mới nhất (Hacker News)</h4>
        <button
          type="button"
          className="api-refresh-btn"
          onClick={handleRefreshNews}
        >
          ↻ Làm mới
        </button>
      </div>

      {loading && <p className="api-status">Đang tải tin công nghệ...</p>}
      {error && <p className="api-error">{error}</p>}
      {!loading && !error && (
        <ul className="news-list">
          {stories.map(story => (
            <li key={story.id} className="news-item">
              <a href={story.url} target="_blank" rel="noreferrer">
                {story.title}
              </a>
              <span>▲ {story.score} • @{story.by}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ApiWidgets({ mode = "page", onShareQuote }) {
  if (mode === "compact") {
    return <WeatherCard compact />;
  }

  return (
    <section className="social-page" aria-label="Tiện ích API trực tiếp">
      <div className="social-page-header">
        <div>
          <span className="social-eyebrow">REST API trực tiếp</span>
          <h2>Tiện ích API</h2>
        </div>
        <span className="api-badge">4 Public APIs</span>
      </div>

      <div className="api-grid">
        <WeatherCard />
        <ExchangeRateCard />
        <QuoteCard onShareQuote={onShareQuote} />
        <TechNewsCard />
      </div>
    </section>
  );
}

export default ApiWidgets;
