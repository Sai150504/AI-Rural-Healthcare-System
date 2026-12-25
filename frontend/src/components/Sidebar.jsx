import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const menuItems = [

    {
      name: "Dashboard",
      path: "/dashboard"
    },

    {
      name: "Hospitals",
      path: "/hospitals"
    },

    {
      name: "Doctors",
      path: "/doctors"
    },

    {
      name: "Pharmacies",
      path: "/pharmacies"
    },
{
  name: "Medicine Inventory",
  path: "/medicine"
},
    {
      name: "Healthcare Map",
      path: "/map"
    },
{
  name: "Health Reports",
  path: "/health-report"
},
    {
      name: "Predictions",
      path: "/predictions"
    },
{
  name: "AI Chatbot",
  path: "/chatbot"
},
    {
  name: "Admin Reports",
  path: "/admin-reports"
},

    {
      name: "Analytics",
      path: "/analytics"
    },

    {
      name: "Alerts",
      path: "/alerts"
    },

    {
      name: "Reports",
      path: "/reports"
    }

  ];

  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/");

  };

  return (

    <div className="w-[260px] bg-[#071133] text-white h-screen p-6 fixed left-0 top-0 flex flex-col justify-between overflow-y-auto">

      {/* TOP */}

      <div>

        <h1 className="text-5xl font-bold mb-14 leading-tight">
          Healthcare AI
        </h1>

        <div className="flex flex-col gap-4">

          {menuItems.map((item, index) => (

            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>

                `p-4 rounded-2xl text-xl transition-all duration-300 ${
                  isActive
                    ? "bg-blue-500"
                    : "hover:bg-blue-400"
                }`
              }
            >

              {item.name}

            </NavLink>

          ))}

        </div>

      </div>

      {/* BOTTOM */}

      <div className="mt-10">

        <div className="bg-white/10 p-4 rounded-2xl mb-5">

          <h2 className="text-xl font-bold">
            👤 {user?.name || "User"}
          </h2>

          <p className="text-gray-300 mt-1">
            {user?.email}
          </p>

        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 transition-all duration-300 py-4 rounded-2xl text-xl font-bold"
        >
          Logout
        </button>

      </div>

    </div>

  );

}

export default Sidebar;