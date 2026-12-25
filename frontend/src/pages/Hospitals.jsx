const hospitals = [
  {
    id: 1,
    name: "Rural Care Hospital",
    village: "Satara",
    beds: 25,
    doctors: 10,
    emergency: "Available"
  },

  {
    id: 2,
    name: "Village Health Center",
    village: "Kolhapur",
    beds: 18,
    doctors: 6,
    emergency: "Busy"
  },

  {
    id: 3,
    name: "Primary Health Clinic",
    village: "Pune Rural",
    beds: 30,
    doctors: 12,
    emergency: "Available"
  },

  {
    id: 4,
    name: "Green Valley Hospital",
    village: "Nashik",
    beds: 40,
    doctors: 15,
    emergency: "Available"
  },

  {
    id: 5,
    name: "Sunrise Medical Center",
    village: "Nagpur",
    beds: 20,
    doctors: 8,
    emergency: "Busy"
  },

  {
    id: 6,
    name: "Sai Rural Hospital",
    village: "Sangli",
    beds: 35,
    doctors: 14,
    emergency: "Available"
  },

  {
    id: 7,
    name: "Lifeline Healthcare",
    village: "Ahmednagar",
    beds: 28,
    doctors: 11,
    emergency: "Available"
  },

  {
    id: 8,
    name: "Unity Health Clinic",
    village: "Solapur",
    beds: 15,
    doctors: 5,
    emergency: "Busy"
  },

  {
    id: 9,
    name: "Shivneri Hospital",
    village: "Satara",
    beds: 32,
    doctors: 9,
    emergency: "Available"
  },

  {
    id: 10,
    name: "KEM Hospital",
    village: "Mumbai",
    beds: 120,
    doctors: 45,
    emergency: "Available"
  },

  {
    id: 11,
    name: "Lilavati Hospital",
    village: "Mumbai",
    beds: 90,
    doctors: 38,
    emergency: "Available"
  },

  {
    id: 12,
    name: "Nanavati Hospital",
    village: "Mumbai",
    beds: 110,
    doctors: 42,
    emergency: "Busy"
  },

  {
    id: 13,
    name: "Jupiter Hospital",
    village: "Thane",
    beds: 85,
    doctors: 30,
    emergency: "Available"
  },

  {
    id: 14,
    name: "Bethany Hospital",
    village: "Thane",
    beds: 50,
    doctors: 20,
    emergency: "Available"
  },

  {
    id: 15,
    name: "Hiranandani Hospital",
    village: "Powai Mumbai",
    beds: 70,
    doctors: 25,
    emergency: "Busy"
  },

  {
    id: 16,
    name: "Fortis Hospital",
    village: "Mulund",
    beds: 95,
    doctors: 35,
    emergency: "Available"
  },

  {
    id: 17,
    name: "Apollo Hospital",
    village: "Navi Mumbai",
    beds: 100,
    doctors: 40,
    emergency: "Available"
  },

  {
    id: 18,
    name: "DY Patil Hospital",
    village: "Nerul",
    beds: 80,
    doctors: 28,
    emergency: "Busy"
  },

  {
    id: 19,
    name: "Ruby Hall Clinic",
    village: "Pune",
    beds: 75,
    doctors: 32,
    emergency: "Available"
  },

  {
    id: 20,
    name: "Sassoon Hospital",
    village: "Pune",
    beds: 140,
    doctors: 50,
    emergency: "Available"
  },

  {
    id: 21,
    name: "Wockhardt Hospital",
    village: "Mumbai Central",
    beds: 65,
    doctors: 22,
    emergency: "Busy"
  },

  {
    id: 22,
    name: "Global Hospital",
    village: "Parel Mumbai",
    beds: 88,
    doctors: 31,
    emergency: "Available"
  },

  {
    id: 23,
    name: "Holy Spirit Hospital",
    village: "Andheri Mumbai",
    beds: 55,
    doctors: 18,
    emergency: "Available"
  },

  {
    id: 24,
    name: "SevenHills Hospital",
    village: "Andheri East",
    beds: 150,
    doctors: 60,
    emergency: "Available"
  },

  {
    id: 25,
    name: "Tata Memorial Hospital",
    village: "Parel",
    beds: 130,
    doctors: 55,
    emergency: "Busy"
  },

  {
    id: 26,
    name: "Cooper Hospital",
    village: "Juhu Mumbai",
    beds: 95,
    doctors: 34,
    emergency: "Available"
  },

  {
    id: 27,
    name: "Rajawadi Hospital",
    village: "Ghatkopar",
    beds: 80,
    doctors: 29,
    emergency: "Busy"
  },

  {
    id: 28,
    name: "Civil Hospital",
    village: "Thane",
    beds: 100,
    doctors: 36,
    emergency: "Available"
  },

  {
    id: 29,
    name: "AIMS Hospital",
    village: "Dombivli",
    beds: 60,
    doctors: 21,
    emergency: "Available"
  },

  {
    id: 30,
    name: "Shree Hospital",
    village: "Kalyan",
    beds: 45,
    doctors: 16,
    emergency: "Busy"
  }
];

function Hospitals() {
  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        Nearby Hospitals
      </h1>

      <input
        type="text"
        placeholder="Search hospitals..."
        className="border p-3 rounded-lg w-full mb-8"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {hospitals.map((hospital) => (

          <div
            key={hospital.id}
            className="bg-white shadow-xl hover:scale-105 transition-all duration-300 rounded-2xl p-6 border border-gray-200"
          >

            <h2 className="text-2xl font-bold mb-3">
              {hospital.name}
            </h2>

            <p className="mb-2">
              📍 Village: {hospital.village}
            </p>

            <p className="mb-2">
              🛏 Beds Available: {hospital.beds}
            </p>

            <p className="mb-2">
              👨‍⚕️ Doctors: {hospital.doctors}
            </p>

            <p
              className={`font-bold ${
                hospital.emergency === "Available"
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              🚑 Emergency: {hospital.emergency}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Hospitals;