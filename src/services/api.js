export const VIETNAM_CITIES = [
  { id: "hcm", name: "TP. Hồ Chí Minh", lat: 10.8231, lon: 106.6297 },
  { id: "hn", name: "Hà Nội", lat: 21.0285, lon: 105.8542 },
  { id: "dn", name: "Đà Nẵng", lat: 16.0544, lon: 108.2022 },
  { id: "ct", name: "Cần Thơ", lat: 10.0452, lon: 105.7469 }
];

function getWeatherLabel(code) {
  if (code === 0) return { label: "Trời quang đãng", icon: "☀️" };
  if (code <= 3) return { label: "Ít mây / Nhiều mây", icon: "⛅" };
  if (code <= 48) return { label: "Có sương mù", icon: "🌫️" };
  if (code <= 67) return { label: "Có mưa rào", icon: "🌧️" };
  if (code <= 77) return { label: "Tuyết / Mưa lạnh", icon: "❄️" };
  if (code <= 82) return { label: "Mưa lớn", icon: "🌦️" };
  return { label: "Có giông bão", icon: "⛈️" };
}

/**
 * Fetches live weather for a Vietnamese city via Open-Meteo (no API key required).
 */
export async function fetchWeather(city, signal) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}` +
    `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=Asia%2FHo_Chi_Minh`;

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error("Không thể tải dữ liệu thời tiết.");
  }

  const data = await response.json();
  const current = data.current;
  const info = getWeatherLabel(current.weather_code);

  return {
    cityName: city.name,
    temp: Math.round(current.temperature_2m),
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    label: info.label,
    icon: info.icon
  };
}

/**
 * Fetches a random inspirational quote via DummyJSON Quotes API.
 */
export async function fetchRandomQuote(signal) {
  const response = await fetch("https://dummyjson.com/quotes/random", { signal });
  if (!response.ok) {
    throw new Error("Không thể tải câu trích dẫn.");
  }
  const data = await response.json();
  return {
    id: data.id,
    text: data.quote,
    author: data.author
  };
}

/**
 * Fetches live USD, EUR, JPY to VND exchange rates via Open ER-API.
 */
export async function fetchExchangeRates(signal) {
  const response = await fetch("https://open.er-api.com/v6/latest/USD", { signal });
  if (!response.ok) {
    throw new Error("Không thể tải tỷ giá tiền tệ.");
  }
  const data = await response.json();
  const usdToVnd = data.rates?.VND;
  const usdToEur = data.rates?.EUR;
  const usdToJpy = data.rates?.JPY;

  if (!usdToVnd || !usdToEur || !usdToJpy) {
    throw new Error("Dữ liệu tỷ giá không đầy đủ.");
  }

  return {
    updatedAt: data.time_last_update_utc ? data.time_last_update_utc.slice(0, 16) : "",
    rates: [
      { code: "USD", label: "Đô la Mỹ", vnd: Math.round(usdToVnd) },
      { code: "EUR", label: "Euro", vnd: Math.round(usdToVnd / usdToEur) },
      { code: "JPY", label: "Yên Nhật", vnd: Math.round(usdToVnd / usdToJpy) }
    ]
  };
}

/**
 * Fetches top live tech stories via Hacker News Firebase API.
 */
export async function fetchTechNews(limit = 4, signal) {
  const idsRes = await fetch("https://hacker-news.firebaseio.com/v0/topstories.json", { signal });
  if (!idsRes.ok) {
    throw new Error("Không thể tải tin tức công nghệ.");
  }
  const ids = await idsRes.json();
  const topIds = ids.slice(0, limit);

  const items = await Promise.all(
    topIds.map(async (id) => {
      const res = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`, { signal });
      if (!res.ok) return null;
      return res.json();
    })
  );

  return items
    .filter(item => item && item.title)
    .map(item => ({
      id: item.id,
      title: item.title,
      url: item.url || `https://news.ycombinator.com/item?id=${item.id}`,
      score: item.score || 0,
      by: item.by || "hn"
    }));
}
