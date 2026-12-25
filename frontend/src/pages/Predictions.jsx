import { useState, useEffect } from "react";
import axios from "axios";
import EmergencyAlert from "../components/EmergencyAlert";

function Predictions() {

  // WEATHER API KEY

  const API_KEY = "33320b087fb1891bcfaa8a58d382155d";

  // STATES

  const [location, setLocation] = useState("");
  const [manualLocation, setManualLocation] = useState("");

  const [temperature, setTemperature] = useState("");
  const [weather, setWeather] = useState("");

  const [humidity, setHumidity] = useState("");

  const [rainfall, setRainfall] = useState("");

  const [prediction, setPrediction] = useState("");
  const [disease, setDisease] = useState("");

  const [doctor, setDoctor] = useState("");
  const [hospital, setHospital] = useState("");

  const [medicines, setMedicines] = useState([]);
  const [precautions, setPrecautions] = useState([]);

  const [confidence, setConfidence] = useState("");

  // LIVE LOCATION DETECTION

  useEffect(() => {

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {

          const response = await axios.get(

            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`

          );

          setLocation(response.data.name);

          setTemperature(response.data.main.temp);

          setHumidity(response.data.main.humidity);

          setWeather(response.data.weather[0].main);

        }

        catch (error) {

          console.log(error);

        }

      },

      (error) => {

        console.log(error);

      }

    );

  }, []);

  // MANUAL LOCATION WEATHER FETCH

  const fetchManualWeather = async () => {

    if (!manualLocation) return;

    try {

      const response = await axios.get(

        `https://api.openweathermap.org/data/2.5/weather?q=${manualLocation}&appid=${API_KEY}&units=metric`

      );

      setLocation(response.data.name);

      setTemperature(response.data.main.temp);

      setHumidity(response.data.main.humidity);

      setWeather(response.data.weather[0].main);

    }

    catch (error) {

      console.log(error);

      alert("Location not found");
    }
  };

  // AI PREDICTION USING FLASK MODEL

  const handlePrediction = async () => {

    try {

      const res = await axios.post(

        "http://127.0.0.1:5001/predict",

        {

          temperature: Number(temperature),

          humidity: Number(humidity),

          rainfall: Number(rainfall)

        }

      );

      const aiPrediction = res.data.prediction;

      setConfidence(res.data.confidence);

      // DENGUE

      if (aiPrediction === "Dengue") {

        setPrediction("🔴 Very High Risk");

        setDisease("🦟 Dengue Outbreak");

        setDoctor("🩺 Infectious Disease Specialist");

        setHospital(`🏥 Nearby Government Hospital in ${location}`);

        setMedicines([
          "Paracetamol",
          "ORS",
          "Papaya Leaf Extract",
          "Dolo 650"
        ]);

        setPrecautions([
          "Avoid stagnant water",
          "Use mosquito repellents",
          "Wear full sleeves",
          "Drink clean water"
        ]);
      }

      // MALARIA

      else if (aiPrediction === "Malaria") {

        setPrediction("🟠 High Risk");

        setDisease("🦠 Malaria Infection");

        setDoctor("🩺 Fever Specialist");

        setHospital(`🏥 Nearby Healthcare Center in ${location}`);

        setMedicines([
          "Chloroquine",
          "Paracetamol",
          "Mosquito Repellent"
        ]);

        setPrecautions([
          "Use mosquito nets",
          "Keep surroundings clean",
          "Avoid dirty water"
        ]);
      }

      // FLU

      else if (aiPrediction === "Flu") {

        setPrediction("🟡 Medium Risk");

        setDisease("🤧 Seasonal Flu");

        setDoctor("🩺 ENT Specialist");

        setHospital(`🏥 Nearby Clinic in ${location}`);

        setMedicines([
          "Paracetamol",
          "Antihistamines",
          "Vitamin C"
        ]);

        setPrecautions([
          "Drink warm water",
          "Take proper rest",
          "Avoid cold foods"
        ]);
      }

      // SAFE

      else {

        setPrediction("🟢 Low Risk");

        setDisease("✅ No Major Disease Detected");

        setDoctor("🩺 General Health Checkup");

        setHospital(`🏥 Nearby Primary Healthcare Center`);

        setMedicines([
          "Multivitamins"
        ]);

        setPrecautions([
          "Maintain hygiene",
          "Stay healthy",
          "Exercise daily"
        ]);
      }

    }

    catch (error) {

      console.log(error);

      alert("AI Prediction Failed");

    }

  };

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-5xl font-bold mb-10">
        Smart AI Disease Prediction
      </h1>

      <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-4xl">

        {/* LIVE WEATHER */}

        <div className="bg-blue-100 p-6 rounded-2xl mb-8">

          <h2 className="text-3xl font-bold mb-4">
            📍 Live Weather Detection
          </h2>

          <p className="text-lg mb-2">
            📌 Location: {location}
          </p>

          <p className="text-lg mb-2">
            🌡 Temperature: {temperature} °C
          </p>

          <p className="text-lg mb-2">
            💧 Humidity: {humidity}%
          </p>

          <p className="text-lg">
            ☁ Weather: {weather}
          </p>

        </div>

        {/* MANUAL LOCATION */}

        <div className="mb-8">

          <label className="block text-xl font-bold mb-3">
            Manual Location (Optional)
          </label>

          <div className="flex gap-4">

            <input
              type="text"
              value={manualLocation}
              onChange={(e) =>
                setManualLocation(e.target.value)
              }
              className="border p-4 rounded-xl w-full"
              placeholder="Enter city"
            />

            <button
              onClick={fetchManualWeather}
              className="bg-green-600 hover:bg-green-700 text-white px-6 rounded-xl"
            >
              Detect
            </button>

          </div>

        </div>

        {/* RAINFALL */}

        <div className="mb-8">

          <label className="block text-xl font-bold mb-3">
            Rainfall (mm)
          </label>

          <input
            type="number"
            value={rainfall}
            onChange={(e) =>
              setRainfall(e.target.value)
            }
            className="border p-4 rounded-xl w-full"
            placeholder="Enter rainfall"
          />

        </div>

        {/* BUTTON */}

        <button
          onClick={handlePrediction}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-xl font-bold"
        >

          Predict Disease

        </button>

        {/* RESULTS */}

        {prediction && (

          <div className="mt-10 bg-gray-100 p-8 rounded-2xl">

            <h2 className="text-4xl font-bold mb-6">
              Prediction Result
            </h2>

            <p className="text-2xl mb-4">
              {prediction}
            </p>

            <p className="text-2xl mb-4">
              {disease}
            </p>

            <p className="text-xl mb-4">
              🤖 AI Confidence: {confidence}%
            </p>

            <p className="text-xl mb-4">
              {doctor}
            </p>

            <p className="text-xl mb-6">
              {hospital}
            </p>

            {/* MEDICINES */}

            <div className="mb-8">

              <h3 className="text-2xl font-bold mb-4">
                💊 Suggested Medicines
              </h3>

              <ul className="list-disc ml-8 text-lg">

                {medicines.map((medicine, index) => (

                  <li key={index}>
                    {medicine}
                  </li>

                ))}

              </ul>

            </div>

            {/* PRECAUTIONS */}

            <div>

              <h3 className="text-2xl font-bold mb-4">
                🛡 Precautions
              </h3>

              <ul className="list-disc ml-8 text-lg">

                {precautions.map((item, index) => (

                  <li key={index}>
                    {item}
                  </li>

                ))}

              </ul>

            </div>

            {/* ALERT */}

            <div className="mt-8">

              <EmergencyAlert
                prediction={prediction}
                disease={disease}
                hospital={hospital}
              />

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default Predictions;