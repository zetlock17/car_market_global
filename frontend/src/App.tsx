import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import MainPage from "./components/MainPage"
import AutomobilesPage from "./components/AutomobilesPage"
import SpecialVehiclesPage from "./components/SpecialVehiclesPage"
import CargoPassengerVehicles from "./components/CargoPassengerVehicles"
import AboutUs from "./components/AboutUs"
import Footer from "./components/Footer"
import AuthPanel from "./components/AuthPanel"
import AdminPanel from "./components/AdminPanel"
import ProtectedRoute from "./components/ProtectedRoute" // Import ProtectedRoute

function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">
      <Header />
      <main className="container md:w-4/5 mx-auto p-1 flex-grow">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/automobiles" element={<AutomobilesPage />} />
          <Route path="/special-vehicles" element={<SpecialVehiclesPage />} />
          <Route path="/cargo-passenger-vehicles" element={<CargoPassengerVehicles />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/login" element={<AuthPanel />} />
          {/* Protected Route for Admin Panel */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminPanel />} />
            {/* Add other protected routes here if needed */}
          </Route>
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
