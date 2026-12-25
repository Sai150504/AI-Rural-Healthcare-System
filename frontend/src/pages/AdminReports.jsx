import axios from "axios";

import { useEffect, useState } from "react";

function AdminReports() {

  const [reports, setReports] = useState([]);

  useEffect(() => {

    fetchReports();

  }, []);

  const fetchReports = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/healthreports"
      );

      setReports(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-5xl font-bold mb-10">

        Admin Health Reports Dashboard

      </h1>

      <div className="grid grid-cols-1 gap-8">

        {reports.map((report) => (

          <div
            key={report._id}
            className="bg-white p-8 rounded-3xl shadow-xl"
          >

            <div className="flex justify-between items-start">

              <div>

                <h2 className="text-3xl font-bold mb-3">

                  {report.citizenName}

                </h2>

                <p className="text-lg mb-2">
                  📍 Village: {report.village}
                </p>

                <p className="text-lg mb-2">
                  🤒 Symptoms: {report.symptoms}
                </p>

                <p className="text-lg mb-2">
                  🧹 Sanitation:
                  {" "}
                  {report.sanitationIssue}
                </p>

                <p className="text-lg mb-2">
                  🚨 Status:
                  {" "}
                  <span className="font-bold text-orange-500">
                    {report.status}
                  </span>
                </p>

              </div>

              {
                report.image && (

                  <img
                    src={`http://localhost:5000/uploads/${report.image}`}
                    alt="report"
                    className="w-52 h-52 object-cover rounded-2xl border"
                  />

                )
              }

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}

export default AdminReports;