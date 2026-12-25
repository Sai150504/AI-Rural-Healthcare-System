import { useState } from "react";

import axios from "axios";

import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    email: "",
    password: ""

  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const response = await axios.post(

        "http://localhost:5000/api/auth/login",

        formData

      );

      // SAVE TOKEN

      localStorage.setItem(

        "token",

        response.data.token

      );

      // SAVE USER

      localStorage.setItem(

        "user",

        JSON.stringify(response.data.user)

      );

      alert("Login Successful ✅");

      navigate("/dashboard");

    }

    catch (error) {

      alert(

        error.response?.data?.message ||

        "Login Failed ❌"

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-gray-200 flex justify-center items-center">

      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-3xl shadow-2xl w-[420px]"
      >

        {/* TITLE */}

        <h1 className="text-5xl font-bold text-center text-blue-600 mb-10">

          Login

        </h1>

        {/* EMAIL */}

        <input

          type="email"

          name="email"

          placeholder="Enter Email"

          value={formData.email}

          onChange={handleChange}

          className="w-full border p-5 rounded-2xl mb-6 text-lg outline-none"

          required

        />

        {/* PASSWORD */}

        <input

          type="password"

          name="password"

          placeholder="Enter Password"

          value={formData.password}

          onChange={handleChange}

          className="w-full border p-5 rounded-2xl mb-8 text-lg outline-none"

          required

        />

        {/* BUTTON */}

        <button

          type="submit"

          disabled={loading}

          className="w-full bg-blue-500 hover:bg-blue-600 transition-all duration-300 text-white py-4 rounded-2xl text-xl font-bold"

        >

          {

            loading

              ? "Logging in..."

              : "Login"

          }

        </button>

        {/* REGISTER LINK */}

        <p className="text-center mt-8 text-gray-600 text-lg">

          Don’t have an account?

          {" "}

          <Link

            to="/register"

            className="text-blue-600 font-bold hover:underline"

          >

            Register

          </Link>

        </p>

      </form>

    </div>

  );

}

export default Login;