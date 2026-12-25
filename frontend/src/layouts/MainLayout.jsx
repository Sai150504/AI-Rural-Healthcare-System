import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {

  return (

    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}

      <Sidebar />

      {/* PAGE CONTENT */}

      <div className="ml-[260px] w-full p-8">

        {children}

      </div>

    </div>

  );

}

export default MainLayout;