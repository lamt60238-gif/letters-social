import { lazy, Suspense } from "react";

const MapView = lazy(() => import("../components/MapView"));

function MapPage({ incomingLiveShareId, onLocationChange, onUseLocation }) {
  return (
    <>
      <div className="route-page-heading">
        <div>
          <h2>Bản đồ địa điểm</h2>
          <p>Chọn địa điểm trên bản đồ để đính kèm vào bài viết.</p>
        </div>
      </div>
      <Suspense fallback={<div className="card map-panel">Đang tải bản đồ...</div>}>
        <MapView
          incomingShareId={incomingLiveShareId}
          onLocationChange={onLocationChange}
          onUseLocation={onUseLocation}
        />
      </Suspense>
    </>
  );
}

export default MapPage;
