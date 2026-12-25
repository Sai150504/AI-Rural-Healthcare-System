function EmergencyAlert({

  prediction,
  disease,
  hospital

}) {

  // HIGH RISK

  if (
    prediction.includes("High") ||
    prediction.includes("Very High")
  ) {

    return (

      <div className="mt-8 bg-red-100 border-4 border-red-500 p-6 rounded-2xl animate-pulse">

        <h2 className="text-3xl font-bold text-red-700 mb-4">

          🚨 Emergency Healthcare Alert

        </h2>

        <p className="text-xl mb-3">

          Disease Detected:
          <span className="font-bold">
            {" "}
            {disease}
          </span>

        </p>

        <p className="text-lg mb-3">

          Recommended Hospital:
          <span className="font-bold">
            {" "}
            {hospital}
          </span>

        </p>

        <div className="mt-5">

          <h3 className="text-2xl font-bold mb-3">

            Emergency Contacts

          </h3>

          <ul className="space-y-2 text-lg">

            <li>
              🚑 Ambulance: 108
            </li>

            <li>
              👮 Police: 100
            </li>

            <li>
              ☎ Health Helpline: 104
            </li>

          </ul>

        </div>

      </div>

    );
  }

  // MEDIUM RISK

  if (prediction.includes("Moderate")) {

    return (

      <div className="mt-8 bg-yellow-100 border-4 border-yellow-500 p-6 rounded-2xl">

        <h2 className="text-2xl font-bold text-yellow-700">

          ⚠ Health Warning

        </h2>

        <p className="mt-3 text-lg">

          Monitor symptoms carefully and consult doctor if needed.

        </p>

      </div>

    );
  }

  // SAFE

  return (

    <div className="mt-8 bg-green-100 border-4 border-green-500 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold text-green-700">

        ✅ Area Safe

      </h2>

      <p className="mt-3 text-lg">

        No major emergency detected.

      </p>

    </div>

  );
}

export default EmergencyAlert;