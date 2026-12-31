import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "mapbox-gl/dist/mapbox-gl.css";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";

const MAPBOX_ACCESS_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN?.trim();
const LIVE_LOCATION_URL = import.meta.env.VITE_SUPABASE_FUNCTION_URL?.trim().replace(/\/+$/, "");
const DEFAULT_CENTER = [106.7, 10.77];
const GEOLOCATION_OPTIONS = {
  enableHighAccuracy: true,
  maximumAge: 3000,
  timeout: 20000
};

function createWriteToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

async function postLiveLocation(action, session, location) {
  const response = await fetch(LIVE_LOCATION_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action,
      shareId: session.shareId,
      writeToken: session.writeToken,
      ...(location ? {
        lat: location.lat,
        lng: location.lng,
        name: location.name
      } : {})
    })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error || "Không thể cập nhật vị trí chia sẻ.");
  }
}

function MapView({ onLocationChange, onUseLocation, incomingShareId = null }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const locationChangeRef = useRef(onLocationChange);
  const watchIdRef = useRef(null);
  const shareSessionRef = useRef(null);
  const latestRemoteUpdateRef = useRef("");
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [mapError, setMapError] = useState("");
  const [geolocationMessage, setGeolocationMessage] = useState("");
  const [shareError, setShareError] = useState("");
  const [shareMessage, setShareMessage] = useState("");
  const [isStartingShare, setIsStartingShare] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [remoteLocation, setRemoteLocation] = useState(null);
  const [remoteError, setRemoteError] = useState("");
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    locationChangeRef.current = onLocationChange;
  }, [onLocationChange]);

  function selectPoint(lng, lat, name = "Vị trí đã chọn") {
    const location = {
      lng: Number(lng.toFixed(6)),
      lat: Number(lat.toFixed(6)),
      name
    };
    if (markerRef.current && mapRef.current) {
      markerRef.current.setLngLat([location.lng, location.lat]).addTo(mapRef.current);
    }
    setSelectedLocation(location);
    locationChangeRef.current?.(location);
    return location;
  }

  useEffect(() => {
    if (!MAPBOX_ACCESS_TOKEN || !containerRef.current || mapRef.current) return;

    mapboxgl.accessToken = MAPBOX_ACCESS_TOKEN;
    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: DEFAULT_CENTER,
      zoom: 11
    });
    const marker = new mapboxgl.Marker({ color: "#3a7d6b" });
    const geocoder = new MapboxGeocoder({
      accessToken: MAPBOX_ACCESS_TOKEN,
      mapboxgl,
      marker: false,
      placeholder: "Tìm địa điểm...",
      countries: "vn",
      language: "vi",
      limit: 5
    });
    const geolocate = new mapboxgl.GeolocateControl({
      positionOptions: GEOLOCATION_OPTIONS,
      trackUserLocation: true,
      showUserHeading: true,
      showAccuracyCircle: true
    });

    mapRef.current = map;
    markerRef.current = marker;
    map.addControl(new mapboxgl.NavigationControl(), "top-right");
    map.addControl(geolocate, "top-right");
    map.addControl(geocoder, "top-left");

    function handleMapClick(event) {
      selectPoint(event.lngLat.lng, event.lngLat.lat);
    }

    function handleGeocoderResult(event) {
      const [lng, lat] = event.result.center;
      selectPoint(lng, lat, event.result.place_name || event.result.text);
    }

    function handleMapError(event) {
      if (event.error?.status === 401 || event.error?.status === 403) {
        setMapError("Mapbox từ chối token. Kiểm tra token và URL được phép trong Mapbox.");
      }
    }

    function handleGeolocation(position) {
      const location = {
        lat: Number(position.coords.latitude.toFixed(6)),
        lng: Number(position.coords.longitude.toFixed(6)),
        name: "Vị trí của tôi"
      };
      setSelectedLocation(location);
      locationChangeRef.current?.(location);
      setGeolocationMessage("Đang hiển thị vị trí thiết bị. Nhấn lại nút định vị để dừng theo dõi.");
    }

    function handleGeolocationError(error) {
      const messages = {
        1: "Bạn đã từ chối quyền định vị. Hãy bật Location trong cài đặt trình duyệt.",
        2: "Thiết bị chưa xác định được vị trí. Hãy bật GPS hoặc kiểm tra kết nối.",
        3: "Lấy vị trí quá thời gian chờ. Hãy thử nhấn nút định vị lại."
      };
      setGeolocationMessage(
        messages[error.code] ||
        "Không lấy được vị trí. Trình duyệt cần quyền định vị và trang phải chạy trên HTTPS hoặc localhost."
      );
    }

    map.on("click", handleMapClick);
    map.on("error", handleMapError);
    geocoder.on("result", handleGeocoderResult);
    geolocate.on("geolocate", handleGeolocation);
    geolocate.on("error", handleGeolocationError);

    return () => {
      map.off("click", handleMapClick);
      map.off("error", handleMapError);
      geocoder.off("result", handleGeocoderResult);
      geolocate.off("geolocate", handleGeolocation);
      geolocate.off("error", handleGeolocationError);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!incomingShareId) return undefined;
    if (!LIVE_LOCATION_URL) return undefined;

    let active = true;
    let timerId;
    let requestController;

    async function readSharedLocation() {
      requestController = new AbortController();
      try {
        const url = new URL(LIVE_LOCATION_URL);
        url.searchParams.set("shareId", incomingShareId);
        const response = await fetch(url, {
          signal: requestController.signal,
          cache: "no-store"
        });
        if (response.status === 404) {
          setRemoteError("Vị trí này đã ngừng chia sẻ hoặc đường dẫn đã hết hạn.");
          return;
        }
        if (!response.ok) throw new Error("Không thể tải vị trí được chia sẻ.");

        const location = await response.json();
        if (!active) return;
        setRemoteError("");
        if (location.updatedAt !== latestRemoteUpdateRef.current) {
          latestRemoteUpdateRef.current = location.updatedAt;
          setRemoteLocation(location);
        }
        timerId = window.setTimeout(readSharedLocation, 5000);
      } catch (error) {
        if (!active || error.name === "AbortError") return;
        setRemoteError("Mất kết nối khi cập nhật vị trí. Đang thử kết nối lại...");
        timerId = window.setTimeout(readSharedLocation, 5000);
      }
    }

    readSharedLocation();
    return () => {
      active = false;
      window.clearTimeout(timerId);
      requestController?.abort();
    };
  }, [incomingShareId]);

  useEffect(() => {
    if (!incomingShareId) return undefined;
    const timerId = window.setInterval(() => setCurrentTime(Date.now()), 10000);
    return () => window.clearInterval(timerId);
  }, [incomingShareId]);

  useEffect(() => {
    if (!remoteLocation || !mapRef.current) return;
    selectPoint(remoteLocation.lng, remoteLocation.lat, remoteLocation.name || "Vị trí đang được chia sẻ");
    mapRef.current.easeTo({
      center: [remoteLocation.lng, remoteLocation.lat],
      zoom: Math.max(mapRef.current.getZoom(), 15),
      duration: 700
    });
  }, [remoteLocation]);

  function enqueueLocationUpdate(session, location = session.latestLocation) {
    if (location) session.latestLocation = location;
    session.queue = session.queue.then(async () => {
      if (!session.active || !session.latestLocation) return;
      const action = session.created ? "update" : "create";
      if (action === "update" && Date.now() - session.lastPublishedAt < 5000) return;
      await postLiveLocation(action, session, session.latestLocation);
      if (action === "create") session.created = true;
      session.lastPublishedAt = Date.now();
      if (!session.active) return;

      setIsStartingShare(false);
      setIsSharing(true);
      setShareMessage("Đang chia sẻ vị trí trực tiếp. Link hết hạn sau 1 giờ không cập nhật.");
      setShareUrl(makeShareUrl(session.shareId));
      if (!session.heartbeatId) {
        session.heartbeatId = window.setInterval(() => {
          enqueueLocationUpdate(session);
        }, 30000);
      }
    }).catch(error => {
      if (!session.active) return;
      setShareError(error.message);
      setIsStartingShare(false);
      void stopLiveSharing();
    });
  }

  async function stopLiveSharing() {
    const session = shareSessionRef.current;
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    if (!session) {
      setIsStartingShare(false);
      setIsSharing(false);
      return;
    }

    session.active = false;
    if (session.heartbeatId) window.clearInterval(session.heartbeatId);
    shareSessionRef.current = null;
    setIsStartingShare(false);
    setIsSharing(false);
    setShareUrl("");
    setShareMessage("Đã dừng chia sẻ vị trí.");
    await session.queue.catch(() => {});
    if (session.created) {
      try {
        await postLiveLocation("stop", session);
      } catch {
        setShareError("Không thể báo Supabase dừng phiên. Link tự hết hạn sau tối đa 1 giờ.");
      }
    }
  }

  useEffect(() => () => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }
    const session = shareSessionRef.current;
    if (session) {
      session.active = false;
      if (session.heartbeatId) window.clearInterval(session.heartbeatId);
      void session.queue
        .catch(() => {})
        .then(() => session.created ? postLiveLocation("stop", session) : undefined)
        .catch(() => {});
    }
  }, []);

  function makeShareUrl(shareId) {
    const url = new URL(window.location.href);
    url.searchParams.set("liveLocation", shareId);
    return url.toString();
  }

  function startLiveSharing() {
    if (!LIVE_LOCATION_URL) {
      setShareError("Thêm VITE_SUPABASE_FUNCTION_URL vào .env.local để bật chia sẻ trực tiếp.");
      return;
    }
    if (!navigator.geolocation) {
      setShareError("Trình duyệt không hỗ trợ định vị.");
      return;
    }
    if (watchIdRef.current !== null) return;

    const session = {
      shareId: crypto.randomUUID(),
      writeToken: createWriteToken(),
      active: true,
      created: false,
      queue: Promise.resolve(),
      latestLocation: null,
      lastPublishedAt: 0,
      heartbeatId: null
    };
    shareSessionRef.current = session;
    setShareError("");
    setShareMessage("Đang chờ quyền định vị...");
    setIsStartingShare(true);

    try {
      watchIdRef.current = navigator.geolocation.watchPosition(
        position => {
          const location = selectPoint(
            position.coords.longitude,
            position.coords.latitude,
            "Vị trí trực tiếp"
          );
          enqueueLocationUpdate(session, location);
        },
        error => {
          setShareError(
            error.code === error.PERMISSION_DENIED
              ? "Bạn cần cho phép định vị để chia sẻ vị trí trực tiếp."
              : "Không lấy được vị trí hiện tại. Hãy thử lại."
          );
          void stopLiveSharing();
        },
        GEOLOCATION_OPTIONS
      );
    } catch {
      setShareError("Không thể bắt đầu theo dõi vị trí trên trình duyệt này.");
      void stopLiveSharing();
    }
  }

  async function shareLink() {
    if (!shareUrl) return;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Vị trí trực tiếp", url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setShareMessage("Đã sao chép link chia sẻ.");
    } catch (error) {
      if (error.name !== "AbortError") {
        setShareError("Không thể chia sẻ tự động. Hãy sao chép link trong ô bên dưới.");
      }
    }
  }

  if (!MAPBOX_ACCESS_TOKEN) {
    return (
      <section className="card map-panel" aria-label="Bản đồ Mapbox">
        <p role="alert">
          Chưa cấu hình Mapbox. Thêm <code>VITE_MAPBOX_ACCESS_TOKEN</code> trong
          file <code>.env.local</code>, sau đó khởi động lại Vite.
        </p>
      </section>
    );
  }

  return (
    <section className="card map-panel" aria-label="Bản đồ tương tác">
      {mapError && <p className="api-error" role="alert">{mapError}</p>}
      <div ref={containerRef} className="map-container" />
      {geolocationMessage && (
        <p className="map-geolocation-status" role="status">{geolocationMessage}</p>
      )}

      {selectedLocation && onUseLocation && (
        <div className="map-selection">
          <div>
            <strong>Vị trí đã chọn</strong>
            <span>
              {selectedLocation.name} ({selectedLocation.lng}, {selectedLocation.lat})
            </span>
          </div>
          <button
            type="button"
            className="map-use-location-btn"
            onClick={() => onUseLocation?.(selectedLocation)}
          >
            Sử dụng vị trí này cho bài đăng
          </button>
        </div>
      )}

      <div className="live-location-card">
        {incomingShareId ? (
          <>
            <strong>Đang xem vị trí được chia sẻ trực tiếp</strong>
            {remoteLocation && (
              <span>
                {remoteLocation.name} · Cập nhật {new Date(remoteLocation.updatedAt).toLocaleTimeString("vi-VN")}
              </span>
            )}
            {remoteLocation &&
              currentTime - Date.parse(remoteLocation.updatedAt) > 60000 && (
                <p className="live-location-stale" role="status">
                  Vị trí chưa được cập nhật hơn một phút; người chia sẻ có thể đã mất kết nối.
                </p>
              )}
            {(remoteError || (!LIVE_LOCATION_URL && "Chưa cấu hình dịch vụ Supabase để xem vị trí trực tiếp.")) && (
              <p role="status">
                {remoteError || "Chưa cấu hình dịch vụ Supabase để xem vị trí trực tiếp."}
              </p>
            )}
          </>
        ) : (
          <>
            <div className="live-location-heading">
              <strong>Chia sẻ vị trí trực tiếp</strong>
              <span>
                Người nhận xem vị trí cập nhật mỗi 5 giây; bất kỳ ai có link đều xem được.
                Dùng ứng dụng trên URL công khai để gửi link và đóng/rời bản đồ để dừng chia sẻ.
              </span>
            </div>

            {shareError && <p className="api-error" role="alert">{shareError}</p>}
            {shareMessage && <p className="live-location-status" role="status">{shareMessage}</p>}

            {!isSharing ? (
              <button
                type="button"
                className="map-use-location-btn"
                onClick={startLiveSharing}
                disabled={isStartingShare}
              >
                {isStartingShare ? "Đang lấy vị trí..." : "Bắt đầu chia sẻ trực tiếp"}
              </button>
            ) : (
              <div className="live-location-actions">
                <input
                  type="url"
                  value={shareUrl}
                  readOnly
                  aria-label="Link chia sẻ vị trí trực tiếp"
                  onFocus={event => event.target.select()}
                />
                <button type="button" className="map-use-location-btn" onClick={shareLink}>
                  Chia sẻ link
                </button>
                <button type="button" className="live-location-stop-btn" onClick={stopLiveSharing}>
                  Dừng chia sẻ
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default MapView;
