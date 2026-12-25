import { useState } from "react";

function MedicineInventory() {

  const [search, setSearch] = useState("");

  const [medicines] = useState([

    {
      name: "Paracetamol",
      stock: 120,
      demand: "High",
      status: "Safe",
      category: "Fever"
    },

    {
      name: "ORS",
      stock: 25,
      demand: "Very High",
      status: "Low Stock",
      category: "Dehydration"
    },

    {
      name: "Dolo 650",
      stock: 45,
      demand: "Medium",
      status: "Warning",
      category: "Fever"
    },

    {
      name: "Insulin",
      stock: 15,
      demand: "High",
      status: "Critical",
      category: "Diabetes"
    },

    {
      name: "Azithromycin",
      stock: 90,
      demand: "Medium",
      status: "Safe",
      category: "Antibiotic"
    },

    {
      name: "Amoxicillin",
      stock: 60,
      demand: "High",
      status: "Warning",
      category: "Antibiotic"
    },

    {
      name: "Cetirizine",
      stock: 140,
      demand: "Low",
      status: "Safe",
      category: "Allergy"
    },

    {
      name: "Ibuprofen",
      stock: 50,
      demand: "Medium",
      status: "Warning",
      category: "Painkiller"
    },

    {
      name: "Metformin",
      stock: 35,
      demand: "High",
      status: "Low Stock",
      category: "Diabetes"
    },

    {
      name: "Aspirin",
      stock: 85,
      demand: "Medium",
      status: "Safe",
      category: "Heart"
    },

    {
      name: "Saline",
      stock: 20,
      demand: "Very High",
      status: "Critical",
      category: "Emergency"
    },

    {
      name: "Vitamin C",
      stock: 160,
      demand: "Low",
      status: "Safe",
      category: "Supplements"
    },

    {
      name: "Antacid",
      stock: 75,
      demand: "Medium",
      status: "Safe",
      category: "Digestive"
    },

    {
      name: "Cough Syrup",
      stock: 30,
      demand: "High",
      status: "Low Stock",
      category: "Cold & Cough"
    },

    {
      name: "Hydroxychloroquine",
      stock: 10,
      demand: "Very High",
      status: "Critical",
      category: "Malaria"
    },

    {
      name: "Zinc Tablets",
      stock: 110,
      demand: "Medium",
      status: "Safe",
      category: "Supplements"
    }

  ]);

  // FILTER SEARCH

  const filteredMedicines = medicines.filter((medicine) =>

    medicine.name
      .toLowerCase()
      .includes(search.toLowerCase())

  );

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-10">

        <div>

          <h1 className="text-5xl font-bold">

            AI Medicine Inventory System

          </h1>

          <p className="text-gray-500 mt-3 text-lg">

            Smart rural healthcare medicine analytics

          </p>

        </div>

        <div className="bg-white p-5 rounded-2xl shadow-xl">

          <h2 className="text-4xl font-bold text-red-500">
            5
          </h2>

          <p className="text-gray-500">
            Critical Alerts
          </p>

        </div>

      </div>

      {/* SEARCH */}

      <div className="mb-10">

        <input
          type="text"
          placeholder="Search medicines..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-5 rounded-2xl border shadow-lg text-lg"
        />

      </div>

      {/* MEDICINE CARDS */}

      <div className="grid grid-cols-4 gap-6">

        {
          filteredMedicines.map((medicine, index) => (

            <div
              key={index}
              className="bg-white p-6 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300"
            >

              <div className="flex justify-between items-center mb-4">

                <h2 className="text-3xl font-bold">

                  {medicine.name}

                </h2>

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-xl text-sm font-bold">

                  {medicine.category}

                </span>

              </div>

              <p className="mb-4 text-xl">

                Stock:
                <span className="font-bold">
                  {" "}
                  {medicine.stock}
                </span>

              </p>

              <p className="mb-6 text-xl">

                Demand:
                <span className="font-bold">
                  {" "}
                  {medicine.demand}
                </span>

              </p>

              <div
                className={`mt-5 p-4 rounded-2xl text-white font-bold text-center text-lg

                ${
                  medicine.status === "Safe"
                    ? "bg-green-500"
                    : medicine.status === "Warning"
                    ? "bg-yellow-500"
                    : medicine.status === "Low Stock"
                    ? "bg-orange-500"
                    : "bg-red-500"
                }`}
              >

                {medicine.status}

              </div>

            </div>

          ))
        }

      </div>

      {/* ALERT PANEL */}

      <div className="mt-12 bg-red-100 border-l-8 border-red-500 p-8 rounded-3xl shadow-xl">

        <h2 className="text-4xl font-bold text-red-700 mb-6">

          Emergency AI Alerts

        </h2>

        <div className="space-y-4 text-xl">

          <div>
            ⚠ ORS stock may finish within 3 days
          </div>

          <div>
            ⚠ Insulin shortage detected in rural hospitals
          </div>

          <div>
            ⚠ High dengue medicine demand predicted
          </div>

          <div>
            ⚠ Saline stock critical in emergency units
          </div>

          <div>
            ⚠ Malaria medicines demand increasing rapidly
          </div>

        </div>

      </div>

    </div>

  );

}

export default MedicineInventory;