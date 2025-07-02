import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/Login';
import DashboardWrapper from './Pages/DashboardWrapper';
import Signup from './Pages/Signup';
import HospitalMonitoring from "./Pages/HospitalMonitoring";
import EmergencyAlerts from "./Pages/EmergencyAlerts"; 
import TNHospitalMapView from "./Pages/TNHospitalMapView";
import DoctorNurseAvailability from "./Pages/DoctorNurseAvailability";
import MedicalInventory from "./Pages/MedicalInventory";
import FeedbackComplaintsSummary from "./Pages/FeedbackComplaintsSummary";
import LiveRefreshControls from "./Pages/LiveRefreshControls";
import Ariyalur from './Pages/Ariyalur';
import LandingPage from "./Pages/LandingPage";



function App() {
  const isLoggedIn = localStorage.getItem('isLoggedIn');

  return (
    <Routes>
      <Route path="/dashboard" element={<DashboardWrapper />} />
      <Route path="/ariyalur" element={<Ariyalur />} />
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={isLoggedIn ? <DashboardWrapper /> : <Navigate to="/" />} />
      <Route path="/hospital-monitoring" element={<HospitalMonitoring />} />
      <Route path="/Emergency-Alerts" element={<EmergencyAlerts />} />
      
      <Route path="/Doctor-Nurse-Availability" element={<DoctorNurseAvailability />} />
      <Route path="/Medical-Inventory" element={<MedicalInventory />} />
      
     <Route path="/feedback" element={<FeedbackComplaintsSummary />} />
      <Route path="/live-refresh" element={<LiveRefreshControls />} />
      <Route path="/tn-hospital-map-view" element={<TNHospitalMapView />} />
    </Routes>
  );
};
export default App;
