import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import {
  Crosshair,
  MapPin,
  RefreshCw,
  Search,
  Compass,
} from "lucide-react";
import { JHARKHAND_DISTRICTS } from "../../utils/jharkhandData";

// Fix Leaflet marker icons when using Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const DEFAULT_JHARKHAND_CENTER = [23.3441, 85.3096]; // Ranchi, Jharkhand

function MapFlyTo({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position && Array.isArray(position) && position.length === 2) {
      map.flyTo(position, 16, { duration: 0.8 });
    }
  }, [map, position]);
  return null;
}

function MapClickHandler({ onLocationChange }) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      onLocationChange(lat, lng);
    },
  });
  return null;
}

export default function LocationStep({
  locationData,
  onChange,
  errors = {},
}) {
  const position =
    locationData?.latitude && locationData?.longitude
      ? [locationData.latitude, locationData.longitude]
      : null;

  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchFeedback, setSearchFeedback] = useState("");

  const currentDistrictObj = JHARKHAND_DISTRICTS.find(
    (d) => d.name.toLowerCase() === (locationData.district || "").toLowerCase()
  );

  const availableBlocks = currentDistrictObj ? currentDistrictObj.blocks : [];

  // Update composite address helper
  const updateAddress = (patch) => {
    const next = { ...locationData, ...patch };
    const parts = [
      next.village ? `Vill: ${next.village}` : "",
      next.ward ? `Ward: ${next.ward}` : "",
      next.block ? `Block: ${next.block}` : "",
      next.district ? `Dist: ${next.district}` : "",
      "Jharkhand",
    ].filter(Boolean);

    const fullAddr = parts.join(", ") + (next.address ? ` (Landmark: ${next.address})` : "");
    onChange({
      ...patch,
      formattedAddress: fullAddr,
    });
  };

  // 1. Browser Geolocation (GPS)
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGpsError("Geolocation is not supported by your browser.");
      return;
    }

    setGpsLoading(true);
    setGpsError("");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        onChange({
          latitude: lat,
          longitude: lng,
          state: "Jharkhand",
        });
        setGpsLoading(false);
      },
      (err) => {
        console.warn("GPS error:", err);
        setGpsError("Unable to access current location. Please allow location permissions or pick on map.");
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 }
    );
  };

  // 2. Map click or marker drag
  const handleMapLocationChange = (lat, lng) => {
    onChange({
      latitude: lat,
      longitude: lng,
      state: "Jharkhand",
    });
  };

  // 3. District selector change
  const handleDistrictChange = (e) => {
    const distName = e.target.value;
    const distObj = JHARKHAND_DISTRICTS.find((d) => d.name === distName);

    const patch = {
      district: distName,
      block: "", // reset block when district changes
      state: "Jharkhand",
    };

    if (distObj) {
      patch.latitude = distObj.center[0];
      patch.longitude = distObj.center[1];
    }

    updateAddress(patch);
  };

  // 4. Search village, town, or landmark
  const handleSearchLocation = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearchLoading(true);
    setSearchFeedback("");

    try {
      // Query OpenStreetMap Nominatim for locations within Jharkhand, India
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        searchQuery + ", Jharkhand, India"
      )}&limit=1`;

      const res = await fetch(url, {
        headers: { "Accept-Language": "en" },
      });
      const data = await res.json();

      if (data && data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);
        onChange({
          latitude: lat,
          longitude: lon,
          state: "Jharkhand",
        });
        setSearchFeedback(`Located: ${data[0].display_name.split(",").slice(0, 3).join(",")}`);
      } else {
        setSearchFeedback("Location not found. Please pick directly on the map or choose your district.");
      }
    } catch {
      setSearchFeedback("Search unavailable. Please select your district and mark on the map.");
    } finally {
      setSearchLoading(false);
    }
  };

  return (
    <div className="challenge-step-section">
      <div className="challenge-step-header">
        <span className="step-badge">Step 2 of 5</span>
        <h2 className="step-main-heading">Where is this problem happening? / स्थान का विवरण</h2>
        <p className="step-sub-heading">
          Pinpoint the real-world location so authorities and ground teams can investigate.
        </p>
      </div>

      {/* Quick Location Action Bar: Current Location + Search */}
      <div className="location-toolbar">
        <button
          type="button"
          className="location-gps-btn"
          onClick={handleUseCurrentLocation}
          disabled={gpsLoading}
        >
          {gpsLoading ? (
            <>
              <RefreshCw size={17} className="spin-icon" />
              <span>Detecting GPS Location...</span>
            </>
          ) : (
            <>
              <Crosshair size={17} />
              <span>Use My Current Location / मेरा वर्तमान स्थान</span>
            </>
          )}
        </button>

        {/* Location Search Bar */}
        <form className="location-search-form" onSubmit={handleSearchLocation}>
          <div className="search-input-wrapper">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search village, town, or landmark in Jharkhand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="search-submit-btn"
            disabled={searchLoading || !searchQuery.trim()}
          >
            {searchLoading ? "Finding..." : "Find"}
          </button>
        </form>
      </div>

      {searchFeedback && (
        <div className="search-feedback-note">
          <Compass size={15} />
          <span>{searchFeedback}</span>
        </div>
      )}

      {gpsError && <div className="field-error-text gps-error">{gpsError}</div>}

      {/* Map Section */}
      <div className="location-map-card">
        <div className="map-instruction-bar">
          <MapPin size={16} />
          <span>
            {position
              ? "Pin placed. Drag the marker or tap the map to adjust the exact problem spot."
              : "Tap anywhere on the map to place the location pin."}
          </span>
        </div>

        <div className="leaflet-map-frame">
          <MapContainer
            center={position || DEFAULT_JHARKHAND_CENTER}
            zoom={position ? 15 : 8}
            scrollWheelZoom={false}
            className="challenge-leaflet-map"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {position && (
              <Marker
                position={position}
                draggable
                eventHandlers={{
                  dragend: (event) => {
                    const marker = event.target;
                    const coords = marker.getLatLng();
                    handleMapLocationChange(coords.lat, coords.lng);
                  },
                }}
              />
            )}

            <MapClickHandler onLocationChange={handleMapLocationChange} />
            <MapFlyTo position={position} />
          </MapContainer>
        </div>

        {/* Selected Coordinates (Non-intrusive view) */}
        {position ? (
          <div className="coordinates-bar">
            <span className="coord-tag">GPS Coordinates:</span>
            <span className="coord-value">
              {position[0].toFixed(5)}° N, {position[1].toFixed(5)}° E
            </span>
          </div>
        ) : (
          <div className="coordinates-bar coordinates-bar-empty">
            <span>No map pin selected yet. Tap map or use GPS.</span>
          </div>
        )}
      </div>

      {errors.location && (
        <div className="field-error-text location-missing-error">
          {errors.location}
        </div>
      )}

      {/* Administrative Location Details Form */}
      <div className="manual-location-grid">
        {/* State */}
        <div className="form-group">
          <label className="form-label">
            State / राज्य
          </label>
          <input
            type="text"
            className="form-input is-disabled"
            value="Jharkhand"
            readOnly
          />
        </div>

        {/* District */}
        <div className="form-group">
          <label htmlFor="challenge-district" className="form-label">
            District / जिला <span className="required-star">*</span>
          </label>
          <select
            id="challenge-district"
            name="district"
            className={`form-select ${errors.district ? "is-invalid" : ""}`}
            value={locationData.district || ""}
            onChange={handleDistrictChange}
            required
          >
            <option value="">-- Select District / जिला चुनें --</option>
            {JHARKHAND_DISTRICTS.map((d) => (
              <option key={d.name} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
          {errors.district && (
            <span className="field-error-text">{errors.district}</span>
          )}
        </div>

        {/* Block */}
        <div className="form-group">
          <label htmlFor="challenge-block" className="form-label">
            Block / प्रखंड
          </label>
          {availableBlocks.length > 0 ? (
            <select
              id="challenge-block"
              name="block"
              className="form-select"
              value={locationData.block || ""}
              onChange={(e) => updateAddress({ block: e.target.value })}
            >
              <option value="">-- Select Block / प्रखंड चुनें --</option>
              {availableBlocks.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          ) : (
            <input
              id="challenge-block"
              type="text"
              className="form-input"
              placeholder="e.g. Namkum, Murhu, Chas..."
              value={locationData.block || ""}
              onChange={(e) => updateAddress({ block: e.target.value })}
            />
          )}
        </div>

        {/* Village / Ward */}
        <div className="form-group">
          <label htmlFor="challenge-village" className="form-label">
            Village or Ward / गांव या वार्ड
          </label>
          <input
            id="challenge-village"
            type="text"
            className="form-input"
            placeholder="e.g. Ormanjhi village, Ward No. 12"
            value={locationData.village || ""}
            onChange={(e) => updateAddress({ village: e.target.value })}
          />
        </div>

        {/* Landmark / Specific Address */}
        <div className="form-group full-span">
          <label htmlFor="challenge-landmark" className="form-label">
            Nearby Landmark or Address / निकटतम पहचान चिह्न
          </label>
          <input
            id="challenge-landmark"
            type="text"
            className="form-input"
            placeholder="e.g. Near Panchayat Bhawan, Opposite Primary School, Main Market Road"
            value={locationData.address || ""}
            onChange={(e) => updateAddress({ address: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
