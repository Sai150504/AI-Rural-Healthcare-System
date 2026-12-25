const pharmacies = [
  {
    id: 1,
    name: "Apollo Pharmacy",
    location: "Mumbai",
    medicines: "Paracetamol, Insulin, Antibiotics",
    open: "24x7",
    emergency: "Available"
  },

  {
    id: 2,
    name: "Wellness Medical",
    location: "Thane",
    medicines: "Fever Medicines, ORS, Painkillers",
    open: "8 AM - 11 PM",
    emergency: "Available"
  },

  {
    id: 3,
    name: "City Care Pharmacy",
    location: "Pune",
    medicines: "Diabetes Medicines, Syrups",
    open: "24x7",
    emergency: "Busy"
  },

  {
    id: 4,
    name: "MedPlus",
    location: "Navi Mumbai",
    medicines: "Emergency Injections, Tablets",
    open: "9 AM - 10 PM",
    emergency: "Available"
  },

  {
    id: 5,
    name: "HealthFirst Pharmacy",
    location: "Kalyan",
    medicines: "Antibiotics, Pediatric Medicines",
    open: "24x7",
    emergency: "Available"
  },

  {
    id: 6,
    name: "LifeCare Medical",
    location: "Dombivli",
    medicines: "Cardiac Medicines, Pain Relief",
    open: "10 AM - 12 AM",
    emergency: "Busy"
  },

  {
    id: 7,
    name: "CarePlus Pharmacy",
    location: "Andheri",
    medicines: "BP Tablets, Antibiotics",
    open: "24x7",
    emergency: "Available"
  },

  {
    id: 8,
    name: "MediQuick",
    location: "Borivali",
    medicines: "Cold Medicines, Syrups",
    open: "8 AM - 10 PM",
    emergency: "Available"
  },

  {
    id: 9,
    name: "Healthy Life Medical",
    location: "Virar",
    medicines: "Diabetes Medicines, Painkillers",
    open: "24x7",
    emergency: "Busy"
  },

  {
    id: 10,
    name: "WellCare Pharmacy",
    location: "Panvel",
    medicines: "Emergency Kits, Injections",
    open: "9 AM - 11 PM",
    emergency: "Available"
  },

  {
    id: 11,
    name: "Sai Medical Store",
    location: "Parel",
    medicines: "Heart Medicines, ORS",
    open: "24x7",
    emergency: "Available"
  },

  {
    id: 12,
    name: "GoodHealth Pharmacy",
    location: "Mulund",
    medicines: "Pediatric Syrups, Tablets",
    open: "8 AM - 9 PM",
    emergency: "Busy"
  },

  {
    id: 13,
    name: "Emergency Medico",
    location: "Dadar",
    medicines: "Emergency Medicines, Oxygen Cylinders",
    open: "24x7",
    emergency: "Available"
  },

  {
    id: 14,
    name: "Metro Pharmacy",
    location: "Kurla",
    medicines: "Fever Tablets, Antibiotics",
    open: "7 AM - 11 PM",
    emergency: "Available"
  },

  {
    id: 15,
    name: "Prime Medicals",
    location: "Chembur",
    medicines: "Skin Medicines, Eye Drops",
    open: "24x7",
    emergency: "Busy"
  },

  {
    id: 16,
    name: "Sunrise Pharma",
    location: "Bandra",
    medicines: "Insulin, BP Tablets",
    open: "24x7",
    emergency: "Available"
  },

  {
    id: 17,
    name: "QuickCare Medical",
    location: "Nashik",
    medicines: "Painkillers, Syrups",
    open: "8 AM - 10 PM",
    emergency: "Available"
  },

  {
    id: 18,
    name: "HealthHub Pharmacy",
    location: "Nagpur",
    medicines: "Emergency Injections, ORS",
    open: "24x7",
    emergency: "Busy"
  },

  {
    id: 19,
    name: "Lifeline Medicals",
    location: "Kolhapur",
    medicines: "Heart Medicines, Diabetes Tablets",
    open: "9 AM - 11 PM",
    emergency: "Available"
  },

  {
    id: 20,
    name: "Unity Pharma",
    location: "Satara",
    medicines: "Fever Medicines, Pain Relief",
    open: "24x7",
    emergency: "Available"
  }
];

function Pharmacies() {
  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        Nearby Medical Stores
      </h1>

      <input
        type="text"
        placeholder="Search pharmacies..."
        className="border p-3 rounded-lg w-full mb-8"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {pharmacies.map((pharmacy) => (

          <div
            key={pharmacy.id}
            className="bg-white shadow-xl hover:scale-105 transition-all duration-300 rounded-2xl p-6 border border-gray-200"
          >

            <h2 className="text-2xl font-bold mb-3">
              {pharmacy.name}
            </h2>

            <p className="mb-2">
              📍 Location: {pharmacy.location}
            </p>

            <p className="mb-2">
              💊 Medicines: {pharmacy.medicines}
            </p>

            <p className="mb-2">
              🕒 Open: {pharmacy.open}
            </p>

            <p
              className={`font-bold ${
                pharmacy.emergency === "Available"
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              🚑 Emergency Medicines: {pharmacy.emergency}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Pharmacies;