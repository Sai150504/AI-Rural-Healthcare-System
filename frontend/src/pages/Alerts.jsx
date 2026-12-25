import { useState } from "react";

function Alerts() {

  // SELECTED LOCATION

  const [selectedArea, setSelectedArea] = useState("Mumbai");

  // ALERT DATA

  const alertsData = {

    Mumbai: [

      {
        id: 1,
        disease: "Dengue Outbreak",
        risk: "Very High",
        cases: 220,
        hospital: "KEM Hospital",
        color: "bg-red-100 border-red-500 text-red-700"
      },

      {
        id: 2,
        disease: "Malaria Infection",
        risk: "High",
        cases: 140,
        hospital: "Lilavati Hospital",
        color: "bg-orange-100 border-orange-500 text-orange-700"
      },

      {
        id: 3,
        disease: "Seasonal Flu",
        risk: "Medium",
        cases: 260,
        hospital: "Nanavati Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 4,
        disease: "Cholera Risk",
        risk: "Medium",
        cases: 90,
        hospital: "Global Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 5,
        disease: "Typhoid Cases",
        risk: "High",
        cases: 130,
        hospital: "Apollo Hospital",
        color: "bg-orange-100 border-orange-500 text-orange-700"
      },

      {
        id: 6,
        disease: "Heat Stroke Alert",
        risk: "High",
        cases: 100,
        hospital: "Fortis Hospital",
        color: "bg-red-100 border-red-500 text-red-700"
      },

      {
        id: 7,
        disease: "Viral Fever",
        risk: "Very High",
        cases: 300,
        hospital: "Wockhardt Hospital",
        color: "bg-red-100 border-red-500 text-red-700"
      }

    ],

    Pune: [

      {
        id: 1,
        disease: "Dengue Outbreak",
        risk: "High",
        cases: 120,
        hospital: "Ruby Hall Clinic",
        color: "bg-orange-100 border-orange-500 text-orange-700"
      },

      {
        id: 2,
        disease: "Malaria Infection",
        risk: "Medium",
        cases: 70,
        hospital: "Sassoon Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 3,
        disease: "Seasonal Flu",
        risk: "Medium",
        cases: 180,
        hospital: "Jehangir Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 4,
        disease: "Cholera Risk",
        risk: "Low",
        cases: 40,
        hospital: "Noble Hospital",
        color: "bg-green-100 border-green-500 text-green-700"
      },

      {
        id: 5,
        disease: "Typhoid Cases",
        risk: "Medium",
        cases: 80,
        hospital: "Aditya Birla Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 6,
        disease: "Heat Stroke Alert",
        risk: "Low",
        cases: 50,
        hospital: "Ruby Hall Clinic",
        color: "bg-green-100 border-green-500 text-green-700"
      },

      {
        id: 7,
        disease: "Viral Fever",
        risk: "High",
        cases: 190,
        hospital: "Sancheti Hospital",
        color: "bg-orange-100 border-orange-500 text-orange-700"
      }

    ],

    Thane: [

      {
        id: 1,
        disease: "Dengue Outbreak",
        risk: "High",
        cases: 170,
        hospital: "Jupiter Hospital",
        color: "bg-orange-100 border-orange-500 text-orange-700"
      },

      {
        id: 2,
        disease: "Malaria Infection",
        risk: "High",
        cases: 110,
        hospital: "Bethany Hospital",
        color: "bg-orange-100 border-orange-500 text-orange-700"
      },

      {
        id: 3,
        disease: "Seasonal Flu",
        risk: "Medium",
        cases: 210,
        hospital: "Hiranandani Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 4,
        disease: "Cholera Risk",
        risk: "Medium",
        cases: 75,
        hospital: "Jupiter Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 5,
        disease: "Typhoid Cases",
        risk: "Medium",
        cases: 100,
        hospital: "Currae Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 6,
        disease: "Heat Stroke Alert",
        risk: "High",
        cases: 90,
        hospital: "Horizon Hospital",
        color: "bg-orange-100 border-orange-500 text-orange-700"
      },

      {
        id: 7,
        disease: "Viral Fever",
        risk: "Very High",
        cases: 240,
        hospital: "Jupiter Hospital",
        color: "bg-red-100 border-red-500 text-red-700"
      }

    ],

    "Navi Mumbai": [

      {
        id: 1,
        disease: "Dengue Outbreak",
        risk: "Medium",
        cases: 140,
        hospital: "Apollo Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 2,
        disease: "Malaria Infection",
        risk: "Medium",
        cases: 95,
        hospital: "MGM Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 3,
        disease: "Seasonal Flu",
        risk: "Medium",
        cases: 200,
        hospital: "Reliance Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 4,
        disease: "Cholera Risk",
        risk: "Low",
        cases: 60,
        hospital: "Apollo Hospital",
        color: "bg-green-100 border-green-500 text-green-700"
      },

      {
        id: 5,
        disease: "Typhoid Cases",
        risk: "Medium",
        cases: 90,
        hospital: "Fortis Hospital",
        color: "bg-yellow-100 border-yellow-500 text-yellow-700"
      },

      {
        id: 6,
        disease: "Heat Stroke Alert",
        risk: "Low",
        cases: 70,
        hospital: "MGM Hospital",
        color: "bg-green-100 border-green-500 text-green-700"
      },

      {
        id: 7,
        disease: "Viral Fever",
        risk: "High",
        cases: 220,
        hospital: "Apollo Hospital",
        color: "bg-orange-100 border-orange-500 text-orange-700"
      }

    ]

  };

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-10">
        Smart Emergency Alerts Dashboard
      </h1>

      {/* AREA SELECTOR */}

      <div className="mb-10">

        <label className="block text-2xl font-bold mb-4">
          Select Area
        </label>

        <select
          value={selectedArea}
          onChange={(e) => setSelectedArea(e.target.value)}
          className="border p-4 rounded-xl w-80 text-lg"
        >

          <option value="Mumbai">
            Mumbai
          </option>

          <option value="Pune">
            Pune
          </option>

          <option value="Thane">
            Thane
          </option>

          <option value="Navi Mumbai">
            Navi Mumbai
          </option>

        </select>

      </div>

      {/* ALERT LIST */}

      <div className="grid grid-cols-2 gap-8">

        {alertsData[selectedArea].map((alert) => (

          <div
            key={alert.id}
            className={`border-4 rounded-2xl p-6 shadow-xl ${alert.color}`}
          >

            <h2 className="text-3xl font-bold mb-4">
              🚨 {alert.disease}
            </h2>

            <p className="text-lg mb-2">

              ⚠ Risk Level:
              <span className="font-bold">
                {" "}
                {alert.risk}
              </span>

            </p>

            <p className="text-lg mb-2">

              📊 Cases:
              <span className="font-bold">
                {" "}
                {alert.cases}
              </span>

            </p>

            <p className="text-lg mb-5">

              🏥 Recommended Hospital:
              <span className="font-bold">
                {" "}
                {alert.hospital}
              </span>

            </p>

            {/* EMERGENCY CONTACTS */}

            <div className="bg-white p-4 rounded-xl">

              <h3 className="text-xl font-bold mb-3">
                Emergency Contacts
              </h3>

              <ul className="space-y-2">

                <li>
                  🚑 Ambulance: 108
                </li>

                <li>
                  👮 Police: 100
                </li>

                <li>
                  ☎ Health Helpline: 104
                </li>

              </ul>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Alerts;