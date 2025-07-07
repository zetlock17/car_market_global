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
import ProtectedRoute from "./components/ProtectedRoute"
import CarPage from "./components/CarPage"
import TestPage from "./components/TestPage"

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
          <Route path="/car/:id" element={<CarPage />} />
          <Route path="/login" element={<AuthPanel />} />
          <Route path="/test" element={<TestPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminPanel />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
