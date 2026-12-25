
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Chatbot from "./pages/Chatbot";
import AdminReports from "./pages/AdminReports";
import HealthReport from "./pages/HealthReport";
import MedicineInventory from "./pages/MedicineInventory";

import MainLayout from "./layouts/MainLayout";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Hospitals from "./pages/Hospitals";
import Doctors from "./pages/Doctors";
import Predictions from "./pages/Predictions";
import Alerts from "./pages/Alerts";
import Reports from "./pages/Reports";
import Pharmacies from "./pages/Pharmacies";
import MapPage from "./pages/MapPage";
import Analytics from "./pages/Analytics";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter basename="/AI-Rural-Healthcare-System">
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/hospitals"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Hospitals />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctors"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Doctors />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/predictions"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Predictions />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/chatbot"
          element={<Chatbot />}
        />

        <Route
          path="/alerts"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Alerts />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Reports />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/health-report"
          element={<HealthReport />}
        />

        <Route
          path="/pharmacies"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Pharmacies />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/medicine"
          element={<MedicineInventory />}
        />

        <Route
          path="/map"
          element={
            <ProtectedRoute>
              <MainLayout>
                <MapPage />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-reports"
          element={<AdminReports />}
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Analytics />
              </MainLayout>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
