import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",

  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",

  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function ChangeMapView({ location }) {
  const map = useMap();

  if (location) {
    map.setView(location, 15);
  }

  return null;
}

function StudentMap({ students, selectedLocation }) {
  const defaultLocation = [14.5995, 120.9842];

  return (
    <div className="h-[500px] w-100">
      <MapContainer
        center={defaultLocation}
        zoom={12}
        scrollWheelZoom={true}
        className="h-100 w-100"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ChangeMapView location={selectedLocation} />

        {students.map((student) => (
          <Marker
            key={student.id}
            position={[
              student.latitude,
              student.longitude,
            ]}
          >
            <Popup>
              <div style={{ minWidth: "220px" }}>
                <h6 className="fw-bold">
                  {student.firstname} {student.lastname}
                </h6>

                <p className="mb-1">
                  <strong>Course:</strong>{" "}
                  {student.course}
                </p>

                <p className="mb-1">
                  <strong>Email:</strong>{" "}
                  {student.email}
                </p>

                <p className="mb-1">
                  <strong>Address:</strong>{" "}
                  {student.address}
                </p>

                <small className="text-secondary">
                  {student.latitude.toFixed(5)},{" "}
                  {student.longitude.toFixed(5)}
                </small>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default StudentMap;