import axios from "axios";

import { useEffect, useState } from "react";

import {
  FaHospital,
  FaUserMd,
  FaMapMarkedAlt,
  FaBell,
  FaChartLine,
  FaHeartbeat
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  // LIVE DATABASE STATES

  const [villages, setVillages] = useState([]);

  const [highRiskCount, setHighRiskCount] = useState(0);

  // FETCH VILLAGES FROM DATABASE

  useEffect(() => {
    fetchVillages();
  }, []);

  const fetchVillages = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/villages"
      );

      setVillages(res.data);

      // FILTER HIGH RISK

      const highRisk = res.data.filter(
        (v) => v.riskLevel === "High"
      );

      setHighRiskCount(highRisk.length);

    } catch (error) {
      console.log(error);
    }

  };

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* TOP HEADER */}

      <div className="flex justify-between items-center mb-10">

        <div>

          <h1 className="text-5xl font-bold text-gray-800">
            AI Rural Healthcare Dashboard
          </h1>

          <p className="text-gray-500 mt-2 text-lg">
            Welcome back, {user?.name}
          </p>

        </div>

        <div className="bg-white shadow-lg px-6 py-4 rounded-2xl">

          <h2 className="font-bold text-xl text-blue-600">
            Smart Monitoring Active
          </h2>

          <p className="text-gray-500">
            Live healthcare analytics running
          </p>

        </div>

      </div>

      {/* TOP STATS */}

      <div className="grid grid-cols-3 gap-8 mb-10">

        {/* HIGH RISK */}

        <div
          onClick={() => navigate("/analytics")}
          className="bg-gradient-to-r from-red-500 to-red-600 text-white p-8 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
        >

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-5xl font-bold">
                {highRiskCount}
              </h2>

              <p className="text-2xl mt-3">
                High Risk Villages
              </p>

            </div>

            <FaHeartbeat size={70} />

          </div>

        </div>

        {/* HOSPITALS */}

        <div
          onClick={() => navigate("/hospitals")}
          className="bg-gradient-to-r from-green-500 to-green-600 text-white p-8 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
        >

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-5xl font-bold">
                56
              </h2>

              <p className="text-2xl mt-3">
                Hospitals Available
              </p>

            </div>

            <FaHospital size={70} />

          </div>

        </div>

        {/* DOCTORS */}

        <div
          onClick={() => navigate("/doctors")}
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-8 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
        >

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-5xl font-bold">
                120
              </h2>

              <p className="text-2xl mt-3">
                Doctors Available
              </p>

            </div>

            <FaUserMd size={70} />

          </div>

        </div>

      </div>

      {/* QUICK ACTIONS */}

      <div className="grid grid-cols-4 gap-6 mb-10">

        {/* MAP */}

        <div
          onClick={() => navigate("/map")}
          className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
        >

          <FaMapMarkedAlt
            className="text-blue-500 mb-4"
            size={40}
          />

          <h2 className="text-2xl font-bold">
            Healthcare Map
          </h2>

          <p className="text-gray-500 mt-3">
            View nearby hospitals
          </p>

        </div>

        {/* ALERTS */}

        <div
          onClick={() => navigate("/alerts")}
          className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
        >

          <FaBell
            className="text-red-500 mb-4"
            size={40}
          />

          <h2 className="text-2xl font-bold">
            Emergency Alerts
          </h2>

          <p className="text-gray-500 mt-3">
            View live emergency alerts
          </p>

        </div>

        {/* ANALYTICS */}

        <div
          onClick={() => navigate("/analytics")}
          className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
        >

          <FaChartLine
            className="text-green-500 mb-4"
            size={40}
          />

          <h2 className="text-2xl font-bold">
            Disease Analytics
          </h2>

          <p className="text-gray-500 mt-3">
            Analyze disease growth
          </p>

        </div>

        {/* PREDICTION */}

        <div
          onClick={() => navigate("/predictions")}
          className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
        >

          <FaHeartbeat
            className="text-pink-500 mb-4"
            size={40}
          />

          <h2 className="text-2xl font-bold">
            AI Prediction
          </h2>

          <p className="text-gray-500 mt-3">
            Predict health risks
          </p>

        </div>

      </div>

      {/* LOWER SECTION */}

      <div className="grid grid-cols-2 gap-8">

        {/* HEALTH STATUS */}

        <div className="bg-white p-8 rounded-3xl shadow-2xl">

          <h2 className="text-4xl font-bold mb-8">
            Live Healthcare Status
          </h2>

          <div className="space-y-6">

            <div className="flex justify-between bg-gray-100 p-5 rounded-2xl">

              <span className="font-semibold text-xl">
                Dengue Cases
              </span>

              <span className="text-red-500 font-bold text-xl">
                High
              </span>

            </div>

            <div className="flex justify-between bg-gray-100 p-5 rounded-2xl">

              <span className="font-semibold text-xl">
                Malaria Cases
              </span>

              <span className="text-yellow-500 font-bold text-xl">
                Medium
              </span>

            </div>

            <div className="flex justify-between bg-gray-100 p-5 rounded-2xl">

              <span className="font-semibold text-xl">
                Water Quality
              </span>

              <span className="text-green-500 font-bold text-xl">
                Safe
              </span>

            </div>

          </div>

        </div>

        {/* ENVIRONMENT */}

        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-8 rounded-3xl shadow-2xl">

          <h2 className="text-4xl font-bold mb-8">
            Live Environment
          </h2>

          <div className="space-y-6 text-2xl">

            <p>
              🌡 Temperature: 32°C
            </p>

            <p>
              💧 Humidity: 78%
            </p>

            <p>
              ☁ Weather: Haze
            </p>

            <p>
              🌧 Rainfall Risk: Medium
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;