import { useState } from "react";

function Chatbot() {

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text:
        "👋 Hello! I am your AI Healthcare Assistant. Ask me anything about health, diseases, medicine, emergencies, sanitation, or healthcare."
    }
  ]);

  const [input, setInput] = useState("");

  // AI CHATBOT RESPONSE

  const getBotResponse = (message) => {

    const msg = message.toLowerCase();

    // GREETINGS

    if (
      msg.includes("hi") ||
      msg.includes("hello") ||
      msg.includes("hey")
    ) {

      return `
👋 Hello!

I am your AI Healthcare Assistant.

You can ask me about:
• Fever
• Dengue
• Malaria
• Medicines
• Cough
• Emergency
• Sanitation
• Water contamination
• Healthcare guidance
      `;
    }

    // FEVER

    else if (
      msg.includes("fever")
    ) {

      return `
🤒 Fever Detected

Possible Causes:
• Viral Infection
• Dengue
• Malaria
• Seasonal Flu

Recommended:
✅ Drink water
✅ Take rest
✅ Use Paracetamol

⚠ Visit hospital if fever continues more than 2 days.
      `;
    }

    // COUGH

    else if (
      msg.includes("cough")
    ) {

      return `
😷 Cough Symptoms Detected

Suggestions:
✅ Warm water
✅ Steam inhalation
✅ Cough syrup

⚠ Consult doctor if breathing problem occurs.
      `;
    }

    // HEADACHE

    else if (
      msg.includes("headache")
    ) {

      return `
🤕 Headache Advice

Possible Reasons:
• Stress
• Fever
• Dehydration

Suggestions:
✅ Drink water
✅ Proper sleep
✅ Take rest
      `;
    }

    // DENGUE

    else if (
      msg.includes("dengue")
    ) {

      return `
🦟 Dengue Information

Symptoms:
• High fever
• Body pain
• Vomiting
• Weakness

Prevention:
✅ Avoid stagnant water
✅ Use mosquito repellents
✅ Drink ORS

⚠ Severe dengue requires immediate hospitalization.
      `;
    }

    // MALARIA

    else if (
      msg.includes("malaria")
    ) {

      return `
🦠 Malaria Information

Symptoms:
• Chills
• Fever
• Sweating
• Weakness

Prevention:
✅ Mosquito nets
✅ Clean surroundings
✅ Full sleeve clothes
      `;
    }

    // MEDICINE

    else if (
      msg.includes("medicine") ||
      msg.includes("tablet")
    ) {

      return `
💊 Common Medicines

• Paracetamol
• ORS
• Antihistamines
• Vitamin C
• Cough Syrup

⚠ Always consult doctor before taking medicine.
      `;
    }

    // EMERGENCY

    else if (
      msg.includes("emergency") ||
      msg.includes("ambulance")
    ) {

      return `
🚨 Emergency Assistance

📞 Ambulance: 108

Nearest healthcare center recommended immediately.

⚠ Please contact emergency services quickly.
      `;
    }

    // WATER CONTAMINATION

    else if (
      msg.includes("water")
    ) {

      return `
💧 Water Contamination Advice

Unsafe water can spread:
• Cholera
• Typhoid
• Diarrhea

Recommendations:
✅ Boil water
✅ Use water filters
✅ Report contamination immediately
      `;
    }

    // SANITATION

    else if (
      msg.includes("sanitation") ||
      msg.includes("garbage")
    ) {

      return `
🧹 Sanitation Guidance

Poor sanitation can increase:
• Dengue
• Malaria
• Viral diseases

Recommendations:
✅ Clean surroundings
✅ Proper drainage
✅ Garbage disposal
      `;
    }

    // COVID

    else if (
      msg.includes("covid")
    ) {

      return `
🦠 COVID-19 Guidance

Symptoms:
• Fever
• Cough
• Breathing issues

Precautions:
✅ Wear mask
✅ Wash hands
✅ Maintain distance
      `;
    }

    // DOCTOR

    else if (
      msg.includes("doctor")
    ) {

      return `
👨‍⚕ Doctor Assistance

Please consult nearest:
🏥 Primary Healthcare Center
🏥 Government Hospital

Early diagnosis improves recovery.
      `;
    }

    // DEFAULT AI RESPONSE

    else {

      return `
🤖 I understand your concern.

For better healthcare assistance:
✅ Visit nearest hospital
✅ Consult healthcare worker
✅ Monitor symptoms carefully

You can also ask me about:
• Fever
• Dengue
• Malaria
• Medicine
• Emergency
• Sanitation
• Water contamination
      `;
    }

  };

  // SEND MESSAGE

  const sendMessage = () => {

    if (!input.trim()) return;

    const userMessage = {

      sender: "user",

      text: input

    };

    const botMessage = {

      sender: "bot",

      text: getBotResponse(input)

    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      botMessage
    ]);

    setInput("");

  };

  return (

    <div className="bg-gray-100 h-screen flex justify-center items-center p-4 overflow-hidden">

      <div className="bg-white w-full max-w-6xl h-[95vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col">

        {/* HEADER */}

        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-6">

          <h1 className="text-4xl font-bold">

            🤖 AI Healthcare Chatbot

          </h1>

          <p className="text-lg mt-2">

            Smart Rural Healthcare Assistant

          </p>

        </div>

        {/* CHAT AREA */}

        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`mb-5 flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`p-5 rounded-3xl max-w-[75%] whitespace-pre-line text-lg shadow-md ${
                  msg.sender === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white border"
                }`}
              >

                {msg.text}

              </div>

            </div>

          ))}

        </div>

        {/* INPUT AREA */}

        <div className="p-5 border-t bg-white flex gap-4">

          <input
            type="text"
            placeholder="Ask any healthcare question..."
            value={input}
            onChange={(e) =>
              setInput(e.target.value)
            }
            onKeyDown={(e) => {

              if (e.key === "Enter") {

                sendMessage();

              }

            }}
            className="flex-1 border p-5 rounded-2xl text-lg outline-none"
          />

          <button
            onClick={sendMessage}
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 rounded-2xl text-xl font-bold transition-all duration-300"
          >

            Send

          </button>

        </div>

      </div>

    </div>

  );

}

export default Chatbot;