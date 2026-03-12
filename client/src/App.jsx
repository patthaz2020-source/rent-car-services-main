import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import PublicLayout from './components/Layout/PublicLayout';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Services from './pages/Services';
import WeddingRentals from './pages/services/WeddingRentals';
import ChauffeurService from './pages/services/ChauffeurService';
import AirportService from './pages/services/AirportService';
import CarRentals from './pages/services/CarRentals';
import Fleet from './pages/Fleet';
import FleetCategory from './pages/FleetCategory';
import VehicleDetails from './pages/VehicleDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import Booking from './pages/Booking';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes with PublicLayout */}
        <Route
          path="/"
          element={
            <PublicLayout>
              <Home />
            </PublicLayout>
          }
        />
        <Route
          path="/services"
          element={
            <PublicLayout>
              <Services />
            </PublicLayout>
          }
        />
        <Route
          path="/services/wedding-rentals"
          element={
            <PublicLayout>
              <WeddingRentals />
            </PublicLayout>
          }
        />
        <Route
          path="/services/chauffeur-service"
          element={
            <PublicLayout>
              <ChauffeurService />
            </PublicLayout>
          }
        />
        <Route
          path="/services/airport-service"
          element={
            <PublicLayout>
              <AirportService />
            </PublicLayout>
          }
        />
        <Route
          path="/services/car-rentals"
          element={
            <PublicLayout>
              <CarRentals />
            </PublicLayout>
          }
        />
        <Route
          path="/vehicle-fleet"
          element={
            <PublicLayout>
              <Fleet />
            </PublicLayout>
          }
        />
        <Route
          path="/fleet/:categorySlug"
          element={
            <PublicLayout>
              <FleetCategory />
            </PublicLayout>
          }
        />
        <Route
          path="/vehicle/:id"
          element={
            <PublicLayout>
              <VehicleDetails />
            </PublicLayout>
          }
        />
        <Route
          path="/about"
          element={
            <PublicLayout>
              <About />
            </PublicLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <PublicLayout>
              <Contact />
            </PublicLayout>
          }
        />
        <Route
          path="/booking"
          element={
            <PublicLayout>
              <Booking />
            </PublicLayout>
          }
        />
        
        {/* Admin Routes without PublicLayout */}
        <Route path="/admin/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
      </Routes>
      <Toaster position="top-right" />
    </Router>
  );
}

export default App;

