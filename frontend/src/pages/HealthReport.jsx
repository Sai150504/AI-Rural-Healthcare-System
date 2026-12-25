import axios from "axios";
import { useState } from "react";

function HealthReport() {

  const [formData, setFormData] = useState({

    name: "",

    village: "",

    symptoms: "",

    waterIssue: "",

    sanitation: "",

    emergency: "",

    image: null

  });

  // HANDLE INPUT CHANGE

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };

  // HANDLE IMAGE CHANGE

  const handleImageChange = (e) => {

    setFormData({

      ...formData,

      image: e.target.files[0]

    });

  };

  // SUBMIT REPORT

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = new FormData();

      data.append("name", formData.name);

      data.append("village", formData.village);

      data.append("symptoms", formData.symptoms);

      data.append("waterIssue", formData.waterIssue);

      data.append("sanitation", formData.sanitation);

      data.append("emergency", formData.emergency);

      data.append("image", formData.image);

      await axios.post(

        "http://localhost:5000/api/healthreports",

        data,

        {

          headers: {

            "Content-Type": "multipart/form-data"

          }

        }

      );

      alert("Health report submitted successfully!");

      // CLEAR FORM

      setFormData({

        name: "",

        village: "",

        symptoms: "",

        waterIssue: "",

        sanitation: "",

        emergency: "",

        image: null

      });

    } catch (error) {

      console.log(error);

      alert("Failed to submit report");

    }

  };

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-5xl font-bold mb-10">

        Citizen Health Reporting

      </h1>

      <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-4xl">

        <form onSubmit={handleSubmit}>

          {/* NAME */}

          <div className="mb-6">

            <label className="block text-xl font-bold mb-3">

              Full Name

            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              placeholder="Enter your name"
              onChange={handleChange}
              className="w-full border p-4 rounded-2xl"
              required
            />

          </div>

          {/* VILLAGE */}

          <div className="mb-6">

            <label className="block text-xl font-bold mb-3">

              Village Name

            </label>

            <input
              type="text"
              name="village"
              value={formData.village}
              placeholder="Enter village"
              onChange={handleChange}
              className="w-full border p-4 rounded-2xl"
              required
            />

          </div>

          {/* SYMPTOMS */}

          <div className="mb-6">

            <label className="block text-xl font-bold mb-3">

              Symptoms

            </label>

            <textarea
              name="symptoms"
              value={formData.symptoms}
              placeholder="Fever, cough, headache..."
              onChange={handleChange}
              className="w-full border p-4 rounded-2xl h-32"
            />

          </div>

          {/* WATER ISSUE */}

          <div className="mb-6">

            <label className="block text-xl font-bold mb-3">

              Water Contamination Issue

            </label>

            <textarea
              name="waterIssue"
              value={formData.waterIssue}
              placeholder="Describe water issue..."
              onChange={handleChange}
              className="w-full border p-4 rounded-2xl h-28"
            />

          </div>

          {/* SANITATION */}

          <div className="mb-6">

            <label className="block text-xl font-bold mb-3">

              Sanitation Problem

            </label>

            <textarea
              name="sanitation"
              value={formData.sanitation}
              placeholder="Garbage, drainage issue..."
              onChange={handleChange}
              className="w-full border p-4 rounded-2xl h-28"
            />

          </div>

          {/* EMERGENCY */}

          <div className="mb-6">

            <label className="block text-xl font-bold mb-3">

              Emergency Situation

            </label>

            <textarea
              name="emergency"
              value={formData.emergency}
              placeholder="Describe emergency..."
              onChange={handleChange}
              className="w-full border p-4 rounded-2xl h-28"
            />

          </div>

          {/* IMAGE */}

          <div className="mb-8">

            <label className="block text-xl font-bold mb-3">

              Upload Image

            </label>

            <input
              type="file"
              onChange={handleImageChange}
              className="w-full border p-4 rounded-2xl bg-white"
            />

          </div>

          {/* BUTTON */}

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl text-xl font-bold transition-all duration-300"
          >

            Submit Report

          </button>

        </form>

      </div>

    </div>

  );

}

export default HealthReport;