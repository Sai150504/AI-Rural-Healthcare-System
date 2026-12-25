import { useState } from "react";

const doctors = [
  {
    id: 1,
    name: "Dr. Amit Sharma",
    specialization: "Cardiologist",
    hospital: "Rural Care Hospital",
    timing: "10 AM - 4 PM",
    status: "Available",
    online: true
  },

  {
    id: 2,
    name: "Dr. Priya Patil",
    specialization: "General Physician",
    hospital: "Village Health Center",
    timing: "9 AM - 2 PM",
    status: "Busy",
    online: false
  },

  {
    id: 3,
    name: "Dr. Raj Mehta",
    specialization: "Pediatrician",
    hospital: "Primary Health Clinic",
    timing: "11 AM - 6 PM",
    status: "Available",
    online: true
  },

  {
    id: 4,
    name: "Dr. Neha Kulkarni",
    specialization: "Dermatologist",
    hospital: "Green Valley Hospital",
    timing: "8 AM - 1 PM",
    status: "Available",
    online: true
  },

  {
    id: 5,
    name: "Dr. Suresh Naik",
    specialization: "Neurologist",
    hospital: "Sunrise Medical Center",
    timing: "12 PM - 5 PM",
    status: "Busy",
    online: false
  },

  {
    id: 6,
    name: "Dr. Anjali Deshmukh",
    specialization: "Gynecologist",
    hospital: "Sai Rural Hospital",
    timing: "9 AM - 3 PM",
    status: "Available",
    online: true
  },

  {
    id: 7,
    name: "Dr. Vikram Joshi",
    specialization: "Orthopedic",
    hospital: "Lifeline Healthcare",
    timing: "10 AM - 7 PM",
    status: "Available",
    online: true
  },

  {
    id: 8,
    name: "Dr. Rohit Verma",
    specialization: "ENT Specialist",
    hospital: "Unity Health Clinic",
    timing: "11 AM - 4 PM",
    status: "Busy",
    online: false
  },

  {
    id: 9,
    name: "Dr. Sneha Pawar",
    specialization: "Psychiatrist",
    hospital: "Shivneri Hospital",
    timing: "1 PM - 6 PM",
    status: "Available",
    online: true
  },

  {
    id: 10,
    name: "Dr. Arjun Kapoor",
    specialization: "Cardiologist",
    hospital: "KEM Hospital",
    timing: "9 AM - 5 PM",
    status: "Available",
    online: true
  },

  {
    id: 11,
    name: "Dr. Meera Shah",
    specialization: "Oncologist",
    hospital: "Tata Memorial Hospital",
    timing: "10 AM - 4 PM",
    status: "Busy",
    online: false
  },

  {
    id: 12,
    name: "Dr. Rahul Singh",
    specialization: "General Surgeon",
    hospital: "Lilavati Hospital",
    timing: "8 AM - 2 PM",
    status: "Available",
    online: true
  },

  {
    id: 13,
    name: "Dr. Kavita Rao",
    specialization: "Pediatrician",
    hospital: "Nanavati Hospital",
    timing: "12 PM - 7 PM",
    status: "Available",
    online: true
  },

  {
    id: 14,
    name: "Dr. Imran Khan",
    specialization: "Pulmonologist",
    hospital: "Jupiter Hospital",
    timing: "9 AM - 1 PM",
    status: "Busy",
    online: false
  },

  {
    id: 15,
    name: "Dr. Nisha Patankar",
    specialization: "Dentist",
    hospital: "Bethany Hospital",
    timing: "11 AM - 5 PM",
    status: "Available",
    online: true
  },

  {
    id: 16,
    name: "Dr. Rakesh Yadav",
    specialization: "Neurologist",
    hospital: "Hiranandani Hospital",
    timing: "10 AM - 6 PM",
    status: "Busy",
    online: false
  },

  {
    id: 17,
    name: "Dr. Aditi More",
    specialization: "Gynecologist",
    hospital: "Fortis Hospital",
    timing: "8 AM - 12 PM",
    status: "Available",
    online: true
  },

  {
    id: 18,
    name: "Dr. Karan Malhotra",
    specialization: "Orthopedic",
    hospital: "Apollo Hospital",
    timing: "2 PM - 8 PM",
    status: "Available",
    online: true
  },

  {
    id: 19,
    name: "Dr. Pooja Iyer",
    specialization: "ENT Specialist",
    hospital: "DY Patil Hospital",
    timing: "10 AM - 3 PM",
    status: "Busy",
    online: false
  },

  {
    id: 20,
    name: "Dr. Sameer Kulkarni",
    specialization: "Cardiologist",
    hospital: "Ruby Hall Clinic",
    timing: "9 AM - 5 PM",
    status: "Available",
    online: true
  }
];

function Doctors() {

  const [searchTerm, setSearchTerm] = useState("");

  const filteredDoctors = doctors.filter((doctor) =>

    doctor.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||

    doctor.specialization
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||

    doctor.hospital
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

  );

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-5xl font-bold mb-10">
        Doctors Availability
      </h1>

      {/* SEARCH BAR */}

      <input
        type="text"
        placeholder="Search doctor, specialization or hospital..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border p-4 rounded-2xl w-full mb-10 shadow-md text-lg outline-none"
      />

      {/* DOCTOR CARDS */}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

        {filteredDoctors.map((doctor) => (

          <div
            key={doctor.id}
            className="bg-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 rounded-3xl p-7 border border-gray-200"
          >

            <h2 className="text-3xl font-bold mb-5">
              {doctor.name}
            </h2>

            <p className="mb-3 text-lg">
              🩺 Specialization:
              {" "}
              {doctor.specialization}
            </p>

            <p className="mb-3 text-lg">
              🏥 Hospital:
              {" "}
              {doctor.hospital}
            </p>

            <p className="mb-3 text-lg">
              ⏰ Timing:
              {" "}
              {doctor.timing}
            </p>

            <p className="mb-3 text-lg">
              🌐 {doctor.online
                ? "Online Consultation Available"
                : "Offline Only"}
            </p>

            <p
              className={`font-bold text-xl mb-5 ${
                doctor.status === "Available"
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              {doctor.status}
            </p>

            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl text-lg transition-all duration-300">
              Book Appointment
            </button>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Doctors;