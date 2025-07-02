import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HospitalMonitoring from '../../Pages/HospitalMonitoring';
import EmergencyAlerts from '../../Pages/EmergencyAlerts';
import TNHospitalMapView from '../../Pages/TNHospitalMapView';
import DashBoard from "../../Pages/Dashboard";
import DoctorNurseAvailability from '../../Pages/DoctorNurseAvailability';
import MedicalInventory from '../../Pages/MedicalInventory';
import FeedbackComplaintsSummary from '../../Pages/FeedbackComplaintsSummary';
import LiveRefreshControls from '../../Pages/LiveRefreshControls';
import Ariyalur from '../../Pages/Ariyalur';


const AppRoutes = () => {
  return (
    <Routes>
     <Route path="/hospital-monitoring" element={<HospitalMonitoring />} />
     <Route path="/" element={<DashBoard />} />
           <Route path="/Emergency-Alerts" element={<EmergencyAlerts />} />
           <Route path="/map-view" element={<TNHospitalMapView />} />
           <Route path="/Doctor-Nurse-Availability" element={<DoctorNurseAvailability />} />
           <Route path="/Medical-Inventory" element={<MedicalInventory />} />
           <Route path="/Feedback & Complaints Summary" element={<FeedbackComplaintsSummary />} />
           <Route path="/LiveRefreshControls" element={<LiveRefreshControls />} />
           <Route path="/ariyalur" element={<Ariyalur />} />
    </Routes>
  );
};

export default AppRoutes;
