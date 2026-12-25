import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer
} from "recharts";

import { useState, useEffect } from "react";

import axios from "axios";

function Analytics() {

  // API KEY

  const API_KEY = "33320b087fb1891bcfaa8a58d382155d";

  // STATES

  const [location, setLocation] = useState("Mumbai");

  const [weatherData, setWeatherData] = useState([]);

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

      const highRisk = res.data.filter(
        (v) => v.riskLevel === "High"
      );

      setHighRiskCount(highRisk.length);

    }

    catch (error) {

      console.log(error);

    }

  };

  // AREA-WISE DISEASE CASES

  const diseaseCases = {

    Mumbai: [

      { disease: "Dengue", cases: 220 },

      { disease: "Malaria", cases: 140 },

      { disease: "Flu", cases: 260 },

      { disease: "Cholera", cases: 90 },

      { disease: "Typhoid", cases: 130 },

      { disease: "Heat Stroke", cases: 100 },

      { disease: "Viral Fever", cases: 300 }

    ],

    Pune: [

      { disease: "Dengue", cases: 120 },

      { disease: "Malaria", cases: 70 },

      { disease: "Flu", cases: 180 },

      { disease: "Cholera", cases: 40 },

      { disease: "Typhoid", cases: 80 },

      { disease: "Heat Stroke", cases: 50 },

      { disease: "Viral Fever", cases: 190 }

    ],

    Thane: [

      { disease: "Dengue", cases: 170 },

      { disease: "Malaria", cases: 110 },

      { disease: "Flu", cases: 210 },

      { disease: "Cholera", cases: 75 },

      { disease: "Typhoid", cases: 100 },

      { disease: "Heat Stroke", cases: 90 },

      { disease: "Viral Fever", cases: 240 }

    ],

    "Navi Mumbai": [

      { disease: "Dengue", cases: 140 },

      { disease: "Malaria", cases: 95 },

      { disease: "Flu", cases: 200 },

      { disease: "Cholera", cases: 60 },

      { disease: "Typhoid", cases: 90 },

      { disease: "Heat Stroke", cases: 70 },

      { disease: "Viral Fever", cases: 220 }

    ]

  };

  // HOSPITAL AVAILABILITY

  const hospitalAvailability = {

    Mumbai: [

      { name: "Available", value: 65 },

      { name: "Busy", value: 35 }

    ],

    Pune: [

      { name: "Available", value: 80 },

      { name: "Busy", value: 20 }

    ],

    Thane: [

      { name: "Available", value: 55 },

      { name: "Busy", value: 45 }

    ],

    "Navi Mumbai": [

      { name: "Available", value: 75 },

      { name: "Busy", value: 25 }

    ]

  };

  // WEATHER API

  useEffect(() => {

    const fetchWeather = async () => {

      try {

        const response = await axios.get(

          `https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${API_KEY}&units=metric`

        );

        const forecastList = response.data.list;

        const formattedData = forecastList
          .slice(0, 7)
          .map((item, index) => ({

            day: `Day ${index + 1}`,

            temp: item.main.temp

          }));

        setWeatherData(formattedData);

      }

      catch (error) {

        console.log(error);

      }

    };

    fetchWeather();

  }, [location]);

  // PIE COLORS

  const COLORS = ["#16a34a", "#ef4444"];

  return (

    <div className="p-8 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-10">

        <div>

          <h1 className="text-5xl font-bold text-gray-800">
            AI Healthcare Analytics
          </h1>

          <p className="text-gray-500 mt-2 text-lg">
            Smart Rural Healthcare Monitoring System
          </p>

        </div>

        <div className="bg-white p-5 rounded-2xl shadow-lg">

          <h2 className="text-blue-600 font-bold text-2xl">
            {highRiskCount}
          </h2>

          <p className="text-gray-500">
            High Risk Villages
          </p>

        </div>

      </div>

      {/* LIVE CARDS */}

      <div className="grid grid-cols-4 gap-6 mb-10">

        <div className="bg-red-500 text-white p-6 rounded-3xl shadow-2xl">

          <h2 className="text-5xl font-bold">
            {highRiskCount}
          </h2>

          <p className="mt-3 text-xl">
            High Risk Areas
          </p>

        </div>

        <div className="bg-green-500 text-white p-6 rounded-3xl shadow-2xl">

          <h2 className="text-5xl font-bold">
            {villages.length}
          </h2>

          <p className="mt-3 text-xl">
            Total Villages
          </p>

        </div>

        <div className="bg-blue-500 text-white p-6 rounded-3xl shadow-2xl">

          <h2 className="text-5xl font-bold">
            120
          </h2>

          <p className="mt-3 text-xl">
            Doctors Available
          </p>

        </div>

        <div className="bg-purple-500 text-white p-6 rounded-3xl shadow-2xl">

          <h2 className="text-5xl font-bold">
            56
          </h2>

          <p className="mt-3 text-xl">
            Hospitals Active
          </p>

        </div>

      </div>

      {/* LOCATION */}

      <div className="mb-8">

        <label className="block mb-3 font-bold text-xl">

          Select Area

        </label>

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border p-4 rounded-xl w-72 shadow-md"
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

      {/* CHARTS */}

      <div className="grid grid-cols-2 gap-8 mb-10">

        {/* BAR CHART */}

        <div className="bg-white p-6 rounded-3xl shadow-2xl">

          <h2 className="text-3xl font-bold mb-6">

            Disease Cases Analysis

          </h2>

          <ResponsiveContainer width="100%" height={350}>

            <BarChart data={diseaseCases[location]}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="disease" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="cases"
                fill="#2563eb"
                radius={[10, 10, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        {/* PIE CHART */}

        <div className="bg-white p-6 rounded-3xl shadow-2xl">

          <h2 className="text-3xl font-bold mb-6">

            Hospital Availability

          </h2>

          <ResponsiveContainer width="100%" height={350}>

            <PieChart>

              <Pie
                data={hospitalAvailability[location]}
                dataKey="value"
                outerRadius={120}
                label
              >

                {
                  hospitalAvailability[location].map(

                    (entry, index) => (

                      <Cell
                        key={index}
                        fill={COLORS[index]}
                      />

                    )

                  )
                }

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* WEATHER */}

      <div className="bg-white p-8 rounded-3xl shadow-2xl">

        <h2 className="text-3xl font-bold mb-6">

          Live Temperature Analytics

        </h2>

        <ResponsiveContainer width="100%" height={400}>

          <LineChart data={weatherData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="day" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="temp"
              stroke="#dc2626"
              strokeWidth={4}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}

export default Analytics;