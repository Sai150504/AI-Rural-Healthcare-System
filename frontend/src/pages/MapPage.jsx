import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

const healthcareLocations = [

  // HIGH RISK

  {
    id: 1,
    type: "Hospital",
    name: "KEM Hospital",
    city: "Mumbai",
    risk: "High",
    patients: 340,
    doctors: 28,
    position: [19.0176, 72.8562]
  },

  {
    id: 2,
    type: "Hospital",
    name: "Sassoon Hospital",
    city: "Pune",
    risk: "High",
    patients: 280,
    doctors: 20,
    position: [18.5195, 73.8553]
  },

  {
    id: 3,
    type: "Pharmacy",
    name: "Apollo Pharmacy",
    city: "Mumbai",
    risk: "High",
    patients: 150,
    doctors: 5,
    position: [19.0760, 72.8777]
  },

  // MEDIUM RISK

  {
    id: 4,
    type: "Hospital",
    name: "Lilavati Hospital",
    city: "Mumbai",
    risk: "Medium",
    patients: 170,
    doctors: 15,
    position: [19.0509, 72.8296]
  },

  {
    id: 5,
    type: "Hospital",
    name: "Ruby Hall Clinic",
    city: "Pune",
    risk: "Medium",
    patients: 140,
    doctors: 12,
    position: [18.5362, 73.8767]
  },

  {
    id: 6,
    type: "Pharmacy",
    name: "MedPlus",
    city: "Navi Mumbai",
    risk: "Medium",
    patients: 90,
    doctors: 4,
    position: [19.0330, 73.0297]
  },

  // SAFE

  {
    id: 7,
    type: "Hospital",
    name: "Jupiter Hospital",
    city: "Thane",
    risk: "Safe",
    patients: 70,
    doctors: 18,
    position: [19.2183, 72.9781]
  },

  {
    id: 8,
    type: "Hospital",
    name: "Fortis Hospital",
    city: "Mulund",
    risk: "Safe",
    patients: 65,
    doctors: 16,
    position: [19.1726, 72.9561]
  },

  {
    id: 9,
    type: "Pharmacy",
    name: "HealthFirst Pharmacy",
    city: "Kalyan",
    risk: "Safe",
    patients: 40,
    doctors: 2,
    position: [19.2403, 73.1305]
  },

  {
    id: 10,
    type: "Pharmacy",
    name: "CarePlus Pharmacy",
    city: "Andheri",
    risk: "Safe",
    patients: 55,
    doctors: 3,
    position: [19.1136, 72.8697]
  }

];

function getColor(risk) {

  if (risk === "High") return "#ff0000";

  if (risk === "Medium") return "#facc15";

  return "#22c55e";

}

function getRadius(risk) {

  if (risk === "High") return 30;

  if (risk === "Medium") return 22;

  return 16;

}

function MapPage() {

  const highRisk = healthcareLocations.filter(
    (item) => item.risk === "High"
  ).length;

  const mediumRisk = healthcareLocations.filter(
    (item) => item.risk === "Medium"
  ).length;

  const safeZones = healthcareLocations.filter(
    (item) => item.risk === "Safe"
  ).length;

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-10">

        <div>

          <h1 className="text-5xl font-bold text-gray-800">
            AI Healthcare Heatmap
          </h1>

          <p className="text-gray-500 mt-3 text-xl">
            Real-time rural healthcare monitoring system
          </p>

        </div>

        <div className="bg-white shadow-xl rounded-3xl p-6">

          <h2 className="text-2xl font-bold text-blue-600">
            Live AI Monitoring
          </h2>

          <p className="text-gray-500 mt-2">
            Heatmap analytics active
          </p>

        </div>

      </div>

      {/* ANALYTICS CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">

        {/* HIGH */}

        <div className="bg-red-500 text-white rounded-3xl p-8 shadow-2xl">

          <h2 className="text-6xl font-bold">
            {highRisk}
          </h2>

          <p className="text-2xl mt-4">
            High Risk Zones
          </p>

        </div>

        {/* MEDIUM */}

        <div className="bg-yellow-400 text-black rounded-3xl p-8 shadow-2xl">

          <h2 className="text-6xl font-bold">
            {mediumRisk}
          </h2>

          <p className="text-2xl mt-4">
            Medium Risk Zones
          </p>

        </div>

        {/* SAFE */}

        <div className="bg-green-500 text-white rounded-3xl p-8 shadow-2xl">

          <h2 className="text-6xl font-bold">
            {safeZones}
          </h2>

          <p className="text-2xl mt-4">
            Safe Healthcare Areas
          </p>

        </div>

      </div>

      {/* LEGEND */}

      <div className="bg-white rounded-3xl shadow-xl p-6 mb-8 flex gap-10">

        <div className="flex items-center gap-3">

          <div className="w-6 h-6 bg-red-500 rounded-full"></div>

          <p className="text-xl font-semibold">
            High Risk
          </p>

        </div>

        <div className="flex items-center gap-3">

          <div className="w-6 h-6 bg-yellow-400 rounded-full"></div>

          <p className="text-xl font-semibold">
            Medium Risk
          </p>

        </div>

        <div className="flex items-center gap-3">

          <div className="w-6 h-6 bg-green-500 rounded-full"></div>

          <p className="text-xl font-semibold">
            Safe Zone
          </p>

        </div>

      </div>

      {/* MAP */}

      <div className="bg-white p-5 rounded-3xl shadow-2xl">

        <MapContainer
          center={[19.1176, 72.9562]}
          zoom={7}
          style={{
            height: "700px",
            width: "100%",
            borderRadius: "25px"
          }}
        >

          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {

            healthcareLocations.map((location) => (

              <CircleMarker
                key={location.id}
                center={location.position}
                radius={getRadius(location.risk)}
                pathOptions={{
                  color: getColor(location.risk),
                  fillColor: getColor(location.risk),
                  fillOpacity: 0.6
                }}
              >

                <Popup>

                  <div className="p-2">

                    <h2 className="text-2xl font-bold mb-3">
                      {location.name}
                    </h2>

                    <p className="text-lg mb-2">
                      📍 {location.city}
                    </p>

                    <p className="text-lg mb-2">
                      🏥 Type: {location.type}
                    </p>

                    <p className="text-lg mb-2">
                      ⚠️ Risk: {location.risk}
                    </p>

                    <p className="text-lg mb-2">
                      👨‍⚕️ Doctors: {location.doctors}
                    </p>

                    <p className="text-lg mb-2">
                      🧑 Patients: {location.patients}
                    </p>

                    <div
                      className={`mt-4 p-3 rounded-xl text-white font-bold text-center ${
                        location.risk === "High"
                          ? "bg-red-500"
                          : location.risk === "Medium"
                          ? "bg-yellow-500"
                          : "bg-green-500"
                      }`}
                    >

                      {
                        location.risk === "High"
                          ? "Emergency Attention Required"
                          : location.risk === "Medium"
                          ? "Monitor Carefully"
                          : "Healthcare Stable"
                      }

                    </div>

                  </div>

                </Popup>

              </CircleMarker>

            ))

          }

        </MapContainer>

      </div>

    </div>

  );
}

export default MapPage;