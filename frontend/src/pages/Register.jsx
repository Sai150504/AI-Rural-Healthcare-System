import { useState } from "react";

import API from "../services/api";

function Register() {

  const [formData, setFormData] = useState({

    name: "",

    email: "",

    password: "",

    role: "citizen"

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post(

        "/auth/register",

        formData

      );

      alert(res.data.message);

    }

    catch (error) {

      alert(error.response.data.message);

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-xl shadow-xl w-[400px]"
      >

        <h1 className="text-3xl font-bold mb-6 text-center">
          Register
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded-lg"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded-lg"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded-lg"
        />

        <select
          name="role"
          onChange={handleChange}
          className="w-full border p-3 mb-4 rounded-lg"
        >

          <option value="citizen">
            Citizen
          </option>

          <option value="doctor">
            Doctor
          </option>

          <option value="admin">
            Admin
          </option>

        </select>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-3 rounded-lg"
        >
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;