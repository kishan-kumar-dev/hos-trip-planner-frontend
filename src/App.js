import { MapContainer, TileLayer, Polyline } from "react-leaflet";
import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    current: "",
    pickup: "",
    dropoff: "",
    cycle_used: ""
  });

  const [route, setRoute] = useState([]);
  const [result, setResult] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ---------- SAFE GEOCODING ----------
  const geocode = async (place) => {
    if (!place || place.trim() === "") {
      throw new Error("Location cannot be empty");
    }

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        place
      )}`,
      {
        headers: {
          "User-Agent": "hos-trip-planner/1.0"
        }
      }
    );

    const data = await res.json();

    if (!data || data.length === 0) {
      throw new Error(`Location not found: ${place}`);
    }

    return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
  };

  // ---------- SUBMIT ----------
  const submit = async () => {
    try {
      const start = await geocode(form.current);
      const pickup = await geocode(form.pickup);
      const end = await geocode(form.dropoff);

      // ---------- ROUTING ----------
      const routeRes = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${pickup[1]},${pickup[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`
      );

      const routeData = await routeRes.json();

      if (!routeData.routes || routeData.routes.length === 0) {
        throw new Error("Route not found");
      }

      const coords = routeData.routes[0].geometry.coordinates.map(
        ([lng, lat]) => [lat, lng]
      );

      const miles = parseFloat(
        routeData.routes[0].distance / 1609.34
      ).toFixed(2);

      setRoute(coords);

      // ---------- BACKEND ----------
      const res = await fetch(
        `${process.env.REACT_APP_API_BASE_URL}/api/calculate/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            current: form.current,
            pickup: form.pickup,
            dropoff: form.dropoff,
            miles,
            cycle_used: Number(form.cycle_used)
          })
        }
      );

      const data = await res.json();
      setResult({ ...data, miles });

    } catch (err) {
      alert(err.message);
    }
  };

  // ---------- ELD LOG ----------
  const renderELDLogs = () => {
    if (!result) return null;

    const driving = result.driving_hours;
    const onDuty = 2; // pickup + dropoff
    const totalUsed = driving + onDuty;
    const offDuty = Math.max(0, 24 - totalUsed);

    return (
      <div style={{ marginTop: 30 }}>
        <h3>ELD Daily Log (24 Hours)</h3>

        <div style={{ display: "flex", height: 30, border: "1px solid #000" }}>
          <div
            style={{
              width: `${(driving / 24) * 100}%`,
              background: "#4a90e2"
            }}
            title="Driving"
          />
          <div
            style={{
              width: `${(onDuty / 24) * 100}%`,
              background: "#7ed321"
            }}
            title="On Duty"
          />
          <div
            style={{
              width: `${(offDuty / 24) * 100}%`,
              background: "#eee"
            }}
            title="Off Duty"
          />
        </div>

        <p style={{ fontSize: 14 }}>
          🟦 Driving: {driving} hrs | 🟩 On Duty: {onDuty} hrs | ⬜ Off Duty:{" "}
          {offDuty} hrs
        </p>
      </div>
    );
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* LEFT PANEL */}
      <div style={{ width: "40%", padding: 20 }}>
        <h2>Trip Planner</h2>

        <input
          name="current"
          placeholder="Current location"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="pickup"
          placeholder="Pickup location"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="dropoff"
          placeholder="Dropoff location"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="cycle_used"
          type="number"
          placeholder="Cycle used (hours)"
          onChange={handleChange}
        />
        <br /><br />

        <button onClick={submit}>Calculate Trip</button>

        {result && (
          <pre style={{ marginTop: 20 }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        )}

        {renderELDLogs()}
      </div>

      {/* MAP */}
      <MapContainer
        center={[39, -98]}
        zoom={4}
        style={{ width: "60%", height: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {route.length > 0 && <Polyline positions={route} />}
      </MapContainer>
    </div>
  );
}

export default App;
