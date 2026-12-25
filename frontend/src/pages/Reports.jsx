import { useState } from "react";

function Reports() {

  // REPORT DATA

  const reportsData = {

    Mumbai: {

      population: "2.1 Crore",

      highRiskAreas: 12,

      totalHospitals: 85,

      availableDoctors: 420,

      availableAmbulances: 140,

      medicineStock: "Good",

      topDisease: "Viral Fever",

      emergencyLevel: "High"

    },

    Pune: {

      population: "75 Lakh",

      highRiskAreas: 6,

      totalHospitals: 52,

      availableDoctors: 240,

      availableAmbulances: 80,

      medicineStock: "Moderate",

      topDisease: "Dengue",

      emergencyLevel: "Medium"

    },

    Thane: {

      population: "1.1 Crore",

      highRiskAreas: 8,

      totalHospitals: 64,

      availableDoctors: 310,

      availableAmbulances: 95,

      medicineStock: "Good",

      topDisease: "Malaria",

      emergencyLevel: "High"

    },

    "Navi Mumbai": {

      population: "45 Lakh",

      highRiskAreas: 4,

      totalHospitals: 48,

      availableDoctors: 190,

      availableAmbulances: 70,

      medicineStock: "Excellent",

      topDisease: "Flu",

      emergencyLevel: "Low"

    }

  };

  // SELECTED AREA

  const [selectedArea, setSelectedArea] = useState("Mumbai");

  const currentReport = reportsData[selectedArea];

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-5xl font-bold mb-10">
        Smart Healthcare Reports Dashboard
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

      {/* REPORT CARDS */}

      <div className="grid grid-cols-2 gap-8">

        {/* POPULATION */}

        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-3xl font-bold mb-5">
            👥 Population
          </h2>

          <p className="text-4xl font-bold text-blue-600">
            {currentReport.population}
          </p>

        </div>

        {/* HIGH RISK AREAS */}

        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-3xl font-bold mb-5">
            🚨 High Risk Areas
          </h2>

          <p className="text-4xl font-bold text-red-600">
            {currentReport.highRiskAreas}
          </p>

        </div>

        {/* HOSPITALS */}

        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-3xl font-bold mb-5">
            🏥 Total Hospitals
          </h2>

          <p className="text-4xl font-bold text-green-600">
            {currentReport.totalHospitals}
          </p>

        </div>

        {/* DOCTORS */}

        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-3xl font-bold mb-5">
            🩺 Available Doctors
          </h2>

          <p className="text-4xl font-bold text-blue-500">
            {currentReport.availableDoctors}
          </p>

        </div>

        {/* AMBULANCES */}

        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-3xl font-bold mb-5">
            🚑 Ambulances Available
          </h2>

          <p className="text-4xl font-bold text-orange-500">
            {currentReport.availableAmbulances}
          </p>

        </div>

        {/* MEDICINE STOCK */}

        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-3xl font-bold mb-5">
            💊 Medicine Stock
          </h2>

          <p className="text-4xl font-bold text-purple-600">
            {currentReport.medicineStock}
          </p>

        </div>

        {/* TOP DISEASE */}

        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-3xl font-bold mb-5">
            🦠 Top Disease
          </h2>

          <p className="text-4xl font-bold text-red-500">
            {currentReport.topDisease}
          </p>

        </div>

        {/* EMERGENCY LEVEL */}

        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-3xl font-bold mb-5">
            ⚠ Emergency Level
          </h2>

          <p
            className={`text-4xl font-bold ${
              currentReport.emergencyLevel === "High"
                ? "text-red-600"
                : currentReport.emergencyLevel === "Medium"
                ? "text-yellow-500"
                : "text-green-600"
            }`}
          >

            {currentReport.emergencyLevel}

          </p>

        </div>

      </div>

      {/* FINAL SUMMARY */}

      <div className="mt-12 bg-white shadow-xl rounded-2xl p-10">

        <h2 className="text-4xl font-bold mb-6">
          📋 Healthcare Summary Report
        </h2>

        <p className="text-xl leading-10">

          The healthcare monitoring system for
          <span className="font-bold">
            {" "}
            {selectedArea}
          </span>
          {" "}shows that the top spreading disease is
          <span className="font-bold text-red-500">
            {" "}
            {currentReport.topDisease}
          </span>.
          The emergency level is currently
          <span className="font-bold">
            {" "}
            {currentReport.emergencyLevel}
          </span>.
          A total of
          <span className="font-bold">
            {" "}
            {currentReport.totalHospitals}
          </span>
          {" "}hospitals and
          <span className="font-bold">
            {" "}
            {currentReport.availableDoctors}
          </span>
          {" "}doctors are available for healthcare services.

        </p>

      </div>

    </div>

  );
}

export default Reports;